export default function CodeLine({ n, children }) {
    return (
        <div
            className="code-line-animated flex leading-[22px] min-h-[22px] hover:bg-vscode-lineHighlight group"
            style={{ '--line-index': n }}
        >
            <span className="w-[52px] text-right pr-5 select-none text-vscode-textMuted flex-shrink-0 text-[13px] leading-[22px]">
                {n}
            </span>
            <code className="flex-1 whitespace-pre text-[13px] leading-[22px] text-vscode-textBright">
                {children}
            </code>
        </div>
    );
}
