import CodeLine from '../components/CodeLine';
import { K, S, N, C, P, F, D } from '../components/SyntaxTokens';

export default function AboutFile() {
    return (
        <div>
            <CodeLine n={1} />
            <CodeLine n={2}><C>{'/**'}</C></CodeLine>
            <CodeLine n={3}><C>{' * @profile Aryan Diwakar'}</C></CodeLine>
            <CodeLine n={4}><C>{' * @role AI and Software Engineer Trainee'}</C></CodeLine>
            <CodeLine n={5}><C>{' * @location Pune, India'}</C></CodeLine>
            <CodeLine n={6}><C>{' */'}</C></CodeLine>
            <CodeLine n={7} />
            <CodeLine n={8}><K>const </K><P>developer</P><D>{' = {'}</D></CodeLine>
            <CodeLine n={9}>{'    '}<P>name</P><D>{': '}</D><S>{"'Aryan Diwakar'"}</S><D>,</D></CodeLine>
            <CodeLine n={10}>{'    '}<P>title</P><D>{': '}</D><S>{"'AI & Software Engineer'"}</S><D>,</D></CodeLine>
            <CodeLine n={11}>{'    '}<P>company</P><D>{': '}</D><S>{"'Antridge Pvt. Ltd.'"}</S><D>,</D></CodeLine>
            <CodeLine n={12}>{'    '}<P>top skills</P><D>{': ['}</D></CodeLine>
            <CodeLine n={13}>{'        '}<S>{"'Machine Learning'"}</S><D>,</D></CodeLine>
            <CodeLine n={14}>{'        '}<S>{"'Artificial Intelligence'"}</S><D>,</D></CodeLine>
            <CodeLine n={15}>{'        '}<S>{"'Deep Learning & NLP'"}</S><D>,</D></CodeLine>
            <CodeLine n={16}>{'        '}<S>{"'RAG & Agentic AI'"}</S><D>,</D></CodeLine>
            <CodeLine n={17}><S>{"'Backend Development'"}</S><D>,</D></CodeLine>
            <CodeLine n={18}>{'        '}<S>{"'Python'"}</S><D>,</D></CodeLine>
            <CodeLine n={19}>{'        '}<S>{"'JavaScript'"}</S></CodeLine>
            <CodeLine n={20}>{'    '}<D>{'],'}</D></CodeLine>
            <CodeLine n={21}>{'    '}<P>experience</P><D>{': '}</D><S>{"'1+ years'"}</S><D>,</D></CodeLine>
            <CodeLine n={22}>{'    '}<P>projects</P><D>{': '}</D><S>{"'10+'"}</S><D>,</D></CodeLine>
            <CodeLine n={23}>{'    '}<P>modelAccuracy</P><D>{': '}</D><S>{"'92%'"}</S><D>,</D></CodeLine>
            <CodeLine n={24}>{'    '}<P>certifications</P><D>{': '}</D><N>4</N><D>,</D></CodeLine>
            <CodeLine n={25}>{'    '}<P>isPassionate</P><D>{': '}</D><N>true</N><D>,</D></CodeLine>
            <CodeLine n={26}>{'    '}<P>status</P><D>{': '}</D><S>{"'Open to collaboration'"}</S></CodeLine>
            <CodeLine n={27}><D>{'};'}</D></CodeLine>
            <CodeLine n={28} />
            <CodeLine n={29}><K>function </K><F>getIntroduction</F><D>{'('}</D><P>dev</P><D>{')'}</D><D>{' {'}</D></CodeLine>
            <CodeLine n={30}>{'    '}<K>return </K><S>{'`Hello, I\'m '}</S><D>{'${'}</D><P>dev</P><D>.</D><P>name</P><D>{'}'}</D><S>{', an '}</S><D>{'${'}</D><P>dev</P><D>.</D><P>title</P><D>{'}'}</D><S>{'.'}</S><S>{'`'}</S><D>;</D></CodeLine>
            <CodeLine n={31}><D>{'}'}</D></CodeLine>
            <CodeLine n={32} />
            <CodeLine n={33}><P>console</P><D>.</D><F>log</F><D>{'('}</D><F>getIntroduction</F><D>{'('}</D><P>developer</P><D>{')'}</D><D>{')'}</D><D>;</D></CodeLine>
            <CodeLine n={34} />
            <CodeLine n={35}><C>{'// description:'}</C></CodeLine>
            <CodeLine n={36}><C>{"// I'm an AI & Software Engineer capable of transforming"}</C></CodeLine>
            <CodeLine n={37}><C>{'// any kind of data—audio, image, or text—into robust'}</C></CodeLine>
            <CodeLine n={38}><C>{'// applications. Currently at Antridge, I specialize in'}</C></CodeLine>
            <CodeLine n={39}><C>{'// building intelligent systems that bridge the gap between'}</C></CodeLine>
            <CodeLine n={40}><C>{'// raw unstructured data and actionable insights.'}</C></CodeLine>
        </div>
    );
}
