export const QUESTION_LIMIT = 600;
export const ASK_HISTORY_LIMIT = 3;

export interface Citation {
    href: string;
    number: number;
    title: string;
}

export type AskEvent =
    { type: 'text'; text: string } | { type: 'done'; citations: Citation[] } | { type: 'error' };

export async function* readLines(stream: ReadableStream<Uint8Array>) {
    const reader = stream.getReader();
    const decoder = new TextDecoder();
    let pending = '';
    try {
        while (true) {
            // biome-ignore lint/performance/noAwaitInLoops: Read each stream chunk in order.
            const { done, value } = await reader.read();
            if (done) {
                break;
            }
            pending += decoder.decode(value, { stream: true });
            const lines = pending.split('\n');
            pending = lines.pop() ?? '';
            if (pending.length > 65_536) {
                throw new Error('Stream record is too large.');
            }
            for (const line of lines) {
                yield line.trim();
            }
        }
        pending += decoder.decode();
        if (pending.trim()) {
            yield pending.trim();
        }
    } finally {
        await reader.cancel().catch(() => undefined);
        reader.releaseLock();
    }
}
