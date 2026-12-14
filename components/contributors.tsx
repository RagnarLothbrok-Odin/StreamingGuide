'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

interface Contributor {
    avatar_url: string;
    login: string;
}

function isContributor(value: unknown): value is Contributor {
    return (
        typeof value === 'object' &&
        value !== null &&
        'login' in value &&
        typeof value.login === 'string' &&
        /^[\w-]+$/u.test(value.login) &&
        'avatar_url' in value &&
        typeof value.avatar_url === 'string' &&
        value.avatar_url.startsWith('https://avatars.githubusercontent.com/')
    );
}

export function Contributors() {
    const [people, setPeople] = useState<Contributor[]>([]);

    useEffect(() => {
        const request = new AbortController();
        fetch('https://api.github.com/repos/RagnarLothbrok-Odin/StreamingGuide/contributors', {
            signal: request.signal,
        })
            .then(async (response) => {
                if (!response.ok) {
                    return;
                }
                const data: unknown = await response.json();
                if (Array.isArray(data)) {
                    setPeople(
                        data.filter(isContributor).filter(({ login }) => login !== 'actions-user')
                    );
                }
            })
            .catch(() => {
                // The guide remains usable when GitHub is unavailable.
            });
        return () => request.abort();
    }, []);

    if (people.length < 2) {
        return null;
    }

    return (
        <section aria-label="Contributors" className="home-contributors">
            <h2>Contributors</h2>
            <ul>
                {people.map(({ login, avatar_url }) => (
                    <li key={login}>
                        <a
                            aria-label={`${login} on GitHub`}
                            href={`https://github.com/${login}`}
                            title={login}
                        >
                            <Image alt="" height={32} src={avatar_url} unoptimized width={32} />
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
