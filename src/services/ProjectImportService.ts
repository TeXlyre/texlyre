// src/services/ProjectImportService.ts
import { t } from '@/i18n';
import { createNamedLogger } from '@/logging';
import type { Project, ProjectCreateInput } from '../types/projects';
import { authService } from './AuthService';
import { UnifiedDataStructureService } from './BackupLayoutService';
import { ProjectDataService } from './ProjectDataService';
import {
	DirectoryTarget,
	WriteTargetService,
	ZipTarget,
} from './WriteTargetService';
import { generateYjsProjectId } from '../utils/urlUtils';
import {
	PROJECT_REMOTE_SERVICES_PATH,
	normalizeProjectRemoteServices,
	type ProjectRemoteService,
} from '../utils/projectToolConfigUtils';

const moduleLog = createNamedLogger('ProjectImportService');

export interface ImportableProject {
	id: string;
	name: string;
	description: string;
	originalOwnerId: string;
	lastModified: number;
	source: 'backup' | 'zip' | 'directory';
	sourcePath?: string;
	remoteServiceCount?: number;
}

export interface ImportOptions {
	makeCollaborator?: boolean;
	conflictResolution?: 'skip' | 'overwrite' | 'create-new';
	importRemoteServices?: (
		services: ProjectRemoteService[],
		projects: ReadonlyMap<string, string>,
	) => Promise<void>;
}

export interface ImportResult {
	imported: string[];
	skipped: string[];
	errors: { projectId: string; error: string }[];
}

class ProjectImportService {
	private dataSerializer = new ProjectDataService();
	private fileSystemManager = new WriteTargetService();
	private unifiedService = new UnifiedDataStructureService();

	private generateUniqueProjectName(
		baseName: string,
		existingNames: Set<string>,
	): string {
		let candidateName = `${baseName} (imported)`;
		let counter = 2;

		while (existingNames.has(candidateName)) {
			candidateName = `${baseName} (imported ${counter})`;
			counter++;
		}
		return candidateName;
	}

	async scanBackupDirectory(
		rootHandle: FileSystemDirectoryHandle,
	): Promise<ImportableProject[]> {
		const importableProjects: ImportableProject[] = [];

		try {
			const adapter = new DirectoryTarget(rootHandle);

			if (!(await adapter.exists(this.unifiedService.getPaths().MANIFEST))) {
				return [];
			}

			const data = await this.fileSystemManager.readUnifiedStructure(adapter);

			if (!this.unifiedService.validateStructure(data)) {
				return [];
			}

			const currentUser = authService.getCurrentUser();
			if (!currentUser) return [];

			const existingProjects = await authService.getProjectsByUser(
				currentUser.id,
			);
			const existingProjectIds = new Set(existingProjects.map((p) => p.id));

			for (const project of data.projects) {
				if (!existingProjectIds.has(project.id)) {
					importableProjects.push({
						id: project.id,
						name: project.name,
						description: project.description,
						originalOwnerId: project.ownerId,
						lastModified:
							project.lastSync || project.exportedAt || project.updatedAt,
						source: 'backup',
					});
				}
			}
		} catch (error) {
			moduleLog.error('Error scanning backup directory:', error);
		}

		return importableProjects;
	}

	private async readRemoteServices(
		adapter: ZipTarget,
		data: { manifest: { mode?: string } },
	): Promise<ProjectRemoteService[]> {
		if (
			data.manifest?.mode !== 'export' ||
			(await adapter.exists('account.json')) ||
			(await adapter.exists('userdata.json'))
		)
			return [];
		try {
			if (!(await adapter.exists(PROJECT_REMOTE_SERVICES_PATH))) return [];
			const raw = await adapter.readFile(PROJECT_REMOTE_SERVICES_PATH);
			const text =
				typeof raw === 'string' ? raw : new TextDecoder().decode(raw);
			return normalizeProjectRemoteServices(JSON.parse(text)).services;
		} catch (error) {
			moduleLog.warn('Could not read remote service configurations:', error);
			return [];
		}
	}

	async scanZipFile(file: File): Promise<ImportableProject[]> {
		const importableProjects: ImportableProject[] = [];

		try {
			const zipAdapter = new ZipTarget();
			await zipAdapter.loadFromBlob(file);

			if (!(await zipAdapter.exists(this.unifiedService.getPaths().MANIFEST))) {
				return [];
			}

			const data =
				await this.fileSystemManager.readUnifiedStructure(zipAdapter);

			if (!this.unifiedService.validateStructure(data)) {
				return [];
			}

			const remoteServiceCount = (
				await this.readRemoteServices(zipAdapter, data)
			).length;

			for (const project of data.projects) {
				importableProjects.push({
					id: project.id,
					name: project.name,
					description: project.description,
					originalOwnerId: project.ownerId,
					lastModified:
						project.lastSync || project.exportedAt || project.updatedAt,
					source: 'zip',
					sourcePath: file.name,
					remoteServiceCount,
				});
			}
		} catch (error) {
			moduleLog.error('Error scanning ZIP file:', error);
		}

		return importableProjects;
	}

	async importFromBackup(
		rootHandle: FileSystemDirectoryHandle,
		projectIds: string[],
		options: ImportOptions = {},
	): Promise<ImportResult> {
		const result: ImportResult = { imported: [], skipped: [], errors: [] };

		try {
			const adapter = new DirectoryTarget(rootHandle);
			const data = await this.fileSystemManager.readUnifiedStructure(adapter);

			await this.processImport(data, projectIds, options, result);
		} catch (error) {
			moduleLog.error('Error importing from backup:', error);
			projectIds.forEach((id) => {
				result.errors.push({
					projectId: id,
					error: error instanceof Error ? error.message : t('Unknown error'),
				});
			});
		}

		return result;
	}

	async importFromZip(
		file: File,
		projectIds: string[],
		options: ImportOptions = {},
	): Promise<ImportResult> {
		const result: ImportResult = { imported: [], skipped: [], errors: [] };

		try {
			const zipAdapter = new ZipTarget();
			await zipAdapter.loadFromBlob(file);
			const data =
				await this.fileSystemManager.readUnifiedStructure(zipAdapter);

			const services = options.importRemoteServices
				? await this.readRemoteServices(zipAdapter, data)
				: [];
			const importedProjects = new Map<string, string>();
			await this.processImport(
				data,
				projectIds,
				options,
				result,
				services,
				importedProjects,
			);
			if (services.length && importedProjects.size) {
				await options.importRemoteServices?.(services, importedProjects);
			}
		} catch (error) {
			moduleLog.error('Error importing from zip:', error);
			projectIds.forEach((id) => {
				result.errors.push({
					projectId: id,
					error: error instanceof Error ? error.message : t('Unknown error'),
				});
			});
		}

		return result;
	}

	private async processImport(
		data: any,
		projectIds: string[],
		options: ImportOptions,
		result: ImportResult,
		services: ProjectRemoteService[] = [],
		importedProjects?: Map<string, string>,
	): Promise<void> {
		const currentUser = authService.getCurrentUser();
		if (!currentUser) throw new Error(t('No authenticated user'));

		const existingProjects = await authService.getProjectsByUser(
			currentUser.id,
		);
		const existingProjectNames = new Set(existingProjects.map((p) => p.name));

		for (const projectId of projectIds) {
			try {
				const projectMetadata = data.projects.find(
					(p: any) => p.id === projectId,
				);
				if (!projectMetadata) {
					result.errors.push({
						projectId,
						error: 'Project not found in source',
					});
					continue;
				}

				const compiler = services.find(
					(service) =>
						service.kind === 'typesetter' &&
						service.config.id === projectMetadata.compilerId,
				);
				const compilerId =
					compiler?.origin?.toolId ?? projectMetadata.compilerId;
				let finalProjectId = projectId;
				let finalProjectName = projectMetadata.name;
				let finalDocUrl = projectMetadata.docUrl;
				let shouldCreateNewProject = true;

				if (existingProjects.some((p) => p.id === projectId)) {
					if (options.conflictResolution === 'skip') {
						result.skipped.push(projectId);
						continue;
					}
					if (options.conflictResolution === 'overwrite') {
						await authService.deleteProject(projectId);
						shouldCreateNewProject = true;
					} else if (options.conflictResolution === 'create-new') {
						finalProjectId = generateYjsProjectId();
						finalProjectName = this.generateUniqueProjectName(
							projectMetadata.name,
							existingProjectNames,
						);
						finalDocUrl = `yjs:${finalProjectId}`;
						shouldCreateNewProject = true;
					}
				}

				if (shouldCreateNewProject) {
					const projectToCreate: Omit<
						Project,
						'id' | 'createdAt' | 'updatedAt' | 'ownerId'
					> = {
						name: finalProjectName,
						description: projectMetadata.description,
						type: projectMetadata.type || 'latex',
						group: projectMetadata.group,
						compilerId,
						docUrl: finalDocUrl,
						tags: projectMetadata.tags || [],
						isFavorite: false,
					};

					await this.createProjectDirectly(
						projectToCreate,
						finalProjectId,
						currentUser.id,
					);
					existingProjectNames.add(finalProjectName);
				}

				const projectDataToImport = data.projectData.get(projectId);
				if (projectDataToImport) {
					const updatedMetadata = {
						...projectDataToImport.metadata,
						compilerId,
						id: finalProjectId,
						name: finalProjectName,
						docUrl: finalDocUrl,
					};

					await this.importProjectDataSafely(
						finalProjectId,
						finalDocUrl,
						updatedMetadata,
						projectDataToImport,
					);
				}

				result.imported.push(projectId);
				importedProjects?.set(projectId, finalProjectId);
			} catch (error) {
				result.errors.push({
					projectId,
					error: error instanceof Error ? error.message : t('Unknown error'),
				});
			}
		}
	}

	private async importProjectDataSafely(
		projectId: string,
		docUrl: string,
		metadata: any,
		projectData: any,
	): Promise<void> {
		const filteredData = {
			manifest: {
				version: '1.0.0',
				lastSync: Date.now(),
				mode: 'import' as const,
			},
			account: null,
			projects: [metadata],
			projectData: new Map([[projectId, { ...projectData, metadata }]]),
		};

		await this.dataSerializer.deserializeToIndexedDB(
			filteredData,
			projectId,
			docUrl,
		);
	}

	private async createProjectDirectly(
		projectData: ProjectCreateInput,
		projectId: string,
		ownerId: string,
	): Promise<void> {
		const authDb =
			(await authService.db) ||
			(await authService.initialize().then(() => authService.db));

		if (!authDb) {
			throw new Error(t('Could not access auth database'));
		}

		const now = Date.now();
		if (!projectData.docUrl) {
			throw new Error(t('Imported project is missing its document URL'));
		}

		const newProject: Project = {
			id: projectId,
			name: projectData.name,
			description: projectData.description,
			type: projectData.type || 'latex',
			group: projectData.group,
			compilerId: projectData.compilerId,
			docUrl: projectData.docUrl,
			createdAt: now,
			updatedAt: now,
			ownerId: ownerId,
			tags: projectData.tags,
			isFavorite: projectData.isFavorite,
		};

		await authDb.put('projects', newProject);
	}
}

export const projectImportService = new ProjectImportService();
