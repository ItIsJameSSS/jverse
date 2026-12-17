<p align="center">
  <img src="assets/logo.png" width="128" alt="JVerse logo">
</p>

# JVerse (Yandex Music censorship bypass)

<p align="center">
  <b>Original versions of censored tracks and restoration of removed ones — for Android.</b>
</p>

<p align="center">
  <a href="https://github.com/ItIsJameSSS/jverse/releases/latest">
    <img alt="Download APK" src="https://img.shields.io/badge/download_APK-7C3AED?style=flat-square&logo=android&logoColor=white">
  </a>
  <a href="https://itisjamesss.github.io/jverse-site/">
    <img alt="Website" src="https://img.shields.io/badge/website-5B21B6?style=flat-square">
  </a>
  <a href="INSTALL.md">
    <img alt="Install" src="https://img.shields.io/badge/install-8B5CF6?style=flat-square">
  </a>
  <a href="CHANGELOG.md">
    <img alt="Changelog" src="https://img.shields.io/badge/changelog-0EA5E9?style=flat-square">
  </a>
  <a href="README.md">
    <img alt="Русский" src="https://img.shields.io/badge/Русский-6B7280?style=flat-square">
  </a>
</p>

<p align="center">
  <img alt="tracks" src="https://img.shields.io/badge/tracks-4751-7C3AED?style=flat-square">
  <img alt="storages" src="https://img.shields.io/badge/storages-32-5B21B6?style=flat-square">
  <img alt="covers" src="https://img.shields.io/badge/covers-382-8B5CF6?style=flat-square">
  <img alt="lyrics" src="https://img.shields.io/badge/lyrics-1470-A78BFA?style=flat-square">
  <img alt="audit" src="https://img.shields.io/github/actions/workflow/status/ItIsJameSSS/jverse/audit.yml?label=base_audit&style=flat-square">
</p>

---

An independent replacement base for Yandex Music on Android. Restores original versions of tracks
that the streaming service replaces with "censored" or shortened ones, and brings removed tracks
back to the catalog.

## What it does

- **Replaces audio** — censored versions play without bleeps and cut verses.
- **Restores removed tracks** — songs that disappeared from the catalog become playable again.
- **Fixes metadata** — titles, covers, artists and lyrics.
- **No permanent app needed** — the patch lives inside Yandex Music; the handler is only needed at install time.

## How it works

1. The **JVerse** patcher app injects the `app.jverse.module` module into Yandex Music via [LSPatch](https://github.com/LSPosed/LSPatch).
2. On launch the module loads [`list_v2.json`](list_v2.json) — the list of tracks, albums, artists and links.
3. When Yandex Music serves a replaced track, the patcher finds its ID in the list.
4. Audio is swapped to a file from the `raw.githubusercontent.com/ItIsJameSSS/jverse-NN/...` storage, covers and lyrics come from the `covers/` and `lyrics/` folders.

The replacement list is downloaded automatically on every Yandex Music launch and does not depend
on any external services (`fcensor-data`) — the whole base lives in the **ItIsJameSSS** repositories.

## Installation

Step-by-step guide — in **[INSTALL.md](INSTALL.md)** (in Russian):
how to install the patcher, process Yandex Music, enable Android Auto and what to do if the patch breaks.

## Supported platforms

| Platform | Status |
| --- | --- |
| Android 9+ | ✅ (via LSPatch) |

## Base structure

```text
jverse/
├── list_v2.json   # main list: tracks, albums, artists and links
├── covers/        # album covers
├── lyrics/        # song lyrics
├── tracks/        # a few tracks (the bulk lives in storages)
└── assets/        # logo and other assets
```

Audio files are spread across 32 storage repositories `jverse-01`…`jverse-31` + the main `jverse`
(file name = numeric track ID) — this way the GitHub repository size limit is bypassed.

## APK checksum

Verify the downloaded file before installing:

| File | SHA-256 |
|---|---|
| `JVerse-1.1.0.apk` | `6BF7C6B09361DF519EA22114EB2B7E155CD7DCDFC7599705BA0DE371CACE7680` |

<details>
<summary>How to verify</summary>

**Windows (PowerShell):**
```powershell
Get-FileHash .\JVerse-1.1.0.apk -Algorithm SHA256
```

**Linux / macOS:**
```bash
sha256sum JVerse-1.1.0.apk
```
</details>

## For rights holders

If your work is in the replacement base and you object — [file a request](https://github.com/ItIsJameSSS/jverse/issues/new),
it will be removed from the base.

## Credits

- **[F_ckCensor](https://github.com/S4YN3X/F_ckCensor)** by **S4YN3X** — inspiration and the idea of swapping tracks and albums in Yandex Music.
- **[FkCensorData](https://github.com/Hazzz895/FkCensorData)** by **Hazzz895** — the original replacement base.
- **[LSPatch](https://github.com/LSPosed/LSPatch)** — for the patching engine.

## Disclaimer

Music and cover rights belong to their owners. The repository is a personal data mirror
for the app to work and does not claim authorship of the content. The project was created for educational purposes.
Use at your own risk; the project is not affiliated with Yandex and does not give you access to Yandex Music
without a Yandex Plus subscription.

## License

Distributed under the MIT license (see [LICENSE](LICENSE)), like the original
[F_ckCensor](https://github.com/S4YN3X/F_ckCensor) © 2026 S4YN3X.

---

<p align="center"><i>JVerse · independent replacement base for Yandex Music</i></p>
