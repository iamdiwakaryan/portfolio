import CodeLine from '../components/CodeLine';
import { H, M, Tx, C, D } from '../components/SyntaxTokens';

export default function ExperienceFile() {
    return (
        <div>
            <CodeLine n={1}><H>{'# Experience'}</H></CodeLine>
            <CodeLine n={2} />
            <CodeLine n={3}><H>{'## Antridge Pvt. Ltd.'}</H></CodeLine>
            <CodeLine n={4}><Tx>{'AI and Software Engineer Trainee | July 2025 – Present | Pune, Maharashtra'}</Tx></CodeLine>
            <CodeLine n={5} />
            <CodeLine n={6}><H>{'### Mediasense Ecosystem — Integrated CV & Annotation Platform'}</H></CodeLine>
            <CodeLine n={7} />
            <CodeLine n={8}>{'   '}<M>{'- '}</M><Tx>{'Engineered a production-grade layout analysis engine (DocLayout-YOLO) achieving'}</Tx></CodeLine>
            <CodeLine n={9}>{'     '}<Tx>{'92.94% accuracy and reducing inference latency by 67% via pipeline optimization.'}</Tx></CodeLine>
            <CodeLine n={10}>{'   '}<M>{'- '}</M><Tx>{'Developed a custom annotation backend (NestJS) with Image, Category & Project APIs,'}</Tx></CodeLine>
            <CodeLine n={11}>{'     '}<Tx>{'enabling seamless COCO/YOLO format exports for model training cycles.'}</Tx></CodeLine>
            <CodeLine n={12}>{'   '}<M>{'- '}</M><Tx>{'Automated high-res image processing pipelines with bounding-box cropping logic and'}</Tx></CodeLine>
            <CodeLine n={13}>{'     '}<Tx>{'ZIP packaging, improving throughput 3X and system efficiency by 69.4%.'}</Tx></CodeLine>
            <CodeLine n={14} />
            <CodeLine n={15}><H>{'### Newsroom Backend & LLM Operations'}</H></CodeLine>
            <CodeLine n={16} />
            <CodeLine n={17}>{'   '}<M>{'- '}</M><Tx>{'Integrated Google Gemini with a custom token-budgeting system, improving resource'}</Tx></CodeLine>
            <CodeLine n={18}>{'     '}<Tx>{'efficiency by 30% via dynamic prompt configuration through custom GET/PATCH APIs.'}</Tx></CodeLine>
            <CodeLine n={19}>{'   '}<M>{'- '}</M><Tx>{'Architected scalable NestJS REST endpoints supporting real-time dashboard'}</Tx></CodeLine>
            <CodeLine n={20}>{'     '}<Tx>{'visualizations for editorial stakeholder decision-making.'}</Tx></CodeLine>
            <CodeLine n={21}>{'   '}<M>{'- '}</M><Tx>{'Facilitated discovery meetings, distilling stakeholder feedback into User Stories'}</Tx></CodeLine>
            <CodeLine n={22}>{'     '}<Tx>{'and technical docs, reducing requirement ambiguity by an estimated 25%.'}</Tx></CodeLine>
            <CodeLine n={23} />
            <CodeLine n={24}><H>{'### Strategic R&D — XML-Driven AI Agent Generator (POC)'}</H></CodeLine>
            <CodeLine n={25} />
            <CodeLine n={26}>{'   '}<M>{'- '}</M><Tx>{'Conceptualized a compiler-style workflow converting a single XML config into'}</Tx></CodeLine>
            <CodeLine n={27}>{'     '}<Tx>{'executable TypeScript, automating LangChain agent and Zod-validated tool generation.'}</Tx></CodeLine>
            <CodeLine n={28}>{'   '}<M>{'- '}</M><Tx>{'Implemented a dual-stage compilation process (XML → POML/Tool.xml → TS) that'}</Tx></CodeLine>
            <CodeLine n={29}>{'     '}<Tx>{'eliminates 100% of manual boilerplate for API-to-Agent bindings.'}</Tx></CodeLine>
            <CodeLine n={30}>{'   '}<M>{'- '}</M><Tx>{'Pivoted to modular Agentic RAG designs, delivering 6+ POCs with branch logic'}</Tx></CodeLine>
            <CodeLine n={31}>{'     '}<Tx>{'(If/Else nodes) and human-in-the-loop validation workflows.'}</Tx></CodeLine>
            <CodeLine n={32} />
            <CodeLine n={33}><H>{'## Perpetualblock Pvt. Ltd. (Partex AI)'}</H></CodeLine>
            <CodeLine n={34}><Tx>{'Data Science Intern | May – July 2024 | Pune, Maharashtra'}</Tx></CodeLine>
            <CodeLine n={35} />
            <CodeLine n={36}><M>{'- '}</M><Tx>{'Solved multi-label classification challenges by optimizing audio feature'}</Tx></CodeLine>
            <CodeLine n={37}><Tx>{'  extraction (Librosa), achieving a 10% accuracy boost in predicting top-3'}</Tx></CodeLine>
            <CodeLine n={38}><Tx>{'  song moods.'}</Tx></CodeLine>
            <CodeLine n={39}><M>{'- '}</M><Tx>{'Managed client communications by translating technical model architectures'}</Tx></CodeLine>
            <CodeLine n={40}><Tx>{'  into non-technical presentations, ensuring project alignment during'}</Tx></CodeLine>
            <CodeLine n={41}><Tx>{'  bi-weekly stakeholder reviews.'}</Tx></CodeLine>
            <CodeLine n={42} />
            <CodeLine n={43}><C>{'---'}</C></CodeLine>
            <CodeLine n={44}><C>{'---'}</C></CodeLine>
            <CodeLine n={45} />
            <CodeLine n={46}><Tx>{'End of file. Autosave enabled.'}</Tx></CodeLine>
        </div>
    );
}
