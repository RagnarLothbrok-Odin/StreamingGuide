---
title: Lists
description: Add MDBList and Trakt lists as catalogs in AIOMetadata
---

# Lists

AIOMetadata can display lists as catalogs. Available integrations depend on the instance you use. Connect [MDBList](/accounts/mdblist) for MDBList catalogs, or connect Trakt on an instance that offers it.

## Add MDBList catalogs

1. Open your AIOMetadata configuration and confirm that your MDBList key is set in **Integrations**.
2. Open **Catalogs** and choose the MDBList integration. Use **Add Single List by URL** to add a list you can access.
3. Enable the new catalog, move it where you want it, and save your configuration.
4. Check the result in your app. If the catalog still doesn't appear after refreshing, copy the current install URL and reinstall AIOMetadata. Keep only one copy of that configuration to avoid duplicate rows.

## Add Trakt catalogs

1. Open AIOMetadata **Integrations** and look for **Trakt**. Some hosts offer a device code and others open an authorization page. Follow the instructions for your instance.
2. In **Catalogs**, add the Trakt lists or watchlist you want and save. Check the result in your app as you would for MDBList catalogs.

Trakt catalogs display lists from Trakt. For playback reporting and watch history, follow [Connect Trakt](/preparations/trakt) in your player. A free Trakt account can connect one community app, so check your [Trakt account connections](/accounts/trakt) before authorizing a separate list integration.

If your AIOMetadata instance has no Trakt integration, use a compatible list addon such as [StremThru List](https://stremthru.13377001.xyz/stremio/list/configure). You can install its manifest in your player or import its catalogs in AIOMetadata using **Import Custom Manifest** if your instance offers that option.
