'use client';

import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { FullSearchTrigger, SearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { Sparkles } from 'lucide-react';
import type { ComponentProps, MouseEvent } from 'react';
import { createContext, use, useCallback, useRef, useState } from 'react';
import { AskPanel } from './ask-panel';
import './ask.css';

const AskContext = createContext<(button: HTMLButtonElement) => void>(() => undefined);
const endpoint =
    process.env.NEXT_PUBLIC_ASK_AI_URL?.trim() ||
    (process.env.NODE_ENV === 'development' ? 'http://127.0.0.1:8787/ask' : '');

function AskButton() {
    const open = use(AskContext);
    const activate = useCallback(
        (event: MouseEvent<HTMLButtonElement>) => open(event.currentTarget),
        [open]
    );
    return (
        <button
            aria-haspopup="dialog"
            aria-label="Ask AI"
            className="ask-trigger"
            onClick={activate}
            title="Ask AI"
            type="button"
        >
            <Sparkles aria-hidden="true" size={17} />
        </button>
    );
}

function SidebarSearch(props: ComponentProps<typeof FullSearchTrigger>) {
    return (
        <div className="ask-search">
            <FullSearchTrigger {...props} />
            <AskButton />
        </div>
    );
}

function MobileSearch(props: ComponentProps<typeof SearchTrigger>) {
    return (
        <div className="ask-search ask-search-mobile">
            <SearchTrigger {...props} />
            <AskButton />
        </div>
    );
}

const slots = { searchTrigger: { full: SidebarSearch, sm: MobileSearch } };

export function AskLayout(props: ComponentProps<typeof DocsLayout>) {
    const [open, setOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);

    const openPanel = useCallback((button: HTMLButtonElement) => {
        trigger.current = button;
        setOpen(true);
    }, []);

    const close = useCallback(() => {
        setOpen(false);
        requestAnimationFrame(() => {
            const button = trigger.current;
            if (button?.getClientRects().length) {
                button.focus({ preventScroll: true });
            } else {
                document
                    .querySelector<HTMLButtonElement>(
                        '#nd-subnav .ask-trigger, #nd-sidebar .ask-trigger'
                    )
                    ?.focus({ preventScroll: true });
            }
        });
    }, []);

    if (!endpoint) {
        return <DocsLayout {...props} />;
    }

    return (
        <AskContext value={openPanel}>
            <div className="ask-layout" data-ask-open={open || undefined}>
                <DocsLayout {...props} slots={slots} />
                <AskPanel endpoint={endpoint} onClose={close} open={open} />
            </div>
        </AskContext>
    );
}
