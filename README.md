# Streaming Guide

A step-by-step guide to setting up **Nuvio** or **Stremio**, from choosing a player to checking that your first stream plays. The guide covers account setup, AIOMetadata for catalogs and search, and AIOStreams for finding streams. Both players use the same core addons and guide templates.

**[Start the guide](https://streaming.valhalladev.org/overview)**

- [Compare Nuvio and Stremio](https://streaming.valhalladev.org/install/overview) if you’re deciding which app to install.
- [Troubleshoot your setup](https://streaming.valhalladev.org/troubleshooting/overview) if catalogs, streams, or watch tracking aren’t working as expected.

## Preview locally

The site uses Fumadocs and Next.js. Guide pages live in [`docs/`](docs/) and are written in MDX. Install [Bun](https://bun.sh/) and [Node.js 24](https://nodejs.org/), then run these commands from the repository root.

```sh
bun install --frozen-lockfile
bun run docs:dev
```

Open [http://localhost:3000](http://localhost:3000), or use the URL printed in your terminal.

To check the production output locally, build the static site and serve it at [http://127.0.0.1:4173](http://127.0.0.1:4173).

```sh
bun run docs:build
bun run docs:preview
```

The build writes to `out/`, which the GitHub Actions workflow publishes to GitHub Pages.

## Contributing and support

- For editing instructions and pull request checks, see [CONTRIBUTING.md](CONTRIBUTING.md).
- For an outdated step, broken link, or suggestion, [open a GitHub issue](https://github.com/RagnarLothbrok-Odin/StreamingGuide/issues/new/choose) and include the relevant guide page.
- For setup questions, [join the Discord community](https://discord.gg/Q3ZhdRJ).

## License

[GNU General Public License v3.0 or later](LICENSE).
