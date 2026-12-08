// tests/components/ProjectSharedTools.test.tsx
import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';

import SharedToolsModal from '@src/components/collab/SharedToolsModal';
import ToastContainer from '@src/components/common/ToastContainer';
import { SharedToolsProvider } from '@src/contexts/SharedToolsContext';
import { useSharedTools } from '@src/hooks/useSharedTools';
import type { LSPConfigBlock } from '@src/types/lsp';
import type { ProjectStorageBinding } from '@src/types/storage';
import type {
	SharedToolAdvertisement,
	SharedToolKind,
	SharedToolPreferences,
} from '@src/types/sharedTools';
import {
	buildSharedToolAdvertisement,
	EMPTY_SHARED_TOOL_PREFERENCES,
	sharedToolIdentity,
} from '@src/utils/sharedToolsUtils';

const mockEmptyConfigs = {
	configs: [],
	disabledConfigs: [],
	addConfigs: jest.fn(),
	removeConfig: jest.fn(),
};
let mockLspConfigs: LSPConfigBlock[] = [];
let mockPreferences: SharedToolPreferences;
let mockStorageBinding: ProjectStorageBinding | null = null;
const mockAddConfigs = jest.fn((configs: LSPConfigBlock[]) => {
	mockLspConfigs = configs;
});
const mockRecordAccepted = jest.fn(
	(
		kind: SharedToolKind,
		advertisement: SharedToolAdvertisement,
		localId: string,
		imported: boolean,
	) => {
		const identity = sharedToolIdentity(
			kind,
			advertisement.ownerId,
			advertisement.toolId,
		);
		mockPreferences = {
			...mockPreferences,
			decisions: {
				...mockPreferences.decisions,
				[identity]: {
					decision: 'accepted',
					revision: advertisement.revision,
					localId,
					imported,
				},
			},
		};
	},
);
const mockRecordIgnored = jest.fn((identity: string, revision: string) => {
	mockPreferences = {
		...mockPreferences,
		decisions: {
			...mockPreferences.decisions,
			[identity]: { decision: 'ignored', revision },
		},
	};
});
const mockCollab: { provider?: { awareness: unknown } } = {};

jest.mock('@src/hooks/useAuth', () => ({ useAuth: () => ({ user: { id: 'bob', username: 'Bob' } }) }));
jest.mock('@src/hooks/useChelys', () => ({ useChelys: () => ({ storageUnlocked: true }) }));
jest.mock('@src/hooks/useSecrets', () => ({ useSecrets: () => ({}) }));
jest.mock('@src/hooks/useCollab', () => ({ useCollab: () => mockCollab }));
jest.mock('@src/hooks/useACPConfig', () => ({ useACPConfig: () => mockEmptyConfigs }));
jest.mock('@src/hooks/useTypesetterConfig', () => ({ useTypesetterConfig: () => mockEmptyConfigs }));
jest.mock('@src/hooks/useStorageConfig', () => ({ useStorageConfig: () => mockEmptyConfigs }));
jest.mock('@src/hooks/useLSPConfig', () => ({
	useLSPConfig: () => ({ ...mockEmptyConfigs, configs: mockLspConfigs, addConfigs: mockAddConfigs }),
}));
jest.mock('@src/hooks/useSharedToolPreferences', () => ({
	useSharedToolPreferences: () => ({
		preferences: mockPreferences,
		isSharedWithAll: () => false,
		isShareProjectTools: () => false,
		isAgentSharedInProject: () => false,
		getOrigin: () => undefined,
		getDecision: (identity: string) => mockPreferences.decisions[identity],
		recordAccepted: mockRecordAccepted,
		recordIgnored: mockRecordIgnored,
	}),
}));
jest.mock('@src/services/StorageSyncService', () => ({
	storageSyncService: { getProjectBinding: () => mockStorageBinding },
}));
jest.mock('@src/services/TypesetterRegistryService', () => ({ typesetterRegistryService: { resolve: () => null } }));
jest.mock('@src/utils/storageKeyShareUtils', () => ({}));

const config: LSPConfigBlock = {
	id: 'texlab',
	name: 'TexLab',
	enabled: true,
	fileExtensions: ['tex'],
	languageIdMap: { tex: 'latex' },
	clientConfig: '{}',
	transportConfig: { type: 'webrtc', roomId: 'shared-texlab' },
};
const advertisement = buildSharedToolAdvertisement('lsp', config, {
	id: 'alice',
	name: 'Alice',
});
const identity = sharedToolIdentity('lsp', 'alice', 'texlab');

function Tools() {
	const tools = useSharedTools();
	const [open, setOpen] = useState(false);
	return (
		<>
			<button type='button' onClick={() => setOpen(true)}>
				Tools
			</button>
			<SharedToolsModal
				isOpen={open}
				onClose={() => setOpen(false)}
				offers={tools.offers}
				sharedByMe={[]}
				projectShareEnabled={false}
				onProjectShareChange={() => {}}
				storageShareAvailable={false}
				storageShareEnabled={false}
				storageShareable={false}
				onStorageShareChange={() => {}}
				onAccept={tools.accept}
				onIgnore={tools.ignore}
			/>
		</>
	);
}

function Project() {
	return (
		<SharedToolsProvider docUrl='yjs:paper'>
			<Tools />
			<ToastContainer />
		</SharedToolsProvider>
	);
}

describe('project shared tools', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		mockLspConfigs = [];
		mockStorageBinding = null;
		mockCollab.provider = undefined;
		mockPreferences = {
			...EMPTY_SHARED_TOOL_PREFERENCES,
			projectOffers: {
				'yjs:paper': [
					{ ...advertisement, advertiserId: 'yjs:paper', advertiserName: 'Project' },
				],
			},
		};
	});

	it('offers Use and Ignore without activating the recipe and retains ignored offers in Tools', () => {
		const { rerender } = render(<Project />);
		expect(screen.getByRole('button', { name: 'Use' })).toBeInTheDocument();
		expect(mockAddConfigs).not.toHaveBeenCalled();
		expect(mockRecordAccepted).not.toHaveBeenCalled();
		fireEvent.click(screen.getByRole('button', { name: 'Ignore' }));
		rerender(<Project />);
		fireEvent.click(screen.getByRole('button', { name: 'Tools' }));
		expect(screen.getByText('Ignored')).toBeInTheDocument();
		fireEvent.click(screen.getByRole('button', { name: 'Use' }));
		rerender(<Project />);
		expect(mockAddConfigs).toHaveBeenCalledTimes(1);
		expect(screen.getByText('Using')).toBeInTheDocument();
	});

	it('asks for a first decision even if a matching personal recipe exists, without replacing it', () => {
		mockLspConfigs = [config];
		const { rerender } = render(<Project />);
		fireEvent.click(screen.getByRole('button', { name: 'Use' }));
		rerender(<Project />);
		expect(mockAddConfigs).not.toHaveBeenCalled();
		expect(mockPreferences.decisions[identity]?.decision).toBe('accepted');
	});

	it('keeps pending prompts visible until the user decides', () => {
		render(<Project />);
		act(() => {
			for (let index = 0; index < 6; index += 1) {
				document.dispatchEvent(
					new CustomEvent('toast-notification', {
						detail: {
							type: 'success',
							message: `Background ${index}`,
							duration: 3000,
						},
					}),
				);
			}
		});
		expect(screen.getByRole('button', { name: 'Use' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Ignore' })).toBeInTheDocument();
		expect(mockRecordIgnored).not.toHaveBeenCalled();
		fireEvent.click(screen.getByRole('button', { name: 'Ignore' }));
		expect(screen.queryByRole('button', { name: 'Use' })).not.toBeInTheDocument();
		expect(mockRecordIgnored).toHaveBeenCalledTimes(1);
	});

	it('does not mark a conflicting storage attachment as ignored', () => {
		const storage = buildSharedToolAdvertisement(
			'storage',
			{
				id: 'garage',
				name: 'Garage',
				enabled: true,
				transportConfig: { type: 'webrtc', roomId: 'shared-garage' },
			},
			{ id: 'alice', name: 'Alice' },
			undefined,
			{ storageProjectId: 'shared-project' },
		);
		mockPreferences = {
			...mockPreferences,
			projectOffers: {
				'yjs:paper': [
					{ ...storage, advertiserId: 'yjs:paper', advertiserName: 'Project' },
				],
			},
		};
		mockStorageBinding = {
			providerId: 'other',
			storageProjectId: 'other-project',
			enabled: true,
		};
		render(<Project />);
		expect(screen.getByRole('button', { name: 'Use' })).toBeInTheDocument();
		expect(mockRecordIgnored).not.toHaveBeenCalled();
		expect(
			screen.queryByRole('button', { name: 'Dismiss notification' }),
		).not.toBeInTheDocument();
		fireEvent.click(screen.getByRole('button', { name: 'Use' }));
		expect(screen.getByRole('button', { name: 'Use' })).toBeInTheDocument();
		expect(mockRecordAccepted).not.toHaveBeenCalled();
	});

	it('reuses prior acceptance when the collaborator reconnects', () => {
		mockLspConfigs = [config];
		mockPreferences = {
			...mockPreferences,
			decisions: {
				[identity]: {
					decision: 'accepted',
					revision: advertisement.revision,
					localId: config.id,
					imported: true,
				},
			},
		};
		const { rerender } = render(<Project />);
		expect(screen.queryByRole('button', { name: 'Use' })).not.toBeInTheDocument();
		mockCollab.provider = {
			awareness: {
				clientID: 1,
				getStates: () => new Map([
					[2, { user: { id: 'alice', name: 'Alice' }, sharedTools: [advertisement] }],
				]),
				getLocalState: () => ({}),
				setLocalStateField: jest.fn(),
				on: jest.fn(),
				off: jest.fn(),
			},
		};
		rerender(<Project />);
		fireEvent.click(screen.getByRole('button', { name: 'Tools' }));
		expect(screen.getAllByText('TexLab')).toHaveLength(1);
		expect(screen.getByText('Using')).toBeInTheDocument();
		expect(mockAddConfigs).not.toHaveBeenCalled();
		expect(mockRecordAccepted).not.toHaveBeenCalled();
	});
});
