import { VscChromeClose, VscChromeMinimize, VscChromeMaximize } from 'react-icons/vsc';

export default function TitleBar({ activeFile, onMenuToggle }) {
    const menuItems = ['File', 'Edit', 'Selection', 'View', 'Go', 'Run', 'Terminal', 'Help'];

    return (
        <div className="h-[30px] bg-vscode-titlebar flex items-center select-none border-b border-vscode-border flex-shrink-0">
            {/* macOS Traffic Lights */}
            <div className="hidden md:flex items-center gap-2 pl-3 pr-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57] hover:brightness-90 transition cursor-pointer" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e] hover:brightness-90 transition cursor-pointer" />
                <span className="w-3 h-3 rounded-full bg-[#28c840] hover:brightness-90 transition cursor-pointer" />
            </div>

            {/* Mobile Hamburger */}
            <button
                onClick={onMenuToggle}
                className="md:hidden flex flex-col items-center justify-center gap-[3px] w-11 h-[30px] shrink-0 hover:bg-vscode-hover"
                aria-label="Toggle menu"
            >
                <span className="block w-4 h-[1.5px] bg-vscode-text" />
                <span className="block w-4 h-[1.5px] bg-vscode-text" />
                <span className="block w-4 h-[1.5px] bg-vscode-text" />
            </button>

            {/* Menu Items */}
            <div className="hidden md:flex items-center gap-0 px-1">
                {menuItems.map((item) => (
                    <button
                        key={item}
                        className="px-2 py-0.5 text-[12px] text-vscode-text hover:bg-vscode-hover rounded-sm transition-colors cursor-default"
                    >
                        {item}
                    </button>
                ))}
            </div>

            {/* Title */}
            <div className="flex-1 min-w-0 text-center text-[12px] text-vscode-textMuted truncate px-2 sm:px-4">
                <span className="sm:hidden">{activeFile?.name || 'Welcome'}</span>
                <span className="hidden sm:inline">
                    {activeFile?.name || 'Welcome'} — Portfolio — Visual Studio Code
                </span>
            </div>

            {/* Window Controls (decorative) */}
            <div className="hidden md:flex items-center">
                <button className="h-[30px] w-[46px] flex items-center justify-center hover:bg-vscode-hover transition-colors">
                    <VscChromeMinimize className="w-4 h-4 text-vscode-text" />
                </button>
                <button className="h-[30px] w-[46px] flex items-center justify-center hover:bg-vscode-hover transition-colors">
                    <VscChromeMaximize className="w-4 h-4 text-vscode-text" />
                </button>
                <button className="h-[30px] w-[46px] flex items-center justify-center hover:bg-[#e81123] transition-colors group">
                    <VscChromeClose className="w-4 h-4 text-vscode-text group-hover:text-white" />
                </button>
            </div>
        </div>
    );
}
