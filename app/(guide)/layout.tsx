import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { PageBreadcrumb } from 'fumadocs-ui/layouts/docs/page';
import Link from 'next/link';
import './docs.css';
import type { ReactNode } from 'react';
import { layoutOptions, tree } from '@/lib/navigation';

export default function GuideLayout({ children }: { children: ReactNode }) {
    return (
        <DocsLayout
            {...layoutOptions}
            links={[]}
            nav={{
                ...layoutOptions.nav,
                children: (
                    <nav aria-label="Breadcrumb" className="guide-trail">
                        <Link href="/overview">Docs</Link>
                        <PageBreadcrumb includeSeparator />
                    </nav>
                ),
            }}
            sidebar={{ collapsible: false }}
            tree={tree}
        >
            {children}
        </DocsLayout>
    );
}
