// tests/components/CollaboratorAvatars.test.tsx
import { act, fireEvent, render, screen } from '@testing-library/react';
import type { Awareness } from 'y-protocols/awareness';

import CollaboratorAvatars from '@src/components/common/CollaboratorAvatars';
import { CollabContext } from '@src/contexts/CollabContext';
import {
	type ChelysAccountConnection,
	chelysAccountSyncService,
} from '@src/services/ChelysAccountSyncService';
import type { CollabContextType } from '@src/types/collab';

jest.mock('@src/contexts/CollabContext', () => ({
	CollabContext: jest.requireActual('react').createContext(null),
}));

jest.mock('@src/services/ChelysAccountSyncService', () => ({
	chelysAccountSyncService: { subscribe: jest.fn() },
}));

const createAwareness = (entries: [number, Record<string, unknown>][]) => {
	const states = new Map(entries);
	const listeners = new Set<() => void>();
	return {
		states,
		listeners,
		awareness: {
			clientID: 1,
			getStates: () => states,
			on: (_event: string, listener: () => void) => listeners.add(listener),
			off: (_event: string, listener: () => void) => listeners.delete(listener),
		} as unknown as Awareness,
		update: () => listeners.forEach((listener) => listener()),
	};
};

const accountPeer = (kind: 'chelys' | 'texlyre', id: string) => ({
	accountPeer: {
		kind,
		id,
		instanceId: id,
		userId: 'alice',
		username: 'Alice',
	},
});

const subscribe = jest.mocked(chelysAccountSyncService.subscribe);

const connect = (awareness: Awareness, userId = 'alice') => {
	subscribe.mockImplementation((listener) => {
		listener({ userId, awareness } as ChelysAccountConnection);
		return jest.fn();
	});
};

describe('CollaboratorAvatars', () => {
	beforeEach(() => {
		subscribe.mockReset();
	});

	it('shows live Chelys peers on the dashboard and removes disconnected peers', () => {
		const account = createAwareness([
			[1, accountPeer('chelys', 'local')],
			[2, accountPeer('chelys', 'remote')],
			[3, accountPeer('texlyre', 'browser')],
		]);
		connect(account.awareness);
		const { unmount } = render(<CollaboratorAvatars accountUserId='alice' />);
		expect(screen.getByTitle('Alice · Chelys · Account')).toBeInTheDocument();
		expect(
			document.querySelectorAll('.collab-avatar[data-peer-kind="chelys"] > svg'),
		).toHaveLength(1);
		act(() => {
			account.states.delete(2);
			account.update();
		});
		expect(
			document.querySelector('.collab-avatar[data-peer-kind="chelys"]'),
		).not.toBeInTheDocument();
		unmount();
		expect(account.listeners.size).toBe(0);
	});

	it('combines account Chelys and project collaborators without duplicates', () => {
		const account = createAwareness([[2, accountPeer('chelys', 'remote')]]);
		const project = createAwareness([
			[2, { user: { id: 'alice', username: 'Alice' }, peerKind: 'chelys' }],
			[3, { user: { id: 'bob', username: 'Bob' }, peerKind: 'texlyre' }],
		]);
		connect(account.awareness);
		render(
			<CollaboratorAvatars
				awareness={project.awareness}
				accountUserId='alice'
				excludeLocal
			/>
		);
		expect(
			document.querySelectorAll('.collab-avatar[data-peer-kind="chelys"] > svg'),
		).toHaveLength(1);
		expect(screen.getByTitle('Bob · TeXlyre')).toBeInTheDocument();
	});

	it('shows an email action only for TeXlyre collaborators with an address', () => {
		const project = createAwareness([
			[
				2,
				{
					user: { username: 'Alice', email: 'alice+lab@example.org' },
					peerKind: 'texlyre',
				},
			],
			[3, { user: { username: 'Bob' }, peerKind: 'texlyre' }],
			[
				4,
				{
					user: { username: 'Chelys', email: 'machine@example.org' },
					peerKind: 'chelys',
				},
			],
		]);
		const onParentClick = jest.fn();
		render(
			<div onClick={onParentClick}>
				<CollaboratorAvatars awareness={project.awareness} />
			</div>,
		);
		expect(screen.queryByRole('link')).not.toBeInTheDocument();
		fireEvent.click(screen.getByTitle('Alice · TeXlyre'));
		const link = screen.getByRole('link', {
			name: 'Email: alice+lab@example.org',
		});
		expect(link).toHaveAttribute('href', 'mailto:alice%2Blab@example.org');
		expect(link).toHaveAttribute('target', '_blank');
		expect(link).toHaveAttribute('rel', 'noopener noreferrer');
		expect(screen.getAllByRole('link')).toHaveLength(1);
		expect(onParentClick).not.toHaveBeenCalled();
	});

	it('uses current project profile emails for document and file avatars by user ID', () => {
		const project = createAwareness([
			[
				2,
				{
					user: { id: 'alice', username: 'Alice', email: 'alice@example.org' },
					peerKind: 'texlyre',
				},
			],
			[
				3,
				{
					user: { id: 'bob', username: 'Bob', email: 'bob@example.org' },
					peerKind: 'texlyre',
				},
			],
		]);
		const documentRoom = createAwareness([
			[
				4,
				{ user: { id: 'alice', username: 'Alice' }, peerKind: 'texlyre' },
			],
			[
				5,
				{ user: { id: 'other', username: 'Bob' }, peerKind: 'texlyre' },
			],
			[
				6,
				{ user: { id: 'alice', username: 'Machine' }, peerKind: 'chelys' },
			],
		]);
		const context = {
			provider: { awareness: project.awareness },
		} as CollabContextType;
		const { unmount } = render(
			<CollabContext.Provider value={context}>
				<CollaboratorAvatars awareness={documentRoom.awareness} />
			</CollabContext.Provider>,
		);
		fireEvent.click(screen.getByTitle('Alice · TeXlyre'));
		expect(
			screen.getByRole('link', { name: 'Email: alice@example.org' }),
		).toHaveAttribute('href', 'mailto:alice@example.org');
		expect(screen.getAllByRole('link')).toHaveLength(1);
		act(() => {
			project.states.set(2, {
				user: { id: 'alice', username: 'Alice' },
				peerKind: 'texlyre',
			});
			project.update();
		});
		expect(screen.queryByRole('link')).not.toBeInTheDocument();
		unmount();
		expect(project.listeners.size).toBe(0);
		expect(documentRoom.listeners.size).toBe(0);
	});

	it('does not subscribe for document-only indicators or display another account', () => {
		const account = createAwareness([[2, accountPeer('chelys', 'remote')]]);
		connect(account.awareness, 'bob');
		const { rerender } = render(<CollaboratorAvatars />);
		expect(subscribe).not.toHaveBeenCalled();
		rerender(<CollaboratorAvatars accountUserId='alice' />);
		expect(
			document.querySelector('.collab-avatar[data-peer-kind="chelys"]'),
		).not.toBeInTheDocument();
	});
});
