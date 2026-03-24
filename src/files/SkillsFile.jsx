import CodeLine from '../components/CodeLine';
import { S, P, D } from '../components/SyntaxTokens';

export default function SkillsFile() {
    return (
        <div>
            <CodeLine n={1}><D>{'{'}</D></CodeLine>
            <CodeLine n={2}>{'    '}<P>{'\"languages\"'}</P><D>{': {'}</D></CodeLine>
            <CodeLine n={3}>{'        '}<P>{'\"list\"'}</P><D>{': ['}</D><S>{'\"Python\"'}</S><D>{', '}</D><S>{'\"TypeScript\"'}</S><D>{', '}</D><S>{'\"JavaScript\"'}</S><D>{', '}</D><S>{'\"SQL\"'}</S><D>{'],'}</D></CodeLine>
            <CodeLine n={4}>{'        '}<P>{'\"proficiency\"'}</P><D>{': '}</D><S>{'\"Advanced\"'}</S></CodeLine>
            <CodeLine n={5}>{'    '}<D>{'},'}</D></CodeLine>
            <CodeLine n={6} />
            <CodeLine n={7}>{'    '}<P>{'\"generativeAI\"'}</P><D>{': {'}</D></CodeLine>
            <CodeLine n={8}>{'        '}<P>{'\"topics\"'}</P><D>{': ['}</D><S>{'\"RAG\"'}</S><D>{', '}</D><S>{'\"MCP\"'}</S><D>{', '}</D><S>{'\"LLM Fine-Tuning\"'}</S><D>{', '}</D><S>{'\"Prompt Engineering\"'}</S><D>{','}</D></CodeLine>
            <CodeLine n={9}>{'                   '}<S>{'\"Vector DBs\"'}</S><D>{', '}</D><S>{'\"AI Agents\"'}</S><D>{'],'}</D></CodeLine>
            <CodeLine n={10}>{'        '}<P>{'\"proficiency\"'}</P><D>{': '}</D><S>{'\"Advanced\"'}</S></CodeLine>
            <CodeLine n={11}>{'    '}<D>{'},'}</D></CodeLine>
            <CodeLine n={12} />
            <CodeLine n={13}>{'    '}<P>{'\"machineLearning\"'}</P><D>{': {'}</D></CodeLine>
            <CodeLine n={14}>{'        '}<P>{'\"topics\"'}</P><D>{': ['}</D><S>{'\"Supervised/Unsupervised\"'}</S><D>{', '}</D><S>{'\"Computer Vision\"'}</S><D>{','}</D></CodeLine>
            <CodeLine n={15}>{'                   '}<S>{'\"Transformers\"'}</S><D>{', '}</D><S>{'\"NLP\"'}</S><D>{', '}</D><S>{'\"Attention Mechanism\"'}</S><D>{'],'}</D></CodeLine>
            <CodeLine n={16}>{'        '}<P>{'\"frameworks\"'}</P><D>{': ['}</D><S>{'\"TensorFlow\"'}</S><D>{', '}</D><S>{'\"Keras\"'}</S><D>{', '}</D><S>{'\"PyTorch\"'}</S><D>{'],'}</D></CodeLine>
            <CodeLine n={17}>{'        '}<P>{'\"proficiency\"'}</P><D>{': '}</D><S>{'\"Advanced\"'}</S></CodeLine>
            <CodeLine n={18}>{'    '}<D>{'},'}</D></CodeLine>
            <CodeLine n={19} />
            <CodeLine n={20}>{'    '}<P>{'\"backend\"'}</P><D>{': {'}</D></CodeLine>
            <CodeLine n={21}>{'        '}<P>{'\"frameworks\"'}</P><D>{': ['}</D><S>{'\"NestJS\"'}</S><D>{', '}</D><S>{'\"FastAPI\"'}</S><D>{'],'}</D></CodeLine>
            <CodeLine n={22}>{'        '}<P>{'\"tools\"'}</P><D>{': ['}</D><S>{'\"Docker\"'}</S><D>{', '}</D><S>{'\"REST APIs\"'}</S><D>{', '}</D><S>{'\"MongoDB\"'}</S><D>{'],'}</D></CodeLine>
            <CodeLine n={23}>{'        '}<P>{'\"proficiency\"'}</P><D>{': '}</D><S>{'\"Advanced\"'}</S></CodeLine>
            <CodeLine n={24}>{'    '}<D>{'},'}</D></CodeLine>
            <CodeLine n={25} />
            <CodeLine n={26}>{'    '}<P>{'\"currentlyExploring\"'}</P><D>{': ['}</D></CodeLine>
            <CodeLine n={27}>{'        '}<S>{'\"Multi-Agent Systems\"'}</S><D>,</D></CodeLine>
            <CodeLine n={28}>{'        '}<S>{'\"Knowledge Graphs\"'}</S><D>,</D></CodeLine>
            <CodeLine n={29}>{'        '}<S>{'\"MLOps & Model Serving\"'}</S><D>,</D></CodeLine>
            <CodeLine n={30}>{'        '}<S>{'\"Edge AI Deployment\"'}</S></CodeLine>
            <CodeLine n={31}>{'    '}<D>{']'}</D></CodeLine>
            <CodeLine n={32}><D>{'}'}</D></CodeLine>
        </div>
    );
}
