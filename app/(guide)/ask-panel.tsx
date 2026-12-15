'use client';

import { ArrowUp, Sparkles, X } from 'lucide-react';
import Link from 'next/link';
import type { ChangeEvent, FormEvent, SyntheticEvent } from 'react';
import { useCallback, useEffect, useEffectEvent, useRef, useState } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { AskEvent, Citation } from '@/lib/ask-stream';
import { ASK_HISTORY_LIMIT, QUESTION_LIMIT, readLines } from '@/lib/ask-stream';

interface Turn {
    answer: string;
    citations: Citation[];
    error?: string;
    id: number;
    question: string;
}

const ERROR = 'Ask AI is temporarily unavailable. Try again in a moment.';

const markdownPlugins = [remarkGfm];
const markdownComponents = {
    table: ({ children }: { children?: React.ReactNode }) => (
        <div className="ask-table">
            <table>{children}</table>
        </div>
    ),
};
const blockedMarkdownElements = ['a', 'img'];

export function AskPanel({
    endpoint,
    onClose,
    open,
}: {
    endpoint: string;
    onClose: () => void;
    open: boolean;
}) {
    const dialog = useRef<HTMLDialogElement>(null);
    const input = useRef<HTMLInputElement>(null);
    const log = useRef<HTMLDivElement>(null);
    const request = useRef<AbortController>(null);
    const nextId = useRef(0);
    const [question, setQuestion] = useState('');
    const [turns, setTurns] = useState<Turn[]>([]);
    const [busy, setBusy] = useState(false);
    const [announcement, setAnnouncement] = useState('');
    const close = useEffectEvent(onClose);

    useEffect(() => {
        if (!open) {
            return;
        }
        const panel = dialog.current;
        const mobile = matchMedia('(max-width: 63.999rem)');
        function show() {
            panel?.close();
            if (mobile.matches) {
                panel?.showModal();
            } else {
                panel?.show();
            }
            input.current?.focus();
        }
        function handleEscape(event: KeyboardEvent) {
            if (
                event.key === 'Escape' &&
                !mobile.matches &&
                panel?.contains(document.activeElement)
            ) {
                event.preventDefault();
                close();
            }
        }
        show();
        mobile.addEventListener('change', show);
        document.addEventListener('keydown', handleEscape);
        return () => {
            panel?.close();

            mobile.removeEventListener('change', show);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [open]);

    useEffect(() => () => request.current?.abort(), []);

    const followSource = useCallback(() => {
        if (matchMedia('(max-width: 63.999rem)').matches) {
            onClose();
        }
    }, [onClose]);

    useEffect(() => {
        const node = log.current;
        node?.scrollTo({ top: node.scrollHeight });
    }, [turns]);

    const send = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const text = question.trim();
            if (!text || request.current) {
                return;
            }
            const id = nextId.current;
            nextId.current += 1;
            const controller = new AbortController();
            request.current = controller;
            setQuestion('');
            setBusy(true);
            setAnnouncement('Finding an answer.');
            setTurns((current) => [
                ...current.slice(-7),
                { answer: '', citations: [], id, question: text },
            ]);
            const update = (change: (turn: Turn) => Turn) =>
                setTurns((current) =>
                    current.map((turn) => (turn.id === id ? change(turn) : turn))
                );

            let errorMessage = ERROR;
            try {
                const response = await fetch(endpoint, {
                    body: JSON.stringify({
                        question: text,
                        history: turns
                            .filter((turn) => turn.answer && !turn.error)
                            .slice(-ASK_HISTORY_LIMIT)
                            .map((turn) => turn.question),
                    }),
                    headers: { 'Content-Type': 'application/json' },
                    method: 'POST',
                    signal: AbortSignal.any([controller.signal, AbortSignal.timeout(40_000)]),
                });
                if (response.status === 429) {
                    errorMessage = 'Too many questions. Try again in a minute.';
                }
                if (!(response.ok && response.body)) {
                    throw new Error('Ask AI request failed.');
                }
                let complete = false;
                for await (const line of readLines(response.body)) {
                    if (!line) {
                        continue;
                    }
                    const item: AskEvent = JSON.parse(line);
                    if (item.type === 'error') {
                        throw new Error('Ask AI stream failed.');
                    }
                    if (item.type === 'text') {
                        update((turn) => ({ ...turn, answer: turn.answer + item.text }));
                    } else if (item.type === 'done') {
                        update((turn) => ({ ...turn, citations: item.citations }));
                        complete = true;
                        break;
                    }
                }
                if (!complete) {
                    throw new Error('Ask AI stream ended early.');
                }
                setAnnouncement('Answer ready.');
            } catch {
                if (!controller.signal.aborted) {
                    update((turn) => ({ ...turn, error: errorMessage }));
                    setAnnouncement(errorMessage);
                }
            } finally {
                if (!controller.signal.aborted) {
                    request.current = null;
                    setBusy(false);
                }
            }
        },
        [endpoint, question, turns]
    );

    const cancel = useCallback(
        (event: SyntheticEvent<HTMLDialogElement>) => {
            event.preventDefault();
            onClose();
        },
        [onClose]
    );

    const changeQuestion = useCallback((event: ChangeEvent<HTMLInputElement>) => {
        setQuestion(event.target.value);
    }, []);

    return (
        <dialog aria-labelledby="ask-title" className="ask-panel" onCancel={cancel} ref={dialog}>
            <div className="ask-panel-header">
                <h2 id="ask-title">
                    <Sparkles aria-hidden="true" size={17} /> Ask AI
                </h2>
                <button
                    aria-label="Close Ask AI"
                    className="ask-close"
                    onClick={onClose}
                    type="button"
                >
                    <X aria-hidden="true" size={19} />
                </button>
            </div>
            {/* The scrollable transcript needs a tab stop in browsers that do not focus scroll containers. */}
            {/* biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard access to the transcript scroll area. */}
            <section aria-label="Conversation" className="ask-log" ref={log} tabIndex={0}>
                {!turns.length && (
                    <p className="ask-hint">
                        Ask a question about the Streaming Guide or follow up on a recent question.
                    </p>
                )}
                {turns.map((turn, index) => (
                    <div className="ask-turn" key={turn.id}>
                        <p className="ask-question">{turn.question}</p>
                        {turn.answer && (
                            <div className="ask-answer">
                                <Markdown
                                    components={markdownComponents}
                                    disallowedElements={blockedMarkdownElements}
                                    remarkPlugins={markdownPlugins}
                                    skipHtml
                                    unwrapDisallowed
                                >
                                    {turn.answer}
                                </Markdown>
                            </div>
                        )}
                        {turn.error && <p className="ask-hint">{turn.error}</p>}
                        {busy && index === turns.length - 1 && !turn.answer && !turn.error && (
                            <p className="ask-hint">Finding an answer…</p>
                        )}
                        {!!turn.citations.length && (
                            <ul aria-label="Guide sources" className="ask-sources">
                                {turn.citations.map(({ href, number, title }) => (
                                    <li key={href}>
                                        <Link href={href} onNavigate={followSource}>
                                            [{number}] {title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </section>
            <p className="sr-only" role="status">
                {announcement}
            </p>
            <form className="ask-form" onSubmit={send}>
                <input
                    aria-label="Question"
                    maxLength={QUESTION_LIMIT}
                    onChange={changeQuestion}
                    placeholder="Ask about the guide"
                    ref={input}
                    value={question}
                />
                <button
                    aria-label="Send question"
                    disabled={busy || !question.trim()}
                    type="submit"
                >
                    <ArrowUp aria-hidden="true" size={18} />
                </button>
            </form>
        </dialog>
    );
}
