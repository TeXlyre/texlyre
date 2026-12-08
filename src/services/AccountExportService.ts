// src/services/AccountExportService.ts
import { saveAs } from 'file-saver';

import { t } from '@/i18n';
import { createNamedLogger } from '@/logging';
import { stripAnnotations, processFile } from '../utils/fileCommentUtils';
import { toBase64Url } from '../utils/fileUtils';
import { authService } from './AuthService';
import {
	type BackupLayoutService,
	type SerializedProjectDocuments,
	type SerializedProjectFiles,
	UnifiedDataStructureService,
} from './BackupLayoutService';
import { ProjectDataService } from './ProjectDataService';
import { storageSyncService } from './StorageSyncService';
import { WriteTargetService, ZipTarget } from './WriteTargetService';
import { importUserData, exportUserData } from '../utils/userDataUtils';
import { isToolShareable } from '../utils/sharedToolsUtils';
import {
	PROJECT_REMOTE_SERVICES_PATH,
	normalizeProjectRemoteServices,
	type ProjectRemoteService,
} from '../utils/projectToolConfigUtils';

const moduleLog = createNamedLogger('AccountExportService');

export interface ExportOptions {
	includeAccount?: boolean;
	includeDocuments?: boolean;
	includeFiles?: boolean;
	includeTemporaryFiles?: boolean;
	remoteServices?: ProjectRemoteService[];
	includeUserData?: boolean;
	projectIds?: string[];
	format?: 'texlyre' | 'files-only';
	isSingleProjectExport?: boolean;
}

class AccountExportService {
	private dataSerializer = new ProjectDataService();
	private fileSystemManager = new WriteTargetService();
	private unifiedService = new UnifiedDataStructureService();

	async exportAccount(
		userId: string,
		exportAllProjects = false,
		includeUserData = true,
	): Promise<void> {
		const options: ExportOptions = {
			includeAccount: true,
			includeDocuments: true,
			includeFiles: true,
			includeTemporaryFiles: false,
			includeUserData,
			format: 'texlyre',
		};

		const currentProjectId = exportAllProjects
			? undefined
			: sessionStorage.getItem('currentProjectId');

		if (currentProjectId) {
			options.projectIds = [currentProjectId];
		}

		await this.exportWithOptions(userId, options);
	}

	async exportProjects(
		projectIds: string[],
		options: ExportOptions = {},
	): Promise<void> {
		const user = authService.getCurrentUser();
		if (!user) {
			throw new Error(t('User not authenticated'));
		}

		const exportOptions: ExportOptions = {
			includeAccount: false,
			includeDocuments: true,
			includeFiles: true,
			includeTemporaryFiles: false,
			includeUserData: false,
			format: 'texlyre',
			...options,
			projectIds,
			isSingleProjectExport: projectIds.length === 1,
		};

		await this.exportWithOptions(user.id, exportOptions);
	}

	private async exportWithOptions(
		userId: string,
		options: ExportOptions,
	): Promise<void> {
		try {
			const user = authService.getCurrentUser();
			if (!user || user.id !== userId) {
				throw new Error(t('User not authenticated'));
			}

			const account = options.includeAccount
				? await this.dataSerializer.serializeUserData(userId)
				: null;

			let userData = null;
			if (options.includeUserData) {
				userData = await this.exportUserLocalStorageData(userId);
			}

			const projects = await this.dataSerializer.serializeProjects(
				userId,
				'export',
				options.projectIds,
			);

			const manifest = this.unifiedService.createManifest('export');
			const projectData: BackupLayoutService['projectData'] = new Map();

			for (const project of projects) {
				if (options.projectIds && !options.projectIds.includes(project.id)) {
					continue;
				}

				let documents: SerializedProjectDocuments = {
					documents: [],
					documentContents: new Map(),
				};
				let files: SerializedProjectFiles = {
					files: [],
					fileContents: new Map(),
					deletedFiles: [],
				};

				if (options.includeDocuments) {
					documents = await this.dataSerializer.serializeProjectDocuments({
						id: project.id,
						name: project.name,
						description: project.description,
						type: project.type || 'latex',
						group: project.group,
						docUrl: project.docUrl,
						createdAt: project.createdAt,
						updatedAt: project.updatedAt,
						ownerId: project.ownerId,
						tags: project.tags,
						isFavorite: project.isFavorite,
					});
				}

				if (options.includeFiles) {
					files = await this.dataSerializer.serializeProjectFiles(
						{
							id: project.id,
							name: project.name,
							description: project.description,
							type: project.type || 'latex',
							group: project.group,
							docUrl: project.docUrl,
							createdAt: project.createdAt,
							updatedAt: project.updatedAt,
							ownerId: project.ownerId,
							tags: project.tags,
							isFavorite: project.isFavorite,
						},
						false,
						options.includeTemporaryFiles,
					);
				}

				projectData.set(project.id, {
					metadata: project,
					documents: documents.documents,
					documentContents: documents.documentContents,
					files: files.files,
					fileContents: files.fileContents,
				});
			}

			const unifiedData = {
				manifest,
				account,
				userData,
				projects,
				projectData,
			};

			const zipAdapter = new ZipTarget();

			if (options.format === 'files-only') {
				await this.writeFilesOnlyStructure(zipAdapter, unifiedData, options);
			} else {
				await this.fileSystemManager.writeUnifiedStructure(
					zipAdapter,
					unifiedData,
				);
				if (
					options.format === 'texlyre' &&
					!options.includeAccount &&
					!options.includeUserData &&
					options.remoteServices?.length
				) {
					const services = await Promise.all(
						options.remoteServices.map(async (service) => {
							const origin = service.origin ?? {
								ownerId: userId,
								ownerName: user.name || user.username,
								toolId: service.config.transportId ?? service.config.id,
							};
							if (service.kind !== 'storage') return { ...service, origin };
							const storageAttachments: NonNullable<
								ProjectRemoteService['storageAttachments']
							> = [];
							for (const project of projects) {
								const binding = storageSyncService.getProjectBinding(
									userId,
									project.id,
								);
								if (
									!binding?.enabled ||
									binding.providerId !== service.config.id ||
									!isToolShareable(service.config) ||
									(!service.origin && !binding.baseRevision)
								)
									continue;
								const projectKey =
									await storageSyncService.exportBoundProjectKey(
										userId,
										project.id,
									);
								storageAttachments.push({
									projectId: project.id,
									storageProjectId: binding.storageProjectId,
									projectKey: toBase64Url(projectKey),
									baseRevision:
										options.includeDocuments && options.includeFiles
											? binding.baseRevision
											: undefined,
								});
							}
							return { ...service, origin, storageAttachments };
						}),
					);
					const remoteServices = normalizeProjectRemoteServices({
						version: 1,
						services,
					});
					if (remoteServices.services.length) {
						await zipAdapter.writeFile(
							PROJECT_REMOTE_SERVICES_PATH,
							JSON.stringify(remoteServices, null, 2),
						);
					}
				}
			}

			const zipBlob = await zipAdapter.generateZip();
			const timestamp = new Date()
				.toISOString()
				.replace(/:/g, '-')
				.substring(0, 19);

			let fileName: string;
			if (options.includeAccount) {
				fileName = options.projectIds
					? `texlyre-project-export-${timestamp}.zip`
					: `texlyre-account-export-${timestamp}.zip`;
			} else {
				if (options.format === 'files-only' && options.isSingleProjectExport) {
					const projectName =
						Array.from(unifiedData.projectData.values())[0]?.metadata.name ||
						'project';
					const sanitizedName = projectName.replace(/[/\\?%*:|"<>]/g, '-');
					fileName = `${sanitizedName}.zip`;
				} else {
					const formatSuffix =
						options.format === 'files-only'
							? 'latex-files'
							: 'texlyre-projects-';
					fileName = `${formatSuffix}-${timestamp}.zip`;
				}
			}

			saveAs(zipBlob, fileName);
		} catch (error) {
			moduleLog.error('Error exporting:', error);
			throw new Error(t('Failed to export data'));
		}
	}

	private async exportUserLocalStorageData(userId: string): Promise<any> {
		return await exportUserData(userId, 'all');
	}

	private async writeFilesOnlyStructure(
		adapter: ZipTarget,
		data: BackupLayoutService,
		options?: ExportOptions,
	): Promise<void> {
		const { fileStoreService } = await import('./FileStoreService');

		const isSingleProject =
			options?.isSingleProjectExport || data.projectData.size === 1;
		const usedProjectNames = new Set<string>();

		for (const [projectId, projectData] of data.projectData) {
			const sanitizedName = projectData.metadata.name.replace(
				/[/\\?%*:|"<>]/g,
				'-',
			);

			let projectPath = '';
			if (!isSingleProject) {
				let projectName = sanitizedName;
				let counter = 1;

				while (usedProjectNames.has(projectName)) {
					projectName = `${sanitizedName} (${counter})`;
					counter++;
				}

				usedProjectNames.add(projectName);
				projectPath = projectName;
			}

			if (projectPath) {
				await adapter.createDirectory(projectPath);
			}

			const actualProjectId = projectData.metadata.docUrl.startsWith('yjs:')
				? projectData.metadata.docUrl.slice(4)
				: projectData.metadata.docUrl;

			let filesExported = false;

			if (!fileStoreService.isConnectedToProject(actualProjectId)) {
				try {
					await fileStoreService.initialize(`yjs:${actualProjectId}`);
				} catch (error) {
					moduleLog.warn(
						`Could not initialize FileStoreService for project ${projectId}:`,
						error,
					);
				}
			}

			if (fileStoreService.isConnectedToProject(actualProjectId)) {
				try {
					const allFiles = await fileStoreService.getAllFiles(false);
					let fileFiles = allFiles.filter((f) => f.type === 'file');

					if (!options?.includeTemporaryFiles) {
						const { isTemporaryFile } = await import('../utils/fileUtils');
						fileFiles = fileFiles.filter((file) => !isTemporaryFile(file.path));
					}

					for (const file of fileFiles) {
						if (file.content) {
							const processedFile = processFile(file);

							const cleanPath = file.path.startsWith('/')
								? file.path.slice(1)
								: file.path;

							const exportPath = projectPath
								? `${projectPath}/${cleanPath}`
								: cleanPath;

							const dirPath = exportPath.substring(
								0,
								exportPath.lastIndexOf('/'),
							);
							if (dirPath && dirPath !== projectPath) {
								await adapter.createDirectory(dirPath);
							}

							await adapter.writeFile(exportPath, processedFile.content!);
							filesExported = true;
						}
					}
				} catch (error) {
					moduleLog.error(
						`Error exporting files from FileStoreService for project ${projectId}:`,
						error,
					);
				}
			}

			// NOTE (fabawi): Fallback to serialized data if live service didn't work or no files were exported
			if (!filesExported && projectData.files && projectData.files.length > 0) {
				try {
					let filesToProcess = projectData.files.filter(
						(file) => file.type === 'file',
					);

					if (!options?.includeTemporaryFiles) {
						const { isTemporaryFile } = await import('../utils/fileUtils');
						filesToProcess = filesToProcess.filter(
							(file) => !isTemporaryFile(file.path),
						);
					}

					for (const file of filesToProcess) {
						if (file.type === 'file') {
							const content = projectData.fileContents.get(file.path);
							if (content) {
								const cleanedContent = stripAnnotations(content);

								const cleanPath = file.path.startsWith('/')
									? file.path.slice(1)
									: file.path;

								const exportPath = projectPath
									? `${projectPath}/${cleanPath}`
									: cleanPath;

								const dirPath = exportPath.substring(
									0,
									exportPath.lastIndexOf('/'),
								);
								if (dirPath && dirPath !== projectPath) {
									await adapter.createDirectory(dirPath);
								}

								await adapter.writeFile(exportPath, cleanedContent);
								filesExported = true;
							}
						}
					}
				} catch (error) {
					moduleLog.error(
						`Error exporting files from serialized data for project ${projectId}:`,
						error,
					);
				}
			}

			// If still no files exported, log a warning
			if (!filesExported) {
				moduleLog.warn(
					`No files were exported for project ${projectData.metadata.name}. The project folder will be empty.`,
				);
			}
		}
	}

	async importAccount(file: File): Promise<void> {
		try {
			const zipAdapter = new ZipTarget();
			await zipAdapter.loadFromBlob(file);

			const unifiedData =
				await this.fileSystemManager.readUnifiedStructure(zipAdapter);

			if (!this.unifiedService.validateStructure(unifiedData)) {
				throw new Error(t('Invalid export file format'));
			}

			const isAccountExport =
				unifiedData.manifest.mode === 'export' &&
				unifiedData.account &&
				unifiedData.projects.length > 0;

			let importedUser = null;
			if (isAccountExport) {
				importedUser = await this.importUserData(unifiedData.account);
			}

			if (unifiedData.userData && importedUser) {
				await this.importUserLocalStorageData(
					importedUser.id,
					unifiedData.userData,
				);
			}

			await this.importProjectsData(unifiedData.projects, importedUser);

			await this.dataSerializer.deserializeToIndexedDB(unifiedData);

			if (importedUser) {
				await this.authenticateImportedUser(importedUser);
			}
		} catch (error) {
			moduleLog.error('Error importing account:', error);
			throw new Error(t('Failed to import account data'));
		}
	}

	private async importUserLocalStorageData(
		userId: string,
		userData: any,
	): Promise<void> {
		await importUserData(userId, userData);
	}

	private async importUserData(userData: any): Promise<any> {
		try {
			const existingUser = await authService.getUserById(userData.id);

			if (existingUser) {
				moduleLog.warn(
					`User ${userData.username} already exists - skipping user import`,
				);
				return existingUser;
			}

			const importedUser = await this.createUserFromImport(userData);

			moduleLog.info(`Successfully imported user: ${userData.username}`);
			return importedUser;
		} catch (error) {
			moduleLog.error('Error importing user data:', error);
			moduleLog.warn(
				'User import failed - projects will be imported for current user',
			);
			return null;
		}
	}

	private async createUserFromImport(userData: any): Promise<any> {
		const authDb =
			(await authService.db) ||
			(await authService.initialize().then(() => authService.db));

		if (!authDb) {
			throw new Error(t('Could not access auth database'));
		}

		const userToImport = {
			id: userData.id,
			username: userData.username,
			name: userData.name || '',
			color: userData.color || '',
			colorLight: userData.colorLight || '',
			passwordHash: userData.passwordHash,
			email: userData.email,
			createdAt: userData.createdAt,
			lastLogin: Date.now(),
		};

		await authDb.put('users', userToImport);

		moduleLog.info(`Successfully imported user: ${userData.username}`);
		return userToImport;
	}

	private async authenticateImportedUser(user: any): Promise<void> {
		const authenticatedUser = await authService.setCurrentUser(user.id);

		if (!authenticatedUser) {
			throw new Error(t('Failed to authenticate imported user'));
		}

		moduleLog.info(
			`Successfully authenticated imported user: ${user.username}`,
		);
	}

	private async importProjectsData(
		projects: any[],
		importedUser?: any,
	): Promise<void> {
		let targetUser = authService.getCurrentUser();

		if (!targetUser && importedUser) {
			targetUser = importedUser;
		}

		if (!targetUser) {
			throw new Error(
				t('No user available for project import. Please log in first.'),
			);
		}

		for (const projectData of projects) {
			const existingProject = await authService.getProjectById(
				projectData.id,
				targetUser.id,
			);

			if (!existingProject) {
				await this.createProjectDirectly(projectData, targetUser.id);

				moduleLog.info(
					`Imported project: ${projectData.name} for user: ${targetUser.username}`,
				);
			} else {
				if (
					projectData.exportedAt &&
					projectData.exportedAt > existingProject.updatedAt
				) {
					await authService.updateProject({
						...existingProject,
						name: projectData.name,
						description: projectData.description,
						tags: projectData.tags,
						isFavorite: projectData.isFavorite,
					});

					moduleLog.info(`Updated existing project: ${projectData.name}`);
				}
			}
		}
	}

	private async createProjectDirectly(
		projectData: any,
		ownerId: string,
	): Promise<void> {
		const authDb =
			(await authService.db) ||
			(await authService.initialize().then(() => authService.db));

		if (!authDb) {
			throw new Error(t('Could not access auth database'));
		}

		const now = Date.now();
		const newProject = {
			id: projectData.id,
			name: projectData.name,
			description: projectData.description,
			docUrl: projectData.docUrl,
			createdAt: projectData.createdAt,
			updatedAt: now,
			ownerId: ownerId,
			tags: projectData.tags,
			isFavorite: projectData.isFavorite,
		};

		await authDb.put('projects', newProject);

		moduleLog.info(
			`Created project directly: ${projectData.name} with docUrl: ${projectData.docUrl}`,
		);
	}
}

export const accountExportService = new AccountExportService();
