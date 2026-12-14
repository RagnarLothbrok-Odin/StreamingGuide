'use client';

import { useEffect } from 'react';

const target = '/accounts/trackers#trakt';

export default function LegacyTraktPage() {
    useEffect(() => {
        window.location.replace(target);
    }, []);

    return <a href={target}>Continue to Trakt account setup</a>;
}
