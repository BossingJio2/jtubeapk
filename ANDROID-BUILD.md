# JTube Android APK build

This is the original JTube React/Vite app plus Capacitor 9.2 Android packaging. It is a **source package, not a compiled APK**. No server URL or GitHub Pages deployment is needed to launch the APK: the production web bundle is packaged locally. Network media and APIs still require internet. The app ID `com.jtube.music` was selected for this conversion.

## Option 1 — GitHub Actions (no Android Studio required on your computer)

1. Extract this ZIP. Upload the contents (including `.github`, not just the visible files) to a GitHub repository. You may use GitHub Desktop or Git; commit and push to the default branch. Do not commit `.env` or keys.
2. Go to **Actions → Build JTube APK → Run workflow**. If Actions is disabled, enable it first.
3. Open the completed successful run. Under **Artifacts**, download **JTube-APK**. Extract its ZIP to obtain `JTube.apk`.
4. Transfer `JTube.apk` to Android, open it and permit installation from that source if Android requests it. This is a Gradle debug-signed APK intended for personal sideloading/testing. Do not use it as a production Play Store release.

## Option 2 — Windows

Install Node.js 24 LTS and Android Studio 2026.1.4 or later, including Android SDK Platform 37 and SDK Build Tools. Accept SDK licenses in Android Studio. Run `BUILD-APK.bat` from the extracted project. It installs the locked dependencies, generates the native project, copies the app, builds the debug APK, and opens `apk/`.

If your SDK is installed somewhere other than `%LOCALAPPDATA%\Android\Sdk`, set `ANDROID_HOME` to that location. If the build cannot find Java, set `JAVA_HOME` to the Android Studio bundled JDK or a compatible JDK (the CI uses JDK 21). A working internet connection is needed to obtain npm and Gradle dependencies.

### Manual commands

```powershell
npm ci
npm run android:apk
```

Expected output: `apk/JTube.apk`. To open the generated native project in Android Studio instead, run `npm run android:prepare` then `npm run android:open`.

## What is preserved / limitations

All original JTube app source, screens, providers, library, lyrics, equalizer, themes and persistent web player are retained. Original JTube icon is copied into the Android launcher resources. Native installation detection is enabled and the web service worker is disabled in the APK (the app shell is already bundled). The web/PWA deployment remains available.

This is a WebView packaging, not a native media playback rewrite. Playback when the screen is off, Android lock-screen media controls, YouTube embeds/ads, remote provider availability, CORS, permissions and local file access need testing on a device. No ad bypass, native foreground media service or guaranteed background playback is added. Original browser storage does not automatically migrate into the APK; use JTube's backup/restore feature if supported. Debug signing keys generated on different CI runners may differ; installing a later build may require uninstalling the previous version (which deletes local app data). For repeatable updates use a private persistent signing key and configure release signing separately.

## Validation status

Source archive and supplied npm lockfile were inspected. The Android SDK and dependency download access were unavailable in the preparation environment; Gradle, npm build, and on-device tests have **not** been run. The workflow is intended to perform the build on a connected runner. If compilation fails, inspect the first error in the Actions run before changing versions.

Official setup: https://capacitorjs.com/docs/getting-started/environment-setup
