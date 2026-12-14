import type { Root } from 'fumadocs-core/page-tree';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import Image from 'next/image';

const groups = [
    [
        'Install your app',
        [
            ['Choose your app', '/install/overview'],
            ['Stremio', '/install/stremio'],
            ['Nuvio', '/install/nuvio'],
        ],
    ],
    ['Getting started', [['Setup guide', '/overview']]],
    [
        'Accounts',
        [
            ['Debrid', '/accounts/debrid'],
            ['Trakt (optional)', '/accounts/trakt'],
            ['TMDB', '/accounts/tmdb'],
            ['TVDB', '/accounts/tvdb'],
            ['MDBList', '/accounts/mdblist'],
            ['FanArt (optional)', '/accounts/fanart'],
            ['RPDB (optional)', '/accounts/rpdb'],
        ],
    ],
    [
        'Addons',
        [
            ['AIOMetadata', '/addons/aiometadata'],
            ['AIOStreams', '/addons/aiostreams'],
            ['Connect Tracker', '/preparations/trakt'],
            ['Cinebye (optional)', '/addons/cinebye'],
        ],
    ],
    [
        'Configuration',
        [
            ['Formatter', '/configuration/formatter'],
            ['Filters', '/configuration/filters'],
        ],
    ],
    [
        'Resources',
        [
            ['Lists', '/resources/lists'],
            ['Links', '/resources/links'],
            ['Troubleshooting', '/troubleshooting/overview'],
            ['Contributing', '/contributing'],
        ],
    ],
] as const;

export const tree: Root = {
    name: 'Streaming Guide',
    children: groups.flatMap(([name, links]) => [
        { type: 'separator' as const, name },
        ...links.map(([label, url]) => ({ type: 'page' as const, name: label, url })),
    ]),
};

export const layoutOptions: BaseLayoutProps = {
    nav: {
        title: (
            <>
                <Image alt="" height={28} src="/logo.png" width={28} /> Streaming Guide
            </>
        ),
    },
    links: [
        { text: 'Setup', url: '/overview' },
        { text: 'Addons', url: '/addons/aiometadata' },
        { text: 'Configuration', url: '/configuration/formatter' },
        { text: 'Resources', url: '/resources/links' },
    ],
    githubUrl: 'https://github.com/RagnarLothbrok-Odin/StreamingGuide',
    themeSwitch: { enabled: false },
};
