import { resolve, sep } from 'node:path';
import { file, serve } from 'bun';

const root = resolve('out');
if (!(await file(resolve(root, 'index.html')).exists())) {
    throw new Error('Build the static site with bun run docs:build before starting the preview.');
}

const port = Number(process.env.PORT ?? 4173);
const server = serve({
    hostname: '127.0.0.1',
    port,
    async fetch(request) {
        let pathname: string;
        try {
            pathname = decodeURIComponent(new URL(request.url).pathname);
        } catch {
            return new Response('Invalid URL', { status: 400 });
        }

        const path = resolve(root, `.${pathname}`);
        if (path !== root && !path.startsWith(root + sep)) {
            return new Response('Not found', { status: 404 });
        }

        const candidates =
            pathname === '/' ? [resolve(root, 'index.html')] : [path, `${path}.html`];
        const files = candidates.map((candidate) => file(candidate));
        const available = await Promise.all(files.map((entry) => entry.exists()));
        const selected = files.find((_, index) => available[index]);
        if (selected) {
            return new Response(selected);
        }

        return new Response(file(resolve(root, '404.html')), { status: 404 });
    },
});

console.log(`Streaming Guide preview: ${server.url}`);
