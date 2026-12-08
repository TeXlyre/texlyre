// tests/unit/hooks/editor/useEditorNavigation.test.ts
import { act, renderHook, waitFor } from '@testing-library/react';

import { useEditorNavigation } from '@src/hooks/editor/useEditorNavigation';
import type { Document } from '@src/types/documents';
import type { FileNode } from '@src/types/files';

const mockGetFile = jest.fn();
const mockGetFileContent = jest.fn();
const mockGetFileByPath = jest.fn();
const mockGetAllFiles = jest.fn();
const mockSelectFile = jest.fn();
const mockOpenTab = jest.fn();
const mockSetOutput = jest.fn();
const mockSelectDocument = jest.fn();
const mockGetProjectById = jest.fn();
const mockUpdateProject = jest.fn();
const mockReplaceHash = jest.fn();
const mockViewer = jest.fn();
const mockTabs: unknown[] = [];
const mockFileTree: FileNode[] = [];

jest.mock('@src/hooks/useFileTree', () => ({
	useFileTree: () => ({
		selectedFileId: null,
		fileTree: mockFileTree,
		getFile: mockGetFile,
		getFileContent: mockGetFileContent,
		selectFile: mockSelectFile,
	}),
}));
jest.mock('@src/hooks/useAuth', () => ({
	useAuth: () => ({
		getProjectById: mockGetProjectById,
		updateProject: mockUpdateProject,
	}),
}));
jest.mock('@src/hooks/useEditorTabs', () => ({
	useEditorTabs: () => ({ openTab: mockOpenTab, tabs: mockTabs }),
}));
jest.mock('@src/plugins/PluginRegistry', () => ({
	pluginRegistry: { getViewerForFile: (...args: unknown[]) => mockViewer(...args) },
}));
jest.mock('@src/services/FileStoreService', () => ({
	fileStoreService: {
		initialize: jest.fn(),
		getAllFiles: (...args: unknown[]) => mockGetAllFiles(...args),
		getFileByPath: (...args: unknown[]) => mockGetFileByPath(...args),
	},
}));
jest.mock('@src/utils/editorNavigator', () => ({ gotoEditor: jest.fn() }));
jest.mock('@src/utils/urlUtils', () => ({
	...jest.requireActual('@src/utils/urlUtils'),
	replaceHash: (...args: unknown[]) => mockReplaceHash(...args),
}));

const docUrl = 'yjs:00000000-0000-4000-8000-000000000000';
const linkedFile: FileNode = {
	id: 'file-1',
	name: 'figure.tikz',
	path: '/figure.tikz',
	type: 'file',
	documentId: 'doc-1',
	isBinary: true,
	lastModified: 1,
};
const linkedDocument: Document = {
	id: 'doc-1',
	name: linkedFile.path,
	content: '',
};
const options = {
	documents: [linkedDocument],
	selectedDocId: null,
	onSelectDocument: mockSelectDocument,
	onUpdateContent: jest.fn(),
	content: '',
	docUrl,
	setOutputForFileName: mockSetOutput,
};

describe('useEditorNavigation', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		window.history.replaceState(null, '', `#${docUrl}`);
		sessionStorage.clear();
		mockGetAllFiles.mockResolvedValue([]);
		mockGetFile.mockResolvedValue(linkedFile);
		mockGetFileByPath.mockResolvedValue(linkedFile);
		mockFileTree.splice(0, mockFileTree.length, linkedFile);
	});

	it('opens linked files as documents without reading their local bytes', async () => {
		const { result } = renderHook(() => useEditorNavigation(options));
		await waitFor(() => expect(result.current.bootstrapResolved).toBe(true));
		await act(() => result.current.handleUserFileSelect(linkedFile.id));
		expect(mockSelectDocument).toHaveBeenCalledWith(linkedDocument.id);
		expect(mockSelectFile).toHaveBeenCalledWith(linkedFile.id);
		expect(mockGetFileContent).not.toHaveBeenCalled();
		expect(mockViewer).not.toHaveBeenCalled();
		expect(result.current.isEditingFile).toBe(false);
		expect(result.current.linkedFileInfo.fileName).toBe(linkedFile.name);
		expect(mockOpenTab).toHaveBeenCalledWith(expect.objectContaining({
			type: 'document', documentId: linkedDocument.id, filePath: linkedFile.path,
		}));
	});

	it('opens a file-only URL through the same linked-document path', async () => {
		const { result } = renderHook(() => useEditorNavigation({
			...options, targetFilePath: linkedFile.path,
		}));
		await waitFor(() => expect(result.current.bootstrapResolved).toBe(true));
		expect(mockSelectDocument).toHaveBeenCalledWith(linkedDocument.id);
		expect(result.current.isEditingFile).toBe(false);
		expect(mockReplaceHash).toHaveBeenCalledWith(
			`${docUrl}&doc:doc-1&file:%2Ffigure.tikz`,
		);
	});

	it('resolves a linked document when it arrives after its file metadata', async () => {
		const { result, rerender } = renderHook(
			({ documents }: { documents: Document[] }) => useEditorNavigation({
				...options, documents, targetDocId: linkedDocument.id,
				targetFilePath: linkedFile.path,
			}),
			{ initialProps: { documents: [] as Document[] } },
		);
		await waitFor(() => expect(result.current.bootstrapResolved).toBe(true));
		await act(() => result.current.handleUserFileSelect(linkedFile.id));
		expect(mockOpenTab).not.toHaveBeenCalled();
		expect(result.current.isEditingFile).toBe(false);
		rerender({ documents: [linkedDocument] });
		await waitFor(() => expect(mockSelectDocument).toHaveBeenCalledWith(linkedDocument.id));
		expect(result.current.linkedFileInfo.fileName).toBe(linkedFile.name);
	});

	it('opens an empty unlinked file from the same file record', async () => {
		mockGetFile.mockResolvedValue({
			...linkedFile, documentId: undefined, isBinary: false, content: '',
		});
		const { result } = renderHook(() => useEditorNavigation(options));
		await waitFor(() => expect(result.current.bootstrapResolved).toBe(true));
		await act(() => result.current.handleUserFileSelect(linkedFile.id));
		expect(result.current.isEditingFile).toBe(true);
		expect(result.current.loadedFile?.content).toBe('');
		expect(mockGetFileContent).not.toHaveBeenCalled();
	});
});
