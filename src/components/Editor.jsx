import { useState, useEffect, useMemo } from 'react';
import AboutFile from '../files/AboutFile';
import ExperienceFile from '../files/ExperienceFile';
import ProjectsFile from '../files/ProjectsFile';
import SkillsFile from '../files/SkillsFile';
import ContactFile from '../files/ContactFile';

const FILE_COMPONENTS = {
    'about.js': AboutFile,
    'experience.md': ExperienceFile,
    'projects.js': ProjectsFile,
    'skills.json': SkillsFile,
    'contact.ts': ContactFile,
};

export default function Editor({ activeFile, jump }) {
    const [renderKey, setRenderKey] = useState(0);
    const [isFirstLoad, setIsFirstLoad] = useState(true);

    useEffect(() => {
        setRenderKey((prev) => prev + 1);
    }, [activeFile]);

    useEffect(() => {
        const timer = setTimeout(() => setIsFirstLoad(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!jump || jump.fileId !== activeFile || jump.line == null) return;
        const el = document.getElementById(`line-${jump.line}`);
        if (!el) return;
        el.scrollIntoView({ block: 'center' });
        el.classList.add('bg-vscode-selection');
        const timer = setTimeout(() => el.classList.remove('bg-vscode-selection'), 1600);
        return () => clearTimeout(timer);
    }, [jump, activeFile, renderKey]);

    const FileComponent = FILE_COMPONENTS[activeFile];

    // Generate minimap lines
    const minimapLines = useMemo(() => {
        return Array.from({ length: 40 }, (_, i) => {
            const typeClass = i % 7 === 0 ? 'accent' : i % 5 === 0 ? 'str' : i % 4 === 0 ? 'cmt' : '';
            const width = 12 + Math.random() * 35;
            return { typeClass, width };
        });
    }, [activeFile]);

    return (
        <div className="flex-1 flex overflow-hidden bg-vscode-bg relative min-w-0">
            {/* Main editor content */}
            <div
                className={`flex-1 min-w-0 overflow-auto overscroll-contain py-1 ${isFirstLoad && activeFile === 'about.js' ? 'typing-mode' : ''}`}
                key={renderKey}
            >
                {FileComponent && <FileComponent />}

                {/* Empty lines padding at bottom */}
                <div className="h-[200px]" />
            </div>

            {/* Minimap */}
            <div className="w-[50px] bg-vscode-bg py-2 px-1.5 hidden lg:block flex-shrink-0 overflow-hidden opacity-60">
                {minimapLines.map((line, i) => (
                    <div
                        key={i}
                        className={`minimap-line ${line.typeClass}`}
                        style={{ width: `${line.width}px` }}
                    />
                ))}
            </div>
        </div>
    );
}
