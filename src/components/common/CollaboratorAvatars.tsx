// src/components/common/CollaboratorAvatars.tsx
import type React from 'react';
import { useContext, useEffect, useRef, useState } from 'react';
import type { Awareness } from 'y-protocols/awareness';

import { t } from '@/i18n';
import { readPeerState } from '@chelys/peer/SessionContract';
import { CollabContext } from '../../contexts/CollabContext';
import { chelysAccountSyncService } from '../../services/ChelysAccountSyncService';
import { ChelysIcon, MailIcon } from './Icons';
import Popover from './Popover';

interface CollaboratorUser {
	id?: string;
	username: string;
	name?: string;
	email?: string;
	color?: string;
	colorLight?: string;
}

interface CollaboratorState {
	key: string;
	user: CollaboratorUser;
	isLocal: boolean;
	peerKind?: 'chelys' | 'texlyre';
	account?: boolean;
}

interface CollaboratorAvatarsProps {
	awareness?: Awareness;
	accountUserId?: string;
	maxVisible?: number;
	excludeLocal?: boolean;
}

const CollaboratorAvatars: React.FC<CollaboratorAvatarsProps> = ({
	awareness,
	accountUserId,
	maxVisible = 4,
	excludeLocal = false,
}) => {
	const projectAwareness = useContext(CollabContext)?.provider?.awareness;
	const profileAwareness =
		awareness && projectAwareness !== awareness ? projectAwareness : undefined;
	const [collaborators, setCollaborators] = useState<CollaboratorState[]>([]);
	const [expanded, setExpanded] = useState(false);
	const rowRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		let accountAwareness: Awareness | undefined;
		const update = () => {
			const result: CollaboratorState[] = [];
			accountAwareness?.getStates().forEach((state, clientId) => {
				if (clientId === accountAwareness?.clientID) return;
				const peer = readPeerState(state);
				if (peer?.kind !== 'chelys') return;
				result.push({
					key: `account:${clientId}`,
					user: {
						...state.user,
						id: peer.userId,
						username: peer.username || 'Chelys',
					},
					isLocal: false,
					peerKind: 'chelys',
					account: true,
				});
			});

			const projectProfiles = new Map<string, CollaboratorUser>();
			profileAwareness?.getStates().forEach((state) => {
				if (
					(state.peerKind ?? state.accountPeer?.kind) === 'texlyre' &&
					state.user?.id
				) {
					projectProfiles.set(state.user.id, state.user);
				}
			});

			awareness?.getStates().forEach((state, clientId) => {
				if (!state.user) return;
				const isLocal = clientId === awareness?.clientID;
				if (excludeLocal && isLocal) return;
				const kind = state.peerKind ?? state.accountPeer?.kind;
				if (
					kind === 'chelys' &&
					state.user.id &&
					result.some((peer) => peer.account && peer.user.id === state.user.id)
				) {
					return;
				}
				const user = state.user as CollaboratorUser;
				const profile =
					kind === 'texlyre' && user.id
						? projectProfiles.get(user.id)
						: undefined;
				result.push({
					key: `project:${clientId}`,
					user: profile ? { ...user, email: profile.email } : user,
					isLocal,
					peerKind: kind === 'chelys' || kind === 'texlyre' ? kind : undefined,
				});
			});

			result.sort((a, b) => {
				if (a.account !== b.account) return a.account ? -1 : 1;
				if (a.isLocal !== b.isLocal) return a.isLocal ? -1 : 1;
				return (a.user.username || '').localeCompare(b.user.username || '');
			});

			setCollaborators(result);
		};

		awareness?.on('change', update);
		profileAwareness?.on('change', update);
		const unsubscribe = accountUserId
			? chelysAccountSyncService.subscribe((connection) => {
					accountAwareness?.off('change', update);
					accountAwareness =
						connection?.userId === accountUserId
							? connection.awareness
							: undefined;
					accountAwareness?.on('change', update);
					update();
				})
			: undefined;
		if (!unsubscribe) update();

		return () => {
			unsubscribe?.();
			accountAwareness?.off('change', update);
			awareness?.off('change', update);
			profileAwareness?.off('change', update);
		};
	}, [awareness, accountUserId, excludeLocal, profileAwareness]);

	if (collaborators.length === 0) return null;

	const visible = collaborators.slice(0, maxVisible);
	const overflow = collaborators.length - maxVisible;

	const renderAvatarContent = (collab: CollaboratorState) =>
		collab.peerKind === 'chelys' ? (
			<ChelysIcon />
		) : (
			(collab.user.name || collab.user.username || '?').charAt(0).toUpperCase()
		);

	const getPeerKindLabel = (collab: CollaboratorState) =>
		collab.peerKind === 'chelys'
			? collab.account
				? `Chelys · ${t('Account')}`
				: 'Chelys'
			: collab.peerKind === 'texlyre'
				? 'TeXlyre'
				: t('Unknown');

	const renderTooltipContent = (collab: CollaboratorState) => (
		<div className='collab-avatar-tooltip'>
			<div className='collab-avatar-tooltip-name'>
				{collab.user.name || collab.user.username}
				{collab.isLocal && <span className='collab-avatar-you'>(You)</span>}
			</div>
			<span className='ui-note'>{getPeerKindLabel(collab)}</span>
		</div>
	);

	return (
		<div className='collab-avatars'>
			<div
				ref={rowRef}
				className='collab-avatars-row'
				onClick={(e) => {
					e.stopPropagation();
					setExpanded(!expanded);
				}}
			>
				{visible.map((collab) => (
					<div
						key={collab.key}
						className={`collab-avatar ${collab.isLocal ? 'local' : ''}`}
						data-peer-kind={collab.peerKind}
						style={
							{
								'--collab-color': collab.user.color,
								'--collab-color-light':
									collab.user.colorLight || collab.user.color,
							} as React.CSSProperties
						}
						title={
							(collab.user.name || collab.user.username) +
							(collab.isLocal ? ' (You)' : '') +
							` · ${getPeerKindLabel(collab)}`
						}
					>
						{renderAvatarContent(collab)}
					</div>
				))}
				{overflow > 0 && (
					<div className='collab-avatar collab-avatar-overflow'>
						+{overflow}
					</div>
				)}
			</div>

			<Popover
				anchor={rowRef}
				open={expanded}
				className='collab-avatars-panel'
				clampHeight
				onClose={() => setExpanded(false)}
			>
				{collaborators.map((collab) => (
					<div key={collab.key} className='collab-avatars-panel-item'>
						<div
							className='collab-avatar'
							data-peer-kind={collab.peerKind}
							style={
								{
									'--collab-color': collab.user.color,
									'--collab-color-light':
										collab.user.colorLight || collab.user.color,
								} as React.CSSProperties
							}
						>
							{renderAvatarContent(collab)}
						</div>
						{renderTooltipContent(collab)}
						{collab.peerKind === 'texlyre' &&
							typeof collab.user.email === 'string' &&
							/^\S+@\S+$/.test(collab.user.email) && (
								<a
									className='ui-icon-button collab-avatar-email'
									data-variant='subtle'
									data-size='xs'
									href={`mailto:${collab.user.email.replace(/[%?&#,;+]/g, encodeURIComponent)}`}
									target='_blank'
									rel='noopener noreferrer'
									aria-label={`${t('Email')}: ${collab.user.email}`}
									title={collab.user.email}
									onClick={(e) => e.stopPropagation()}
								>
									<MailIcon />
								</a>
							)}
					</div>
				))}
			</Popover>
		</div>
	);
};

export default CollaboratorAvatars;
