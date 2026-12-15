import { expect, test } from 'bun:test';
import worker from './index';
import { resolveQuestion, retrieve } from './retrieve';

const compare = '/install/overview#choose-your-app';
const tracker = '/preparations/trakt#nuvio';

function sources(question: string, history: string[] = []) {
    return retrieve(question, resolveQuestion(question, history).context).map(({ href }) => href);
}

test('comparisons and referential recommendations find the app recommendation', () => {
    const first = 'Nuvio or Stremio?';
    const second = 'Nuvio vs Stremio?';
    expect(sources(first)[0]).toBe(compare);
    expect(sources(second, [first])[0]).toBe(compare);
    expect(sources('Which one should I use?', [first, second])[0]).toBe(compare);
    expect(sources('Which one should I use?')).toEqual([]);
});

test('tracker follow-up includes the device and prior integration, then clears context for a new topic', () => {
    const first = 'How do I connect Trakt in Nuvio?';
    const second = 'What about on Apple TV?';
    expect(sources(first)).toContain(tracker);
    expect(sources(second, [first])).toContain(tracker);
    expect(sources(second, [first])).toContain('/install/nuvio#apple-tv-community-fork');
    const history = [first, second];
    const addons = 'Do I need both AIO add-ons?';
    expect(resolveQuestion(addons, history).context).toEqual([]);
    expect(sources(addons, history)).toContain('/overview#setup-guide');
    expect(sources('Trakt or SIMKL?', history)).toContain('/preparations/trakt#connect-tracker');
    expect(sources('What time is it?', history)).toEqual([]);
    expect(sources('How do I bake sourdough?', history)).toEqual([]);
});

test('a paraphrase can find the guide heading without the same wording', () => {
    expect(sources('playback stutter')[0]).toBe('/troubleshooting/overview#buffering');
});

test('Worker accepts old clients and rejects invalid or oversized history', async () => {
    const limit = { limit: async () => ({ success: true }) };
    function send(body: object) {
        return worker.fetch(
            new Request('http://localhost/ask', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Origin: 'http://localhost' },
                body: JSON.stringify(body),
            }),
            {
                ALLOWED_ORIGINS: 'http://localhost',
                CLIENT_LIMIT: limit,
                SERVICE_LIMIT: limit,
                MODEL_MODE: 'mock',
            }
        );
    }
    const old = await send({ question: 'Nuvio or Stremio?' });
    expect(await old.text()).toContain(compare);
    const followUp = await send({
        question: 'Which one should I use?',
        history: ['Nuvio vs Stremio?'],
    });
    expect(await followUp.text()).toContain(compare);
    expect((await send({ question: 'Test', history: [{ question: 'Test' }] })).status).toBe(400);
    expect((await send({ question: 'Test', history: ['a', 'b', 'c', 'd'] })).status).toBe(400);
});
