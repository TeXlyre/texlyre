// tests/unit/utils/projectToolConfigUtils.test.ts
import {
	buildSharedToolAdvertisement,
	findTrustedSharedStorage,
	mergeObservedSharedTools,
	sharedToolConfigFingerprint,
	normalizeSharedToolAdvertisement,
	normalizeSharedToolPreferences,
	sharedToolIdentity,
} from '@src/utils/sharedToolsUtils';
import type { StorageConfigBlock } from '@src/types/storage';
import {
	normalizeProjectRemoteServices,
	normalizePortableRemoteService,
} from '@src/utils/projectToolConfigUtils';

const recipe = {
	id: 'pandoc',
	name: 'Pandoc',
	projectType: 'markdown',
	enabled: true,
	inputExtensions: ['md'],
	outputFormats: [{ id: 'pdf', mimeType: 'application/pdf' }],
	transportConfig: { type: 'webrtc' },
};

function typesetter(value = recipe) {
	const service = normalizePortableRemoteService('typesetter', value);
	if (!service) throw new Error('Invalid test recipe');
	return service.config;
}

describe('portable project remote services', () => {
	it('accepts only known remote configurations, deduplicated by kind and ID', () => {
		const archive = normalizeProjectRemoteServices({
			version: 1,
			services: [
				{ kind: 'typesetter', config: recipe },
				{ kind: 'typesetter', config: recipe },
				{ kind: 'lsp', config: { id: 'pandoc', transportConfig: { type: 'webrtc' } } },
				{ kind: 'lsp', config: { id: 'worker', transportConfig: { type: 'worker' } } },
				{ kind: 'typesetter', config: { ...recipe, id: 'internal:latex' } },
				{ kind: 'unknown', config: recipe },
			],
		});
		expect(archive.services.map(({ kind }) => kind)).toEqual(['typesetter', 'lsp']);
		expect(archive.services.every(({ config }) => !config.enabled)).toBe(true);
		expect(normalizeProjectRemoteServices({ version: 99, services: [] }).services).toEqual([]);
	});

	it('drops private agent options, URL credentials, runtime control rooms and storage bindings', () => {
		const agent = normalizePortableRemoteService('agent', {
			id: 'agent',
			transportConfig: { type: 'websocket', url: 'wss://user:password@example.org/agent?token=private#secret' },
			cwd: '/private', mcpServers: '[{"secret":"private"}]', sessionMeta: '{"token":"private"}',
		});
		expect(agent?.config.transportConfig.url).toBe('wss://example.org/agent');
		expect(agent?.config).not.toHaveProperty('cwd');
		expect(agent?.config).not.toHaveProperty('mcpServers');
		expect(agent?.config).not.toHaveProperty('sessionMeta');
		const storage = normalizePortableRemoteService('storage', {
			id: 'storage',
			transportConfig: { type: 'webrtc', controlRoomId: 'private', controlMode: 'account' },
			storageProjectId: 'private', deletionKey: 'private',
		});
		expect(storage?.config.transportConfig).toEqual({ type: 'webrtc' });
		expect(storage?.config).not.toHaveProperty('storageProjectId');
		expect(storage?.config).not.toHaveProperty('deletionKey');
	});

	it('preserves explicit shared storage rooms across archive normalization', () => {
		const roomId = `${'a'.repeat(64)}:storage`;
		const archive = normalizeProjectRemoteServices({
			version: 1,
			services: [{ kind: 'storage', config: { id: 'garage', transportConfig: { type: 'webrtc', roomId } } }],
		});
		expect(normalizeProjectRemoteServices(archive).services[0].config.transportConfig).toEqual({ type: 'webrtc', roomId });
	});

	it('preserves portable transport and compiler schema but excludes arbitrary LSP JSON', () => {
		const lsp = normalizePortableRemoteService('lsp', {
			id: 'lsp',
			fileExtensions: ['tex'], languageIdMap: { tex: 'latex' },
			clientConfig: '{"token":"secret"}',
			transportConfig: { type: 'webrtc', roomId: 'explicit-public-room' },
		});
		expect(lsp?.config).toMatchObject({
			fileExtensions: ['tex'], languageIdMap: { tex: 'latex' }, clientConfig: '{}',
			transportConfig: { type: 'webrtc', roomId: 'explicit-public-room' },
		});
		expect(typesetter()).toMatchObject({ projectType: 'markdown', inputExtensions: ['md'] });
	});


	it('compares configuration fields independent of property order and display settings', () => {
		const config = typesetter();
		const reordered = Object.fromEntries(
			Object.entries(config).reverse(),
		) as typeof config;
		expect(sharedToolConfigFingerprint(config)).toBe(
			sharedToolConfigFingerprint({
				...reordered,
				name: 'Other display name',
				enabled: true,
			}),
		);
	});

});

describe('portable shared storage attachments', () => {
	const origin = { ownerId: 'alice', ownerName: 'Alice', toolId: 'garage' };
	const config: StorageConfigBlock = {
		id: 'garage', name: 'Garage', enabled: true,
		transportConfig: { type: 'webrtc', roomId: 'shared-storage-room' },
	};
	const storageAttachment = {
		projectId: 'paper', storageProjectId: 'remote-paper', baseRevision: 'r1',
		projectKey: 'A'.repeat(43),
	};

	it('round trips the project-specific key and attachment but excludes other secrets', () => {
		const archive = normalizeProjectRemoteServices({
			version: 1,
			services: [{
				kind: 'storage', config, origin: { ...origin, key: 'private' },
				storageAttachments: [
					{ ...storageAttachment, deletionKey: 'private' },
					{ ...storageAttachment, projectKey: 'invalid' },
					{ projectId: 'old', storageProjectId: 'old' },
					{ projectId: 'invalid' },
				],
			}],
		});
		expect(archive.services[0].origin).toEqual(origin);
		expect(archive.services[0].storageAttachments).toEqual([storageAttachment]);
		expect(normalizeProjectRemoteServices(archive)).toEqual(archive);
	});

	it('does not import attachments without a valid origin or on other service kinds', () => {
		const archive = normalizeProjectRemoteServices({
			version: 1,
			services: [
				{ kind: 'storage', config, storageAttachments: [storageAttachment] },
				{ kind: 'lsp', config, origin, storageAttachments: [storageAttachment] },
			],
		});
		for (const service of archive.services) {
			expect(service).not.toHaveProperty('storageAttachments');
		}
	});

	it('recognizes a restored shared provider without accepting a different owner', () => {
		const identity = sharedToolIdentity('storage', 'alice', 'garage', 'remote-paper');
		const preferences = normalizeSharedToolPreferences({
			origins: { 'storage:garage': origin },
			decisions: {
				[identity]: {
					decision: 'accepted', revision: '', localId: 'garage', imported: true,
				},
			},
		});
		const advertisement = buildSharedToolAdvertisement(
			'storage', config, { id: 'alice', name: 'Alice' }, origin,
			{ storageProjectId: 'remote-paper', baseRevision: 'r2' },
		);
		expect(findTrustedSharedStorage(advertisement, [config], preferences)?.id).toBe('garage');
		expect(findTrustedSharedStorage({ ...advertisement, ownerId: 'mallory' }, [config], preferences)).toBe(undefined);
	});
});

describe('project shared tool offers', () => {
	const origin = { ownerId: 'alice', ownerName: 'Alice', toolId: 'pandoc' };
	const config = { ...typesetter(), transportConfig: { type: 'webrtc' as const, roomId: 'shared-room' } };
	const advertisement = buildSharedToolAdvertisement('typesetter', config, { id: 'alice', name: 'Alice' }, origin);
	const archived = { ...advertisement, advertiserId: 'yjs:paper', advertiserName: 'Project' };
	const live = { ...advertisement, advertiserId: 'alice', advertiserName: 'Alice' };

	it('preserves collaborator origin across the archive for every kind', () => {
		const archive = normalizeProjectRemoteServices({ version: 1, services: [{ kind: 'typesetter', config, origin }] });
		expect(archive.services[0].origin).toEqual(origin);
	});

	it('deduplicates live and project offers using the same identity', () => {
		expect(mergeObservedSharedTools([live], [archived])).toEqual([archived]);
		expect(mergeObservedSharedTools([], [archived])).toEqual([archived]);
	});

	it('retains offers and ignored decisions after normalization without copying storage secrets', () => {
		const identity = sharedToolIdentity('typesetter', origin.ownerId, origin.toolId);
		const preferences = normalizeSharedToolPreferences({
			projectOffers: { 'yjs:paper': [{ ...archived, projectKey: 'private' }] },
			decisions: { [identity]: { decision: 'ignored', revision: archived.revision } },
		});
		expect(preferences.projectOffers?.['yjs:paper']).toEqual([archived]);
		expect(preferences.decisions[identity].decision).toBe('ignored');
		expect(JSON.stringify(preferences)).not.toContain('private');
	});

	it('allows a portable account-derived recipe from an archive but not from live awareness', () => {
		const local = buildSharedToolAdvertisement('typesetter', typesetter(), { id: 'alice', name: 'Alice' });
		expect(normalizeSharedToolAdvertisement(local)).toBeNull();
		expect(normalizeSharedToolAdvertisement(local, true)).not.toBeNull();
	});
});
