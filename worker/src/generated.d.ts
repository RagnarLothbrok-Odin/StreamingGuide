declare module '*.guide-index.json' {
    const sections: { href: string; page: string; title: string; text: string }[];
    export default sections;
}
