import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Providers } from '@/components/providers';
import './global.css';

export const metadata: Metadata = {
    metadataBase: new URL('https://streaming.valhalladev.org'),
    title: { default: 'Streaming Guide', template: '%s | Streaming Guide' },
    description: 'Set up Stremio or Nuvio with account, addon, and configuration guides.',
    icons: { icon: { url: '/logo.png?v=2', type: 'image/png', sizes: '256x256' } },
    openGraph: { type: 'website', siteName: 'Streaming Guide', images: ['/logo.png'] },
    twitter: { card: 'summary' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html className="dark" lang="en">
            <body>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
