# Findrag — Official Download Site

A premium, dark futuristic landing page and APK download centre for Findrag.

## Run locally

This is a static website with no framework or package installation required. With Node.js installed:

```bash
node server.mjs
```

Open `http://localhost:4173` in a browser. You can also deploy the project folder directly to any static host.

## Add the APK

1. Put the signed release APK in `downloads/` and name it `Findrag.apk`.
2. Open `release.json`.
3. Set `"available": true`.
4. Fill in the version, file size, Android requirement and release date.
5. Optionally add the SHA-256 checksum and release notes.
6. Deploy the updated site.

Example manifest:

```json
{
  "available": true,
  "version": "1.0.0",
  "fileName": "Findrag.apk",
  "fileSize": "24.8 MB",
  "androidRequirement": "Android 8.0+",
  "publishedAt": "2026-12-19",
  "downloadUrl": "",
  "sha256": "PASTE_THE_SHA256_CHECKSUM_HERE",
  "releaseNotes": [
    "Initial public release.",
    "Stability improvements."
  ]
}
```

Leave `downloadUrl` empty to use `downloads/Findrag.apk`. For larger APKs, upload the APK as a GitHub Release asset and place its direct asset URL in `downloadUrl` instead. This avoids static-hosting or Git repository file-size limits.

The APK button stays unavailable until `available` is explicitly set to `true`. The site does not include an APK binary yet, so no download is advertised before you add the signed release package.

## Main files

- `index.html` — page structure and SEO metadata
- `styles.css` — responsive visual system and motion
- `app.js` — mobile navigation, reveal effects and release-manifest handling
- `release.json` — public release information that powers the download panel
- `downloads/` — put `Findrag.apk` here
- `server.mjs` — dependency-free local preview server

Before using `sitemap.xml` with Search Console, replace `https://YOUR-DOMAIN.example/` with the actual public site URL. The sitemap is only a template until that is updated.
