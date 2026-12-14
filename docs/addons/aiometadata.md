---
title: AIOMetadata Addon
description: Enhanced metadata addon for better movie and TV show information
---

# AIOMetadata Addon

AIOMetadata adds catalogs, search, and metadata from providers such as TMDB and TheTVDB. This guide's configuration includes curated catalogs and supports optional FanArt and RPDB artwork.

## Install and Configure

### 1) Download Prebuilt Config

- Download: [AIOMetadata config](https://share.valhalladev.org/u/aiometadata-config.json?download=true)

### 2) Open the Instance

- Go to: [aiometadata.fortheweak.cloud](https://aiometadata.fortheweak.cloud)

### 3) Import Configuration

- Open **Configuration → Import Configuration** and select the downloaded JSON. If you already use AIOMetadata, export a backup first and review the imported settings before saving.

### 4) Add API Keys

- **Integrations** tab
  - **TMDB**: use the instance default if provided, or paste your [TMDB API key](/accounts/tmdb#get-your-api-key) into the API Key field.
  - **TVDB**: needed if your configuration uses TheTVDB and the instance requires you to supply a key. See [TheTVDB access options](/accounts/tvdb).
  - **FanArt**: optional; paste key ([FanArt account](/accounts/fanart))
  - **RPDB**: optional; use `t0-free-rpdb` or your own key ([RPDB account](/accounts/rpdb#option-b-patreon-subscription))
  - **MDBList**: enter your [MDBList key](/accounts/mdblist#get-your-api-key) to use MDBList catalogs that require it. Other catalog providers can work without MDBList.

### Catalog Management

Drag to reorder catalogs in the `Catalogs` page; disable by toggling the 👁️ icon on the corresponding catalog item.

Save catalog changes and check your app. If the catalog list still shows the old setup after refreshing, reinstall AIOMetadata from its current manifest and remove any duplicate copy. See [Lists](/resources/lists) to add MDBList or Trakt catalogs.

### 5) Save and Install

- **Configuration** tab → **Save Configuration** → set a password when prompted → **Save**

#### Stremio

Click **Install** and open it in Stremio or Stremio Web. Sign in before using the web option, then confirm AIOMetadata appears in your addons.

#### Nuvio

1. Copy the HTTPS manifest URL from the install options.
2. [Add it to your Nuvio profile](/install/nuvio#add-an-addon-by-url).
3. Move AIOMetadata above other metadata addons so Nuvio uses it first.

Check that a catalog opens and title details load before changing your default metadata addon. Keep the personalized install URL private.
