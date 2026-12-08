// tests/unit/hooks/useProjectRemoteServices.test.ts
import { renderHook } from '@testing-library/react';

import { useProjectRemoteServices } from '@src/hooks/useProjectRemoteServices';
import { normalizeProjectRemoteServices } from '@src/utils/projectToolConfigUtils';

const mockSettings: Record<string, unknown> = {};
const mockUpdateSetting = jest.fn();
const mockSetProjectOffers = jest.fn();
const mockStoreProjectOfferKey = jest.fn();
const mockOrigins: Record<string, unknown> = {};

jest.mock('@src/contexts/ACPConfigContext', () => ({
	ACP_CONFIGS_SETTING: 'agents', ACP_DISABLED_CONFIGS_SETTING: 'disabled-agents',
}));
jest.mock('@src/contexts/LSPConfigContext', () => ({
	LSP_CONFIGS_SETTING: 'lsp', LSP_DISABLED_CONFIGS_SETTING: 'disabled-lsp',
}));
jest.mock('@src/contexts/StorageConfigContext', () => ({
	STORAGE_CONFIGS_SETTING: 'storage', STORAGE_DISABLED_CONFIGS_SETTING: 'disabled-storage',
}));
jest.mock('@src/contexts/TypesetterConfigContext', () => ({
	TYPESETTER_CONFIGS_SETTING: 'typesetter', TYPESETTER_DISABLED_CONFIGS_SETTING: 'disabled-typesetter',
}));
jest.mock('@src/hooks/useAuth', () => ({
	useAuth: () => ({ user: { id: 'bob' } }),
}));
jest.mock('@src/hooks/useChelys', () => ({
	useChelys: () => ({ storageUnlocked: true }),
}));
jest.mock('@src/hooks/useSecrets', () => ({
	useSecrets: () => ({}),
}));
jest.mock('@src/hooks/useSettings', () => ({
	useSettings: () => ({
		getSetting: (id: string) => ({ value: mockSettings[id] }),
		updateSetting: mockUpdateSetting,
	}),
}));
jest.mock('@src/hooks/useSharedToolPreferences', () => ({
	useSharedToolPreferences: () => ({
		preferences: { origins: mockOrigins },
		setProjectOffers: mockSetProjectOffers,
	}),
}));
jest.mock('@src/services/StorageSyncService', () => ({
	storageSyncService: {
		storeProjectOfferKey: (...args: unknown[]) => mockStoreProjectOfferKey(...args),
	},
}));

const origin = { ownerId: 'alice', ownerName: 'Alice', toolId: 'garage' };
const config = {
	id: 'garage', name: 'Garage', enabled: true,
	transportConfig: { type: 'webrtc', roomId: 'shared-room' },
};
const attachment = {
	projectId: 'paper', storageProjectId: 'remote-paper', baseRevision: 'r1',
	projectKey: 'A'.repeat(43),
};
const services = normalizeProjectRemoteServices({
	version: 1,
	services: [{ kind: 'storage', config, origin, storageAttachments: [attachment] }],
}).services;

describe('project remote service import', () => {
	beforeEach(() => {
		for (const key of Object.keys(mockSettings)) delete mockSettings[key];
		for (const key of Object.keys(mockOrigins)) delete mockOrigins[key];
		mockUpdateSetting.mockClear();
		mockSetProjectOffers.mockClear();
		mockStoreProjectOfferKey.mockReset();
	});

	it('saves the offer and key without activating or attaching the service', async () => {
		const { result } = renderHook(useProjectRemoteServices);
		await result.current.importRemoteServices(services, new Map([['paper', 'paper']]));
		expect(mockUpdateSetting).not.toHaveBeenCalled();
		expect(mockStoreProjectOfferKey).toHaveBeenCalledWith('bob', 'paper', 'storage:alice:garage:remote-paper', new Uint8Array(32));
		expect(mockSetProjectOffers).toHaveBeenCalledWith('yjs:paper', [expect.objectContaining({ ...origin, advertiserId: 'yjs:paper', storage: { storageProjectId: 'remote-paper', baseRevision: 'r1' } })]);
		expect(JSON.stringify(mockSetProjectOffers.mock.calls)).not.toContain(attachment.projectKey);
	});

	it('does not give an independent copy access to the original stored project', async () => {
		const { result } = renderHook(useProjectRemoteServices);
		await result.current.importRemoteServices(services, new Map([['paper', 'paper-copy']]));
		expect(mockSetProjectOffers).toHaveBeenCalledWith('yjs:paper-copy', []);
		expect(mockStoreProjectOfferKey).not.toHaveBeenCalled();
	});

	it('does not overwrite existing recipes or record acceptance on import', async () => {
		mockSettings.storage = [config];
		const { result } = renderHook(useProjectRemoteServices);
		await result.current.importRemoteServices(services, new Map([['paper', 'paper']]));
		expect(mockUpdateSetting).not.toHaveBeenCalled();
		expect(mockSetProjectOffers).toHaveBeenCalledTimes(1);
	});

	it('does not register a storage offer when securing its key fails', async () => {
		mockStoreProjectOfferKey.mockRejectedValue(new Error('Key storage failed'));
		const { result } = renderHook(useProjectRemoteServices);
		await expect(result.current.importRemoteServices(services, new Map([['paper', 'paper']]))).rejects.toThrow('Key storage failed');
		expect(mockSetProjectOffers).not.toHaveBeenCalled();
	});
});
