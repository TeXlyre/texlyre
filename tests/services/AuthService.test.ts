// tests/services/AuthService.test.ts
import { deleteDB, openDB } from 'idb';

import { authService } from '@src/services/AuthService';
import type { Project, ProjectCreateInput } from '@src/types/projects';
import type { User } from '@src/types/auth';
import { cleanupProjectDatabases } from '@src/utils/dbDeleteUtils';

jest.mock('@src/utils/dbDeleteUtils', () => ({
	cleanupProjectDatabases: jest.fn().mockResolvedValue(undefined),
}));
jest.mock('@src/services/DiskBackupService', () => ({
	diskBackupService: { synchronize: jest.fn().mockResolvedValue(undefined) },
}));
jest.mock('@src/services/ChelysService', () => ({
	chelysService: { logoutChelys: jest.fn() },
}));

const databaseName = 'texlyre-auth';
const account = (id: string): User => ({
	id,
	username: id,
	passwordHash: '',
	createdAt: 1,
});
const input: ProjectCreateInput = {
	name: 'Shared paper',
	description: '',
	type: 'latex',
	docUrl: 'yjs:paper',
	tags: [],
	isFavorite: false,
};
const original: Project = {
	...input,
	docUrl: 'yjs:paper',
	id: 'paper',
	ownerId: 'a',
	createdAt: 1,
	updatedAt: 2,
	isFavorite: true,
};

async function seedAccounts() {
	await authService.initialize();
	await authService.db!.put('users', account('a'));
	await authService.db!.put('users', account('b'));
	await authService.setCurrentUser('a');
}

beforeEach(async () => {
	localStorage.clear();
	jest.clearAllMocks();
	await deleteDB(databaseName);
});

afterEach(async () => {
	await authService.logout();
	authService.db?.close();
	authService.db = null;
	await deleteDB(databaseName);
});

test('migrates v1 records and lists the same shared document for both accounts', async () => {
	const old = await openDB(databaseName, 1, {
		upgrade(db) {
			const users = db.createObjectStore('users', { keyPath: 'id' });
			users.createIndex('username', 'username');
			users.createIndex('email', 'email');
			const projects = db.createObjectStore('projects', { keyPath: 'id' });
			projects.createIndex('ownerId', 'ownerId');
			projects.createIndex('tags', 'tags', { multiEntry: true });
		},
	});
	await old.put('users', account('a'));
	await old.put('projects', original);
	old.close();

	await seedAccounts();
	expect(await authService.getProjects()).toEqual([original]);
	await authService.setCurrentUser('b');
	expect(await authService.getProjectById('paper')).toBeNull();
	const joined = await authService.createProject(input);
	expect(joined).toMatchObject({ id: original.id, docUrl: original.docUrl, ownerId: 'b' });
	expect(await authService.getProjects()).toEqual([joined]);
	expect(await authService.createProject(input)).toEqual(joined);
	await authService.updateProject({ ...joined, tags: ['b-only'] });
	await authService.toggleFavorite('paper');
	expect(await authService.getProjectById('paper')).toMatchObject({
		tags: ['b-only'], isFavorite: true,
	});
	await authService.setCurrentUser('a');
	expect(await authService.getProjects()).toEqual([original]);
	expect(await authService.getAllProjects()).toHaveLength(2);
});

test('deleting a project or account preserves the other local account’s document', async () => {
	await seedAccounts();
	const first = await authService.createProject(input);
	await authService.setCurrentUser('b');
	const second = await authService.createProject(input);
	await authService.deleteProject(second.id);
	expect(cleanupProjectDatabases).not.toHaveBeenCalled();
	expect(await authService.getProjects()).toEqual([]);
	await authService.createProject(input);
	await authService.deleteUserAccount('b');
	expect(cleanupProjectDatabases).not.toHaveBeenCalled();
	await authService.setCurrentUser('a');
	expect(await authService.getProjects()).toEqual([first]);
	await authService.deleteProject(first.id);
	expect(cleanupProjectDatabases).toHaveBeenCalledWith(first);
});

test('expiring a guest removes its entry without deleting another account’s document', async () => {
	await seedAccounts();
	const first = await authService.createProject(input);
	const guest = { ...account('guest'), isGuest: true, expiresAt: 1 };
	await authService.db!.put('users', guest);
	await authService.setCurrentUser(guest.id);
	await authService.createProject(input);
	await authService.cleanupExpiredGuest(guest);
	expect(await authService.getProjectsByUser(guest.id)).toEqual([]);
	expect(await authService.getProjectsByUser('a')).toEqual([first]);
	expect(cleanupProjectDatabases).not.toHaveBeenCalled();
});
