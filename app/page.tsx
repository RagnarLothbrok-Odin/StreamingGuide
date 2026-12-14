import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { ArrowRight, Monitor, Smartphone, Tv } from 'lucide-react';
import Link from 'next/link';
import { Contributors } from '@/components/contributors';
import { layoutOptions } from '@/lib/navigation';

const paths = [
    {
        title: 'Stremio',
        detail: 'Set up Stremio on the device you watch on.',
        href: '/install/stremio',
        icon: Monitor,
    },
    {
        title: 'Nuvio',
        detail: 'Install Nuvio and configure your profile.',
        href: '/install/nuvio',
        icon: Smartphone,
    },
    {
        title: 'Apple TV',
        detail: 'Install the NuvioTVOS fork with ATVLoadly.',
        href: '/install/nuvio#apple-tv-community-fork',
        icon: Tv,
    },
];

export default function HomePage() {
    return (
        <HomeLayout {...layoutOptions}>
            <main className="guide-home">
                <h1>Streaming Guide</h1>
                <p className="home-intro">Set up your player, accounts, and addons.</p>
                <section aria-labelledby="start-title">
                    <h2 id="start-title">Choose your setup</h2>
                    <div className="start-grid">
                        {paths.map(({ title, detail, href, icon: Icon }) => (
                            <Link className="start-card" href={href} key={href}>
                                <div className="start-card-title">
                                    <Icon aria-hidden="true" size={20} />
                                    <h3>{title}</h3>
                                    <ArrowRight
                                        aria-hidden="true"
                                        className="start-arrow"
                                        size={17}
                                    />
                                </div>
                                <p>{detail}</p>
                            </Link>
                        ))}
                    </div>
                </section>
                <section aria-labelledby="reference-title" className="home-reference">
                    <h2 id="reference-title">Already set up?</h2>
                    <ul>
                        <li>
                            <Link href="/addons/aiometadata">Install addons</Link>
                        </li>
                        <li>
                            <Link href="/resources/links">Find templates and downloads</Link>
                        </li>
                        <li>
                            <Link href="/troubleshooting/overview">Troubleshoot playback</Link>
                        </li>
                    </ul>
                </section>
                <Contributors />
                <footer className="home-footer">
                    <Link href="/contributing">Contributing</Link>
                    <a href="https://discord.gg/Q3ZhdRJ">Discord</a>
                </footer>
            </main>
        </HomeLayout>
    );
}
