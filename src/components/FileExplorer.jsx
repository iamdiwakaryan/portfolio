import { useState } from 'react';
import { VscChevronDown, VscChevronRight, VscEllipsis } from 'react-icons/vsc';
import FileIcon from './FileIcon';

export default function FileExplorer({ files, activeFile, onFileSelect }) {
    const [folderOpen, setFolderOpen] = useState(true);

    return (
        <div className="hidden md:flex flex-col w-[240px] bg-vscode-sidebar border-r border-vscode-border flex-shrink-0 select-none overflow-y-auto">
            {/* Explorer Header */}
            <div className="flex items-center justify-between px-4 h-[35px] flex-shrink-0">
                <span className="text-[11px] uppercase tracking-wider text-vscode-textMuted font-semibold">
                    Explorer
                </span>
                <button className="text-vscode-textMuted hover:text-vscode-text p-0.5 rounded hover:bg-vscode-hover transition-colors">
                    <VscEllipsis className="w-4 h-4" />
                </button>
            </div>

            {/* Folder Section */}
            <div>
                {/* Folder Header */}
                <button
                    onClick={() => setFolderOpen(!folderOpen)}
                    className="w-full flex items-center gap-1 px-2 py-[3px] text-[11px] uppercase tracking-wider font-bold text-vscode-text hover:bg-vscode-hover transition-colors"
                >
                    {folderOpen ? (
                        <VscChevronDown className="w-4 h-4 flex-shrink-0" />
                    ) : (
                        <VscChevronRight className="w-4 h-4 flex-shrink-0" />
                    )}
                    Portfolio
                </button>

                {/* File List */}
                {folderOpen && (
                    <div className="pl-4 animate-fadeIn">
                        {/* src folder */}
                        <div className="flex items-center gap-1 px-2 py-[2px] text-[13px] text-vscode-text">
                            <VscChevronDown className="w-4 h-4 flex-shrink-0 opacity-60" />
                            <span className="opacity-80">src</span>
                        </div>

                        {/* Pages subfolder */}
                        <div className="pl-4">
                            <div className="flex items-center gap-1 px-2 py-[2px] text-[13px] text-vscode-text">
                                <VscChevronDown className="w-4 h-4 flex-shrink-0 opacity-60" />
                                <span className="opacity-80">pages</span>
                            </div>

                            {/* Individual files */}
                            <div className="pl-4">
                                {files.map((file) => (
                                    <button
                                        key={file.id}
                                        onClick={() => onFileSelect(file.id)}
                                        className={`explorer-item w-full flex items-center gap-1.5 px-2 py-[2px] text-[13px] rounded-sm cursor-pointer
                      ${activeFile === file.id
                                                ? 'active text-white'
                                                : 'text-vscode-text'
                                            }`}
                                    >
                                        <FileIcon type={file.icon} />
                                        <span className="truncate">{file.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Other sections (collapsed) */}
            <div className="mt-auto border-t border-vscode-border">
                <button className="w-full flex items-center gap-1 px-2 py-[3px] text-[11px] uppercase tracking-wider font-bold text-vscode-text hover:bg-vscode-hover transition-colors">
                    <VscChevronRight className="w-4 h-4 flex-shrink-0" />
                    Outline
                </button>
                <button className="w-full flex items-center gap-1 px-2 py-[3px] text-[11px] uppercase tracking-wider font-bold text-vscode-text hover:bg-vscode-hover transition-colors">
                    <VscChevronRight className="w-4 h-4 flex-shrink-0" />
                    Timeline
                </button>
            </div>
        </div>
    );
}
