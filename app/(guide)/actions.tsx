import { MarkdownCopyButton } from 'fumadocs-ui/layouts/docs/page';
import { ArrowUpRight } from 'lucide-react';

export function PageActions({ path }: { path: string }) {
    const markdownUrl = `/markdown${path}.md`;
    const query = new URLSearchParams({
        q: `Read https://streaming.valhalladev.org${markdownUrl} so I can ask questions about this guide.`,
    });
    return (
        <div className="guide-actions">
            <MarkdownCopyButton markdownUrl={markdownUrl} />
            <a href={`https://chatgpt.com/?${query}`} rel="noreferrer" target="_blank">
                <ArrowUpRight /> Open in ChatGPT
            </a>
            <a href={`https://claude.ai/new?${query}`} rel="noreferrer" target="_blank">
                <ArrowUpRight /> Open in Claude
            </a>
        </div>
    );
}
