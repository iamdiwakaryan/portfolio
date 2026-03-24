// Syntax highlighting token components matching VS Code Dark+ theme

// Keywords: const, let, var, function, return, export, import, class, interface, type, if, else
export const K = ({ children }) => <span className="text-syntax-keyword">{children}</span>;

// String literals: 'hello', "world", `template`
export const S = ({ children }) => <span className="text-syntax-string">{children}</span>;

// Numeric literals: 42, 3.14, true, false, null
export const N = ({ children }) => <span className="text-syntax-number">{children}</span>;

// Comments: // single line, /* multi line */
export const C = ({ children }) => <span className="text-syntax-comment">{children}</span>;

// Type names: String, Number, Array, custom interfaces
export const T = ({ children }) => <span className="text-syntax-type">{children}</span>;

// Properties / Variable names: obj.property, const name
export const P = ({ children }) => <span className="text-syntax-property">{children}</span>;

// Function names: myFunction(), console.log()
export const F = ({ children }) => <span className="text-syntax-function">{children}</span>;

// Punctuation: {}, [], (), ;, :
export const B = ({ children }) => <span className="text-syntax-punctuation">{children}</span>;

// Default text / Operators
export const D = ({ children }) => <span className="text-vscode-textBright">{children}</span>;

// Markdown heading
export const H = ({ children }) => <span className="text-syntax-heading font-bold">{children}</span>;

// Markdown link
export const L = ({ children }) => <span className="text-syntax-link underline cursor-pointer">{children}</span>;

// Markdown list marker
export const M = ({ children }) => <span className="text-syntax-listMarker">{children}</span>;

// Markdown normal text
export const Tx = ({ children }) => <span className="text-syntax-mdText">{children}</span>;
