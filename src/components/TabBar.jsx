import { useEffect, useRef } from 'react';
import { VscClose, VscChevronRight } from 'react-icons/vsc';
import FileIcon from './FileIcon';
import { FILES } from '../data/files';

export default function TabBar({ openTabs, activeFile, onTabSelect, onTabClose }) {
    const activeFileData = FILES.find((f) => f.id === activeFile);
    const stripRef = useRef(null);
    const tabRefs = useRef({});

    useEffect(() => {
        const strip = stripRef.current;
        const tab = tabRefs.current[activeFile];
        if (!strip || !tab) return;

        const left = tab.offsetLeft;
        const right = left + tab.offsetWidth;
        if (left < strip.scrollLeft) {
            strip.scrollLeft = left;
        } else if (right > strip.scrollLeft + strip.clientWidth) {
            strip.scrollLeft = right - strip.clientWidth;
        }
    }, [activeFile, openTabs]);

    return (
        <div className="flex-shrink-0 bg-vscode-tabInactive">
            {/* Tab Strip */}
            <div ref={stripRef} className="flex overflow-x-auto border-b border-vscode-border [scrollbar-width:thin]">
                {openTabs.map((tabId) => {
                    const file = FILES.find((f) => f.id === tabId);
                    if (!file) return null;
                    const isActive = tabId === activeFile;

                    return (
                        <button
                            key={tabId}
                            ref={(el) => {
                                tabRefs.current[tabId] = el;
                            }}
                            onClick={() => onTabSelect(tabId)}
                            className={`tab-item flex items-center gap-1.5 px-2.5 sm:px-3 h-[35px] text-[13px] cursor-pointer border-r border-vscode-border flex-shrink-0 transition-colors
                ${isActive
                                    ? 'active bg-vscode-tabActive text-white border-t-[1px] border-t-vscode-focusBorder'
                                    : 'bg-vscode-tabInactive text-vscode-textMuted hover:bg-vscode-hover border-t-[1px] border-t-transparent'
                                }`}
                        >
                            <FileIcon type={file.icon} />
                            <span className="whitespace-nowrap">{file.name}</span>
                            <span
                                onClick={(e) => onTabClose(tabId, e)}
                                className="tab-close-btn ml-1 p-0.5 rounded hover:bg-[rgba(255,255,255,0.1)] transition-colors"
                                role="button"
                                aria-label={`Close ${file.name}`}
                            >
                                <VscClose className="w-3.5 h-3.5" />
                            </span>
                        </button>
                    );
                })}
                {/* Empty space after tabs */}
                <div className="flex-1 bg-vscode-tabInactive" />
            </div>

            {/* Breadcrumb */}
            {activeFileData && (
                <div className="flex items-center gap-1 px-3 sm:px-4 h-[22px] text-[12px] text-vscode-textMuted bg-vscode-bg border-b border-vscode-border min-w-0 overflow-hidden">
                    <span className="hover:text-vscode-text cursor-pointer">src</span>
                    <VscChevronRight className="w-3 h-3 opacity-60" />
                    <span className="hover:text-vscode-text cursor-pointer">pages</span>
                    <VscChevronRight className="w-3 h-3 opacity-60" />
                    <span className="text-vscode-text">{activeFileData.name}</span>
                </div>
            )}
        </div>
    );
}
