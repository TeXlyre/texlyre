// src/components/common/Icons.tsx
import type React from 'react';

export const GlobeIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='10' />
		<line x1='2' y1='12' x2='22' y2='12' />
		<path d='M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' />
	</svg>
);

export const LanguageIcon = () => (
	// 	<svg
	// 		xmlns="http://www.w3.org/2000/svg"
	// 		width="16"
	// 		height="16"
	// 		viewBox="0 0 24 24"
	// 		fill="currentColor"
	// 	>
	// 		{/* Chinese text (left side of icon) */}
	// 		<text
	// 			x="6"
	// 			y="11"
	// 			fontSize="13"
	// 			fontFamily="'Noto Sans SC', sans-serif"
	// 			fontWeight="100"
	// 			stroke="black"
	// 			strokeWidth="0.8"
	// 			textAnchor="middle"
	// 		>
	// 			文
	// 		</text>

	// 		{/* English text (center bottom of icon) */}
	// 		<text
	// 			x="16"
	// 			y="19"
	// 			fontSize="12"
	// 			fontFamily="sans-serif"
	// 			fontWeight="bold"
	// 			textAnchor="middle"
	// 		>
	// 			A
	// 		</text>

	// 		{/* Arabic character (top-right corner) */}
	// 		<text
	// 			x="20"
	// 			y="7"
	// 			fontSize="12"
	// 			fontFamily="'Cairo', sans-serif"
	// 			fontWeight="100"
	// 			stroke="black"
	// 			strokeWidth="0.8"
	// 			textAnchor="middle"
	// 		>
	// 			ع
	// 		</text>
	// 	</svg>
	// );
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='currentColor'
	>
		<path d='M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z' />
	</svg>
);

export const OfflineIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M5 12.55a11 11 0 0 1 14.08 0' />
		<path d='M1.42 9a16 16 0 0 1 21.16 0' />
		<path d='M8.53 16.11a6 6 0 0 1 6.95 0' />
		<line x1='2' y1='2' x2='22' y2='22' />
		<circle cx='12' cy='20' r='1' />
	</svg>
);

export const LogoutIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' />
		<polyline points='16 17 21 12 16 7' />
		<line x1='21' y1='12' x2='9' y2='12' />
	</svg>
);

export const ClearCompileIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M21 12a9 9 0 1 1-6.74-8.74' />
		<polyline points='16 2 14.26 3.26 16 5' />

		<polygon points='10 8 16 12 10 16 10 8' />
	</svg>
);

export const ExpandIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
		aria-hidden='true'
	>
		<path d='M8 3H5a2 2 0 0 0-2 2v3' />
		<path d='M8 3H5a2 2 0 0 0-2 2v3' transform='rotate(90 12 12)' />
		<path d='M8 3H5a2 2 0 0 0-2 2v3' transform='rotate(180 12 12)' />
		<path d='M8 3H5a2 2 0 0 0-2 2v3' transform='rotate(270 12 12)' />
	</svg>
);

export const MinimizeIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
		aria-hidden='true'
	>
		<path d='M8 3v3a2 2 0 0 1-2 2H3' />
		<path d='M8 3v3a2 2 0 0 1-2 2H3' transform='rotate(90 12 12)' />
		<path d='M8 3v3a2 2 0 0 1-2 2H3' transform='rotate(180 12 12)' />
		<path d='M8 3v3a2 2 0 0 1-2 2H3' transform='rotate(270 12 12)' />
	</svg>
);

export const DockIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
		aria-hidden='true'
	>
		<rect x='2.5' y='4' width='19' height='16' rx='2' />
		<path d='M15 4v16' />
		<path d='m8.5 9 3 3-3 3' />
	</svg>
);

export const UndockIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
		aria-hidden='true'
	>
		<rect x='2.5' y='4' width='19' height='16' rx='2' />
		<path d='M15 4v16' />
		<path d='m11.5 9-3 3 3 3' />
	</svg>
);

export const UndoIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M9 14L4 9l5-5' />
		<path d='M4 9h10.5a5.5 5.5 0 0 1 0 11H14' />
	</svg>
);

export const RedoIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M15 14l5-5-5-5' />
		<path d='M20 9H9.5a5.5 5.5 0 0 0 0 11H10' />
	</svg>
);

export const ViewIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' ry='2' />
		<line x1='9' y1='9' x2='15' y2='9' />
		<line x1='9' y1='12' x2='15' y2='12' />
		<line x1='9' y1='15' x2='15' y2='15' />
		<line x1='3' y1='9' x2='21' y2='9' />
	</svg>
);

export const ScrollIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='2' width='18' height='20' rx='2' ry='2' />
		<path d='M3 6h18' />
		<path d='M3 10h18' />
		<path d='M3 14h18' />
		<path d='M3 18h18' />
		<line x1='19' y1='8' x2='19' y2='20' />
		<line x1='17' y1='10' x2='17' y2='18' />
	</svg>
);

export const PageIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='6' y='2' width='12' height='20' rx='2' ry='2' />
		<path d='M9 6h6' />
		<path d='M9 10h6' />
		<path d='M9 14h6' />
		<polyline points='2 12 4 10 6 12' />
		<polyline points='18 12 20 10 22 12' />
	</svg>
);

export const GridIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='7' height='7' />
		<rect x='14' y='3' width='7' height='7' />
		<rect x='14' y='14' width='7' height='7' />
		<rect x='3' y='14' width='7' height='7' />
	</svg>
);

export const ListIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='8' y1='6' x2='21' y2='6' />
		<line x1='8' y1='12' x2='21' y2='12' />
		<line x1='8' y1='18' x2='21' y2='18' />
		<line x1='3' y1='6' x2='3.01' y2='6' />
		<line x1='3' y1='12' x2='3.01' y2='12' />
		<line x1='3' y1='18' x2='3.01' y2='18' />
	</svg>
);

export const LockIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='11' width='18' height='11' rx='2' ry='2' />
		<circle cx='12' cy='16' r='1' />
		<path d='M7 11V7a5 5 0 0 1 10 0v4' />
	</svg>
);

export const FileSystemIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='2' y='3' width='20' height='14' rx='2' ry='2' />
		<line x1='8' y1='21' x2='16' y2='21' />
		<line x1='12' y1='17' x2='12' y2='21' />
		<rect x='6' y='7' width='4' height='3' rx='1' />
		<rect x='14' y='7' width='4' height='3' rx='1' />
		<line x1='6' y1='13' x2='10' y2='13' />
		<line x1='14' y1='13' x2='18' y2='13' />
	</svg>
);

export const BackupIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
		<polyline points='14 2 14 8 20 8' />
		<path d='M12 18v-6' />
		<path d='M9 15l3 3 3-3' />
		<rect x='2' y='20' width='20' height='2' rx='1' />
	</svg>
);

export const FolderIcon: React.FC<{ isOpen?: boolean }> = ({
	isOpen = false,
}) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		{isOpen ? (
			<>
				<path d='M2 9V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H20a2 2 0 0 1 2 2v10a2 2 0 0 0-2 2H4a2 2 0 0 1-2-2v-1' />
				<path d='M2 13h20' />
			</>
		) : (
			<path d='M3 7v10c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-6l-2-2H5a2 2 0 0 0-2 2z' />
		)}
	</svg>
);

export const ProjectsIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z' />
		<path d='M2 9h20' />
	</svg>
);

export const TemplatesIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
		<polyline points='14 2 14 8 20 8' />
		<circle cx='12' cy='15' r='3' />
		<path d='M12 12v3' />
	</svg>
);

export const ZipFileIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
		<polyline points='14 2 14 8 20 8' />
		<line x1='10' y1='9' x2='10' y2='11' />
		<line x1='10' y1='13' x2='10' y2='15' />
		<line x1='10' y1='17' x2='10' y2='19' />
	</svg>
);

export const BibliographyIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20' />
		<path d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' />
		<path d='M14 2v8l-2-2-2 2V2' />
	</svg>
);

export const FitToWidthIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='4 9 2 12 4 15' />
		<polyline points='20 9 22 12 20 15' />
		<line x1='2' y1='12' x2='22' y2='12' />
		<rect x='6' y='4' width='12' height='16' rx='2' ry='2' />
	</svg>
);

export const FitToHeightIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='9 4 12 2 15 4' />
		<polyline points='9 20 12 22 15 20' />
		<line x1='12' y1='2' x2='12' y2='22' />
		<rect x='4' y='6' width='16' height='12' rx='2' ry='2' />
	</svg>
);

export const FileIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z' />
		<polyline points='14 2 14 8 20 8' />
	</svg>
);

export const UnknownFileIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z' />
		<polyline points='14 2 14 8 20 8' />
		<text x='12' y='16' textAnchor='middle' fontSize='12' fill='currentColor'>
			X
		</text>
	</svg>
);

export const TempFileIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z' />
		<polyline points='14 2 14 8 20 8' />
		<path d='M12 11v6' />
		<circle cx='12' cy='14' r='1' />
		<circle cx='12' cy='17' r='1' opacity='0.5' />
	</svg>
);

export const FileTextIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z' />
		<polyline points='14 2 14 8 20 8' />
		<line x1='16' y1='13' x2='8' y2='13' />
		<line x1='16' y1='17' x2='8' y2='17' />
		<line x1='10' y1='9' x2='8' y2='9' />
	</svg>
);

export const MinusIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='5' y1='12' x2='19' y2='12' />
	</svg>
);

export const PlusIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='12' y1='5' x2='12' y2='19' />
		<line x1='5' y1='12' x2='19' y2='12' />
	</svg>
);

export const FilePlusIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z' />
		<polyline points='14 2 14 8 20 8' />
		<line x1='12' y1='11' x2='12' y2='17' />
		<line x1='9' y1='14' x2='15' y2='14' />
	</svg>
);

export const ProjectsPlusIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z' />
		<path d='M2 9h20' />
		<line x1='12' y1='13' x2='12' y2='17' />
		<line x1='10' y1='15' x2='14' y2='15' />
	</svg>
);

export const FolderPlusIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z' />
		<line x1='12' y1='11' x2='12' y2='17' />
		<line x1='9' y1='14' x2='15' y2='14' />
	</svg>
);

export const FolderOpenIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2' />
	</svg>
);

export const NewProjectIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='10' />
		<line x1='12' y1='8' x2='12' y2='16' />
		<line x1='8' y1='12' x2='16' y2='12' />
	</svg>
);

export const TextFormatterIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M3 6h18' />
		<path d='M7 12h10' />
		<path d='M10 18h4' />
		<line x1='3' y1='6' x2='3' y2='18' />
	</svg>
);

export const BarChartIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='12' y1='20' x2='12' y2='10' />
		<line x1='18' y1='20' x2='18' y2='4' />
		<line x1='6' y1='20' x2='6' y2='16' />
	</svg>
);

export const WordCountIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='4' y1='9' x2='20' y2='9' />
		<line x1='4' y1='15' x2='20' y2='15' />
		<line x1='10' y1='3' x2='8' y2='21' />
		<line x1='16' y1='3' x2='14' y2='21' />
	</svg>
);

export const DuplicateIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='8' height='8' rx='1' ry='1' />
		<rect x='13' y='3' width='8' height='8' rx='1' ry='1' />
		<rect x='3' y='13' width='8' height='8' rx='1' ry='1' />
		<rect x='13' y='13' width='8' height='8' rx='1' ry='1' />
	</svg>
);

export const UrlIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='2' y='5' width='20' height='14' rx='2' />
		<line x1='2' y1='9' x2='22' y2='9' />
		<text
			x='12'
			y='16.2'
			textAnchor='middle'
			fontSize='7'
			fontWeight='500'
			stroke='none'
			fill='currentColor'
		>
			www
		</text>
	</svg>
);

export const CopyUrlIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='9' y='9' width='13' height='13' rx='2' ry='2' />
		<path d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' />
		<line x1='12' y1='15' x2='18' y2='15' />
		<line x1='15' y1='12' x2='15' y2='18' />
	</svg>
);

export const CopyIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='9' y='9' width='13' height='13' rx='2' ry='2' />
		<path d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' />
	</svg>
);

export const DownloadIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='4' ry='4' />
		<polyline points='8 13 12 17 16 13' />
		<line x1='12' y1='7' x2='12' y2='17' />
	</svg>
);

export const UploadIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='4' ry='4' />
		<polyline points='16 11 12 7 8 11' />
		<line x1='12' y1='17' x2='12' y2='7' />
	</svg>
);

export const TrackChangesIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='3' y1='6' x2='14' y2='6' />
		<line x1='3' y1='11' x2='9' y2='11' />
		<line x1='3' y1='16' x2='7' y2='16' />
		<path d='M19.4 9.6a1.9 1.9 0 0 0-2.7 0L11 15.3l-.7 3.4 3.4-.7 5.7-5.7a1.9 1.9 0 0 0 0-2.7z' />
	</svg>
);

export const ReviewPanelIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='4' width='18' height='16' rx='2' />
		<line x1='13' y1='4' x2='13' y2='20' />
		<line x1='6' y1='9' x2='10' y2='9' />
		<line x1='6' y1='14' x2='10' y2='14' />
		<line x1='15.5' y1='9' x2='18.5' y2='9' />
		<line x1='17' y1='7.5' x2='17' y2='10.5' />
		<line x1='15.5' y1='15' x2='18.5' y2='15' />
	</svg>
);

export const ResolveIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='9' />
		<polyline points='8.5 12 11 14.5 15.5 9.5' />
	</svg>
);

export const CommentIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' />
	</svg>
);

export const ChatIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' />
		<circle cx='9' cy='10' r='1' fill='currentColor' />
		<circle cx='12' cy='10' r='1' fill='currentColor' />
		<circle cx='15' cy='10' r='1' fill='currentColor' />
	</svg>
);

export const ExportIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' />
		<polyline points='7 10 12 15 17 10' />
		<line x1='12' y1='15' x2='12' y2='3' />
	</svg>
);

export const ImportIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7' />
		<polyline points='7 9 12 4 17 9' />
		<line x1='12' y1='4' x2='12' y2='16' />
	</svg>
);

export const FolderImportIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 9V7a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2' />
		<path d='M2 14h12' />
		<path d='m11 11 3 3-3 3' />
	</svg>
);

export const UpdateIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' />
		<path d='M21 3v5h-5' />
		<path d='M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' />
		<path d='M3 21v-5h5' />

		<circle cx='12' cy='12' r='2.25' fill='currentColor' stroke='none' />
	</svg>
);

export const StorageIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<ellipse cx='12' cy='5' rx='9' ry='3' />
		<path d='M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5' />
		<path d='M3 12c0 1.7 4 3 9 3s9-1.3 9-3' />
	</svg>
);

export const SyncIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' />
		<path d='M21 3v5h-5' />
		<path d='M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' />
		<path d='M3 21v-5h5' />
	</svg>
);

export const DisconnectIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' />
		<path d='M21 3v5h-5' />
		<path d='M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' />
		<path d='M3 21v-5h5' />
		<line x1='3' y1='3' x2='21' y2='21' />
	</svg>
);

export const InfoIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='10' />
		<line x1='12' y1='16' x2='12' y2='12' />
		<line x1='12' y1='8' x2='12.01' y2='8' />
	</svg>
);

export const KeyboardIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='2' y='4' width='20' height='16' rx='2' />
		<path d='M6 8h.01' />
		<path d='M10 8h.01' />
		<path d='M14 8h.01' />
		<path d='M18 8h.01' />
		<path d='M8 12h.01' />
		<path d='M12 12h.01' />
		<path d='M16 12h.01' />
		<path d='M7 16h10' />
	</svg>
);

export const TrashIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='3 6 5 6 21 6' />
		<path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
	</svg>
);

export const LinkIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71' />
		<path d='M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' />
	</svg>
);

export const UnlinkIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M18.84 12.25l1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71' />
		<path d='M5.17 11.75l-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71' />
		<line x1='8' y1='2' x2='8' y2='5' />
		<line x1='2' y1='8' x2='5' y2='8' />
		<line x1='16' y1='19' x2='16' y2='22' />
		<line x1='19' y1='16' x2='22' y2='16' />
	</svg>
);

export const DiskLinkedIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z' />
		<polyline points='14 2 14 8 20 8' />
		<path d='M8 15h8' />
		<path d='M10 12l-3 3 3 3' />
		<path d='M14 12l3 3-3 3' />
	</svg>
);

export const GoToDefinitionIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='9 6 15 12 9 18' />
		<line x1='4' y1='4' x2='4' y2='20' />
		<line x1='18' y1='12' x2='21' y2='12' />
	</svg>
);

export const UpgradeAccountIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' />
		<circle cx='8.5' cy='7' r='4' />
		<line x1='19' y1='14' x2='19' y2='8' />
		<polyline points='16 11 19 8 22 11' />
	</svg>
);

export const ChevronLeftIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='15 18 9 12 15 6' />
	</svg>
);

export const ChevronRightIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='9 18 15 12 9 6' />
	</svg>
);

export const ChevronDownIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='6 9 12 15 18 9' />
	</svg>
);

export const ChevronUpIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='6 15 12 9 18 15' />
	</svg>
);

export const EditIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' />
		<path d='M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' />
	</svg>
);

export const EditFileIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M11 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9' />
		<path d='M20 5V2' />
		<path d='M9 13l-2 1 1-2 10-10a2.121 2.121 0 0 1 3 3L9 13z' />
	</svg>
);

export const EditingViewIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
		<polyline points='14 2 14 8 20 8' />
		<path d='M8 7h3' />
		<path d='M8 11h2' />

		<path d='M9 15l-1 4 4-1 8.5-8.5a2.12 2.12 0 0 0-3-3L9 15z' />

		<path
			d='M16.75 7.25l2.5-2.5 3 3-2.5 2.5z'
			fill='currentColor'
			stroke='currentColor'
		/>

		<path d='M16 8l3 3' />
	</svg>
);

export const OutputIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
		<polyline points='14 2 14 8 20 8' />
		<path d='M12 11l-3 3 3 3' />
		<path d='M15 14h-6' />
	</svg>
);

export const ShareIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='18' cy='5' r='3' />
		<circle cx='6' cy='12' r='3' />
		<circle cx='18' cy='19' r='3' />
		<line x1='8.59' y1='13.51' x2='15.42' y2='17.49' />
		<line x1='15.41' y1='6.51' x2='8.59' y2='10.49' />
	</svg>
);

export const CloseIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='24'
		height='24'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='18' y1='6' x2='6' y2='18' />
		<line x1='6' y1='6' x2='18' y2='18' />
	</svg>
);

export const UserIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2' />
		<circle cx='12' cy='7' r='4' />
	</svg>
);

export const RefreshIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M21 12a9 9 0 1 1-8.5-8.98L15 6' />
		<path d='M15 2v4h-4' />
	</svg>
);

export const UsersIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' />
		<circle cx='9' cy='7' r='4' />
		<path d='M22 21v-2a4 4 0 0 0-3-3.87' />
		<path d='M16 3.13a4 4 0 0 1 0 7.75' />
	</svg>
);

export const SunIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='5' />
		<line x1='12' y1='1' x2='12' y2='3' />
		<line x1='12' y1='21' x2='12' y2='23' />
		<line x1='4.22' y1='4.22' x2='5.64' y2='5.64' />
		<line x1='18.36' y1='18.36' x2='19.78' y2='19.78' />
		<line x1='1' y1='12' x2='3' y2='12' />
		<line x1='21' y1='12' x2='23' y2='12' />
		<line x1='4.22' y1='19.78' x2='5.64' y2='18.36' />
		<line x1='18.36' y1='5.64' x2='19.78' y2='4.22' />
	</svg>
);

export const MoonIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' />
	</svg>
);

export const StarIcon: React.FC<{ filled?: boolean }> = ({
	filled = false,
}) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill={filled ? 'currentColor' : 'none'}
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' />
	</svg>
);

export const PlayIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polygon points='5 3 19 12 5 21 5 3' />
	</svg>
);

export const StopIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' ry='2' />
	</svg>
);

export const PauseIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='6' y='4' width='4' height='16' rx='1' ry='1' />
		<rect x='14' y='4' width='4' height='16' rx='1' ry='1' />
	</svg>
);

export const VolumeIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polygon points='11 5 6 9 2 9 2 15 6 15 11 19 11 5' />
		<path d='M15.54 8.46a5 5 0 0 1 0 7.07' />
		<path d='M19.07 4.93a10 10 0 0 1 0 14.14' />
	</svg>
);

export const VolumeMuteIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polygon points='11 5 6 9 2 9 2 15 6 15 11 19 11 5' />
		<line x1='23' y1='9' x2='17' y2='15' />
		<line x1='17' y1='9' x2='23' y2='15' />
	</svg>
);

export const SettingsIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='3' />
		<path d='M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z' />
	</svg>
);

export const MoreVerticalIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 16 16'
		fill='currentColor'
	>
		<circle cx='8' cy='2' r='1.5' />
		<circle cx='8' cy='8' r='1.5' />
		<circle cx='8' cy='14' r='1.5' />
	</svg>
);

export const MoreHorizontalIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='1' />
		<circle cx='19' cy='12' r='1' />
		<circle cx='5' cy='12' r='1' />
	</svg>
);

export const SaveIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z' />
		<polyline points='17 21 17 13 7 13 7 21' />
		<polyline points='7 3 7 8 15 8' />
	</svg>
);

export const GitPushIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='16 16 12 12 8 16' />
		<line x1='12' y1='12' x2='12' y2='21' />
		<path d='M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3' />
		<polyline points='16 16 12 12 8 16' />
	</svg>
);

export const GitBranchIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='6' y1='3' x2='6' y2='15' />
		<circle cx='18' cy='6' r='3' />
		<circle cx='6' cy='18' r='3' />
		<path d='M18 9a9 9 0 0 1-9 9' />
	</svg>
);

export const HistoryIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M3 12a9 9 0 1 0 3-6.7L3 8' />
		<path d='M3 3v5h5' />
		<path d='M12 7v5l3 2' />
	</svg>
);

export const RepositoryIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20' />
		<path d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' />
		<path d='M8 6h7' />
		<path d='M8 10h5' />
	</svg>
);

export const GitRemoteIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='5' width='9' height='14' rx='1.5' />
		<path d='M6 9h3' />
		<path d='M6 13h3' />
		<path d='M14 9h6' />
		<polyline points='17 6 20 9 17 12' />
		<path d='M20 15h-6' />
		<polyline points='17 12 14 15 17 18' />
	</svg>
);

export const KeyIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='7.5' cy='15.5' r='5.5' />
		<path d='M21 2l-9.6 9.6' />
		<path d='M15.5 7.5l3 3L22 7l-3-3' />
	</svg>
);

// https://fidoalliance.org/passkey-download/
export const PasskeyIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
	<svg
		className='passkey-icon'
		xmlns='http://www.w3.org/2000/svg'
		width={size}
		height={size}
		viewBox='0 0 216 216'
		role='img'
		aria-label='Passkey'
	>
		<path
			className='passkey-mark-primary'
			fillRule='evenodd'
			clipRule='evenodd'
			d='M172.32,96.79c0,13.78-8.48,25.5-20.29,29.78l7.14,11.83l-10.57,13l10.57,12.71l-17.04,22.87l-12.01-12.82v-25.9v-22.56c-10.68-4.85-18.15-15.97-18.15-28.91c0-17.4,13.51-31.51,30.18-31.51C158.81,65.28,172.32,79.39,172.32,96.79z M142.14,101.61c4.02,0,7.28-3.4,7.28-7.6c0-4.2-3.26-7.61-7.28-7.61s-7.28,3.4-7.28,7.61C134.85,98.21,138.12,101.61,142.14,101.61z'
		/>
		<path
			className='passkey-mark-secondary'
			fillRule='evenodd'
			clipRule='evenodd'
			d='M172.41,96.88c0,13.62-8.25,25.23-19.83,29.67l6.58,11.84l-9.73,13l9.73,12.71l-17.03,23.05v-25.9v-32.77v-26.87c4.02,0,7.28-3.41,7.28-7.6c0-4.2-3.26-7.61-7.28-7.61V65.28C158.86,65.28,172.41,79.43,172.41,96.88z'
		/>
		<path
			className='passkey-mark-primary'
			fillRule='evenodd'
			clipRule='evenodd'
			d='M120.24,131.43c-9.75-8-16.3-20.3-17.2-34.27H50.8c-10.96,0-19.84,9.01-19.84,20.13v25.17c0,5.56,4.44,10.07,9.92,10.07h69.44c5.48,0,9.92-4.51,9.92-10.07V131.43z'
		/>
		<path
			className='passkey-mark-primary'
			d='M73.16,91.13c-2.42-0.46-4.82-0.89-7.11-1.86C57.4,85.64,52.36,78.95,50.73,69.5c-1.12-6.47-0.59-12.87,2.03-18.92c3.72-8.6,10.39-13.26,19.15-14.84c5.24-0.94,10.46-0.73,15.5,1.15c7.59,2.82,12.68,8.26,15.03,16.24c2.38,8.05,2.03,16.1-1.56,23.72c-3.72,7.96-10.21,12.23-18.42,13.9c-0.68,0.14-1.37,0.27-2.05,0.41C78,91.13,75.58,91.13,73.16,91.13z'
		/>
	</svg>
);

export const CleanIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21' />
		<path d='M22 21H7' />
		<path d='m5 11 9 9' />
	</svg>
);

export const OptionsIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='4' y1='21' x2='4' y2='14' />
		<line x1='4' y1='10' x2='4' y2='3' />
		<line x1='12' y1='21' x2='12' y2='12' />
		<line x1='12' y1='8' x2='12' y2='3' />
		<line x1='20' y1='21' x2='20' y2='16' />
		<line x1='20' y1='12' x2='20' y2='3' />
		<line x1='1' y1='14' x2='7' y2='14' />
		<line x1='9' y1='8' x2='15' y2='8' />
		<line x1='17' y1='16' x2='23' y2='16' />
	</svg>
);

export const ReplaceIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M14 4c0-1.1.9-2 2-2' />
		<path d='M20 2c1.1 0 2 .9 2 2' />
		<path d='M22 8c0 1.1-.9 2-2 2' />
		<path d='M16 10c-1.1 0-2-.9-2-2' />
		<path d='m3 7 3 3 3-3' />
		<path d='M6 10V5c0-1.7 1.3-3 3-3h7' />
		<rect width='8' height='8' x='2' y='14' rx='2' />
	</svg>
);

export const SearchIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='11' cy='11' r='8' />
		<path d='m21 21-4.35-4.35' />
	</svg>
);

export const ZoomInIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='11' cy='11' r='8' />
		<path d='M21 21l-4.35-4.35' />
		<line x1='11' y1='8' x2='11' y2='14' />
		<line x1='8' y1='11' x2='14' y2='11' />
	</svg>
);

export const ZoomOutIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='11' cy='11' r='8' />
		<path d='M21 21l-4.35-4.35' />
		<line x1='8' y1='11' x2='14' y2='11' />
	</svg>
);

export const RotateIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='23 4 23 10 17 10' />
		<polyline points='1 20 1 14 7 14' />
		<path d='M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15' />
	</svg>
);

export const FlipHorizontalIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3' />
		<path d='M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3' />
		<line x1='12' y1='20' x2='12' y2='4' />
	</svg>
);

export const FlipVerticalIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3' />
		<path d='M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3' />
		<line x1='4' y1='12' x2='20' y2='12' />
	</svg>
);

export const MoveIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='bevel'
	>
		<polyline points='5 9 2 12 5 15' />
		<polyline points='9 5 12 2 15 5' />
		<polyline points='15 19 12 22 9 19' />
		<polyline points='19 9 22 12 19 15' />
		<line x1='2' y1='12' x2='22' y2='12' />
		<line x1='12' y1='2' x2='12' y2='22' />
	</svg>
);

export const ContrastIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='10' />
		<path d='M12 2a10 10 0 0 0 0 20z' fill='currentColor' />
	</svg>
);

export const BrightnessIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='5' />
		<line x1='12' y1='1' x2='12' y2='3' />
		<line x1='12' y1='21' x2='12' y2='23' />
		<line x1='4.22' y1='4.22' x2='5.64' y2='5.64' />
		<line x1='18.36' y1='18.36' x2='19.78' y2='19.78' />
		<line x1='1' y1='12' x2='3' y2='12' />
		<line x1='21' y1='12' x2='23' y2='12' />
		<line x1='4.22' y1='19.78' x2='5.64' y2='18.36' />
		<line x1='18.36' y1='5.64' x2='19.78' y2='4.22' />
	</svg>
);

export const BrightnessDownIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='3' />
		<line x1='12' y1='1' x2='12' y2='3' />
		<line x1='12' y1='21' x2='12' y2='23' />
		<line x1='4.22' y1='4.22' x2='5.64' y2='5.64' />
		<line x1='18.36' y1='18.36' x2='19.78' y2='19.78' />
		<line x1='1' y1='12' x2='3' y2='12' />
		<line x1='21' y1='12' x2='23' y2='12' />
		<line x1='4.22' y1='19.78' x2='5.64' y2='18.36' />
		<line x1='18.36' y1='5.64' x2='19.78' y2='4.22' />
		<line x1='8' y1='12' x2='16' y2='12' />
	</svg>
);

export const ContrastDownIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='10' />
		<path d='M12 6a6 6 0 0 0 0 12z' fill='currentColor' />
		<line x1='8' y1='12' x2='16' y2='12' />
	</svg>
);

export const ResetIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='1 4 1 10 7 10' />
		<path d='M3.51 15a9 9 0 1 0 2.13-9.36L1 10' />
	</svg>
);

export const CheckIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='20 6 9 17 4 12' />
	</svg>
);

export const AlertCircleIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='10' />
		<line x1='12' y1='8' x2='12' y2='12' />
		<line x1='12' y1='16' x2='12.01' y2='16' />
	</svg>
);

export const LoaderIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='12' y1='2' x2='12' y2='6' />
		<line x1='12' y1='18' x2='12' y2='22' />
		<line x1='4.93' y1='4.93' x2='7.76' y2='7.76' />
		<line x1='16.24' y1='16.24' x2='19.07' y2='19.07' />
		<line x1='2' y1='12' x2='6' y2='12' />
		<line x1='18' y1='12' x2='22' y2='12' />
		<line x1='4.93' y1='19.07' x2='7.76' y2='16.24' />
		<line x1='16.24' y1='7.76' x2='19.07' y2='4.93' />
	</svg>
);

export const ExternalLinkIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' />
		<polyline points='15,3 21,3 21,9' />
		<line x1='10' y1='14' x2='21' y2='3' />
	</svg>
);

export const LocateIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='12' y1='2' x2='12' y2='5' />
		<line x1='12' y1='19' x2='12' y2='22' />
		<line x1='2' y1='12' x2='5' y2='12' />
		<line x1='19' y1='12' x2='22' y2='12' />
		<circle cx='12' cy='12' r='7' />
		<circle cx='12' cy='12' r='1' />
	</svg>
);

export const HeaderShowIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='4' width='18' height='16' rx='1' />
		<line x1='3' y1='9' x2='21' y2='9' />
	</svg>
);

export const ToolbarShowIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='4' width='18' height='4' rx='1' />
		<rect x='3' y='10' width='18' height='10' rx='1' />
	</svg>
);

export const ToolbarBoldIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='3'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z' />
		<path d='M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z' />
	</svg>
);

export const ToolbarItalicIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='19' y1='4' x2='10' y2='4' />
		<line x1='14' y1='20' x2='5' y2='20' />
		<line x1='15' y1='4' x2='9' y2='20' />
	</svg>
);

export const ToolbarUnderlineIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M6 4v6a6 6 0 0 0 12 0V4' />
		<line x1='4' y1='20' x2='20' y2='20' />
	</svg>
);

export const ToolbarStrikeIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='4' y1='12' x2='20' y2='12' />
		<path d='M17.5 7.5c-.5-1.5-2.2-3-5.5-3-4 0-6 2.5-6 5 0 1.5.5 2.5 2 3.5' />
		<path d='M12 12c4 0 6 1.5 6 4 0 2.5-2 4.5-6 4.5-3.5 0-5.5-2-6-4' />
	</svg>
);

export const ToolbarEmphIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M12 19l-7-7 7-7' />
		<path d='M19 19l-7-7 7-7' />
	</svg>
);

export const ToolbarMonospaceIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='4 17 10 11 4 5' />
		<line x1='12' y1='19' x2='20' y2='19' />
	</svg>
);

export const ToolbarHeading1Icon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 12h8' />
		<path d='M4 18V6' />
		<path d='M12 18V6' />
		<path d='M17 12v6' />
		<path d='M17 12l-2-2' />
	</svg>
);

export const ToolbarHeading2Icon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 12h8' />
		<path d='M4 18V6' />
		<path d='M12 18V6' />
		<path d='M21 18h-4c0-4 4-3 4-6 0-1.5-1-2.5-2.5-2.5S16 10.5 16 12' />
	</svg>
);

export const ToolbarHeading3Icon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 12h8' />
		<path d='M4 18V6' />
		<path d='M12 18V6' />
		<path d='M17.5 10.5c1.5 0 2.5.5 2.5 2s-1 2-2.5 2c1.5 0 2.5.5 2.5 2s-1 2-2.5 2' />
	</svg>
);

export const ToolbarHeading4Icon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 12h8' />
		<path d='M4 18V6' />
		<path d='M12 18V6' />
		<path d='M16 10v4h4' />
		<path d='M20 10v8' />
	</svg>
);

export const ToolbarBulletListIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='9' y1='6' x2='20' y2='6' />
		<line x1='9' y1='12' x2='20' y2='12' />
		<line x1='9' y1='18' x2='20' y2='18' />
		<circle cx='5' cy='6' r='1' fill='currentColor' />
		<circle cx='5' cy='12' r='1' fill='currentColor' />
		<circle cx='5' cy='18' r='1' fill='currentColor' />
	</svg>
);

export const ToolbarNumberListIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='10' y1='6' x2='21' y2='6' />
		<line x1='10' y1='12' x2='21' y2='12' />
		<line x1='10' y1='18' x2='21' y2='18' />
		<path d='M4 6h1v4' />
		<path d='M4 10h2' />
		<path d='M6 18H4c0-1 2-2 2-3s-1-1.5-2-1' />
	</svg>
);

export const ToolbarTaskListIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='10' y1='6' x2='21' y2='6' />
		<line x1='10' y1='12' x2='21' y2='12' />
		<line x1='10' y1='18' x2='21' y2='18' />
		<rect x='3' y='4' width='4' height='4' rx='1' />
		<path d='M4 12l1 1 2-2' />
		<rect x='3' y='16' width='4' height='4' rx='1' />
	</svg>
);

export const ToolbarTermListIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='4' y1='6' x2='20' y2='6' />
		<line x1='8' y1='12' x2='20' y2='12' />
		<line x1='4' y1='18' x2='20' y2='18' />
	</svg>
);

export const ToolbarMathInlineIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M6 4l6 16' />
		<path d='M12 4l6 16' />
		<path d='M4 12h8' />
		<path d='M12 12h8' />
	</svg>
);

export const ToolbarMathBlockIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' />
		<path d='M8 8l4 8' />
		<path d='M12 8l4 8' />
		<path d='M7 12h5' />
		<path d='M12 12h5' />
	</svg>
);

export const ToolbarEquationIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='5' y1='9' x2='19' y2='9' />
		<line x1='5' y1='15' x2='19' y2='15' />
	</svg>
);

export const ToolbarImageIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' ry='2' />
		<circle cx='8.5' cy='8.5' r='1.5' />
		<polyline points='21 15 16 10 5 21' />
	</svg>
);

export const ToolbarTableIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' ry='2' />
		<line x1='3' y1='9' x2='21' y2='9' />
		<line x1='3' y1='15' x2='21' y2='15' />
		<line x1='9' y1='3' x2='9' y2='21' />
		<line x1='15' y1='3' x2='15' y2='21' />
	</svg>
);

export const ToolbarCodeInlineIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<polyline points='16 18 22 12 16 6' />
		<polyline points='8 6 2 12 8 18' />
	</svg>
);

export const ToolbarCodeBlockIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' />
		<polyline points='9 8 5 12 9 16' />
		<polyline points='15 8 19 12 15 16' />
	</svg>
);

export const ToolbarHyperlinkIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='12' cy='12' r='10' />
		<line x1='2' y1='12' x2='22' y2='12' />
		<path d='M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' />
	</svg>
);

export const ToolbarQuoteIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21z' />
		<path d='M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3z' />
	</svg>
);

export const ToolbarRowAddBeforeIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' />
		<line x1='3' y1='15' x2='21' y2='15' />
		<line x1='12' y1='6' x2='12' y2='12' />
		<line x1='9' y1='9' x2='15' y2='9' />
	</svg>
);

export const ToolbarRowAddAfterIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' />
		<line x1='3' y1='9' x2='21' y2='9' />
		<line x1='12' y1='12' x2='12' y2='18' />
		<line x1='9' y1='15' x2='15' y2='15' />
	</svg>
);

export const ToolbarRowRemoveIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' />
		<line x1='3' y1='12' x2='21' y2='12' />
		<line x1='9' y1='8' x2='15' y2='8' />
	</svg>
);

export const ToolbarColAddBeforeIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' />
		<line x1='15' y1='3' x2='15' y2='21' />
		<line x1='6' y1='12' x2='12' y2='12' />
		<line x1='9' y1='9' x2='9' y2='15' />
	</svg>
);

export const ToolbarColAddAfterIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' />
		<line x1='9' y1='3' x2='9' y2='21' />
		<line x1='12' y1='12' x2='18' y2='12' />
		<line x1='15' y1='9' x2='15' y2='15' />
	</svg>
);

export const ToolbarColRemoveIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<rect x='3' y='3' width='18' height='18' rx='2' />
		<line x1='12' y1='3' x2='12' y2='21' />
		<line x1='16' y1='9' x2='16' y2='15' />
	</svg>
);

export const ToolbarSuperscriptIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 18v-6l6-6' />
		<path d='M10 6v12' />
		<path d='M18 6h-3v3' />
	</svg>
);

export const ToolbarSubscriptIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 6v6l6 6' />
		<path d='M10 18V6' />
		<path d='M18 18h-3v3' />
	</svg>
);

export const ToolbarFootnoteIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 7h16M4 12h16M4 17h10' />
		<circle cx='19' cy='17' r='2.5' fill='currentColor' stroke='none' />
		<text
			x='19'
			y='18.5'
			textAnchor='middle'
			fontSize='8'
			fill='white'
			fontWeight='bold'
		>
			1
		</text>
	</svg>
);

export const ToolbarReferenceIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20' />
		<path d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' />
		<circle cx='12' cy='12' r='2' />
		<path d='M12 10v4' />
	</svg>
);

export const ToolbarCitationIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M4 19.5A2.5 2.5 0 0 1 6.5 17H20' />
		<path d='M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' />
		<path d='M9 10h6' />
		<path d='M9 14h6' />
	</svg>
);

export const ToolbarLabelIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z' />
		<line x1='7' y1='7' x2='7.01' y2='7' />
	</svg>
);

export const ToolbarColorIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<circle cx='13.5' cy='6.5' r='.5' />
		<circle cx='17.5' cy='10.5' r='.5' />
		<circle cx='8.5' cy='7.5' r='.5' />
		<circle cx='6.5' cy='12.5' r='.5' />
		<path d='M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z' />
	</svg>
);

export const ToolbarHighlightIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<path d='m9 11-6 6v3h9l3-3' />
		<path d='m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4' />
	</svg>
);

export const ToolbarDescriptionIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='14'
		height='14'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
	>
		<line x1='8' y1='6' x2='21' y2='6' />
		<line x1='8' y1='12' x2='21' y2='12' />
		<line x1='8' y1='18' x2='21' y2='18' />
		<line x1='3' y1='6' x2='3.01' y2='6' />
		<line x1='3' y1='12' x2='3.01' y2='12' />
		<line x1='3' y1='18' x2='3.01' y2='18' />
		<path d='M3 6h2v2H3z' />
	</svg>
);

export const ChelysIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='140 420 400 400'
		fill='currentColor'
		aria-hidden='true'
	>
		<path d='M271 524C284 515 300 510 304 492C308 480 314 469 322 461C333 449 346 449 357 461C366 470 371 482 375 492C379 505 393 515 407 524L394 554C373 539 354 522 334 527C314 531 298 542 285 555Z' />
		<path d='M196 533C215 512 250 503 269 521Q277 529 268 537L235 573H198Q177 572 185 554ZM484 533C465 512 430 503 411 521Q403 529 412 537L445 573H482Q503 572 495 554Z' />
		<path d='M232 711L260 691L247 725Q243 736 274 763Q282 776 260 789L236 799Q211 809 218 785ZM448 711L420 691L433 725Q437 736 406 763Q398 776 420 789L444 799Q469 809 462 785ZM328 778H352L340 811Z' />
		<ellipse
			cx='340'
			cy='646'
			rx='119'
			ry='136'
			fill='none'
			stroke='currentColor'
			strokeWidth='20'
		/>
		<ellipse cx='340' cy='646' rx='87' ry='104' />
	</svg>
);

export const MailIcon: React.FC = () => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width='16'
		height='16'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'
		aria-hidden='true'
	>
		<rect x='3' y='5' width='18' height='14' rx='2' />
		<path d='m3 7 9 6 9-6' />
	</svg>
);
