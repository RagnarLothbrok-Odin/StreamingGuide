---
title: Troubleshooting Overview
description: Common issues and quick fixes
---

# Troubleshooting

### Fetched Sources Not Playing

Check your debrid or Usenet subscription and credentials, then try a different source. If the same source works on another device, check whether the first device supports its video and audio formats.

### No Streams Listed

Confirm AIOStreams is installed on your active account or profile. Check that your chosen instance supports the addon and service you enabled. In [Filters](/configuration/filters), review uncached exclusions, required stream types, and excluded resolutions. Try relaxing one filter at a time and search again.

### No Search Results

Check that AIOMetadata is installed and that its search provider works. In Nuvio, confirm the addon is enabled on your active profile. In Stremio, if you changed Cinemeta with [Cinebye](/addons/cinebye), reset Cinemeta to restore its default search, then try again.

### No Audio

Select another audio track or try a source with a codec your device supports. If the same format consistently fails, exclude the relevant audio tag or channel in [AIOStreams filters](/configuration/filters).

### Purple/Green Tint

Similar to audio issues, video codec or format problems can cause a purple/green tint. This often happens when playing HDR or Dolby Vision on a device that doesn't support those formats. Select a different source or exclude these formats in your AIOStreams configuration.

### Buffering

Try a lower bitrate or smaller file. If that helps, use **Size and Bitrate** in [AIOStreams Filters](/configuration/filters) to cap the results you see. You can also exclude 4K releases for devices or connections that struggle to play them.

### Subtitle Sync Issues

Try the embedded subtitle track first. For external subtitles, check that you have a subtitle addon such as OpenSubtitles installed and enabled, and select a track that matches the release. If the timing is still off, adjust the subtitle delay in your player or try a different source.

### Audio Sync Issues

This is rare, but it can happen. Backing out and re‑selecting the same source often fixes it. If not, try a different source.

## Trakt

### Scrobbling

Scrobbling reports playback to Trakt. If new playback stops appearing, check the player connection under [Connect Trakt](/preparations/trakt) and review any authorization errors or community app limits.

You can also verify whether Trakt is experiencing an outage:

- Trakt status page: [https://status.trakt.tv/](https://status.trakt.tv/)
- Trakt on X: [https://x.com/trakt](https://x.com/trakt)
- Trakt API on X: [https://x.com/traktapi](https://x.com/traktapi)
