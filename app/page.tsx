import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { layoutOptions } from '@/lib/navigation';

export default function HomePage() {
    return (
        <HomeLayout {...layoutOptions}>
            <main className="guide-home">
                <div className="cover-copy">
                    <h1>Nuvio &amp; Stremio setup</h1>
                    <p>Install the apps, connect your accounts and set up your add-ons</p>
                    <Link href="/overview">
                        Start the guide
                        <ArrowRight aria-hidden="true" size={20} />
                    </Link>
                </div>
                <Image
                    alt="A vintage film projector casting a beam through a dark room"
                    height={887}
                    loading="eager"
                    src="/images/projector.webp"
                    width={1774}
                />
            </main>
        </HomeLayout>
    );
}
