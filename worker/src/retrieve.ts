import sections from '../.generated/search.guide-index.json';

const common = new Set(
    'best pick it time do in to of on an at my be as if or by the and for with how can would could should what where when which who does did is are this that have has from about your you into use using set setup install help get make work need guide please some want tell me explain'.split(
        ' '
    )
);

function terms(text: string) {
    return (text.toLowerCase().match(/[a-z0-9]{2,}/gu) ?? []).filter((term) => !common.has(term));
}

const indexed = sections.map((section) => ({
    section,
    heading: new Set(terms(section.title)),
    page: new Set(terms(section.page)),
    body: new Set(terms(section.text)),
}));
const weights = new Map<string, number>();
for (const { heading, page, body } of indexed) {
    for (const term of new Set([...heading, ...page, ...body])) {
        weights.set(term, (weights.get(term) ?? 0) + 1);
    }
}

export function retrieve(question: string) {
    const query = [...new Set(terms(question.replace(/\b(?:pick|best|recommend)\b/giu, 'choose')))];
    if (!query.length) {
        return [];
    }
    return indexed
        .map(({ section, heading, page, body }) => {
            let score = 0;
            let matches = 0;
            for (const term of query) {
                const weight =
                    query.length === 1 && section.text.toLowerCase().startsWith(`${term} is `)
                        ? 6
                        : heading.has(term)
                          ? 4
                          : page.has(term)
                            ? 2.5
                            : body.has(term)
                              ? 1
                              : 0;
                if (weight) {
                    matches += 1;
                    score += weight * Math.log(1 + indexed.length / (weights.get(term) ?? 1));
                }
            }
            if (section.href.includes('#')) {
                score *= 1.15;
            }
            return { matches, score: score * matches, section };
        })
        .filter(({ matches, score }) => matches >= Math.ceil(query.length / 2) && score >= 4)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4)
        .map(({ section }) => section);
}
