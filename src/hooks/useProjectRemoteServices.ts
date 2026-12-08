// src/hooks/useProjectRemoteServices.ts
import { t } from '@/i18n';
import {
	ACP_CONFIGS_SETTING,
	ACP_DISABLED_CONFIGS_SETTING,
} from '../contexts/ACPConfigContext';
import {
	LSP_CONFIGS_SETTING,
	LSP_DISABLED_CONFIGS_SETTING,
} from '../contexts/LSPConfigContext';
import {
	STORAGE_CONFIGS_SETTING,
	STORAGE_DISABLED_CONFIGS_SETTING,
} from '../contexts/StorageConfigContext';
import {
	TYPESETTER_CONFIGS_SETTING,
	TYPESETTER_DISABLED_CONFIGS_SETTING,
} from '../contexts/TypesetterConfigContext';
import { storageSyncService } from '../services/StorageSyncService';
import type { ObservedSharedTool, SharedToolKind } from '../types/sharedTools';
import type { ToolConfigBlock } from '../types/toolConfig';
import {
	normalizePortableRemoteService,
	remoteServiceConfigNormalizers,
	type ProjectRemoteService,
} from '../utils/projectToolConfigUtils';
import { fromBase64Url } from '../utils/fileUtils';
import {
	buildSharedToolAdvertisement,
	localSharedToolKey,
	sharedToolIdentity,
} from '../utils/sharedToolsUtils';
import { parseStoredList } from '../utils/toolConfigUtils';
import { useAuth } from './useAuth';
import { useChelys } from './useChelys';
import { useSecrets } from './useSecrets';
import { useSettings } from './useSettings';
import { useSharedToolPreferences } from './useSharedToolPreferences';

const groups = [
	{
		kind: 'typesetter',
		active: TYPESETTER_CONFIGS_SETTING,
		disabled: TYPESETTER_DISABLED_CONFIGS_SETTING,
	},
	{
		kind: 'lsp',
		active: LSP_CONFIGS_SETTING,
		disabled: LSP_DISABLED_CONFIGS_SETTING,
	},
	{
		kind: 'agent',
		active: ACP_CONFIGS_SETTING,
		disabled: ACP_DISABLED_CONFIGS_SETTING,
	},
	{
		kind: 'storage',
		active: STORAGE_CONFIGS_SETTING,
		disabled: STORAGE_DISABLED_CONFIGS_SETTING,
	},
] as const;

export function useProjectRemoteServices() {
	const { getSetting } = useSettings();
	const { user } = useAuth();
	const { preferences, setProjectOffers } = useSharedToolPreferences();
	const { storageUnlocked, unlockStorage } = useChelys();
	const { promptForPassword } = useSecrets();
	const getOrigin = (kind: SharedToolKind, id: string) =>
		preferences.origins[localSharedToolKey(kind, id)];
	const readStoredConfigs = (
		kind: SharedToolKind,
		id: string,
	): ToolConfigBlock[] =>
		parseStoredList(getSetting(id)?.value).flatMap((value) => {
			const config = remoteServiceConfigNormalizers[kind](value);
			return config ? [config] : [];
		});

	const services = groups.flatMap(({ kind, active, disabled }) => {
		const configs = new Map(
			[
				...readStoredConfigs(kind, active),
				...readStoredConfigs(kind, disabled),
			].map((config) => [config.id, config]),
		);
		return [...configs.values()]
			.filter((config) => normalizePortableRemoteService(kind, config))
			.map((config) => ({
				kind,
				config,
				origin: getOrigin(kind, config.id),
			}));
	});

	const importRemoteServices = async (
		incoming: ProjectRemoteService[],
		projects: ReadonlyMap<string, string>,
	): Promise<void> => {
		if (!user) return;
		let unlocked = storageUnlocked;
		for (const [sourceId, projectId] of projects) {
			const projectKey = `yjs:${projectId}`;
			const offers: ObservedSharedTool[] = [];
			for (const service of incoming) {
				const attachment = service.storageAttachments?.find(
					(entry) => entry.projectId === sourceId && sourceId === projectId,
				);
				if (
					service.kind === 'storage' &&
					service.storageAttachments?.length &&
					!attachment
				)
					continue;
				const origin = service.origin ?? {
					ownerId: `project:${sourceId}`,
					ownerName: t('Project'),
					toolId: service.config.transportId ?? service.config.id,
				};
				const storage = attachment && {
					storageProjectId: attachment.storageProjectId,
					baseRevision: attachment.baseRevision,
				};
				const advertisement = buildSharedToolAdvertisement(
					service.kind,
					service.config,
					{ id: origin.ownerId, name: origin.ownerName },
					origin,
					storage,
				);
				if (attachment) {
					if (!unlocked) {
						const password = await promptForPassword(
							t('Enter your TeXlyre password to unlock encrypted storage:'),
						);
						if (!password)
							throw new Error(t('Storage credentials are not unlocked'));
						await unlockStorage(password);
						unlocked = true;
					}
					await storageSyncService.storeProjectOfferKey(
						user.id,
						projectId,
						sharedToolIdentity(
							'storage',
							origin.ownerId,
							origin.toolId,
							attachment.storageProjectId,
						),
						fromBase64Url(attachment.projectKey),
					);
				}
				offers.push({
					...advertisement,
					advertiserId: projectKey,
					advertiserName: 'Project',
				});
			}
			setProjectOffers(projectKey, offers);
		}
	};
	return { services, importRemoteServices };
}
