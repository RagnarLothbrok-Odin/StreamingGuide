---
title: Install Nuvio
description: Install Nuvio on a supported phone, computer, or TV and set up your profile
---

# Install Nuvio

[Nuvio](https://nuvio.tv/) offers official apps for Android, iOS, Android TV, Windows, macOS, Linux, Samsung Tizen, and LG webOS. Use **Get Nuvio** on the official site to pick your device. Apple TV users can use the [community fork](#apple-tv-community-fork).

## 1. Install the app

- **Android phone or tablet:** Use the Android download on the official site or the [Nuvio Mobile releases](https://github.com/NuvioMedia/NuvioMobile/releases).
- **iPhone or iPad:** Check the iOS section of the official site for the current install option and TestFlight availability.
- **Android TV:** Use the TV download on the official site or the [NuvioTV releases](https://github.com/NuvioMedia/NuvioTV/releases).
- **Windows, macOS, or Linux:** Choose the **Desktop** download for your operating system.
- **Samsung Tizen or LG webOS:** Use the **Smart TV** section on the official site and follow the install instructions for your model.

### Community forks

The official Nuvio apps are a good starting point and may already have everything you need. Nuvio also has an active community of fork maintainers. If you're interested in a different interface, extra features, or a build for another device, these are good options to explore:

- **Apple TV:** [BobSupra's NuvioTVOS](#apple-tv-community-fork), a community app for tvOS.
- **Android TV:** [Nuvio Arc](https://github.com/ysosrs123/NuvioTV-Fork), a fork focused on playback, audio, and personal media libraries.
- **iPhone and iPad:** [Nuvio Enhanced](https://github.com/luqmanfadlli/NuvioMobile-Enhanced), a mobile fork with iOS sideload builds and an Android version.

Browse [r/NuvioForks](https://www.reddit.com/r/NuvioForks/) to find other builds and follow community releases.

### Apple TV community fork

[BobSupra's NuvioTVOS fork](https://github.com/bobsupra/NuvioTVOS) is a community app for Apple TV. Download the unsigned tvOS IPA from the [fork's releases](https://github.com/bobsupra/NuvioTVOS/releases).

We recommend **ATVLoadly** to sign and sideload the app. In the [NuvioTVOS guide](https://bobsupra.github.io/NuvioTVOS/), open **Sideloading on Apple TV** for ATVLoadly instructions on Windows, Linux, and macOS.

After installing, use the fork's guides for sign-in and addon setup. Its menus can differ from the official Nuvio apps below.

## 2. Sign in and select a profile

Open [Nuvio Account](https://nuvio.tv/account) to create an account or sign in. Use the same account and profile in your app and on the website so your addons sync across devices.

## Add an addon by URL

When this guide asks you to add an addon, copy its full HTTPS manifest URL ending in `/manifest.json`. Paste it into **Add Addon** on the [Nuvio Addons dashboard](https://nuvio.tv/account/addons), or in the app under **Settings → Content & Discovery → Addons**. Confirm the install and check that it appears on your active profile.

Keep your current metadata and subtitle addons during setup. Once AIOMetadata is working, you can put it above the default metadata addon and disable duplicate catalogs if needed.

## Next step

→ [Continue to setup guide](/overview) (accounts, addons, configuration)
