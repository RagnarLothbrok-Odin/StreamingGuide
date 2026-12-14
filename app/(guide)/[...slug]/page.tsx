import { Callout } from 'fumadocs-ui/components/callout';
import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { DocsBody, DocsPage } from 'fumadocs-ui/page';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BuildSetup, PresetPicker } from '@/components/setup';
import { source } from '@/lib/source';

import { PageActions } from '../actions';

function GuideImage({ src, alt, title, width, height }: React.ComponentProps<'img'>) {
    if (!src || src instanceof Blob) {
        return null;
    }
    return (
        <ImageZoom
            alt={alt ?? ''}
            caption={title ?? alt}
            className="rounded-lg"
            height={height}
            src={src}
            width={width}
        />
    );
}

interface Props {
    params: Promise<{ slug: string[] }>;
}

export function generateStaticParams() {
    return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const page = source.getPage((await params).slug);
    if (!page) {
        notFound();
    }
    return {
        title: page.data.title,
        description: page.data.description,
        alternates: { canonical: page.url },
    };
}

export default async function GuidePage({ params }: Props) {
    const page = source.getPage((await params).slug);
    if (!page) {
        notFound();
    }
    const { body: Content, toc } = await page.data.load();
    const actions = <PageActions path={page.url} />;
    return (
        <DocsPage
            breadcrumb={{ enabled: false }}
            editOnGithub={{
                owner: 'RagnarLothbrok-Odin',
                repo: 'StreamingGuide',
                path: `docs/${page.path}`,
            }}
            tableOfContent={{ header: actions }}
            tableOfContentPopover={{ enabled: true, header: actions }}
            toc={toc.filter((heading) => heading.depth === 2 || heading.depth === 3)}
        >
            <DocsBody>
                <Content
                    components={{
                        ...defaultMdxComponents,
                        img: GuideImage,
                        BuildSetup,
                        Callout,
                        PresetPicker,
                    }}
                />
            </DocsBody>
        </DocsPage>
    );
}
