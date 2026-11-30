export default function CodeLine({ n, children }) {
    return (
        <div
            id={`line-${n}`}
            className="code-line-animated flex items-start leading-[22px] min-h-[22px] hover:bg-vscode-lineHighlight group"
            style={{ '--line-index': n }}
        >
            <span className="w-8 sm:w-10 min-[1440px]:w-[52px] text-right pr-2 sm:pr-3 min-[1440px]:pr-5 select-none text-vscode-textMuted flex-shrink-0 text-[12px] sm:text-[13px] leading-[22px]">
                {n}
            </span>
            <code className="flex-1 min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] min-[1440px]:whitespace-pre min-[1440px]:break-normal min-[1440px]:[overflow-wrap:normal] pr-3 text-[12px] sm:text-[13px] leading-[22px] text-vscode-textBright">
                {children}
            </code>
        </div>
    );
}
