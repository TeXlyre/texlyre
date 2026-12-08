// src/hooks/editor/useEditorView.ts
import {
	type CompletionSource,
	autocompletion,
	completionKeymap,
	closeBrackets,
	closeBracketsKeymap,
} from '@codemirror/autocomplete';
import {
	defaultKeymap,
	history,
	insertNewline,
	historyKeymap,
	historyField,
	indentWithTab,
} from '@codemirror/commands';
import {
	bracketMatching,
	foldGutter,
	foldKeymap,
	indentOnInput,
	bidiIsolates,
} from '@codemirror/language';
import {
	highlightSelectionMatches,
	search,
	searchKeymap,
} from '@codemirror/search';
import { Compartment, EditorState, type Extension } from '@codemirror/state';
import { type ViewUpdate, ViewPlugin, keymap } from '@codemirror/view';
import { lineNumbers } from '@codemirror/view';
import { EditorView } from 'codemirror';
import { vim } from '@replit/codemirror-vim';
import { emacs } from '@replit/codemirror-emacs';
import { helix } from 'codemirror-helix';
import { bibtexCompletionSource } from 'codemirror-lang-bib';
import { typstCompletionSource } from 'codemirror-lang-typst/lezer';
import { useCallback, useEffect, useRef, useState } from 'react';
import type * as Y from 'yjs';
import { UndoManager } from 'yjs';

import { createNamedLogger } from '@/logging';
import { createLanguageExtension } from '../../extensions/codemirror/LanguageExtension';
import { responsiveLatexCompletion } from '../../extensions/codemirror/languages/responsiveLatexCompletion';
import { resolveHighlightTheme } from '../../extensions/codemirror/HighlightThemeExtension';
import { annotationSystemExtension } from '../../extensions/codemirror/AnnotationExtension';
import { commentSystemExtension } from '../../extensions/codemirror/CommentExtension';
import {
	reviewSystemExtension,
	setTrackChanges,
} from '../../extensions/codemirror/ReviewExtension';
import { latexTypstBidiIsolates } from '../../extensions/codemirror/BidiExtension';
import { searchHighlightExtension } from '../../extensions/codemirror/SearchHighlightExtension';
import {
	createFilePathAutocompleteExtension,
	setCurrentFilePath,
	refreshBibliographyCache,
} from '../../extensions/codemirror/PathAndBibAutocompleteExtension';
import {
	getGenericLSPExtensionsForFile,
	getGenericLSPCompletionSources,
} from '../../extensions/codemirror/GenericLSPExtension';
import {
	createToolbarController,
	hasToolbarSupport,
	type ToolbarController,
	type ToolbarFileType,
} from '../../extensions/codemirror/ToolbarExtension';
import { createMathLiveExtension } from '../../extensions/codemirror/MathLiveExtension';
import { createPasteExtension } from '../../extensions/codemirror/PasteExtension';
import { createListingsExtension } from '../../extensions/codemirror/ListingsExtension';
import {
	createLinkNavigationExtension,
	updateLinkNavigationFilePath,
	updateLinkNavigationFileName,
} from '../../extensions/codemirror/LinkNavigationExtension';
import { useAuth } from '../useAuth';
import { useEditor } from '../useEditor';
import { useTheme } from '../useTheme';
import {
	resolveFontFamily,
	resolveFontSize,
} from '../../contexts/EditorContext';
import type { EditorSettings } from '../../types/editor';
import { autoSaveService } from '../../services/AutoSaveService';
import { detectFileType, isBibFile } from '../../utils/fileUtils';
import { collabService } from '../../services/CollabService';
import { fileStoreService } from '../../services/FileStoreService';
import { filePathCacheService } from '../../services/FilePathCacheService';
import type { CollabProvider } from '../../types/collab';
import { registerEditorClipboard } from './editorClipboard';
import { registerEditorSearchHighlightEvents } from './editorSearchHighlights';
import { registerEditorEventHandlers } from './EditorEvents';
import {
	registerYjsBinding,
	createYjsEditorBindingExtensions,
	type YjsEditorBindingResult,
} from './yjsBinding';

const moduleLog = createNamedLogger('useEditorView');

const applyEditorAppearance = (
	view: EditorView,
	settings: EditorSettings,
): void => {
	const fontFamily = resolveFontFamily(settings.fontFamily);
	const fontSize = `${resolveFontSize(settings.fontSize)}px`;

	for (const element of [view.dom, view.scrollDOM, view.contentDOM]) {
		element.style.fontFamily = fontFamily;
		element.style.fontSize = fontSize;
	}

	view.requestMeasure();
};

type FileTypeInfo = {
	fileType: ReturnType<typeof detectFileType>;
	isLatex: boolean;
	isTypst: boolean;
	isBib: boolean;
	isMarkdown: boolean;
	hasFormatter: boolean;
	isStructured: boolean;
	hasToolbar: boolean;
	detectedByContent: boolean;
};

const classifyFileType = (
	fileName: string | undefined,
	content: string,
): FileTypeInfo => {
	const fileType = detectFileType(fileName, content);
	const isLatex = fileType === 'latex';
	const isTypst = fileType === 'typst';
	const isBib = fileType === 'bib';
	const isMarkdown = fileType === 'markdown';
	return {
		fileType,
		isLatex,
		isTypst,
		isBib,
		isMarkdown,
		hasFormatter: isLatex || isTypst || isBib,
		isStructured: isLatex || isTypst || isBib || isMarkdown,
		hasToolbar: hasToolbarSupport(fileType),
		detectedByContent: detectFileType(fileName) === 'unknown',
	};
};

const fileUndoHistoryCache = new Map<string, unknown>();

export const useEditorView = (
	editorRef: React.RefObject<HTMLDivElement | null>,
	docUrl: string,
	documentId: string,
	isDocumentSelected: boolean,
	textContent: string,
	onUpdateContent: (content: string) => void,
	updateComments: (content: string) => void,
	isEditingFile = false,
	isViewOnly = false,
	fileName?: string,
	currentFileId?: string,
	enableComments = false,
	toolbarVisible = true,
	enableReviews = false,
) => {
	const {
		getAutoSaveEnabled,
		getAutoSaveDelay,
		getLineNumbersEnabled,
		getSyntaxHighlightingEnabled,
		getEditorTextDirection,
		getKeymapMode,
		getSpellCheckEnabled,
		getCollabOptions,
		// getEnabledLSPPlugins,
		editorSettingsVersion,
		editorSettings,
	} = useEditor();

	const { user } = useAuth();
	const { currentVariant, resolvedVariant } = useTheme();

	const ytextRef = useRef<Y.Text | null>(null);
	const viewRef = useRef<EditorView | null>(null);
	const isUpdatingRef = useRef<boolean>(false);
	const autoSaveRef = useRef<(() => void) | null>(null);
	const yjsEditorBindingRef = useRef<YjsEditorBindingResult | null>(null);
	const [showSaveIndicator, setShowSaveIndicator] = useState(false);
	const [yDoc, setYDoc] = useState<Y.Doc | null>(null);
	const [provider, setProvider] = useState<CollabProvider | null>(null);
	const hasEmittedReadyRef = useRef<boolean>(false);
	const undoManagerRef = useRef<UndoManager | null>(null);
	const toolbarControllerRef = useRef<ToolbarController | null>(null);
	const [toolbarController, setToolbarController] =
		useState<ToolbarController | null>(null);

	const compartmentsRef = useRef({
		base: new Compartment(),
		language: new Compartment(),
		highlight: new Compartment(),
		toolbar: new Compartment(),
		languageSpecific: new Compartment(),
	});

	const projectId = docUrl.startsWith('yjs:') ? docUrl.slice(4) : docUrl;

	useEffect(() => {
		if (!projectId) return;
		filePathCacheService.initialize();
		return () => {
			filePathCacheService.cleanup();
		};
	}, [projectId]);

	const saveFileToStorage = useCallback(
		async (content: string) => {
			if (!currentFileId || !isEditingFile) return;
			try {
				const encoder = new TextEncoder();
				const contentBuffer = encoder.encode(content).buffer;
				const file = await fileStoreService.updateFileContent(
					currentFileId,
					contentBuffer,
				);

				if (fileName && isBibFile(fileName) && viewRef.current) {
					refreshBibliographyCache(viewRef.current);
				}

				setShowSaveIndicator(true);
				setTimeout(() => setShowSaveIndicator(false), 1500);

				document.dispatchEvent(
					new CustomEvent('file-saved', {
						detail: {
							isFile: true,
							fileId: currentFileId,
							filePath: file?.path,
						},
					}),
				);
			} catch (error) {
				moduleLog.error('Error saving file:', error);
			}
		},
		[currentFileId, isEditingFile, fileName],
	);

	const saveDocumentToLinkedFile = useCallback(
		async (content: string) => {
			if (!documentId || isEditingFile) return;
			try {
				const allFiles = await fileStoreService.getAllFiles(
					false,
					false,
					false,
				);
				const linkedFile = allFiles.find(
					(file) => file.documentId === documentId,
				);
				if (linkedFile) {
					await fileStoreService.updateFileContent(linkedFile.id, content);

					if (isBibFile(linkedFile.name) && viewRef.current) {
						refreshBibliographyCache(viewRef.current);
					}

					setShowSaveIndicator(true);
					setTimeout(() => setShowSaveIndicator(false), 1500);

					document.dispatchEvent(
						new CustomEvent('file-saved', {
							detail: {
								isFile: false,
								documentId,
								fileId: linkedFile.id,
								filePath: linkedFile.path,
							},
						}),
					);
				}
			} catch (error) {
				moduleLog.error('Error saving document to linked file:', error);
			}
		},
		[documentId, isEditingFile],
	);

	const buildSpellCheckExtension = (): Extension => {
		if (!getSpellCheckEnabled()) return [];
		return EditorView.contentAttributes.of({
			spellcheck: 'true',
			contenteditable: 'true',
		});
	};

	const buildCommentTrackingExtension = (): Extension => {
		if (!enableComments) return [];

		return ViewPlugin.fromClass(
			class {
				private updateTimeout: ReturnType<typeof setTimeout> | null = null;

				update(update: ViewUpdate) {
					if (!update.docChanged) return;
					if (this.updateTimeout) clearTimeout(this.updateTimeout);
					const doc = update.state.doc;
					this.updateTimeout = setTimeout(() => {
						this.updateTimeout = null;
						updateComments(doc.toString());
					}, 150);
				}

				destroy() {
					if (this.updateTimeout) clearTimeout(this.updateTimeout);
				}
			},
		);
	};

	const buildCursorTrackingExtension = (): Extension => {
		let cursorUpdateTimeout: NodeJS.Timeout | null = null;

		return EditorView.updateListener.of((update: ViewUpdate) => {
			if (update.docChanged && autoSaveRef.current) autoSaveRef.current();

			if (update.selectionSet) {
				if (cursorUpdateTimeout) clearTimeout(cursorUpdateTimeout);
				cursorUpdateTimeout = setTimeout(() => {
					if (!update.view?.state) return;
					const { doc, selection } = update.view.state;
					const pos = selection.main.head;
					const line = doc.lineAt(pos).number;
					document.dispatchEvent(
						new CustomEvent('editor-cursor-update', {
							detail: {
								line,
								position: pos,
								selection: selection.main.empty
									? undefined
									: {
											fromLine: doc.lineAt(selection.main.from).number,
											toLine: doc.lineAt(selection.main.to).number,
										},
								fileId: currentFileId,
								documentId,
								isEditingFile,
							},
						}),
					);
				}, 200);
			}
		});
	};

	const buildBaseExtensions = (info: FileTypeInfo): Extension[] => {
		const direction = getEditorTextDirection();
		const extensions: Extension[] = [
			...(editorSettings.autoIndent && (info.isLatex || info.isTypst)
				? [createListingsExtension(info.fileType as 'latex' | 'typst')]
				: []),
			EditorView.theme({
				'.cm-content': {
					fontFamily: editorSettings.fontFamily,
					fontSize: editorSettings.fontSize,
				},
			}),
			EditorView.lineWrapping,
			foldGutter(),
			...(editorSettings.autoIndent ? [indentOnInput()] : []),
			bidiIsolates(),
			bracketMatching(),
			closeBrackets(),
			highlightSelectionMatches(),
			search({
				scrollToMatch: (range, view) =>
					EditorView.scrollIntoView(range, {
						y: 'start',
						yMargin: Math.min(
							view.defaultLineHeight * 5,
							Math.max(0, view.scrollDOM.clientHeight - 1),
						),
					}),
			}),
			buildSpellCheckExtension(),
			keymap.of([
				...(!editorSettings.autoIndent
					? [{ key: 'Enter', run: insertNewline }]
					: []),
				indentWithTab,
				...closeBracketsKeymap,
				...defaultKeymap,
				...searchKeymap,
				...foldKeymap,
				...completionKeymap,
			]),
			buildCursorTrackingExtension(),
			buildCommentTrackingExtension(),
			searchHighlightExtension,
		];

		if (direction !== 'auto') {
			extensions.push(
				EditorView.editorAttributes.of({
					dir: direction,
					style: `direction: ${direction};`,
				}),
			);
			extensions.push(
				EditorView.contentAttributes.of({
					dir: direction,
					style: `direction: ${direction};`,
				}),
			);
		}

		if (getLineNumbersEnabled()) extensions.push(lineNumbers());

		const keymapMode = getKeymapMode();
		if (keymapMode === 'vim') {
			extensions.push(vim());
		} else if (keymapMode === 'helix') {
			extensions.push(helix());
		} else if (keymapMode === 'emacs') {
			extensions.push(emacs());
		}

		return extensions;
	};

	const buildLanguageExtension = (
		info: FileTypeInfo,
		length: number,
	): Extension[] => {
		if (!getSyntaxHighlightingEnabled()) return [];

		const { builtinDiagnostics, builtinTooltips } =
			editorSettings.languageFeatures;

		return createLanguageExtension(info.fileType, {
			fileName,
			documentLength: length,
			detectedByContent: info.detectedByContent,
			enableLinting: builtinDiagnostics,
			enableTooltips: builtinTooltips,
		});
	};

	const buildHighlightExtension = useCallback(
		(): Extension =>
			getSyntaxHighlightingEnabled() ||
			editorSettings.languageFeatures.lspHighlighting
				? resolveHighlightTheme(
						editorSettings.highlightTheme || 'auto',
						resolvedVariant ?? currentVariant,
					)
				: [],
		[
			getSyntaxHighlightingEnabled,
			editorSettings.languageFeatures.lspHighlighting,
			editorSettings.highlightTheme,
			resolvedVariant,
			currentVariant,
		],
	);

	const buildLanguageSpecificExtensions = (
		info: FileTypeInfo,
		content: string,
		completionSources: CompletionSource[],
	): Extension[] => {
		const extensions: Extension[] = [];

		if (!info.isStructured) return extensions;

		const { builtinCompletion } = editorSettings.languageFeatures;
		extensions.push(createLinkNavigationExtension(fileName, content));

		if (info.isLatex || info.isTypst || info.isMarkdown) {
			const [stateExtensions, filePathPlugin, enhancedCompletionSource] =
				createFilePathAutocompleteExtension('');

			extensions.push(stateExtensions, filePathPlugin);
			extensions.push(createPasteExtension(currentFileId, fileName));

			if (info.isLatex || info.isTypst) {
				if (editorSettings.mathLiveEnabled) {
					extensions.push(
						createMathLiveExtension(
							info.fileType as 'latex' | 'typst',
							editorSettings.mathLivePreviewMode,
							editorSettings.language,
						),
					);
				}
			}

			if (builtinCompletion) {
				completionSources.push(enhancedCompletionSource);

				if (info.isLatex) {
					completionSources.push(responsiveLatexCompletion(true));
				} else if (info.isTypst) {
					completionSources.push(typstCompletionSource);
				}
			}
		} else if (info.isBib) {
			const [stateExtensions, filePathPlugin, enhancedCompletionSource] =
				createFilePathAutocompleteExtension('');

			extensions.push(stateExtensions, filePathPlugin);

			if (builtinCompletion) {
				completionSources.push(enhancedCompletionSource);
				completionSources.push(bibtexCompletionSource);
			}
		}

		return extensions;
	};

	const scheduleFilePathSync = (info: FileTypeInfo) => {
		if (!info.isStructured) return;

		if (isEditingFile && currentFileId) {
			setTimeout(async () => {
				const file = await fileStoreService.getFile(currentFileId);
				if (file && viewRef.current) {
					setCurrentFilePath(viewRef.current, file.path);
					filePathCacheService.updateCurrentFilePath(file.path);
					updateLinkNavigationFilePath(viewRef.current, file.path);
					updateLinkNavigationFileName(viewRef.current, fileName);
				}
			}, 100);
		} else if (!isEditingFile && documentId) {
			setTimeout(async () => {
				if (!viewRef.current) return;
				filePathCacheService.updateCurrentFilePath('', documentId);
				updateLinkNavigationFileName(viewRef.current, fileName);

				const allFiles = await fileStoreService.getAllFiles(
					false,
					false,
					false,
				);
				const linkedFile = allFiles.find(
					(file) => file.documentId === documentId,
				);
				if (linkedFile && viewRef.current) {
					updateLinkNavigationFilePath(viewRef.current, linkedFile.path);
				}
			}, 100);
		}
	};

	const buildKeymapExtensions = (info: FileTypeInfo): Extension[] => {
		const formatBinding = keymap.of([
			{
				key: 'Ctrl-Shift-i',
				run: (view) => {
					if (isViewOnly || !info.hasFormatter) return false;
					document.dispatchEvent(
						new CustomEvent('trigger-format', {
							detail: {
								content: view.state.doc.toString(),
								contentType: info.fileType,
								fileId: currentFileId,
								documentId,
								view,
							},
						}),
					);
					return true;
				},
			},
		]);

		const saveBinding = keymap.of([
			{
				key: 'Ctrl-s',
				run: (view) => {
					if (isViewOnly) {
						setShowSaveIndicator(true);
						setTimeout(() => setShowSaveIndicator(false), 2000);
						return true;
					}
					const content = view.state.doc.toString();
					if (isEditingFile && currentFileId) void saveFileToStorage(content);
					else if (!isEditingFile && documentId)
						void saveDocumentToLinkedFile(content);
					return true;
				},
			},
		]);

		return [formatBinding, saveBinding];
	};

	const buildAnnotationExtensions = (): Extension[] =>
		!isViewOnly && (enableComments || enableReviews)
			? [annotationSystemExtension]
			: [];

	const buildCommentExtensions = (): Extension[] => {
		if (!enableComments || isViewOnly) return [];

		const commentBinding = keymap.of([
			{
				key: 'Alt-c',
				run: (view) => {
					if (isViewOnly) return false;
					const range = view.state.selection.main;
					if (range.from === range.to) return false;
					try {
						document.dispatchEvent(
							new CustomEvent('show-comment-modal', {
								detail: { selection: range },
							}),
						);
						return true;
					} catch (error) {
						moduleLog.error('Error in commentKeymap:', error);
						return false;
					}
				},
			},
		]);

		return [commentBinding, commentSystemExtension];
	};

	const buildReviewExtensions = (): Extension[] => {
		if (!enableReviews || isViewOnly) return [];

		return [reviewSystemExtension];
	};

	// --- Yjs / collaboration connection ---
	/* biome-ignore lint/correctness/useExhaustiveDependencies: getCollabOptions identity is unstable; reconnecting on settings-driven renders causes duplicate Yjs document opens. We intentionally read the latest options only when the document connection key changes. */
	useEffect(() => {
		if (!isDocumentSelected || isEditingFile || !documentId || !projectId)
			return;

		const collectionName = `yjs_${documentId}`;

		const { doc, provider: collabProvider } = collabService.connect(
			projectId,
			collectionName,
			getCollabOptions() ?? {},
		);

		setYDoc(doc);
		setProvider(collabProvider);

		const ytext = doc.getText('codemirror');
		ytextRef.current = ytext;
		undoManagerRef.current = new UndoManager(ytext);

		return () => {
			undoManagerRef.current = null;
			collabService.disconnect(projectId, collectionName);
			setYDoc(null);
			setProvider(null);
			ytextRef.current = null;
		};
	}, [projectId, documentId, isDocumentSelected, isEditingFile]);

	useEffect(() => {
		if (!user || !projectId || !documentId || isEditingFile) return;

		collabService.setUserInfo(projectId, `yjs_${documentId}`, {
			id: user.id,
			username: user.username,
			name: user.name,
			email: user.email,
			color: user.color,
			colorLight: user.colorLight,
			passwordHash: '',
			createdAt: 0,
		});
	}, [projectId, documentId, isEditingFile, user]);

	// --- Create / recreate EditorView ---
	/* biome-ignore lint/correctness/useExhaustiveDependencies: Build helpers (buildBaseExtensions, buildKeymapExtensions, buildLanguageSpecificExtensions, buildCommentExtensions, buildLanguageExtension, scheduleFilePathSync) close over editorSettings/getXxxEnabled and are intentionally re-evaluated only on the listed triggers; settings-only changes go through the separate reconfigure effect below. yDoc and enableComments are triggers, not body reads. */
	useEffect(() => {
		if (
			!editorRef.current ||
			(!ytextRef.current && !isEditingFile) ||
			!isDocumentSelected
		) {
			return;
		}

		if (viewRef.current) {
			viewRef.current.destroy();
			viewRef.current = null;
		}

		let disposeClipboard: (() => void) | null = null;

		const contentToUse = isEditingFile
			? textContent
			: ytextRef.current?.toString() || '';

		const info = classifyFileType(fileName, contentToUse);
		const completionSources: CompletionSource[] = [];
		const extensions: Extension[] = [];
		const {
			base,
			language,
			highlight,
			languageSpecific,
			toolbar: toolbarComp,
		} = compartmentsRef.current;

		extensions.push(base.of(buildBaseExtensions(info)));
		extensions.push(
			language.of(buildLanguageExtension(info, contentToUse.length)),
		);
		const highlightExtension = buildHighlightExtension();
		extensions.push(highlight.of(highlightExtension));

		if (fileName) {
			extensions.push(
				...getGenericLSPExtensionsForFile(
					fileName,
					editorSettings.languageFeatures,
				),
			);
			completionSources.push(
				...getGenericLSPCompletionSources(
					fileName,
					editorSettings.languageFeatures,
				),
			);
		}

		if (
			info.fileType === 'latex' ||
			info.fileType === 'typst' ||
			info.fileType === 'bib'
		) {
			extensions.push(latexTypstBidiIsolates(info.fileType));
		}

		extensions.push(
			languageSpecific.of(
				buildLanguageSpecificExtensions(info, contentToUse, completionSources),
			),
		);

		let toolbarCtl: ToolbarController | null = null;
		if (info.hasToolbar && toolbarVisible) {
			toolbarCtl = createToolbarController(
				info.fileType as ToolbarFileType,
				undoManagerRef.current || undefined,
			);
		}
		toolbarControllerRef.current = toolbarCtl;
		extensions.push(toolbarComp.of(toolbarCtl ? [toolbarCtl.extension] : []));

		if (info.isStructured) {
			extensions.push(
				autocompletion({
					override: completionSources,
					maxRenderedOptions: 20,
					closeOnBlur: false,
				}),
			);
		} else {
			extensions.push(autocompletion());
		}

		if (isViewOnly) extensions.push(EditorState.readOnly.of(true));

		if (!isEditingFile && ytextRef.current && undoManagerRef.current) {
			yjsEditorBindingRef.current?.cleanup();
			yjsEditorBindingRef.current = createYjsEditorBindingExtensions(
				ytextRef.current,
				provider?.awareness,
				undoManagerRef.current,
			);
			extensions.push(...yjsEditorBindingRef.current.extensions);
		} else if (isEditingFile) {
			extensions.push(history());
			extensions.push(keymap.of(historyKeymap));
		}

		extensions.push(...buildAnnotationExtensions());
		extensions.push(...buildCommentExtensions());
		extensions.push(...buildReviewExtensions());
		extensions.push(...buildKeymapExtensions(info));

		const cachedUndoHistory =
			isEditingFile && currentFileId
				? fileUndoHistoryCache.get(currentFileId)
				: undefined;

		let state: EditorState;
		if (cachedUndoHistory) {
			try {
				state = EditorState.fromJSON(
					{
						doc: contentToUse,
						selection: { ranges: [{ anchor: 0, head: 0 }], main: 0 },
						history: cachedUndoHistory,
					},
					{ extensions },
					{ history: historyField },
				);
			} catch {
				if (currentFileId) {
					fileUndoHistoryCache.delete(currentFileId);
				}
				state = EditorState.create({ doc: contentToUse, extensions });
			}
		} else {
			state = EditorState.create({ doc: contentToUse, extensions });
		}

		try {
			const view = new EditorView({ state, parent: editorRef.current });
			viewRef.current = view;
			applyEditorAppearance(view, editorSettings);

			if (enableComments) {
				updateComments(view.state.doc.toString());
			}

			if (enableReviews) {
				document.dispatchEvent(new CustomEvent('request-track-changes'));
			}

			disposeClipboard = registerEditorClipboard(editorRef.current, viewRef);
			setToolbarController(toolbarControllerRef.current);

			scheduleFilePathSync(info);

			setTimeout(() => {
				document.dispatchEvent(
					new CustomEvent('editor-ready', {
						detail: { fileId: currentFileId, documentId, isEditingFile },
					}),
				);
			}, 50);

			if (info.isLatex || info.isTypst || info.isMarkdown) {
				filePathCacheService.updateCache();
				updateLinkNavigationFileName(view, fileName);
			}
		} catch (error) {
			moduleLog.error('Error creating editor view:', error);
		}

		return () => {
			disposeClipboard?.();
			disposeClipboard = null;

			if (viewRef.current) {
				if (isEditingFile && currentFileId) {
					const snapshot = viewRef.current.state.toJSON({
						history: historyField,
					});
					fileUndoHistoryCache.set(currentFileId, snapshot.history);
				}

				yjsEditorBindingRef.current?.cleanup();
				yjsEditorBindingRef.current = null;

				toolbarControllerRef.current = null;
				setToolbarController(null);

				viewRef.current.destroy();
				viewRef.current = null;
			}
		};
	}, [
		editorRef,
		yDoc,
		provider,
		isDocumentSelected,
		isEditingFile,
		isViewOnly,
		fileName,
		currentFileId,
		documentId,
		enableComments,
		enableReviews,
	]);

	useEffect(() => {
		const view = viewRef.current;
		if (!isEditingFile || !view) return;

		const current = view.state.doc.toString();
		if (current === textContent) return;

		let from = 0;
		const minLength = Math.min(current.length, textContent.length);
		while (from < minLength && current[from] === textContent[from]) {
			from++;
		}

		let to = current.length;
		let end = textContent.length;
		while (
			to > from &&
			end > from &&
			current[to - 1] === textContent[end - 1]
		) {
			to--;
			end--;
		}

		view.dispatch({
			changes: { from, to, insert: textContent.slice(from, end) },
		});
	}, [isEditingFile, textContent]);

	/* biome-ignore lint/correctness/useExhaustiveDependencies: Build helpers are called for live compartment reconfiguration; editorSettingsVersion is the intentional trigger for settings-driven rebuilds. */
	useEffect(() => {
		const view = viewRef.current;
		if (!view) return;

		const info = classifyFileType(fileName, view.state.doc.toString());
		const completionSources: CompletionSource[] = [];
		const {
			base,
			language,
			highlight,
			toolbar: toolbarComp,
			languageSpecific,
		} = compartmentsRef.current;

		let controller: ToolbarController | null = null;
		const toolbarExt: Extension[] =
			info.hasToolbar && toolbarVisible
				? [
						(controller = createToolbarController(
							info.fileType as ToolbarFileType,
							undoManagerRef.current || undefined,
						)).extension,
					]
				: [];

		const highlightExtension = buildHighlightExtension();

		view.dispatch({
			effects: [
				base.reconfigure(buildBaseExtensions(info)),
				language.reconfigure(
					buildLanguageExtension(info, view.state.doc.length),
				),
				highlight.reconfigure(highlightExtension),
				languageSpecific.reconfigure(
					buildLanguageSpecificExtensions(
						info,
						view.state.doc.toString(),
						completionSources,
					),
				),
				toolbarComp.reconfigure(toolbarExt),
			],
		});

		applyEditorAppearance(view, editorSettings);

		toolbarControllerRef.current = controller;
		setToolbarController(controller);
	}, [editorSettingsVersion, toolbarVisible, fileName]);

	useEffect(() => {
		const view = viewRef.current;
		if (!view) return;

		const highlightExtension = buildHighlightExtension();
		view.dispatch({
			effects:
				compartmentsRef.current.highlight.reconfigure(highlightExtension),
		});
	}, [buildHighlightExtension]);

	/* biome-ignore lint/correctness/useExhaustiveDependencies: editorSettingsVersion is the trigger to recreate the auto-saver when auto-save delay/enabled changes. */
	useEffect(() => {
		const autoSaveKey = isEditingFile ? currentFileId : documentId;

		if (autoSaveRef.current && autoSaveKey) {
			autoSaveService.clearAutoSaver(autoSaveKey);
			autoSaveRef.current = null;
		}

		if (!autoSaveKey || isViewOnly || !getAutoSaveEnabled()) return;

		const autoSaveDelay = getAutoSaveDelay();

		const setupAutoSave = () => {
			if (!viewRef.current) {
				setTimeout(setupAutoSave, 100);
				return;
			}

			autoSaveRef.current = autoSaveService.createAutoSaver(
				autoSaveKey,
				() => viewRef.current?.state?.doc?.toString() || '',
				{
					enabled: true,
					delay: autoSaveDelay,
					onSave: async (_saveKey, content) => {
						if (isEditingFile && currentFileId)
							await saveFileToStorage(content);
						else if (!isEditingFile && documentId)
							await saveDocumentToLinkedFile(content);
					},
					onError: (error) => moduleLog.error('Auto-save failed:', error),
				},
			);
		};

		setupAutoSave();

		return () => {
			if (autoSaveKey) autoSaveService.clearAutoSaver(autoSaveKey);
			autoSaveRef.current = null;
		};
	}, [
		isEditingFile,
		isViewOnly,
		currentFileId,
		documentId,
		getAutoSaveEnabled,
		getAutoSaveDelay,
		editorSettingsVersion,
		saveFileToStorage,
		saveDocumentToLinkedFile,
	]);

	useEffect(() => {
		if (!ytextRef.current || !isDocumentSelected || isEditingFile) return;

		return registerYjsBinding(ytextRef.current, {
			onUpdateContent,
			autoSaveRef,
			isUpdatingRef,
			viewRef,
			hasEmittedReadyRef,
			currentFileId,
			documentId,
			isEditingFile,
		});
	}, [
		isDocumentSelected,
		isEditingFile,
		onUpdateContent,
		currentFileId,
		documentId,
	]);

	useEffect(() => {
		const handleSetTrackChanges = (event: Event) => {
			const view = viewRef.current;
			if (!view || !enableReviews) return;

			const { tracking, author } = (event as CustomEvent).detail;
			setTrackChanges(view, { tracking, author });
		};

		document.addEventListener('set-track-changes', handleSetTrackChanges);

		return () =>
			document.removeEventListener('set-track-changes', handleSetTrackChanges);
	}, [enableReviews]);

	/* biome-ignore lint/correctness/useExhaustiveDependencies: the document identity drives re-requesting the tracking state for the newly opened document. */
	useEffect(() => {
		if (!enableReviews || !viewRef.current || !isDocumentSelected) return;

		document.dispatchEvent(new CustomEvent('request-track-changes'));
	}, [enableReviews, isDocumentSelected, currentFileId, documentId]);

	useEffect(() => {
		if (!viewRef.current) return;
		return registerEditorSearchHighlightEvents(viewRef);
	}, []);

	useEffect(() => {
		if (!viewRef.current || !isDocumentSelected) return;

		return registerEditorEventHandlers(viewRef, {
			isViewOnly,
			isEditingFile,
			currentFileId,
			documentId,
			enableComments,
			enableReviews,
			saveFileToStorage,
			saveDocumentToLinkedFile,
			setShowSaveIndicator,
		});
	}, [
		isDocumentSelected,
		isViewOnly,
		isEditingFile,
		currentFileId,
		documentId,
		enableComments,
		enableReviews,
		saveFileToStorage,
		saveDocumentToLinkedFile,
	]);

	useEffect(() => {
		return () => {
			const autoSaveKey = isEditingFile ? currentFileId : documentId;
			if (autoSaveKey) {
				const content = viewRef.current?.state?.doc?.toString();
				if (content) {
					autoSaveService
						.flushPendingSaves()
						.catch((error) =>
							moduleLog.error('Failed to flush pending saves:', error),
						);
				}
				autoSaveService.clearAutoSaver(autoSaveKey);
			}
		};
	}, [currentFileId, documentId, isEditingFile]);

	useEffect(() => {
		if (!isEditingFile || !currentFileId) return;

		const handleFileReloaded = async (e: Event) => {
			const { fileId } = (e as CustomEvent).detail;
			if (fileId !== currentFileId || !viewRef.current) return;
			const file = await fileStoreService.getFile(fileId);
			if (!file?.content) return;
			const content =
				typeof file.content === 'string'
					? file.content
					: new TextDecoder().decode(file.content);
			viewRef.current.dispatch({
				changes: {
					from: 0,
					to: viewRef.current.state.doc.length,
					insert: content,
				},
			});
		};

		document.addEventListener('file-reloaded', handleFileReloaded);
		return () =>
			document.removeEventListener('file-reloaded', handleFileReloaded);
	}, [isEditingFile, currentFileId]);

	return { viewRef, isUpdatingRef, showSaveIndicator, toolbarController };
};
