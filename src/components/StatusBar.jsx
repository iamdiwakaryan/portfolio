import {
    VscSourceControl,
    VscError,
    VscWarning,
    VscBell,
    VscFeedback,
    VscCheck,
} from 'react-icons/vsc';

export default function StatusBar({ activeFile }) {
    return (
        <div className="bg-vscode-statusbar flex-shrink-0 pb-[env(safe-area-inset-bottom,0px)]">
        <div className="h-[22px] flex items-center justify-between px-1.5 sm:px-2 text-[11px] text-white select-none gap-2">
            {/* Left Section */}
            <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
                {/* Branch */}
                <span className="flex items-center gap-1 hover:bg-[rgba(255,255,255,0.12)] px-1.5 py-0.5 rounded cursor-pointer transition-colors">
                    <VscSourceControl className="w-3.5 h-3.5" />
                    <span>main*</span>
                </span>

                {/* Errors & Warnings */}
                <span className="flex items-center gap-2 hover:bg-[rgba(255,255,255,0.12)] px-1.5 py-0.5 rounded cursor-pointer transition-colors">
                    <span className="flex items-center gap-0.5">
                        <VscError className="w-3.5 h-3.5" />
                        <span>0</span>
                    </span>
                    <span className="flex items-center gap-0.5">
                        <VscWarning className="w-3.5 h-3.5" />
                        <span>0</span>
                    </span>
                </span>
            </div>

            {/* Center - Name & Role (hidden on very small screens) */}
            <div className="hidden sm:flex items-center gap-1 text-[11px] opacity-90">
                <VscCheck className="w-3 h-3" />
                <span>Aryan Diwakar</span>
                <span className="opacity-60">—</span>
                <span className="opacity-80">AI & Software Engineer</span>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-1 sm:gap-2 min-w-0">
                <span className="hover:bg-[rgba(255,255,255,0.12)] px-1.5 py-0.5 rounded cursor-pointer transition-colors hidden sm:inline">
                    Ln 1, Col 1
                </span>
                <span className="hover:bg-[rgba(255,255,255,0.12)] px-1.5 py-0.5 rounded cursor-pointer transition-colors hidden md:inline">
                    Spaces: 4
                </span>
                <span className="hover:bg-[rgba(255,255,255,0.12)] px-1.5 py-0.5 rounded cursor-pointer transition-colors hidden md:inline">
                    UTF-8
                </span>
                <span className="hover:bg-[rgba(255,255,255,0.12)] px-1.5 py-0.5 rounded cursor-pointer transition-colors truncate max-w-[92px] sm:max-w-none">
                    {activeFile?.language || 'Plain Text'}
                </span>
                <span className="hidden sm:flex items-center gap-1.5">
                    <VscFeedback className="w-3.5 h-3.5 hover:bg-[rgba(255,255,255,0.12)] rounded cursor-pointer transition-colors" />
                    <VscBell className="w-3.5 h-3.5 hover:bg-[rgba(255,255,255,0.12)] rounded cursor-pointer transition-colors" />
                </span>
            </div>
        </div>
        </div>
    );
}
