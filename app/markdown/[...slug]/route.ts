import { notFound } from 'next/navigation';
import { source } from '@/lib/source';

export const dynamic = 'force-static';

export function generateStaticParams() {
    return source.getPages().map((page) => ({ slug: `${page.slugs.join('/')}.md`.split('/') }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string[] }> }) {
    const path = (await params).slug.join('/');
    const page = source.getPage(path.slice(0, -3).split('/'));
    if (!(path.endsWith('.md') && page)) {
        notFound();
    }

    const raw = await page.data.getText('raw');
    const url = new URL(page.url, 'https://streaming.valhalladev.org');
    // Keep the source formatting and code samples, translating the guide's MDX wrappers.
    const markdown = raw
        .replace(/^---\n[\s\S]*?\n---\n+/u, '')
        .replace(/ \[#[\w-]+\]$/gmu, '')
        .replace(
            /^<Callout type="\w+"(?: title="(?<title>[^"]+)")?>$/gmu,
            (_, title) => `**${title ?? 'Note'}**`
        )
        .replace(
            /^(?:<(?:BuildSetup|PresetPicker) \/>|<\/Callout>|<div className="app-comparison">|<\/div>)\n/gmu,
            ''
        )
        .replace(/\]\((?<link>[/#][^)]*)\)/gu, (_, link) => `](${new URL(link, url).href})`);

    return new Response(markdown, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
