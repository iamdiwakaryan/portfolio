/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                mono: ['"Fira Code"', 'Consolas', '"Courier New"', 'monospace'],
            },
            colors: {
                vscode: {
                    bg: '#1e1e1e',
                    sidebar: '#252526',
                    activitybar: '#333333',
                    titlebar: '#323233',
                    statusbar: '#007acc',
                    tabActive: '#1e1e1e',
                    tabInactive: '#2d2d2d',
                    tabBorder: '#1e1e1e',
                    border: '#3c3c3c',
                    text: '#cccccc',
                    textBright: '#d4d4d4',
                    textMuted: '#858585',
                    hover: '#2a2d2e',
                    selection: '#264f78',
                    lineHighlight: '#2a2d2e',
                    scrollbar: '#424242',
                    badge: '#4d78cc',
                    inputBg: '#3c3c3c',
                    focusBorder: '#007fd4',
                },
                syntax: {
                    keyword: '#569cd6',
                    string: '#ce9178',
                    number: '#b5cea8',
                    comment: '#6a9955',
                    type: '#4ec9b0',
                    property: '#9cdcfe',
                    function: '#dcdcaa',
                    operator: '#d4d4d4',
                    punctuation: '#808080',
                    variable: '#9cdcfe',
                    constant: '#4fc1ff',
                    regex: '#d16969',
                    heading: '#569cd6',
                    link: '#3794ff',
                    bold: '#569cd6',
                    listMarker: '#6796e6',
                    mdText: '#e0e0e0',
                },
            },
            animation: {
                blink: 'blink 1s step-end infinite',
                fadeIn: 'fadeIn 0.3s ease-in-out',
                slideDown: 'slideDown 0.2s ease-out',
            },
            keyframes: {
                blink: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(4px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideDown: {
                    '0%': { opacity: '0', transform: 'translateY(-8px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },
    plugins: [],
}
