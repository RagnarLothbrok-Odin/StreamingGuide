import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import type { ReactNode } from 'react';
import { layoutOptions, tree } from '@/lib/navigation';

export default function GuideLayout({ children }: { children: ReactNode }) {
    return (
        <DocsLayout {...layoutOptions} links={[]} sidebar={{ collapsible: false }} tree={tree}>
            {children}
        </DocsLayout>
    );
}
