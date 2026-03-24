import { FILE_ICONS } from '../data/files';

export default function FileIcon({ type, size = 'sm' }) {
    const icon = FILE_ICONS[type] || { color: '#858585', label: '?' };
    const sizeClass = size === 'sm' ? 'text-[10px] w-[18px] h-[18px]' : 'text-xs w-5 h-5';

    return (
        <span
            className={`inline-flex items-center justify-center font-bold rounded-sm flex-shrink-0 ${sizeClass}`}
            style={{ color: icon.color }}
        >
            {icon.label}
        </span>
    );
}
