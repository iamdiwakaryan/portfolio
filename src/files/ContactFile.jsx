import CodeLine from '../components/CodeLine';
import { K, S, N, C, P, F, B, D, T } from '../components/SyntaxTokens';

export default function ContactFile() {
    return (
        <div>
            <CodeLine n={1}><C>{'// contact.ts — Get in touch!'}</C></CodeLine>
            <CodeLine n={2} />
            <CodeLine n={3}><K>const </K><P>contact</P><D>{' = {'}</D></CodeLine>
            <CodeLine n={4}>{'    '}<P>name</P><D>{': '}</D><S>{"'Aryan Diwakar'"}</S><D>,</D></CodeLine>
            <CodeLine n={5}>{'    '}<P>email</P><D>{': '}</D><S>{"'work.aryandiwakar@gmail.com'"}</S><D>,</D></CodeLine>
            <CodeLine n={6}>{'    '}<P>phone</P><D>{': '}</D><S>{"'+919696785646'"}</S><D>,</D></CodeLine>
            <CodeLine n={7}>{'    '}<P>location</P><D>{': '}</D><S>{"'Pune, Maharashtra, India'"}</S><D>,</D></CodeLine>
            <CodeLine n={8}>{'    '}<P>social</P><D>{': {'}</D></CodeLine>
            <CodeLine n={9}>{'        '}<P>github</P><D>{': '}</D><S>{"'https://github.com/iamdiwakaryan'"}</S><D>,</D></CodeLine>
            <CodeLine n={10}>{'        '}<P>linkedin</P><D>{': '}</D><S>{"'https://www.linkedin.com/in/aryan-diwakar-a11b262b5/'"}</S><D>,</D></CodeLine>
            <CodeLine n={11}>{'        '}<P>leetcode</P><D>{': '}</D><S>{"'https://leetcode.com/u/diwakararyan2547/'"}</S></CodeLine>
            <CodeLine n={12}>{'    '}<D>{'},'}</D></CodeLine>
            <CodeLine n={13}>{'    '}<P>availability</P><D>{': '}</D><N>true</N><D>,</D></CodeLine>
            <CodeLine n={14}>{'    '}<P>preferredContact</P><D>{': '}</D><S>{"'email'"}</S></CodeLine>
            <CodeLine n={15}><D>{'};'}</D></CodeLine>
            <CodeLine n={16} />
            <CodeLine n={17}><K>export default </K><P>contact</P><D>;</D></CodeLine>
            <CodeLine n={18} />
            <CodeLine n={19}><C>{'// 💬 Feel free to reach out for collaborations,'}</C></CodeLine>
            <CodeLine n={20}><C>{'//    open source projects, or just to say hello!'}</C></CodeLine>
            <CodeLine n={21}><C>{'// '}</C></CodeLine>
            <CodeLine n={22}><C>{'// 🚀 Let\'s build something amazing together.'}</C></CodeLine>
        </div>
    );
}
