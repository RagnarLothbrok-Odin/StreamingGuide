'use client';

import { BookMarked, Layers, Monitor, Play } from 'lucide-react';
import Link from 'next/link';
import type { ChangeEvent } from 'react';
import { useCallback, useEffect, useState } from 'react';
import './setup.css';

const devices = [
    'Android TV',
    'Apple TV',
    'Android phone or tablet',
    'iPhone or iPad',
    'Windows, macOS or Linux',
    'Samsung or LG TV',
    'Sony, Philips or Hisense TV',
    'Web browser',
    'Meta Quest or Pico',
    'Steam Deck or Raspberry Pi',
];

const stremioDevices = new Set([
    'Sony, Philips or Hisense TV',
    'Web browser',
    'Meta Quest or Pico',
    'Steam Deck or Raspberry Pi',
]);

export function BuildSetup() {
    const [device, setDevice] = useState(devices[0]);
    const [advanced, setAdvanced] = useState(false);
    const changeDevice = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
        setDevice(event.target.value);
    }, []);
    const changePreset = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
        setAdvanced(event.target.value === 'advanced');
    }, []);
    const stremio = stremioDevices.has(device);
    const app = stremio ? 'Stremio' : 'Nuvio';
    const install = stremio
        ? '/install/stremio#_2-install-the-app'
        : '/install/nuvio#_1-install-the-app';
    const profile = stremio
        ? '/install/stremio#_1-create-your-account'
        : '/install/nuvio#_2-sign-in-and-select-a-profile';

    return (
        <div className="not-prose setup-builder">
            <div className="setup-controls">
                <label>
                    Device
                    <select onChange={changeDevice} value={device}>
                        {devices.map((name) => (
                            <option key={name}>{name}</option>
                        ))}
                    </select>
                </label>
                <label>
                    Setup preference
                    <select onChange={changePreset} value={advanced ? 'advanced' : 'simple'}>
                        <option value="simple">Use the defaults</option>
                        <option value="advanced">Fine-tune release filters</option>
                    </select>
                </label>
            </div>
            <ol
                aria-label="Your setup"
                aria-live="polite"
                className="setup-route"
                key={device + String(advanced)}
            >
                <li>
                    <Monitor />
                    <span>Device</span>
                    <Link
                        href={
                            device === 'Apple TV'
                                ? '/install/nuvio#apple-tv-community-fork'
                                : install
                        }
                    >
                        {device}
                    </Link>
                </li>
                <li>
                    <Play />
                    <span>App</span>
                    <Link href={profile}>
                        {app} {stremio ? 'account' : 'profile'}
                    </Link>
                </li>
                <li>
                    <Layers />
                    <span>Add-ons</span>
                    <Link href="/addons/aiometadata#_1-download-prebuilt-config">AIOMetadata</Link>
                    <Link
                        href={
                            advanced
                                ? '/addons/aiostreams#power-user'
                                : '/addons/aiostreams#recommended'
                        }
                    >
                        {advanced ? 'Complete SEL' : 'AIOStreams'}
                    </Link>
                </li>
                <li>
                    <BookMarked />
                    <span>Tracker</span>
                    <Link
                        href={stremio ? '/preparations/trakt#trakt' : '/preparations/trakt#nuvio'}
                    >
                        {stremio ? 'Trakt' : 'Choose in Nuvio'}
                    </Link>
                    <small>Optional</small>
                </li>
            </ol>
            <p>
                {device === 'Apple TV' &&
                    'Nuvio on Apple TV requires sideloading the community build. '}
                {advanced
                    ? 'Complete SEL requires TMDB and TVDB credentials. You may need to relax its filters.'
                    : 'The default AIOStreams preset requires debrid or Usenet.'}
            </p>
        </div>
    );
}

const presets = [
    {
        id: 'recommended',
        name: 'Streaming Guide',
        label: 'Recommended',
        detail: 'Ranks by resolution and quality. Keeps more release variants for debrid and Usenet.',
        requirement: 'Cached results only',
    },
    {
        id: 'power-user',
        name: 'Complete SEL',
        label: 'Power user',
        detail: 'Favours high-quality releases with stricter rules. May hide files your device plays well.',
        requirement: 'TMDB and TVDB required',
    },
];

export function PresetPicker() {
    const [active, setActive] = useState('recommended');
    useEffect(() => {
        function syncPreset() {
            setActive(location.hash === '#power-user' ? 'power-user' : 'recommended');
        }
        syncPreset();
        window.addEventListener('hashchange', syncPreset);
        return () => window.removeEventListener('hashchange', syncPreset);
    }, []);
    return (
        <nav aria-label="AIOStreams presets" className="not-prose preset-picker">
            {presets.map(({ id, name, label, detail, requirement }) => (
                <a aria-current={active === id ? 'location' : undefined} href={`#${id}`} key={id}>
                    <small>{label}</small>
                    <strong>{name}</strong>
                    <span>{detail}</span>
                    <small>{requirement}</small>
                    <b>Import instructions ↓</b>
                </a>
            ))}
        </nav>
    );
}
