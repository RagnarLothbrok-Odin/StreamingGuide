---
title: AIOStreams Formatter Configuration
description: Custom formatting settings for optimal streaming results display
---

# AIOStreams Formatter Configuration

Use these templates to make stream titles readable at a glance.

## Access

1. Open your AIOStreams configuration
2. Sidebar → **Streams → Formatter**. Select the custom formatter and use its preview to check your edits.

## Custom Title

These are optional examples you can copy or adapt. The imported template already has its own formatter. See the [AIOStreams Custom Formatter reference](https://aiostreams.org/reference/custom-formatter/) for supported fields and syntax.

```ts
{service.cached["⚡ "||"⏳ "||""]}{stream.resolution::exists["{stream.resolution}"||"Unknown resolution"]} · {addon.name}
```

:::: info
The cache icon appears when the service reports a cache state. Which results appear depends on your [cache and source filters](/configuration/filters).
::::

## Custom Description

```ts
{stream.title::exists["{stream.title}"||"{stream.filename}"]}{? ({stream.year})?}{? · {stream.seasonEpisode::join('')}?}{? · {stream.quality}?}{? · {stream.encode}?}{? · {stream.size::rbytes}?}
```

Example output:

```text
⚡ 2160p · Example Addon
Example Film (2026) · BluRay · HEVC · 12 GB
```
