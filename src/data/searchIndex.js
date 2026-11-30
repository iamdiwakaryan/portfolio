import CodeLine from '../components/CodeLine';
import AboutFile from '../files/AboutFile';
import ExperienceFile from '../files/ExperienceFile';
import ProjectsFile from '../files/ProjectsFile';
import SkillsFile from '../files/SkillsFile';
import ContactFile from '../files/ContactFile';
import { FILES } from './files';

const FILE_COMPONENTS = {
    'about.js': AboutFile,
    'experience.md': ExperienceFile,
    'projects.js': ProjectsFile,
    'skills.json': SkillsFile,
    'contact.ts': ContactFile,
};

function textOf(node) {
    if (node == null || typeof node === 'boolean') return '';
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(textOf).join('');
    if (typeof node === 'object' && node.props?.children != null) return textOf(node.props.children);
    return '';
}

function linesFrom(node, lines = []) {
    if (node == null || typeof node !== 'object') return lines;
    if (Array.isArray(node)) {
        node.forEach((child) => linesFrom(child, lines));
        return lines;
    }
    if (node.type === CodeLine) {
        const text = textOf(node.props?.children).replace(/\s+/g, ' ').trim();
        if (text) lines.push({ line: node.props.n, text });
        return lines;
    }
    if (node.props?.children != null) linesFrom(node.props.children, lines);
    return lines;
}

export const SEARCH_INDEX = FILES.map((file) => ({
    ...file,
    lines: linesFrom(FILE_COMPONENTS[file.id]()),
}));
