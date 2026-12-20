APK DROP LOCATION

Place your signed release APK in this folder and name it:
Findrag.apk

Then edit /public/release.json:
- Set "available" to true
- Set "version" (example: "1.0.0")
- Set "fileSize" (example: "24.8 MB")
- Set "androidRequirement" (example: "Android 8.0+")
- Set "publishedAt" (example: "2026-12-19")
- Leave "downloadUrl" empty to use /downloads/Findrag.apk
- Add the SHA-256 checksum to "sha256" if available
- Add release notes to the "releaseNotes" array

For large APKs, host the APK as a GitHub Release asset and put its direct
asset URL in "downloadUrl" instead. This avoids repository/static-hosting
file-size limits. Never publish a debug or unsigned build as the official APK.
