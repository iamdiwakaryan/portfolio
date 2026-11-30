import {
    VscFiles,
    VscSearch,
    VscSourceControl,
    VscAccount,
    VscSettingsGear,
} from 'react-icons/vsc';
import { FaLinkedin } from 'react-icons/fa';

const TOP_ICONS = [
    { id: 'explorer', icon: VscFiles, label: 'Explorer' },
    { id: 'search', icon: VscSearch, label: 'Search' },
    { id: 'git', icon: VscSourceControl, label: 'Source Control', url: 'https://github.com/iamdiwakaryan' },
    { id: 'linkedin', icon: FaLinkedin, label: 'LinkedIn', url: 'https://www.linkedin.com/in/aryan-diwakar-a11b262b5/' },
];

const BOTTOM_ICONS = [
    { id: 'account', icon: VscAccount, label: 'Account' },
    { id: 'settings', icon: VscSettingsGear, label: 'Settings' },
];

export default function ActivityBar({ activeSection, onSectionChange }) {
    return (
        <div className="hidden md:flex flex-col w-[48px] bg-vscode-activitybar border-r border-vscode-border flex-shrink-0">
            {/* Top Icons */}
            <div className="flex flex-col items-center pt-1">
                {TOP_ICONS.map(({ id, icon: Icon, label, url }) => (
                    <div key={id} className="activity-icon-wrapper relative">
                        <button
                            onClick={() => url ? window.open(url, '_blank') : onSectionChange(id)}
                            className={`w-[48px] h-[48px] flex items-center justify-center transition-colors relative
                ${activeSection === id
                                    ? 'text-white'
                                    : 'text-vscode-textMuted hover:text-white'
                                }`}
                            aria-label={label}
                        >
                            {/* Active indicator */}
                            {activeSection === id && (
                                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-6 bg-white rounded-r" />
                            )}
                            <Icon className="w-6 h-6" />
                        </button>

                        {/* Tooltip */}
                        <div className="activity-tooltip absolute left-[52px] top-1/2 -translate-y-1/2 z-50 bg-[#252526] border border-vscode-border px-2.5 py-1 text-[12px] text-vscode-text whitespace-nowrap rounded shadow-lg">
                            {label}
                        </div>
                    </div>
                ))}
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Bottom Icons */}
            <div className="flex flex-col items-center pb-1">
                {BOTTOM_ICONS.map(({ id, icon: Icon, label }) => (
                    <div key={id} className="activity-icon-wrapper relative">
                        <button
                            className="w-[48px] h-[48px] flex items-center justify-center text-vscode-textMuted hover:text-white transition-colors"
                            aria-label={label}
                        >
                            <Icon className="w-6 h-6" />
                        </button>
                        <div className="activity-tooltip absolute left-[52px] top-1/2 -translate-y-1/2 z-50 bg-[#252526] border border-vscode-border px-2.5 py-1 text-[12px] text-vscode-text whitespace-nowrap rounded shadow-lg">
                            {label}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
