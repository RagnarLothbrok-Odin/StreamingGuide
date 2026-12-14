import { PageBreadcrumb } from 'fumadocs-ui/layouts/docs/page';
import { resolveLinkItems } from 'fumadocs-ui/layouts/shared';
import Link from 'next/link';
import { AskLayout } from './ask-layout';
import './docs.css';
import type { ReactNode } from 'react';
import { cloneElement, isValidElement } from 'react';
import { DiscordIcon, discordInvite } from '@/components/discord-icon';
import { layoutOptions, tree } from '@/lib/navigation';

const [github] = resolveLinkItems({ githubUrl: layoutOptions.githubUrl });

export default function GuideLayout({ children }: { children: ReactNode }) {
    return (
        <AskLayout
            {...layoutOptions}
            githubUrl={undefined}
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
            sidebar={{
                collapsible: false,
                footer: (
                    <div className="sidebar-socials">
                        {github?.type === 'icon' && (
                            <a
                                aria-label="GitHub"
                                href={github.url}
                                rel="noreferrer"
                                target="_blank"
                                title="GitHub"
                            >
                                {isValidElement<{ height: number; width: number }>(github.icon) &&
                                    cloneElement(github.icon, { height: 16, width: 16 })}
                            </a>
                        )}
                        <a
                            aria-label="Discord"
                            href={discordInvite}
                            rel="noreferrer"
                            target="_blank"
                            title="Discord"
                        >
                            <DiscordIcon />
                        </a>
                    </div>
                ),
            }}
            tree={tree}
        >
            {children}
        </AskLayout>
    );
}
