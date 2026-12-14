---
title: AIOStreams Addon
description: Configure AIOStreams for Nuvio or Stremio
---

# AIOStreams Addon

AIOStreams combines results from the addons and services you configure. The template applies starting settings for sources, filters, sorting, and formatting.

## 1. Choose an instance

Start with a stable instance from the [AIOStreams public instance directory](https://aiostreams.org/getting-started/public-instances/). Available sources, services, and stream types vary by host. For example, the public ElfHosted instance disables Torrentio and restricts some stream types. Check the directory before choosing an instance for a specific source or service.

## 2. Import the template

1. Open the instance's configuration page. Select **Use a Template** on **Home** (called **About** on older versions).
2. Click the import icon in the template browser and paste this URL:

   ```text
   https://share.valhalladev.org/u/streaming-guide-configuration-template.json
   ```

3. Select **Go**, check that you're importing the Streaming Guide template, then select **Use This Template Now**.

You can also [download the template file](https://share.valhalladev.org/u/streaming-guide-configuration-template.json?download=true) and select it with the file option in the template importer.

## 3. Set up services and metadata

1. Follow the template prompts and select only the [services you use](/accounts/debrid). Enter the corresponding credentials when prompted.
2. If a TMDB credential is needed for matching and your instance doesn't supply one, enter either the [TMDB API Key or API Read Access Token](/accounts/tmdb#get-your-api-key). Check **Services → Metadata** to see the fields and defaults.
3. [TVDB](/accounts/tvdb) is optional in AIOStreams. Add a TVDB key if your setup calls for one.
4. Apply the template and review **Addons** and **Services**. If a source is unavailable on your instance, leave it disabled or choose an instance that supports it. Review the [filters](/configuration/filters) if your source types differ from the template defaults.

## 4. Save and install

Create a configuration password when prompted and save. Keep the configuration ID (UUID) and password somewhere safe. Treat the personalized manifest URL as private.

### Stremio

Open the **Stremio** install page and choose **Install to Stremio** or **Install to Stremio Web**. For the web option, sign in to your Stremio account first. Confirm that AIOStreams appears in your installed addons.

### Nuvio

Copy the **Direct Manifest URL** from the **Stremio** install page and [add it to your Nuvio profile](/install/nuvio#add-an-addon-by-url).

If you get addon or validation errors when saving, check the named addon or credential in the configuration. The [upstream setup guide](https://aiostreams.org/configuration/setup/) covers common save and install errors.
