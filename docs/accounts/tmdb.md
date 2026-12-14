---
title: TMDB Account
description: Step-by-step guide to create your TMDB account
---

# TMDB Account

TMDB provides rich movie/TV metadata used by AIOMetadata and improves title matching in search.

## Create Your Account

- Open: [TMDB signup](https://www.themoviedb.org/signup)
- Complete the sign‑up and verify email

## Get Your API Key

1. Visit your [settings page](https://www.themoviedb.org/settings/api)
2. Request an API key if you haven't already. TMDB shows an **API Key** and an **API Read Access Token** in the API settings.
3. In AIOMetadata, use the **API Key** for the TMDB API Key field if the instance asks for one. In AIOStreams, use either credential in its matching field if the instance doesn't already provide one.

:::: tip Why TMDB?
TMDB supplies title and episode metadata for AIOMetadata. AIOStreams uses it for features such as title and year matching. See the [TMDB authentication reference](https://developer.themoviedb.org/v4/docs/authentication-application) for the two credential formats.
::::
