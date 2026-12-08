// src/components/collab/CollabStatusIndicator.tsx
import type React from 'react';
import { useEffect, useRef, useState } from 'react';

import { t } from '@/i18n';
import { createNamedLogger } from '@/logging';
import { useCollab } from '../../hooks/useCollab';
import { usePeerFileSync } from '../../hooks/usePeerFileSync';
import { useOffline } from '../../hooks/useOffline';
import { useSharedTools } from '../../hooks/useSharedTools';
import { collabService } from '../../services/CollabService';
import {
	ChevronDownIcon,
	FileIcon,
	OfflineIcon,
	ShareIcon,
	SyncIcon,
	UsersIcon,
} from '../common/Icons';
import PositionedDropdown from '../common/PositionedDropdown';
import CollabModal from './CollabModal';
import FileSyncModal from './FileSyncModal';
import SharedToolsModal from './SharedToolsModal';

const moduleLog = createNamedLogger('CollabStatusIndicator');

interface CollabStatusIndicatorProps {
	className?: string;
	docUrl: string;
}

const CollabStatusIndicatorContent: React.FC<CollabStatusIndicatorProps> = ({
	className = '',
	docUrl,
}) => {
	const { isConnected: isCollabConnected } = useCollab();
	const { isOfflineMode, isCollabOfflineMode } = useOffline();
	const { isEnabled: isFileSyncEnabled, isSyncing: isFileSyncing } =
		usePeerFileSync();
	const sharedTools = useSharedTools();
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);
	const [showCollabModal, setShowCollabModal] = useState(false);
	const [showFileSyncModal, setShowFileSyncModal] = useState(false);
	const [showSharedToolsModal, setShowSharedToolsModal] = useState(false);
	const [isSyncing, setIsSyncing] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	const showOffline = isCollabOfflineMode || !isCollabConnected;
	const toolsAvailable = sharedTools.offers.length > 0;

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			const target = event.target as Node;

			if (dropdownRef.current && !dropdownRef.current.contains(target)) {
				const portaledDropdown = document.querySelector('.collab-dropdown');
				if (portaledDropdown && portaledDropdown.contains(target)) return;
				setIsDropdownOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const mainStatus = {
		connected: isCollabConnected && !isCollabOfflineMode,
		syncing: isFileSyncing || isSyncing,
	};

	const getStatusText = () => {
		if (isOfflineMode) return t('Working offline - collaboration disabled');
		if (isCollabOfflineMode) return t('Collaboration offline');
		if (mainStatus.syncing) return t('Syncing...');
		return t('Collaboration active');
	};

	const handleSyncAll = async () => {
		if (isSyncing) return;

		setIsSyncing(true);
		try {
			const projectId = docUrl.startsWith('yjs:') ? docUrl.slice(4) : docUrl;
			await collabService.syncAllDocuments(projectId, (_current, _total) => {});
		} catch (error) {
			moduleLog.error('Error syncing documents:', error);
		} finally {
			setIsSyncing(false);
		}
	};

	const handleMainButtonClick = () => {
		if (showOffline || !isFileSyncEnabled) {
			setShowCollabModal(true);
		} else {
			setIsDropdownOpen(!isDropdownOpen);
		}
	};

	const getServiceStatusIndicator = (serviceType: string) => {
		if (serviceType === 'collab') {
			return isCollabConnected && !isCollabOfflineMode ? '🟢' : '⚫';
		}
		if (serviceType === 'filesync') {
			return isFileSyncEnabled && !isCollabOfflineMode ? '🟢' : '⚫';
		}
		return '';
	};

	if (isOfflineMode && !toolsAvailable) return null;

	return (
		<>
			<div
				className='collab-status-dropdown-container ui-menu-anchor'
				data-role='status-menu'
				ref={dropdownRef}
			>
				<div
					className='ui-button-group ui-split-button collab-button-group'
					data-role='status'
					data-variant='joined'
					data-size='control'
					data-tone={mainStatus.connected && !showOffline ? 'success' : 'muted'}
				>
					<button
						type='button'
						className={`ui-split-main ${className}`}
						onClick={handleMainButtonClick}
						title={
							isFileSyncEnabled && isCollabConnected && !isCollabOfflineMode
								? t('Collaboration Options')
								: getStatusText()
						}
					>
						<div
							className='ui-status-dot'
							data-tone={
								showOffline
									? 'muted'
									: mainStatus.syncing
										? 'warning'
										: 'success'
							}
							data-state={mainStatus.syncing ? 'syncing' : undefined}
						/>
						{showOffline ? <OfflineIcon /> : <UsersIcon />}
						<span className='ui-status-label'>
							{showOffline ? t('Offline') : t('Collab')}
						</span>
					</button>

					<button
						type='button'
						className='ui-split-toggle'
						onClick={(event) => {
							event.stopPropagation();
							setIsDropdownOpen(!isDropdownOpen);
						}}
						title={t('Collaboration Options')}
						disabled={showOffline && !toolsAvailable}
					>
						<ChevronDownIcon />
					</button>
				</div>

				<PositionedDropdown
					isOpen={isDropdownOpen && (!showOffline || toolsAvailable)}
					triggerElement={
						dropdownRef.current?.querySelector(
							'.collab-button-group',
						) as HTMLElement
					}
					className='collab-dropdown'
				>
					<div
						className='ui-menu-item'
						data-density='compact'
						onClick={() => {
							setShowCollabModal(true);
							setIsDropdownOpen(false);
						}}
					>
						<span className='ui-menu-indicator'>
							{getServiceStatusIndicator('collab')}
						</span>
						<SyncIcon />
						{t('Real-time')}
					</div>

					<div
						className='ui-menu-item'
						data-density='compact'
						onClick={() => {
							if (isCollabConnected && !isCollabOfflineMode) {
								setShowFileSyncModal(true);
							}
							setIsDropdownOpen(false);
						}}
						aria-disabled={!isCollabConnected || isCollabOfflineMode}
					>
						<span className='ui-menu-indicator'>
							{getServiceStatusIndicator('filesync')}
						</span>
						<FileIcon />
						{t('Files')}
					</div>

					<div
						className='ui-menu-item'
						data-density='compact'
						onClick={() => {
							setShowSharedToolsModal(true);
							setIsDropdownOpen(false);
						}}
					>
						<span className='ui-menu-indicator' />
						<ShareIcon />
						{t('Tools')}
						{sharedTools.pendingCount > 0 && (
							<span className='ui-menu-meta'>
								{sharedTools.pendingCount} {t('new')}
							</span>
						)}
					</div>
				</PositionedDropdown>
			</div>

			<CollabModal
				isOpen={showCollabModal}
				onClose={() => setShowCollabModal(false)}
				isConnected={isCollabConnected && !isCollabOfflineMode}
				isSyncing={isSyncing}
				onSyncAll={handleSyncAll}
				docUrl={docUrl}
			/>

			<FileSyncModal
				isOpen={showFileSyncModal}
				onClose={() => setShowFileSyncModal(false)}
			/>

			<SharedToolsModal
				isOpen={showSharedToolsModal}
				onClose={() => setShowSharedToolsModal(false)}
				offers={sharedTools.offers}
				sharedByMe={sharedTools.sharedByMe}
				projectShareEnabled={sharedTools.projectShareEnabled}
				onProjectShareChange={sharedTools.setProjectShareEnabled}
				storageShareAvailable={sharedTools.storageShareAvailable}
				storageShareEnabled={sharedTools.storageShareEnabled}
				storageShareable={sharedTools.storageShareable}
				storageShareMessage={sharedTools.storageShareMessage}
				onStorageShareChange={sharedTools.setStorageShareEnabled}
				onAccept={sharedTools.accept}
				onIgnore={sharedTools.ignore}
				agents={sharedTools.projectAgents}
				onAgentShareChange={sharedTools.setAgentShared}
			/>
		</>
	);
};

const CollabStatusIndicator = CollabStatusIndicatorContent;

export default CollabStatusIndicator;
