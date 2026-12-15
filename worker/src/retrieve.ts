import sections from '../.generated/search.guide-index.json';

const common = new Set(
    'a the and for with how can would could should what where when which who does did is are this that have has from about your you into it them they one ones these those on of in to at my be as if or by me i do use using need please want tell explain vs versus time'.split(
        ' '
    )
);

// Search concepts bridge guide terminology and everyday questions without a remote query model.
const concepts = [
    [
        'compare',
        'comparison',
        'versus',
        'choose',
        'pick',
        'better',
        'best',
        'recommend',
        'difference',
        'alternative',
    ],
    ['app', 'player', 'client', 'application'],
    ['addon', 'plugin', 'extension', 'integration'],
    ['track', 'tracker', 'tracking', 'scrobble', 'scrobbling', 'history', 'progress', 'watched'],
    ['connect', 'link', 'authorize', 'authenticate', 'pair', 'sync'],
    ['install', 'setup', 'configure', 'sideload', 'download'],
    ['catalog', 'catalogue', 'browse', 'rows', 'library'],
    ['subtitle', 'caption'],
    ['buffer', 'buffering', 'stutter', 'lag'],
    ['credential', 'password', 'token', 'key', 'api'],
    ['error', 'fail', 'failure', 'broken', 'troubleshoot'],
];

function normalize(text: string) {
    return text.toLowerCase().replace(/add[ -]ons?/gu, 'addon');
}

function terms(text: string) {
    return (normalize(text).match(/[a-z0-9]{2,}/gu) ?? [])
        .map((term) => term.replace(/(?<=.{3})s$/u, ''))
        .filter((term) => !common.has(term));
}

const indexed = sections.map((section) => ({
    section,
    heading: new Set(terms(section.title)),
    page: new Set(terms(section.page)),
    description: new Set(terms(section.description ?? '')),
    body: new Set(terms(section.text)),
}));

const frequencies = new Map<string, number>();
for (const item of indexed) {
    for (const term of new Set([...item.heading, ...item.page, ...item.body])) {
        frequencies.set(term, (frequencies.get(term) ?? 0) + 1);
    }
}

function semanticTerms(query: string[]) {
    return new Set(concepts.filter((group) => group.some((term) => query.includes(term))).flat());
}

const comparison =
    /\b(?:or|vs|versus|compare|difference|better|best|recommend|choose|pick|which|both)\b/iu;
const reference =
    /^(?:and\b|what about\b|how about\b|on\b|which one\b)|\b(?:connect|use|install|enable|disable|find|configure|change|fix|remove|choose|pick|try|set up) (?:it|them|that one|the other)\b/iu;

export function resolveQuestion(question: string, history: readonly string[] = []) {
    const context: string[] = [];
    let current = question;
    for (const previous of [...history].reverse()) {
        if (!reference.test(current)) {
            break;
        }
        // Only accept follow-ups that contain a reference and little else, or are explicitly elliptical.
        if (!/^(?:and|what about|how about|on)\b/iu.test(current) && terms(current).length > 2) {
            break;
        }
        context.unshift(previous);
        current = previous;
    }
    return { question, context };
}

function rank(question: string, semantic: boolean) {
    const query = [...new Set(terms(question))];
    const expanded = semantic ? semanticTerms(query) : new Set<string>();
    const compare = comparison.test(question);
    if (!query.length) {
        return [];
    }
    const phrase = normalize(question)
        .replace(/[?!."']/gu, '')
        .trim();
    const queryConcepts = concepts.filter((group) => group.some((term) => query.includes(term)));
    return indexed
        .flatMap(({ section, heading, page, description, body }) => {
            let lexical = 0;
            let matches = 0;
            let direct = 0;
            for (const term of query) {
                const textMatch =
                    body.has(term) ||
                    (term.length >= 3 &&
                        [...body].some(
                            (word) =>
                                word.startsWith(term) &&
                                word.length > term.length + 2 &&
                                !frequencies.has(term)
                        ));
                const weight = heading.has(term)
                    ? 5
                    : textMatch
                      ? 2
                      : page.has(term)
                        ? 1.5
                        : description.has(term)
                          ? 0.6
                          : 0;
                if (weight) {
                    matches += 1;
                    lexical +=
                        weight *
                        Math.log(1 + indexed.length / (frequencies.get(term) ?? indexed.length));
                }
                if (heading.has(term) || textMatch) {
                    direct += 1;
                }
            }
            const nearby = [...expanded].filter(
                (term) => heading.has(term) || body.has(term)
            ).length;
            const semanticEvidence =
                semantic &&
                queryConcepts.length >= 2 &&
                queryConcepts.every((group) =>
                    group.some((term) => heading.has(term) || body.has(term))
                ) &&
                [...expanded].some((term) => heading.has(term));
            // Semantic overlap can rescue paraphrases, but broad terms alone need stronger evidence.
            if (
                !semanticEvidence &&
                (direct === 0 ||
                    (matches < Math.ceil(query.length / 2) && nearby < 2) ||
                    lexical < 2)
            ) {
                return [];
            }
            const hasChoice =
                /\b(?:choose|compare|recommend|better|both)\b/iu.test(
                    `${section.title} ${section.text}`
                ) || section.text.includes('| ---');
            const comparisonScore =
                compare && hasChoice && direct >= Math.min(2, query.length)
                    ? /\b(?:choose|compare)\b/iu.test(section.title) &&
                      query.some((term) => description.has(term))
                        ? 20
                        : 7
                    : 0;
            const exact =
                phrase.length > 4 && normalize(`${section.title} ${section.text}`).includes(phrase)
                    ? 14
                    : 0;
            return [
                {
                    section,
                    score:
                        lexical * (1 + direct / query.length) +
                        comparisonScore +
                        exact +
                        Math.min(nearby, 4) +
                        (section.href.includes('#') ? 3 : -10),
                },
            ];
        })
        .sort((a, b) => b.score - a.score);
}

export function retrieve(question: string, context: readonly string[] = []) {
    function search(text: string) {
        try {
            return rank(text, true);
        } catch {
            return rank(text, false);
        }
    }

    const original = search(question);
    const previous = context.length ? search(context.join(' ')) : [];
    const combined = context.length ? search([...context, question].join(' ')) : [];
    const ranked = context.length
        ? [combined[0], previous[0], original[0], ...combined, ...previous, ...original]
        : original;
    return [
        ...new Map(
            ranked.flatMap((item) => (item ? [[item.section.href, item.section] as const] : []))
        ).values(),
    ].slice(0, 5);
}
