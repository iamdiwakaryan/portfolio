import { useState, useCallback } from 'react';
import { FILES } from './data/files';
import TitleBar from './components/TitleBar';
import ActivityBar from './components/ActivityBar';
import FileExplorer from './components/FileExplorer';
import SearchSidebar from './components/SearchSidebar';
import TabBar from './components/TabBar';
import Editor from './components/Editor';
import StatusBar from './components/StatusBar';
import FileIcon from './components/FileIcon';

export default function App() {
    const [activeFile, setActiveFile] = useState('about.js');
    const [openTabs, setOpenTabs] = useState(['about.js']);
    const [explorerOpen, setExplorerOpen] = useState(true);
    const [activeSection, setActiveSection] = useState('explorer');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [jump, setJump] = useState(null);

    const handleFileSelect = useCallback((fileId) => {
        setActiveFile(fileId);
        setOpenTabs((prev) => (prev.includes(fileId) ? prev : [...prev, fileId]));
        setMobileMenuOpen(false);
    }, []);

    const handleTabClose = useCallback(
        (fileId, e) => {
            e.stopPropagation();
            setOpenTabs((prev) => {
                const newTabs = prev.filter((id) => id !== fileId);
                if (activeFile === fileId) {
                    if (newTabs.length > 0) {
                        setActiveFile(newTabs[newTabs.length - 1]);
                    } else {
                        setActiveFile('about.js');
                        return ['about.js'];
                    }
                }
                return newTabs;
            });
        },
        [activeFile]
    );

    const handleSidebarToggle = useCallback(
        (section) => {
            if (section === 'explorer' || section === 'search') {
                if (activeSection === section) {
                    setExplorerOpen((prev) => !prev);
                } else {
                    setExplorerOpen(true);
                }
            }
            setActiveSection(section);
        },
        [activeSection]
    );

    const activeFileData = FILES.find((f) => f.id === activeFile) || FILES[0];

    return (
        <div className="h-dvh w-full max-w-[100vw] flex flex-col bg-vscode-bg overflow-hidden font-mono text-sm">
            {/* Title Bar */}
            <TitleBar
                activeFile={activeFileData}
                onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
            />

            {/* Main Content Area */}
            <div className="flex flex-1 min-h-0 overflow-hidden">
                {/* Activity Bar */}
                <ActivityBar
                    activeSection={activeSection}
                    onSectionChange={handleSidebarToggle}
                />

                {/* File Explorer */}
                {explorerOpen && activeSection === 'explorer' && (
                    <FileExplorer
                        files={FILES}
                        activeFile={activeFile}
                        onFileSelect={handleFileSelect}
                    />
                )}

                {explorerOpen && activeSection === 'search' && (
                    <SearchSidebar
                        onResultSelect={(fileId, line) => {
                            handleFileSelect(fileId);
                            setJump({ fileId, line, at: Date.now() });
                        }}
                    />
                )}

                {/* Editor Area */}
                <div className="flex-1 flex flex-col overflow-hidden min-w-0">
                    <TabBar
                        openTabs={openTabs}
                        activeFile={activeFile}
                        onTabSelect={handleFileSelect}
                        onTabClose={handleTabClose}
                    />
                    <Editor activeFile={activeFile} jump={jump} />
                </div>
            </div>

            {/* Status Bar */}
            <StatusBar activeFile={activeFileData} />

            {/* Mobile File Menu Overlay */}
            {mobileMenuOpen && (
                <div
                    className="fixed inset-0 z-50 md:hidden mobile-overlay"
                    onClick={() => setMobileMenuOpen(false)}
                >
                    <div
                        className="absolute left-0 top-0 bottom-0 w-[min(280px,86vw)] bg-vscode-sidebar border-r border-vscode-border animate-slideDown overflow-y-auto pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-4 py-3 border-b border-vscode-border">
                            <span className="text-[11px] uppercase tracking-wider text-vscode-textMuted font-semibold">
                                Explorer
                            </span>
                        </div>

                        {/* Folder */}
                        <div className="px-2 pt-2">
                            <div className="text-[11px] uppercase tracking-wider text-vscode-text font-bold px-2 py-1">
                                ▾ Portfolio
                            </div>
                            <div className="text-[12px] text-vscode-textMuted px-4 py-0.5">src / pages</div>

                            {/* Files */}
                            <div className="mt-1">
                                {FILES.map((file) => (
                                    <button
                                        key={file.id}
                                        onClick={() => handleFileSelect(file.id)}
                                        className={`w-full flex items-center gap-2 px-4 py-2 text-[13px] rounded transition-colors
                      ${activeFile === file.id
                                                ? 'bg-[#37373d] text-white'
                                                : 'text-vscode-text hover:bg-vscode-hover'
                                            }`}
                                    >
                                        <FileIcon type={file.icon} />
                                        <span>{file.name}</span>
                                    </button>
                                ))}
                            </div>

                            <a
                                href="https://github.com/iamdiwakaryan"
                                target="_blank"
                                rel="noreferrer"
                                className="mt-4 mx-2 flex items-center gap-2 px-4 py-2.5 text-[13px] text-vscode-text rounded hover:bg-vscode-hover"
                            >
                                GitHub
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
