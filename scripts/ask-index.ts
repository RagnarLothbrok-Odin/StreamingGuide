import { mkdir, readFile, writeFile } from 'node:fs/promises';

interface SearchRecord {
    content: string;
    page_id: string;
    type: 'page' | 'heading' | 'text';
    url: string;
}

interface Section {
    description: string;
    href: string;
    page: string;
    text: string;
    title: string;
}

// Reuse the records Fumadocs compiled from MDX so custom and duplicate heading IDs match the site.
const data: { type: string; docs: { docs: Record<string, SearchRecord> } } = JSON.parse(
    await readFile('out/api/search.json', 'utf8')
);
if (data.type !== 'advanced') {
    throw new Error('Expected a Fumadocs advanced search export.');
}

const sections = new Map<string, Section>();
for (const record of Object.values(data.docs.docs)) {
    const { content, page_id: path, type, url } = record;
    if (type === 'page' || type === 'heading') {
        sections.set(url, {
            description: '',
            href: url,
            page: sections.get(path)?.page ?? content,
            text: '',
            title: content,
        });
    } else {
        const section = sections.get(url);
        if (section) {
            section.text += `${section.text ? '\n\n' : ''}${content}`;
        }
    }
}
const index = [...sections.values()]
    .filter(({ text }) => text.trim())
    .map((section) => ({
        ...section,
        description: sections.get(section.href.split('#')[0])?.text ?? '',
    }));
if (!index.length) {
    throw new Error('The guide index is empty.');
}
await mkdir('worker/.generated', { recursive: true });
await writeFile('worker/.generated/search.guide-index.json', JSON.stringify(index));
console.log(`Indexed ${index.length} guide sections.`);
