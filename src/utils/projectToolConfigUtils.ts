// src/utils/projectToolConfigUtils.ts
import type { TransportConfig } from '@chelys/types/transport';
import type { TypesetterServerConfig } from '../services/GenericTypesetterService';
import type {
	SharedStorageAttachment,
	SharedToolKind,
	SharedToolOrigin,
} from '../types/sharedTools';
import type { ToolConfigBlock } from '../types/toolConfig';
import { localSharedToolKey } from './sharedToolsUtils';
import {
	isRecord,
	normalizeAcpConfig,
	normalizeLspConfig,
	normalizeStorageConfig,
	normalizeTypesetterConfig,
	sanitizeToolIcon,
} from './toolConfigUtils';

export const PROJECT_REMOTE_SERVICES_PATH = 'remote-services.json';

interface ProjectStorageAttachment extends SharedStorageAttachment {
	projectId: string;
	projectKey: string;
}

export interface ProjectRemoteService {
	kind: SharedToolKind;
	config: ToolConfigBlock;
	origin?: SharedToolOrigin;
	storageAttachments?: ProjectStorageAttachment[];
}

export interface ProjectRemoteServices {
	version: 1;
	services: ProjectRemoteService[];
}

export const getRemoteServiceKey = ({
	kind,
	config,
}: ProjectRemoteService): string => localSharedToolKey(kind, config.id);

export const remoteServiceConfigNormalizers = {
	typesetter: normalizeTypesetterConfig,
	lsp: normalizeLspConfig,
	agent: normalizeAcpConfig,
	storage: normalizeStorageConfig,
};

function sanitizeRemoteServiceUrl(
	value: string | undefined,
): string | undefined {
	if (!value) return undefined;
	try {
		const url = new URL(value);
		if (!['ws:', 'wss:', 'http:', 'https:'].includes(url.protocol))
			return undefined;
		url.username = '';
		url.password = '';
		url.search = '';
		url.hash = '';
		return url.href;
	} catch {
		return undefined;
	}
}

function sanitizeRemoteServiceTransport(
	transport: TransportConfig,
): TransportConfig | null {
	const { type, contentLength } = transport;
	if (type === 'worker') return null;
	const framing = typeof contentLength === 'boolean' ? { contentLength } : {};
	if (type === 'websocket') {
		const url = sanitizeRemoteServiceUrl(transport.url);
		return { type, ...(url ? { url } : {}), ...framing };
	}
	const signaling = transport.signaling?.flatMap((server) => {
		const url = sanitizeRemoteServiceUrl(server);
		return url ? [url] : [];
	});

	const roomId = transport.roomId;
	return {
		type,
		...(roomId ? { roomId } : {}),
		...(signaling?.length ? { signaling } : {}),
		...framing,
	};
}

export function normalizePortableRemoteService(
	kind: SharedToolKind,
	value: unknown,
): ProjectRemoteService | null {
	const config = remoteServiceConfigNormalizers[kind](value);
	if (!config || (kind === 'typesetter' && config.id.startsWith('internal:')))
		return null;
	const transportConfig = sanitizeRemoteServiceTransport(
		config.transportConfig,
	);
	if (!transportConfig) return null;

	const portable: ToolConfigBlock = {
		...config,
		transportConfig,
		enabled: false,
	};

	const icon = sanitizeToolIcon(config.icon);
	if (icon?.startsWith('<svg')) portable.icon = icon;
	else delete portable.icon;
	if (kind === 'agent') {
		if ('cwd' in portable) delete portable.cwd;
		if ('mcpServers' in portable) delete portable.mcpServers;
		if ('sessionMeta' in portable) delete portable.sessionMeta;
	}

	// Arbitrary client JSON may contain credentials.
	if ('clientConfig' in portable) portable.clientConfig = '{}';
	const ui =
		kind === 'typesetter' ? (portable as TypesetterServerConfig).ui : undefined;
	if (ui) {
		for (const section of [ui.compile, ui.export]) {
			if (!section) continue;
			section.fields = section.fields.filter(
				(field) =>
					!/password|secret|token|credential|api[-_ ]?key|authorization/i.test(
						field.key,
					),
			);
		}
	}
	return { kind, config: portable };
}

export function normalizeProjectRemoteServices(
	value: unknown,
): ProjectRemoteServices {
	const services = new Map<string, ProjectRemoteService>();
	if (isRecord(value) && value.version === 1 && Array.isArray(value.services)) {
		for (const entry of value.services) {
			if (!isRecord(entry)) continue;
			const { kind } = entry;
			if (
				kind !== 'typesetter' &&
				kind !== 'lsp' &&
				kind !== 'agent' &&
				kind !== 'storage'
			)
				continue;
			const service = normalizePortableRemoteService(kind, entry.config);
			if (!service) continue;
			if (isRecord(entry.origin)) {
				const { ownerId, ownerName, toolId } = entry.origin;
				if (
					typeof ownerId === 'string' &&
					ownerId &&
					typeof ownerName === 'string' &&
					typeof toolId === 'string' &&
					toolId
				) {
					service.origin = { ownerId, ownerName, toolId };
					if (kind === 'storage' && Array.isArray(entry.storageAttachments)) {
						service.storageAttachments = entry.storageAttachments.flatMap(
							(attachment) => {
								if (
									!isRecord(attachment) ||
									typeof attachment.projectId !== 'string' ||
									!attachment.projectId ||
									typeof attachment.storageProjectId !== 'string' ||
									!attachment.storageProjectId ||
									typeof attachment.projectKey !== 'string' ||
									!/^[A-Za-z0-9_-]{42}[AEIMQUYcgkosw048]$/.test(
										attachment.projectKey,
									)
								)
									return [];
								return [
									{
										projectId: attachment.projectId,
										storageProjectId: attachment.storageProjectId,
										projectKey: attachment.projectKey,
										...(typeof attachment.baseRevision === 'string'
											? { baseRevision: attachment.baseRevision }
											: {}),
									},
								];
							},
						);
					}
				}
			}
			services.set(getRemoteServiceKey(service), service);
		}
	}
	return { version: 1, services: [...services.values()] };
}
