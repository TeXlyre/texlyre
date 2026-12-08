// src/contexts/SharedToolPreferencesContext.tsx
import type React from 'react';
import {
	createContext,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	type ReactNode,
} from 'react';

import { useSettings } from '../hooks/useSettings';
import { useStorageConfig } from '../hooks/useStorageConfig';
import type {
	ObservedSharedTool,
	SharedToolAdvertisement,
	SharedToolDecision,
	SharedToolKind,
	SharedToolOrigin,
	SharedToolPreferences,
} from '../types/sharedTools';
import {
	SHARED_TOOL_PREFERENCES_SETTING,
	localSharedToolKey,
	normalizeSharedToolPreferences,
	projectAgentKey,
	sharedToolIdentity,
} from '../utils/sharedToolsUtils';

interface SharedToolPreferencesContextType {
	preferences: SharedToolPreferences;
	isSharedWithAll: (kind: SharedToolKind, id: string) => boolean;
	setSharedWithAll: (
		kind: SharedToolKind,
		id: string,
		enabled: boolean,
	) => void;
	isShareProjectTools: (projectKey: string) => boolean;
	setShareProjectTools: (projectKey: string, enabled: boolean) => void;
	isAgentSharedInProject: (projectKey: string, agentId: string) => boolean;
	setAgentSharedInProject: (
		projectKey: string,
		agentId: string,
		enabled: boolean,
	) => void;
	getOrigin: (kind: SharedToolKind, id: string) => SharedToolOrigin | undefined;
	getDecision: (identity: string) => SharedToolDecision | undefined;
	recordAccepted: (
		kind: SharedToolKind,
		advertisement: SharedToolAdvertisement,
		localId: string,
		imported: boolean,
	) => void;
	recordIgnored: (identity: string, revision: string) => void;
	setProjectOffers: (projectKey: string, offers: ObservedSharedTool[]) => void;
	detachLocalTool: (kind: SharedToolKind, id: string) => void;
}

export const SharedToolPreferencesContext =
	createContext<SharedToolPreferencesContextType | null>(null);

interface SharedToolPreferencesProviderProps {
	children: ReactNode;
}

export const SharedToolPreferencesProvider: React.FC<
	SharedToolPreferencesProviderProps
> = ({ children }) => {
	const { getSetting, updateSetting } = useSettings();
	const storages = useStorageConfig();
	const settingValue = getSetting(SHARED_TOOL_PREFERENCES_SETTING)?.value;
	const preferences = useMemo(
		() => normalizeSharedToolPreferences(settingValue),
		[settingValue],
	);

	// Repair aliases saved by the previous patch without disturbing personal recipes.
	useEffect(() => {
		for (const config of [...storages.configs, ...storages.disabledConfigs]) {
			const remoteId =
				preferences.origins[localSharedToolKey('storage', config.id)]?.toolId;
			if (
				remoteId &&
				remoteId !== config.id &&
				config.transportId !== remoteId
			) {
				storages.updateConfig(config.id, { transportId: remoteId });
			}
		}
	}, [
		preferences.origins,
		storages.configs,
		storages.disabledConfigs,
		storages.updateConfig,
	]);

	const latestPreferences = useRef(preferences);
	useEffect(() => {
		latestPreferences.current = preferences;
	}, [preferences]);

	const commit = useCallback(
		(update: (current: SharedToolPreferences) => SharedToolPreferences) => {
			const next = update(latestPreferences.current);
			latestPreferences.current = next;
			updateSetting(SHARED_TOOL_PREFERENCES_SETTING, next);
		},
		[updateSetting],
	);

	const setProjectOffers = useCallback(
		(projectKey: string, offers: ObservedSharedTool[]) => {
			commit((current) => ({
				...current,
				projectOffers: { ...current.projectOffers, [projectKey]: offers },
			}));
		},
		[commit],
	);

	const setSharedWithAll = useCallback(
		(kind: SharedToolKind, id: string, enabled: boolean) => {
			if (kind === 'storage') return;
			commit((current) => {
				const key = localSharedToolKey(kind, id);
				const shareWithAll = { ...current.shareWithAll };
				if (enabled) shareWithAll[key] = true;
				else delete shareWithAll[key];
				return { ...current, shareWithAll };
			});
		},
		[commit],
	);

	const setShareProjectTools = useCallback(
		(projectKey: string, enabled: boolean) => {
			commit((current) => {
				const shareProjectTools = { ...current.shareProjectTools };
				if (enabled) shareProjectTools[projectKey] = true;
				else delete shareProjectTools[projectKey];
				return { ...current, shareProjectTools };
			});
		},
		[commit],
	);

	const setAgentSharedInProject = useCallback(
		(projectKey: string, agentId: string, enabled: boolean) => {
			commit((current) => {
				const key = projectAgentKey(projectKey, agentId);
				const shareProjectAgents = { ...current.shareProjectAgents };
				if (enabled) shareProjectAgents[key] = true;
				else delete shareProjectAgents[key];
				return { ...current, shareProjectAgents };
			});
		},
		[commit],
	);

	const recordAccepted = useCallback(
		(
			kind: SharedToolKind,
			advertisement: SharedToolAdvertisement,
			localId: string,
			imported: boolean,
		) => {
			commit((current) => {
				const identity = sharedToolIdentity(
					kind,
					advertisement.ownerId,
					advertisement.toolId,
					advertisement.storage?.storageProjectId,
				);
				const decisions = {
					...current.decisions,
					[identity]: {
						decision: 'accepted' as const,
						revision: advertisement.revision,
						localId,
						imported,
					},
				};
				const origins = { ...current.origins };
				if (imported) {
					origins[localSharedToolKey(kind, localId)] = {
						ownerId: advertisement.ownerId,
						ownerName: advertisement.ownerName,
						toolId: advertisement.toolId,
					};
				}
				return { ...current, decisions, origins };
			});
		},
		[commit],
	);

	const recordIgnored = useCallback(
		(identity: string, revision: string) => {
			commit((current) => {
				const previous = current.decisions[identity];
				const shareWithAll = { ...current.shareWithAll };
				const origins = { ...current.origins };

				if (previous?.imported && previous.localId) {
					for (const kind of ['typesetter', 'lsp', 'storage'] as const) {
						const key = localSharedToolKey(kind, previous.localId);
						const origin = origins[key];
						if (
							origin &&
							sharedToolIdentity(kind, origin.ownerId, origin.toolId) ===
								identity
						) {
							delete origins[key];
							delete shareWithAll[key];
						}
					}
				}

				return {
					...current,
					shareWithAll,
					origins,
					decisions: {
						...current.decisions,
						[identity]: { decision: 'ignored', revision },
					},
				};
			});
		},
		[commit],
	);

	const detachLocalTool = useCallback(
		(kind: SharedToolKind, id: string) => {
			commit((current) => {
				const key = localSharedToolKey(kind, id);
				const origin = current.origins[key];
				const shareWithAll = { ...current.shareWithAll };
				const origins = { ...current.origins };
				const decisions = { ...current.decisions };
				delete shareWithAll[key];
				delete origins[key];

				if (origin) {
					const identity = sharedToolIdentity(
						kind,
						origin.ownerId,
						origin.toolId,
					);
					if (kind === 'storage') {
						for (const [decisionKey, previous] of Object.entries(decisions)) {
							if (
								decisionKey.startsWith(`${identity}:`) &&
								previous.decision === 'accepted' &&
								previous.localId === id
							) {
								decisions[decisionKey] = {
									decision: 'ignored',
									revision: previous.revision,
								};
							}
						}
					} else {
						const previous = decisions[identity];
						if (previous) {
							decisions[identity] = {
								decision: 'ignored',
								revision: previous.revision,
							};
						}
					}
				}

				return { ...current, shareWithAll, origins, decisions };
			});
		},
		[commit],
	);

	const value = useMemo<SharedToolPreferencesContextType>(
		() => ({
			preferences,
			isSharedWithAll: (kind, id) =>
				kind !== 'storage' &&
				preferences.shareWithAll[localSharedToolKey(kind, id)] === true,
			setSharedWithAll,
			isShareProjectTools: (projectKey) =>
				preferences.shareProjectTools[projectKey] === true,
			setShareProjectTools,
			isAgentSharedInProject: (projectKey, agentId) =>
				preferences.shareProjectAgents[projectAgentKey(projectKey, agentId)] ===
				true,
			setAgentSharedInProject,
			getOrigin: (kind, id) =>
				preferences.origins[localSharedToolKey(kind, id)],
			getDecision: (identity) => preferences.decisions[identity],
			recordAccepted,
			recordIgnored,
			setProjectOffers,
			detachLocalTool,
		}),
		[
			preferences,
			setSharedWithAll,
			setShareProjectTools,
			setAgentSharedInProject,
			recordAccepted,
			recordIgnored,
			setProjectOffers,
			detachLocalTool,
		],
	);

	return (
		<SharedToolPreferencesContext.Provider value={value}>
			{children}
		</SharedToolPreferencesContext.Provider>
	);
};
