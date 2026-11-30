import { useEffect, useMemo, useRef, useState } from 'react';
import FileIcon from './FileIcon';
import { SEARCH_INDEX } from '../data/searchIndex';

function highlight(text, query) {
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escaped})`, 'ig'));
    return parts.map((part, i) =>
        part.toLowerCase() === query.toLowerCase() ? (
            <mark key={i} className="bg-[#613214] text-[#f0c674] rounded-sm px-0.5">
                {part}
            </mark>
        ) : (
            <span key={i}>{part}</span>
        )
    );
}

export default function SearchSidebar({ onResultSelect }) {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const trimmed = query.trim();

    const results = useMemo(() => {
        if (!trimmed) return [];
        const needle = trimmed.toLowerCase();
        return SEARCH_INDEX.map((file) => ({
            file,
            nameMatch: file.name.toLowerCase().includes(needle),
            matches: file.lines.filter((line) => line.text.toLowerCase().includes(needle)),
        })).filter((entry) => entry.nameMatch || entry.matches.length > 0);
    }, [trimmed]);

    const matchCount = results.reduce((sum, entry) => sum + entry.matches.length, 0);

    return (
        <div className="hidden md:flex flex-col w-[300px] bg-vscode-sidebar border-r border-vscode-border flex-shrink-0 select-none min-h-0">
            <div className="flex items-center px-4 h-[35px] flex-shrink-0">
                <span className="text-[11px] uppercase tracking-wider text-vscode-textMuted font-semibold">
                    Search
                </span>
            </div>

            <div className="px-3 pb-2 flex-shrink-0">
                <input
                    ref={inputRef}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search"
                    aria-label="Search portfolio"
                    className="w-full bg-vscode-inputBg text-[13px] text-vscode-text placeholder:text-vscode-textMuted px-2 py-1.5 rounded-sm outline-none border border-transparent focus:border-vscode-focusBorder"
                />
                {trimmed && (
                    <p className="mt-2 px-0.5 text-[11px] text-vscode-textMuted">
                        {matchCount} {matchCount === 1 ? 'result' : 'results'} in {results.length}{' '}
                        {results.length === 1 ? 'file' : 'files'}
                    </p>
                )}
            </div>

            <div className="flex-1 overflow-y-auto min-h-0 pb-3">
                {!trimmed && (
                    <p className="px-4 text-[12px] text-vscode-textMuted">Search across the portfolio files.</p>
                )}
                {trimmed && results.length === 0 && (
                    <p className="px-4 text-[12px] text-vscode-textMuted">No results for “{trimmed}”.</p>
                )}
                {results.map(({ file, matches }) => (
                    <div key={file.id} className="mt-1">
                        <button
                            onClick={() => onResultSelect(file.id, matches[0]?.line)}
                            className="w-full flex items-center gap-1.5 px-3 py-1 text-[12px] text-vscode-text hover:bg-vscode-hover"
                        >
                            <FileIcon type={file.icon} />
                            <span className="truncate">{file.name}</span>
                            {matches.length > 0 && (
                                <span className="ml-auto text-[11px] text-vscode-textMuted">{matches.length}</span>
                            )}
                        </button>
                        {matches.map((match) => (
                            <button
                                key={`${file.id}-${match.line}`}
                                onClick={() => onResultSelect(file.id, match.line)}
                                className="w-full text-left pl-8 pr-3 py-1 hover:bg-vscode-hover"
                            >
                                <span className="block text-[11px] text-vscode-textMuted">Ln {match.line}</span>
                                <span className="block text-[12px] text-vscode-text break-words">
                                    {highlight(match.text, trimmed)}
                                </span>
                            </button>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
