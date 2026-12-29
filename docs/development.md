# Developing LeafNote

LeafNote is a React Native and TypeScript app built with Expo. It stores plants and waterings on the device, and runs in Expo Go and as a standalone Android APK built in GitHub Codespaces. Our goal is to ship the working journal as a signed APK that users can update without losing their plants, photos, or reminders.

We plan to move daily development to a personal laptop with a directly connected phone or emulator. The repository, Expo project, and Android build process stay the same. What changes is where the tools run and how they reach the device.

See the [README](../README.md) for the quick start and the [PRD](PRD.md) for product requirements and acceptance checks. This guide covers Android. Shell examples assume Bash and start at the repository root unless stated otherwise.

## Find your way around

| Path | Contents |
| --- | --- |
| `src/app/` | Screens. Each file is an Expo Router route. The ones in `(tabs)/` appear in the bottom menu |
| `src/features/` | Components and hooks for plants, the journal, settings, and the app's language, and `navigation/` for hooks that need the router |
| `src/model/` | What a plant, a journal entry, and a setting are. Plain types that depend on nothing |
| `src/db/` | Schema migrations, queries, and the hook that refreshes screens after a write. Queries turn rows into model types |
| `src/ui/` | Shared components, form behavior, and the theme. Colours, fonts, and sizes are in `theme.ts` and follow [design.md](design.md) |
| `src/testing/`, `__mocks__/` | Test helpers. Tests run the app's real SQL on Node's built-in SQLite. |

Dependencies point one way: screens use features, and features use `src/ui`. Screens and features read data through `src/db`, which uses `src/model`. `src/db` and `src/ui` never import each other, and only screens and `src/features/navigation/` use the router. `npm run lint` checks these rules. It also rejects `any` and type casts.

Every text the app shows is listed in `src/features/language/texts.ts` and written in `english.ts` and `spanish.ts`. A text missing from either one does not compile.

Never edit a migration that has shipped. Add a new one to `src/db/migrations.ts`, so existing journals upgrade in place.

## Choose the shortest useful feedback loop

| Goal | Where | Command | What runs on Android |
| --- | --- | --- | --- |
| Iterate on UI and TypeScript today | Codespaces | `npx expo start --tunnel ngrok` | Expo Go loads the bundle over a tunnel |
| Iterate locally with Expo Go | Personal laptop | `npx expo start --go` | Expo Go loads the bundle over the local network |
| Test the project's native dependencies | Personal laptop with an emulator or connected device | `npx expo run:android --device` | Gradle builds LeafNote's debug APK and Expo installs it and starts Metro |
| Test offline behavior or a release candidate | Either machine with the Android toolchain | `./gradlew :app:assembleRelease` inside `android/` | Install the resulting APK separately. It contains the app bundle |

**Metro** transforms and bundles JavaScript, TypeScript, and assets. In development, the app connects to a running Metro server, which enables Fast Refresh. In a release build, Gradle invokes the bundling tools and packages their output into the APK. With Hermes enabled, that includes compiled JavaScript bytecode. The installed app can start with the development machine switched off.

**Expo Prebuild** generates the native Android project from Expo configuration, dependencies, and config plugins. **Gradle** builds that project. **ADB** lets a development machine install and launch apps on an authorized device or emulator. A connection to Metro alone does not give the machine ADB access.

## 1. Start in GitHub Codespaces

Open a Codespace from the LeafNote repository. The VS Code terminal, Node.js, Metro, Android SDK, and Gradle run in the remote Linux environment. The browser on the laptop is the editor interface. The phone runs the app.

Confirm the working directory and install the dependencies recorded in the lockfile.

```bash
cd "$(git rev-parse --show-toplevel)"
pwd
node --version
npm --version
npm ci
```

The repository root contains `package.json` and `app.json`. Screens live in `src/app/`, where each file is an Expo Router route. Use the existing checkout. Running a project generator here would create another app.

### Daily iteration with Expo Go

1. Install a version of Expo Go compatible with the project's Expo SDK on the Android device.
2. Start the development server with the command used for the prototype.

   ```bash
   npx expo start --tunnel ngrok
   ```

3. If the installed CLI prompts for the ngrok helper, follow its setup instructions. Confirm the terminal says Expo Go. If it targets a development build, press `s` to switch targets.
4. Scan the QR code in Expo Go. Save a visible change in `src/app/(tabs)/index.tsx` and check that the device refreshes.
5. Keep Metro running while editing. Stop it with Ctrl+C when finished. Treat the tunnel URL as externally reachable and avoid sharing it or embedding secrets in client code.

The Codespace's private LAN address is usually unreachable from the phone. The tunnel gives the phone a route to Metro. The explicit ngrok argument worked with the project's CLI. If another CLI rejects it, inspect `npx expo start --help` for supported tunnel options.

### Why the npm scripts changed

`npm run android` runs the command stored in `scripts.android` in `package.json`. In the original template it ran `expo start --android`. Prebuild changed it to `expo run:android`. Inspect the current scripts with `npm pkg get scripts`.

- `npx expo start --android` starts Metro and tries to open an Android client on a reachable target.
- `npx expo run:android` compiles and installs the project's native debug app by default. It generates the Android project first if missing.
- `npx expo start --tunnel ngrok` invokes Expo directly. Changing the npm shortcut leaves this command available.

In a remote Codespace, use the QR workflow unless a device is explicitly connected to that remote environment. A phone plugged into the laptop is not automatically visible to the Codespace.

## 2. Prepare a native Android build

Skip this section for Expo Go alone. For native builds, install a compatible JDK, Android SDK Command-line Tools, Platform Tools, and the SDK platform and build tools requested by the project. Android Studio's SDK Manager is convenient on a laptop. The Codespace used the Linux command-line tools. Use the project's Gradle wrapper.

The following example assumes the SDK lives at `$HOME/android-sdk`, as in the prototype Codespace. Substitute the actual path on each machine. Put the exports in the shell startup file if they should persist.

```bash
export ANDROID_HOME="$HOME/android-sdk"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"
java -version
javac -version
printf 'JAVA_HOME=%s\nANDROID_HOME=%s\n' "$JAVA_HOME" "$ANDROID_HOME"
command -v adb
```

If set, `JAVA_HOME` should point to the JDK root. If Gradle cannot find the SDK, verify the variable in the shell running Gradle. A local alternative is an `sdk.dir` entry containing the absolute SDK path in `android/local.properties`. Keep that file out of Git. Clean regeneration can remove it.

### Generate the Android project

Run this once after a fresh clone if `android/` is missing.

```bash
npx expo prebuild --platform android
git status --short
git diff -- app.json package.json package-lock.json
git check-ignore -v android/
```

Review the Android application ID and changed scripts. Inspect the generated build configuration for the requested SDK, build tools, and NDK versions. Install missing versions using the Android SDK tools and review any license prompts. The separate bare React Native experiment used different native tool versions. Take LeafNote's generated files as the reference.

| Change | Action |
| --- | --- |
| TypeScript, styles, or ordinary bundled assets | Save and use Fast Refresh. Rerun Gradle only when another standalone APK is needed. |
| JavaScript-only dependency | Install it, commit the dependency and lockfile changes, and restart Metro if necessary. |
| Native dependency, config plugin, SDK upgrade, or native setting such as app ID or launcher icon | Review the change, regenerate the Android project as needed, and build a fresh binary. |
| Feature uses a native module unavailable in Expo Go | Build a debug app that includes the module. Restarting Metro alone cannot add native code to Expo Go. |

LeafNote's intended workflow treats `android/` and `ios/` as generated directories. Confirm ignore rules before staging files. Keep lasting native customizations in app configuration or config plugins. Before a clean regeneration, preserve any manual edits and local settings outside the generated directory. Git may never have tracked them.

```bash
# Deletes and regenerates android/. Use only after the checks above.
npx expo prebuild --clean --platform android
```

## 3. Build and transfer a standalone test APK

The following command worked for the ARM64 test devices. It limits Gradle to two workers because the daemon disappeared during an earlier Codespace build. The limit helped, though the cause was never confirmed. The subshell leaves the terminal at the repository root.

```bash
(
  cd android &&
  ./gradlew :app:assembleRelease --max-workers=2 -PreactNativeArchitectures=arm64-v8a
)
ls -lh android/app/build/outputs/apk/release/
```

A first build in a two-core Codespace can take around 25 minutes. If it is interrupted, run the same command again: Gradle continues from the finished steps.

Check for a successful build before copying anything. A failed build may leave an older APK in the output directory. The ARM64 flag excludes other architectures. Omit it to use the project's configured architectures when testing other devices.

### Download from a private forwarded port

Use this for occasional device tests without a USB connection. The example assumes a signed file named `app-release.apk`. If only an unsigned artifact exists, configure signing before installation.

```bash
apk=android/app/build/outputs/apk/release/app-release.apk
download_dir="$(mktemp -d)" &&
  cp "$apk" "$download_dir/leafnote.apk" &&
  python3 -m http.server 8000 --bind 127.0.0.1 --directory "$download_dir"
```

1. In VS Code, open **Ports**, forward port **8000** if necessary, and verify visibility is **Private**. Serve only the temporary directory containing the APK.
2. On your phone, sign in to GitHub with the account that owns the Codespace. Open the forwarded HTTPS address from the Ports panel and download `leafnote.apk`.
3. Install the APK on a personal test device. If Android requests permission to install from that browser, limit it to this test and revoke it afterward.
4. Stop the server with Ctrl+C and remove the port forwarding. The temporary copy is a snapshot. Repeat the copy for each new build.
5. Stop Metro, enable airplane mode, and launch LeafNote from its own icon. Confirm the expected change is present. Save a test plant and a watering, force-stop the app, and reopen it offline.

The private file server transfers a completed APK. The ngrok tunnel serves development code. Neither requires the other.

## 4. Move daily development to a personal laptop

This is the planned primary workflow. Codespaces can remain available for remote work. No migration to bare React Native is required.

1. Commit and push the source, lockfile, and reviewed configuration from the Codespace. Check for untracked work. Do not copy caches, credentials, SDKs, or machine-specific paths.
2. Install Git, Node.js compatible with the project, npm, and the Android toolchain locally. Use VS Code for editing. If using Windows, use the appropriate shell syntax and `gradlew.bat` for native Windows builds.
3. Clone and bootstrap the same repository.

   ```bash
   git clone https://github.com/carlos-aranda/leafnote.git
   cd leafnote
   npm ci
   ```

4. For a quick Expo Go check, run `npx expo start --go` with the laptop and phone on a reachable local network. Stop that session before switching to a native build.
5. Start an Android emulator in Device Manager, or enable USB debugging on a personal device, connect it, and approve the laptop's debugging key. Confirm the intended target appears with status `device`.

   ```bash
   adb devices
   npx expo run:android --device
   ```

6. Select the target and verify that editing TypeScript triggers Fast Refresh. On later sessions, start Metro with `npx expo start` and open the installed debug app. If the project adopts `expo-dev-client`, use `npx expo start --dev-client` after building it into the app.
7. Repeat the standalone APK build locally and verify offline launch. With one connected target, install a compatible update using `adb install -r android/app/build/outputs/apk/release/app-release.apk`.

The move is complete when a fresh local clone supports editing, native debugging, and standalone installation without the Codespace. Test a phone in portrait and landscape before declaring a layout change complete.

## 5. Ship an APK that users can update

The prototype is already a real APK. A successful `assembleRelease` build alone tells us neither who signed it nor whether the next build can update it. Our first distribution target is a directly installable Android APK. Store distribution is a separate decision.

### Before putting real journal data on a device

- **Choose the permanent application ID.** Review `expo.android.package` in `app.json`. Prebuild originally generated `com.anonymous.leafnote`. Confirm the final value before distribution. Changing it creates a separate app with separate data.
- **Establish signing ownership.** Inspect the generated release signing configuration. Development templates may use a debug key even for a release variant. For direct distribution, generate a dedicated release key using the Android signing guide, back it up securely, and keep the keystore and credentials outside Git. Configure signing through a reproducible build step that survives Prebuild regeneration.
- **Plan the transition.** A different signing certificate can prevent installation over the prototype even if the application ID matches. Use disposable test data or export and verify a backup before any uninstall. Keep development and production IDs separate if both builds must coexist.
- **Version every release.** Set a user-visible version and increase the Android version code for each distributed update. Apply the native configuration before building. Record the source commit, supported architectures, and artifact checksum.

### Release candidate checks

Build from a reviewed revision using the appropriate architectures. With Android SDK Build Tools on the PATH, inspect the APK and compare the signer fingerprint with the expected release certificate.

```bash
apksigner verify --verbose --print-certs android/app/build/outputs/apk/release/app-release.apk
```

- [ ] Verify the application ID, version, supported architectures, and signing certificate. Never publish a debug-signed test artifact as the production release.
- [ ] Install on a clean device. Stop Metro and launch offline without Expo Go. Run the applicable [PRD acceptance checks](PRD.md#acceptance-checks).
- [ ] Install the previous signed version on a test device and create sample entries, photos, and reminders where supported. Install the new APK over it without uninstalling. Verify that data survives and reminders do not duplicate.
- [ ] Test notification denial, camera permission denial, and restart behavior as those features ship. Record device models, Android versions, and any untested cases.
- [ ] Keep signing material private. Share only the intended signed APK and release notes. A GitHub Release is optional for distribution. Routine development builds can stay private.

## 6. Proposed contribution workflow

Use small branches and pull requests so a developer can review one behavior at a time. These conventions are proposals, not enforced repository settings.

1. Pick one milestone or requirement from the PRD. Write down the expected behavior and acceptance checks before editing.
2. Start from an up-to-date `main` with a clean working tree. For example, run `git switch -c feat/plant-creation` for the first plant creation change.
3. If using a coding agent, ask it to inspect the repository and relevant PRD sections, explain the approach, and identify tests. Give it a specific scope. Review the diff yourself, especially new dependencies, generated files, permissions, and storage migrations.
4. Run `npm run lint`, `npm run typecheck`, and `npm test`, and exercise the changed workflow on a device. A successful build alone does not verify product behavior.
5. Review `git status --short` and `git diff`. Stage intended paths explicitly, inspect `git diff --cached`, and commit a coherent change. Examples include `docs: describe the Android build workflow` and `feat: save a watering offline`.
6. Push the branch and open a pull request with the requirement IDs, behavior change, verification results, and known gaps. Include phone screenshots for layout changes when available. Review before merging.

Commit application source, assets, tests, documentation, dependency manifests, lockfiles, and reviewed Expo configuration. Exclude build outputs, generated native directories under this workflow, `node_modules/`, `.expo/`, local SDK paths, and secrets. Update the PRD when requirements change and this guide when build or development steps change.

## Troubleshooting

| Symptom | First checks |
| --- | --- |
| Expo Go times out and Metro logs nothing | Check whether the QR code points to a remote private IP. Restart the tunnel and scan the new code. |
| Expo requests login for its default tunnel | Check the installed CLI's tunnel options. The working prototype used the explicit ngrok provider. |
| SDK location not found | Print `ANDROID_HOME` in the build shell and verify the path exists. Check any local SDK override. |
| Android package or NDK version unavailable | Compare the generated Gradle requirements with the SDK manager's exact package identifiers. Install the matching components and review licenses. |
| Gradle daemon disappears | Check free memory, disk, and daemon logs. Retry with `--max-workers=2` and optionally `--no-daemon --stacktrace`. |
| Shell cannot find `./gradlew` | Check `pwd` and `ls android/gradlew` from the repository root. Generate the project if missing, then invoke the wrapper from `android/`. |
| Debug app cannot reach Metro over USB | Check `adb devices` and the Metro port. For the default port and one USB device, try `adb reverse tcp:8081 tcp:8081`. |
| APK update fails | Compare app IDs, signing certificates, version codes, and device ABI before considering an uninstall. Preserve local data first. |

## References

- [Expo CLI](https://docs.expo.dev/more/expo-cli/) and [local Android development](https://docs.expo.dev/guides/local-app-development/)
- [Expo Continuous Native Generation](https://docs.expo.dev/workflow/continuous-native-generation/)
- [GitHub Codespaces port forwarding](https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace)
- [Android Studio and SDK tools](https://developer.android.com/studio) and [ADB](https://developer.android.com/tools/adb)
- [Android app signing](https://developer.android.com/studio/publish/app-signing) and [apksigner](https://developer.android.com/tools/apksigner)
