declare module '*.guide-index.json' {
    const sections: {
        description: string;
        href: string;
        page: string;
        title: string;
        text: string;
    }[];
    export default sections;
}
