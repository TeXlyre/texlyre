// src/components/project/ProjectExportModal.tsx
import type React from 'react';
import { useState } from 'react';

import { t } from '@/i18n';
import { useProjectRemoteServices } from '../../hooks/useProjectRemoteServices';
import {
	type ExportOptions,
	accountExportService,
} from '../../services/AccountExportService';
import { typesetterRegistryService } from '../../services/TypesetterRegistryService';
import type { Project } from '../../types/projects';
import { formatDate } from '../../utils/dateUtils';
import { getRemoteServiceKey } from '../../utils/projectToolConfigUtils';
import {
	ExportIcon,
	FileIcon,
	FileTextIcon,
	ZipFileIcon,
} from '../common/Icons';
import Modal from '../common/Modal';

interface ProjectExportModalProps {
	isOpen: boolean;
	onClose: () => void;
	selectedProjects: Project[];
}

const ProjectExportModal: React.FC<ProjectExportModalProps> = ({
	isOpen,
	onClose,
	selectedProjects,
}) => {
	const [exportFormat, setExportFormat] = useState<'texlyre' | 'files-only'>(
		'texlyre',
	);
	const [includeDocuments, setIncludeDocuments] = useState(true);
	const [includeFiles, setIncludeFiles] = useState(true);
	const [includeTemporaryFiles, setIncludeTemporaryFiles] = useState(false);
	const [includeRemoteServices, setIncludeRemoteServices] = useState(false);
	const [selectedServices, setSelectedServices] = useState<Set<string>>(
		new Set(),
	);
	const { services } = useProjectRemoteServices();
	const groups = [
		{ kind: 'typesetter', label: t('Remote Typesetter') },
		{ kind: 'lsp', label: t('Language Servers') },
		{ kind: 'agent', label: t('Agents') },
		{ kind: 'storage', label: t('Storage') },
	] as const;
	const assignedCompilerIds = new Set(
		selectedProjects.map(
			(project) =>
				project.compilerId ??
				typesetterRegistryService.resolve(project.type)?.id,
		),
	);
	const selectedCount = services.filter((service) =>
		selectedServices.has(getRemoteServiceKey(service)),
	).length;
	const toggleServices = (keys: string[], checked: boolean) => {
		setSelectedServices((previous) => {
			const next = new Set(previous);
			for (const key of keys) {
				if (checked) next.add(key);
				else next.delete(key);
			}
			return next;
		});
	};
	const [isExporting, setIsExporting] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const handleExport = async () => {
		if (selectedProjects.length === 0) return;

		setIsExporting(true);
		setError(null);

		try {
			const options: ExportOptions = {
				includeAccount: false,
				includeDocuments: exportFormat === 'texlyre' ? includeDocuments : false,
				includeFiles,
				includeTemporaryFiles,
				remoteServices:
					exportFormat === 'texlyre' && includeRemoteServices
						? services.filter((service) =>
								selectedServices.has(getRemoteServiceKey(service)),
							)
						: undefined,
				format: exportFormat,
				projectIds: selectedProjects.map((p) => p.id),
			};

			await accountExportService.exportProjects(
				selectedProjects.map((p) => p.id),
				options,
			);

			setIncludeRemoteServices(false);
			setSelectedServices(new Set());
			onClose();
		} catch (error) {
			setError(error instanceof Error ? error.message : t('Export failed'));
		} finally {
			setIsExporting(false);
		}
	};

	const handleClose = () => {
		setIncludeRemoteServices(false);
		setSelectedServices(new Set());
		setError(null);
		setIsExporting(false);
		onClose();
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={handleClose}
			title={t('Export Projects')}
			icon={ZipFileIcon}
			size='medium'
		>
			<div className='ui-stack' data-gap='md'>
				{error && (
					<div className='ui-message' data-tone='error'>
						{error}
					</div>
				)}

				<div className='ui-message' data-tone='info'>
					<p>
						{t('Export {count} project in your preferred format.', {
							count: selectedProjects.length,
						})}
					</p>
				</div>

				<div
					className='ui-list'
					data-role='project-summary'
					data-scroll='short'
				>
					{selectedProjects.map((project) => (
						<div
							key={project.id}
							className='ui-list-item'
							data-appearance='flat'
							data-padding='sm'
						>
							<strong>{project.name}</strong>
							<div className='ui-note'>
								{project.description || t('No description')}
							</div>
							<div className='ui-meta'>
								{t('Last Modified: {lastModified}', {
									lastModified: formatDate(project.updatedAt),
								})}
							</div>
						</div>
					))}
				</div>

				<section className='ui-stack' data-gap='sm'>
					<h3 className='ui-section-title'>{t('Export Format')}</h3>

					<div className='ui-stack' data-gap='sm'>
						<label
							className='ui-choice-card'
							data-direction='row'
							data-selected={exportFormat === 'texlyre' ? 'true' : undefined}
						>
							<input
								type='radio'
								name='exportFormat'
								value='texlyre'
								checked={exportFormat === 'texlyre'}
								onChange={() => setExportFormat('texlyre')}
							/>
							<FileTextIcon />
							<div className='ui-stack' data-gap='xs'>
								<strong>{t('TeXlyre Format')}</strong>
								<p className='ui-note'>
									{t(
										'Complete project export including documents, collaboration data, and files. Can be imported back into TeXlyre.',
									)}
								</p>
							</div>
						</label>

						<label
							className='ui-choice-card'
							data-direction='row'
							data-selected={exportFormat === 'files-only' ? 'true' : undefined}
						>
							<input
								type='radio'
								name='exportFormat'
								value='files-only'
								checked={exportFormat === 'files-only'}
								onChange={() => setExportFormat('files-only')}
							/>
							<FileIcon />
							<div className='ui-stack' data-gap='xs'>
								<strong>{t('Files Only')}</strong>
								<p className='ui-note'>
									{t(
										'Export only the files from your projects in a simple folder structure. Compatible with any application.',
									)}
								</p>
							</div>
						</label>
					</div>
				</section>

				<div className='ui-stack' data-gap='sm'>
					{exportFormat === 'texlyre' && (
						<>
							<label className='checkbox-control'>
								<input
									type='checkbox'
									checked={includeDocuments}
									onChange={(e) => setIncludeDocuments(e.target.checked)}
									disabled={isExporting}
								/>
								<span>{t('Include documents and collaboration data')}</span>
							</label>
							<label className='checkbox-control'>
								<input
									type='checkbox'
									checked={includeFiles}
									onChange={(e) => setIncludeFiles(e.target.checked)}
									disabled={isExporting}
								/>
								<span>{t('Include project files')}</span>
							</label>
						</>
					)}

					<label className='checkbox-control'>
						<input
							type='checkbox'
							checked={includeTemporaryFiles}
							onChange={(e) => setIncludeTemporaryFiles(e.target.checked)}
							disabled={isExporting}
						/>
						<span>{t('Include cache and temporary files')}</span>
					</label>
					{exportFormat === 'texlyre' && services.length > 0 && (
						<>
							<label className='checkbox-control'>
								<input
									type='checkbox'
									checked={includeRemoteServices}
									disabled={isExporting}
									onChange={(e) => {
										setIncludeRemoteServices(e.target.checked);
										if (e.target.checked) {
											setSelectedServices(
												new Set(
													services
														.filter(
															(service) =>
																service.kind === 'typesetter' &&
																!service.origin &&
																service.config.enabled &&
																assignedCompilerIds.has(service.config.id),
														)
														.map(getRemoteServiceKey),
												),
											);
										}
									}}
								/>
								<span>{t('Include remote service configurations')}</span>
							</label>
							{includeRemoteServices && (
								<div className='ui-stack' data-gap='sm'>
									<div className='ui-actions' data-align='end'>
										<span className='ui-note'>
											{t('{selected} of {total} selected', {
												selected: selectedCount,
												total: services.length,
											})}
										</span>
										<button
											type='button'
											className='button secondary'
											disabled={isExporting}
											onClick={() =>
												setSelectedServices(
													new Set(services.map(getRemoteServiceKey)),
												)
											}
										>
											{t('Select all')}
										</button>
										<button
											type='button'
											className='button secondary'
											disabled={isExporting}
											onClick={() => setSelectedServices(new Set())}
										>
											{t('Clear selection')}
										</button>
									</div>
									<div className='ui-list' data-scroll='medium'>
										{groups.map(({ kind, label }) => {
											const entries = services.filter(
												(service) => service.kind === kind,
											);
											if (!entries.length) return null;
											const keys = entries.map(getRemoteServiceKey);
											const all = keys.every((key) =>
												selectedServices.has(key),
											);
											const count = keys.filter((key) =>
												selectedServices.has(key),
											).length;
											return (
												<div
													key={kind}
													className='ui-list-item'
													data-direction='column'
													data-gap='sm'
													data-padding='sm'
												>
													<label className='checkbox-control'>
														<input
															type='checkbox'
															checked={all}
															disabled={isExporting}
															ref={(input) => {
																if (input)
																	input.indeterminate = count > 0 && !all;
															}}
															onChange={(e) =>
																toggleServices(keys, e.target.checked)
															}
														/>
														<strong>
															{label} ({count}/{entries.length})
														</strong>
													</label>
													{entries.map((service) => (
														<label
															key={getRemoteServiceKey(service)}
															className='checkbox-control'
														>
															<input
																type='checkbox'
																checked={selectedServices.has(
																	getRemoteServiceKey(service),
																)}
																disabled={isExporting}
																onChange={(e) =>
																	toggleServices(
																		[getRemoteServiceKey(service)],
																		e.target.checked,
																	)
																}
															/>
															<span>
																{service.config.name}
																{service.origin && (
																	<span className='ui-note'>
																		· {t('Shared by')}{' '}
																		{service.origin.ownerName}
																	</span>
																)}
																{kind === 'typesetter' &&
																	assignedCompilerIds.has(
																		service.config.id,
																	) && (
																		<span className='ui-note'>
																			{' '}
																			· {t('Project compiler')}
																		</span>
																	)}
																{!service.config.enabled && (
																	<span className='ui-note'>
																		{' '}
																		· {t('Disabled')}
																	</span>
																)}
															</span>
														</label>
													))}
												</div>
											);
										})}
									</div>
									<p className='ui-note'>
										{t(
											'Only selected configurations are exported. Stored projects include their project-specific storage key. Anyone with the archive can access that shared storage. Private client and session options are excluded.',
										)}
									</p>
								</div>
							)}
						</>
					)}
				</div>

				{exportFormat === 'files-only' && selectedProjects.length > 1 && (
					<div className='ui-message' data-tone='warning'>
						{t(
							'Files will be organized by project name in separate folders. Documents are not included in files-only export.',
						)}
					</div>
				)}
			</div>

			<div
				className='ui-actions'
				data-variant='modal'
				data-align='end'
				data-cross='stretch'
			>
				<button
					type='button'
					className='button secondary'
					onClick={handleClose}
					disabled={isExporting}
				>
					{t('Cancel')}
				</button>
				<button
					type='button'
					className='button primary'
					onClick={handleExport}
					disabled={isExporting || (!includeDocuments && !includeFiles)}
				>
					{isExporting ? (
						t('Exporting...')
					) : (
						<>
							<ExportIcon />
							{t('Export {count} Project', { count: selectedProjects.length })}
						</>
					)}
				</button>
			</div>
		</Modal>
	);
};

export default ProjectExportModal;
