import CodeLine from '../components/CodeLine';
import { K, S, P, F, D, C } from '../components/SyntaxTokens';

export default function ProjectsFile() {
    return (
        <div>
            <CodeLine n={1}><C>{'// @file projects.js'}</C></CodeLine>
            <CodeLine n={2}><C>{'// @description Featured AI & ML Projects'}</C></CodeLine>
            <CodeLine n={3}><C>{'// @author Aryan Diwakar'}</C></CodeLine>
            <CodeLine n={4} />
            <CodeLine n={5}><K>export </K><K>function </K><F>CustomerChurnPrediction</F><D>{'() {'}</D></CodeLine>
            <CodeLine n={6}>{'    '}<K>return </K><D>{'{'}</D></CodeLine>
            <CodeLine n={7}>{'        '}<P>title</P><D>{': '}</D><S>{"'Customer Churn Prediction'"}</S><D>,</D></CodeLine>
            <CodeLine n={8}>{'        '}<P>links</P><D>{': { '}</D><P>github</P><D>{': '}</D><S>{"'github.com/iamdiwakaryan/churn'"}</S><D>{', '}</D><P>live</P><D>{': '}</D><S>{"'Live Demo'"}</S><D>{' },'}</D></CodeLine>
            <CodeLine n={9}>{'        '}<P>description</P><D>{': '}</D><S>{"'Built an ANN model to predict customer churn with '"}</S></CodeLine>
            <CodeLine n={10}>{'            '}<D>+ </D><S>{"'86% accuracy via hyperparameter tuning. Integrated '"}</S></CodeLine>
            <CodeLine n={11}>{'            '}<D>+ </D><S>{"'the model into a Streamlit web app for live predictions.'"}</S><D>,</D></CodeLine>
            <CodeLine n={12}>{'        '}<P>techStack</P><D>{': ['}</D><S>{"'Python'"}</S><D>, </D><S>{"'TensorFlow'"}</S><D>, </D><S>{"'Keras'"}</S><D>, </D><S>{"'Streamlit'"}</S><D>, </D><S>{"'Pandas'"}</S><D>, </D><S>{"'Git'"}</S><D>{'],'}</D></CodeLine>
            <CodeLine n={13}>{'        '}<P>accuracy</P><D>{': '}</D><S>{"'86%'"}</S></CodeLine>
            <CodeLine n={14}>{'    '}<D>{'};'}</D></CodeLine>
            <CodeLine n={15}><D>{'}'}</D></CodeLine>
            <CodeLine n={16} />
            <CodeLine n={17}><K>export </K><K>function </K><F>AbstractClassifier</F><D>{'() {'}</D></CodeLine>
            <CodeLine n={18}>{'    '}<K>return </K><D>{'{'}</D></CodeLine>
            <CodeLine n={19}>{'        '}<P>title</P><D>{': '}</D><S>{"'Abstract Classifier'"}</S><D>,</D></CodeLine>
            <CodeLine n={20}>{'        '}<P>links</P><D>{': { '}</D><P>github</P><D>{': '}</D><S>{"'github.com/iamdiwakaryan/abstract-classifier'"}</S><D>{' },'}</D></CodeLine>
            <CodeLine n={21}>{'        '}<P>description</P><D>{': '}</D><S>{"'Deep learning NLP model to classify sections of '"}</S></CodeLine>
            <CodeLine n={22}>{'            '}<D>+ </D><S>{"'biomedical abstracts using Bi-LSTM with attention '"}</S></CodeLine>
            <CodeLine n={23}>{'            '}<D>+ </D><S>{"'mechanisms. Achieved 85.01% accuracy with tuning & dropout.'"}</S><D>,</D></CodeLine>
            <CodeLine n={24}>{'        '}<P>techStack</P><D>{': ['}</D><S>{"'Python'"}</S><D>, </D><S>{"'TensorFlow'"}</S><D>, </D><S>{"'Keras'"}</S><D>, </D><S>{"'Pandas'"}</S><D>, </D><S>{"'Git'"}</S><D>{'],'}</D></CodeLine>
            <CodeLine n={25}>{'        '}<P>accuracy</P><D>{': '}</D><S>{"'85.01%'"}</S></CodeLine>
            <CodeLine n={26}>{'    '}<D>{'};'}</D></CodeLine>
            <CodeLine n={27}><D>{'}'}</D></CodeLine>
            <CodeLine n={28} />
            <CodeLine n={29}><K>export </K><K>function </K><F>RAGLite</F><D>{'() {'}</D></CodeLine>
            <CodeLine n={30}>{'    '}<K>return </K><D>{'{'}</D></CodeLine>
            <CodeLine n={31}>{'        '}<P>title</P><D>{': '}</D><S>{"'RAGLite'"}</S><D>,</D></CodeLine>
            <CodeLine n={32}>{'        '}<P>links</P><D>{': { '}</D><P>github</P><D>{': '}</D><S>{"'github.com/iamdiwakaryan/raglite'"}</S><D>{' },'}</D></CodeLine>
            <CodeLine n={33}>{'        '}<P>description</P><D>{': '}</D><S>{"'Built NLP pipelines using LangChain to load and '"}</S></CodeLine>
            <CodeLine n={34}>{'            '}<D>+ </D><S>{"'process text, PDF & web docs. Applied RecursiveCharacter '"}</S></CodeLine>
            <CodeLine n={35}>{'            '}<D>+ </D><S>{"'chunking, HuggingFace embeddings, and Chroma/FAISS semantic search.'"}</S><D>,</D></CodeLine>
            <CodeLine n={36}>{'        '}<P>techStack</P><D>{': ['}</D><S>{"'LangChain'"}</S><D>, </D><S>{"'HuggingFace'"}</S><D>, </D><S>{"'Chroma'"}</S><D>, </D><S>{"'FAISS'"}</S><D>, </D><S>{"'Python'"}</S><D>, </D><S>{"'BeautifulSoup'"}</S><D>{'],'}</D></CodeLine>
            <CodeLine n={37}>{'    '}<D>{'};'}</D></CodeLine>
            <CodeLine n={38}><D>{'}'}</D></CodeLine>
            <CodeLine n={39} />
            <CodeLine n={40}><C>{'// Export all projects as a collection'}</C></CodeLine>
            <CodeLine n={41}><K>export default </K><D>{'['}</D></CodeLine>
            <CodeLine n={42}>{'    '}<F>CustomerChurnPrediction</F><D>{'(),'}</D></CodeLine>
            <CodeLine n={43}>{'    '}<F>AbstractClassifier</F><D>{'(),'}</D></CodeLine>
            <CodeLine n={44}>{'    '}<F>RAGLite</F><D>{'(),'}</D></CodeLine>
            <CodeLine n={45}><D>{'];'}</D></CodeLine>
        </div>
    );
}
