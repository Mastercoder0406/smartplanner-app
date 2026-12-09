# SmartPlanner Android app: complete beginner guide (Windows)

> **Weak or slow computer? Skip this guide and use `CLOUD_BUILD_GUIDE.md` instead.** It builds the app on GitHub's servers, so you do not need Android Studio, an emulator or Android 17 on your machine. This guide is only for building locally with Android Studio.

Read this once from top to bottom, then follow it step by step. After most steps there is a **CHECK** line. If the check does not match, stop and use the Troubleshooting table at the end instead of continuing.

## What you are building

A small Android app that is a "shell" around your website:

1. You tap the SmartPlanner icon. A dark splash screen appears instantly.
2. The app shows the **waking-up screen** (timer and messages) while your free Render server starts.
3. When the server answers, the app opens your real login/map pages inside the app window.

Your map, login, database and routing all stay on the server. That means: **when you change your website, the app updates by itself. You only rebuild the app when you change the app files in this folder.**

Honest note: I created and tested this project's setup here (install, Android project creation, permissions, icons, `cap doctor` = "Android looking great"). I could not run the Android build or a phone here, so the build and the phone test are yours to confirm. The checks below tell you exactly what to expect.

---

## PART 1. Install and check the tools (once)

### 1.1 Node.js 24 or newer

The app tool (Capacitor 9) refuses to run on older Node.

1. Press the **Windows key**, type `cmd`, press **Enter**. A black window opens.
2. Type `node -v` and press Enter.
   - It prints `v24.x.x` or higher (for example `v24.19.0`): good, go to 1.2.
   - It prints a lower number (like `v20.11.0`) or says "not recognized": install Node.
3. To install: open https://nodejs.org, download the **LTS** version for Windows (the `.msi` file), run it, click **Next** on every page, **Install**, **Finish**.
4. **Close the black window and open a new one** (important, the old one does not see the new install). Type `node -v` again.

CHECK: `node -v` shows v24 or higher. If LTS is still below 24 on the site, pick the "Current" tab and install v24 or newer.

### 1.2 Android Studio version

1. Open Android Studio. If a project opens, fine; if you see the Welcome screen, fine.
2. Menu **Help > About** (on the Welcome screen: three dots **More Actions > Help > About**).
3. Read the version at the top, for example `Android Studio 2026.1.4`.
4. It must be **2026.1.4 or newer**. If older: **Help > Check for Updates**, install the update, restart.

### 1.3 Android SDK pieces

1. In Android Studio open **Tools > SDK Manager** (Welcome screen: **More Actions > SDK Manager**).
2. Tab **SDK Platforms**: tick **Android 17 (API 37)** (the newest stable one; the app is built for API 37).
3. Tab **SDK Tools**: make sure these are ticked: **Android SDK Build-Tools**, **Android SDK Command-line Tools (latest)**, **Android SDK Platform-Tools**.
4. Click **Apply**, then **OK**. Accept the license agreement when it asks (**Accept**, **Next**, **Finish**). It downloads a lot; wait for **Finish** to become clickable.

CHECK: reopen SDK Manager: those items show as installed (ticked, not "Update available").

---

## PART 2. Put the project in a good place

1. Unzip `smartplanner-app.zip`.
2. Move the folder **`smartplanner-app`** to **`C:\dev\`** so the final path is `C:\dev\smartplanner-app`.
   - **Do not** keep it inside OneDrive, Desktop or Documents. OneDrive locks files while it syncs and breaks Android builds.
   - Keep the path short and with no spaces.

CHECK: opening `C:\dev\smartplanner-app` shows `package.json`, `capacitor.config.json`, and folders `www`, `scripts`, `assets`.

---

## PART 3. Confirm your server address (2 minutes)

Your Render address is built into two files. They must match your real address.

1. Open the folder in VS Code (right-click inside the folder > **Open with Code**) or Notepad.
2. Open **`www/index.html`**. Press **Ctrl+F**, search `const SERVER`. The line should read
   `const SERVER = "https://smart-planner-jln3.onrender.com";`
3. Open **`capacitor.config.json`**. Under `allowNavigation` the text must be the same host **without** `https://`:
   `"smart-planner-jln3.onrender.com"`
4. If your Render address is different, change it in **both** places. Save both files (Ctrl+S).

Why twice: `index.html` decides where to go; `allowNavigation` allows the app window to open that address (otherwise Android sends it to Chrome).

---

## PART 4. Create the Android project (2 commands)

1. Open a terminal **inside the folder**: open `C:\dev\smartplanner-app` in File Explorer, click the address bar at the top, type `cmd`, press Enter.
2. Run:
   ```
   npm install
   ```
   Wait 1 to 3 minutes. Lines like "npm warn" or "npm notice" are fine. It ends with something like "added 100 packages".
3. Run:
   ```
   npm run setup:android
   ```
   Wait about a minute. You will see a long list of `CREATE android ...` lines (icons and splash images). It ends with `Sync finished`.
   What this one command did: created the `android` folder, added the permissions (GPS, vibration), generated your icon and splash screen, and copied your files into the app.

CHECK: a new folder **`android`** exists next to `www`. In the terminal, `npx cap doctor` ends with `Android looking great!`.

Run `npm run setup:android` only **once**. If you run it again it complains that android already exists. To refresh after changes, use `npm run sync` (see Part 10).

---

## PART 5. Open the project in Android Studio

1. In the same terminal run:
   ```
   npm run open
   ```
   Android Studio opens the project. (If it does not: in Android Studio choose **Open**, select the folder `C:\dev\smartplanner-app\android` (the **android** folder, not the parent), **OK**.)
2. If a window asks **"Trust and Open Project"**, click **Trust Project**.
3. **Gradle sync starts by itself.** Look at the bottom of the window: a progress bar and text such as "Gradle: ...". The first time takes **5 to 20 minutes** and downloads about 1 GB. Do not close Android Studio and do not worry if it looks stuck on one line for minutes.
4. If a yellow/blue banner or popup says **"Install missing SDK platform"** or **"Accept license"**, click the link in it, then **Next**, **Accept**, **Finish**.
5. If it offers **"Upgrade Android Gradle Plugin"** (the Upgrade Assistant), click **Remind me later** or close it. Do not upgrade now.

CHECK: the bottom bar stops moving and there is no red error text in the **Build** panel. The **Sync** result says it finished successfully. In the left **Project** panel you can open `app > manifests > AndroidManifest.xml`.

If sync fails with a Java message, see Troubleshooting ("Gradle JDK").

---

## PART 6. Get your phone ready (once)

1. On the phone open **Settings > About phone**. Tap **Build number** 7 times quickly. It asks for your lock-screen PIN, then says "You are now a developer".
   (On some brands, Build number is under **Software information**.)
2. Go back to **Settings > System > Developer options** (the position varies; you can search "Developer options" in Settings).
3. Turn **USB debugging** ON. Confirm **OK**.
4. Plug the phone into the laptop with a **data cable** (some cables only charge). If the phone asks "Allow USB debugging?", tick **Always allow from this computer** and tap **Allow**. If it asks what the USB connection is for, choose **File transfer**.
5. In Android Studio look at the top toolbar: there is a device dropdown (it may say "No devices"). Click it.

CHECK: your phone's name appears in that dropdown (for example "Samsung SM-A546E"). If it says "unauthorized" or does not appear, see Troubleshooting ("Phone not detected").

---

## PART 7. Run the app on your phone

1. In the top toolbar make sure the first dropdown says **app** and the device dropdown shows **your phone**.
2. Click the green **Run** triangle (or press **Shift+F10**).
3. The first build takes 3 to 10 minutes. The bottom panel shows "Build" progress. When it finishes, the app **installs and opens on the phone by itself**.
4. What you should see on the phone, in order:
   1. Dark splash with the yellow path icon.
   2. The **"Starting SmartPlanner" screen** with a moving bar and a seconds counter. If the server was asleep it counts up to about a minute; if it was awake it passes in a second.
   3. Your **login page**. Register or log in.
   4. Android asks **"Allow SmartPlanner to access this device's location?"** the first time you tap "My location". Choose **While using the app** (and **Precise** if asked).
   5. The **map** with your panel and the **Calculate Routes** bar at the bottom.

CHECK: you can log in and calculate a route inside the app.

---

## PART 8. Make an APK file you can share

A debug APK is fine for a demo or jury. (A signed release version for Play Store is a later step.)

1. Menu **Build > Generate App Bundles or APKs > Generate APKs**.
   (Older Android Studio wording: **Build > Build Bundle(s) / APK(s) > Build APK(s)**.)
2. Wait for the bottom notification **"APK(s) generated successfully"** and click **locate** in it.
3. The file is `android\app\build\outputs\apk\debug\app-debug.apk`. Rename it to `SmartPlanner.apk` if you like.
4. Send it to the phone (USB cable, Google Drive, WhatsApp "Document", email).
5. On the phone tap the file. If it says **"Install unknown apps"**, tap **Settings**, allow the app you opened it from, go back, **Install**.
6. If **Google Play Protect** says it is an unrecognized app, tap **More details > Install anyway** (or **Scan app** first). This appears because the app is not from the Play Store.

CHECK: the app icon "SmartPlanner" appears in the phone's app list and opens as before.

---

## PART 9. Test list for the jury

Tick each one on the real phone:

- [ ] Open the app after 20+ minutes unused: waking-up screen with timer, then login
- [ ] Register with a wrong email: red message appears
- [ ] Login with unregistered email: "No account found ..." message
- [ ] Log in, close the app completely, reopen: still logged in
- [ ] **Options** opens the panel, it scrolls, **Hide panel** closes it
- [ ] Set A and B (tap map, search, or the target icon for GPS), **Calculate Routes**
- [ ] Map re-centres on the route, route details list scrolls
- [ ] Drag a pin, remove it with the X button
- [ ] Long-press the map: obstacle report works, pin appears
- [ ] Press the phone **Back** button: goes back; on the first page it leaves the app
- [ ] Airplane mode: a clear message instead of a blank screen

---

## PART 10. When you change something later

| You changed | What to do |
|---|---|
| Python code, templates, CSS, JS of the website, database | Push to GitHub as before. **Nothing to do for the app.** |
| `www/index.html` (waking screen) or the server address | Edit, then in the terminal: `npm run sync`, then click **Run** in Android Studio |
| `capacitor.config.json` | `npm run sync`, then **Run** |
| App icon or splash images in `assets/` | `npm run icons`, then `npm run sync`, then **Run** |

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `'node' is not recognized` or `'npm' is not recognized` | Node is not installed or the window is old. Install (1.1), close **all** black windows, open a new one |
| `npm install` says `Unsupported engine` / `EBADENGINE` / `The engine "node" is incompatible` | Your Node is older than 24. Redo 1.1 |
| `npm run setup:android` says `android platform has already been added` | Already done. Use `npm run sync` instead |
| Error mentions `EPERM` or `EBUSY` or files locked | The folder is in OneDrive or an antivirus is scanning. Move it to `C:\dev` (Part 2) and retry |
| Gradle sync fails: "Gradle JDK" / "Android Gradle plugin requires Java" | Android Studio **File > Settings > Build, Execution, Deployment > Build Tools > Gradle**. Set **Gradle JDK** to the **jbr-21** (or "Embedded JDK") entry. **Apply**, **OK**, then click the elephant/**Sync Project with Gradle Files** button in the toolbar |
| "SDK location not found" | **File > Settings > Languages & Frameworks > Android SDK**: copy the **Android SDK Location** path. Create the file `android\local.properties` with one line: `sdk.dir=C\:\\Users\\YOURNAME\\AppData\\Local\\Android\\Sdk` (use your real path, backslashes doubled). Sync again |
| "Failed to find target with hash string 'android-37'" | Install **Android 17 (API 37)** in SDK Manager (1.3), then sync |
| Build is very slow or "OutOfMemoryError" | Close Chrome and other apps. Open `android\gradle.properties` and make sure it contains `org.gradle.jvmargs=-Xmx2048m`. Sync again |
| Phone not in device list | Use a data cable; choose **File transfer** mode; turn USB debugging off and on; unplug/replug; if the list says **unauthorized**, accept the prompt on the phone (revoke USB debugging authorizations in Developer options and reconnect). Windows may need your brand's USB driver (Samsung, Xiaomi, etc. publish "USB drivers"; for Pixel use **SDK Manager > SDK Tools > Google USB Driver**) |
| App opens but shows a white screen | The waking page should always show. White means the app files did not copy: run `npm run sync`, then **Run** again |
| Waking screen loops forever | The server address in `www/index.html` is wrong, or the Render service is not Live. Open your Render address in the phone browser to test, and check Render Logs |
| A link opens in Chrome instead of inside the app | `allowNavigation` host in `capacitor.config.json` does not match your Render host (write it without `https://`). Fix, `npm run sync`, Run |
| "My location" does nothing or says location is off | Phone **Settings > Apps > SmartPlanner > Permissions > Location > Allow only while using the app**; also switch the phone's Location ON |
| Top of the page hidden under the clock, or a big empty gap at the top or bottom | Edge-to-edge setting. In `capacitor.config.json` add inside the main braces: `"plugins": { "SystemBars": { "insetsHandling": "css" } }` (a comma after the `server` block). Then `npm run sync` and Run. If it still looks wrong, tell me your phone model and send a screenshot |
| Voice or vibration not working | Those belong to the later navigation phase and are not part of the current website |

## What is not included yet

- A signed release build and Play Store upload (needs a keystore file and a one-time Google developer fee).
- Navigation with voice and turn-by-turn (your Phase 3) and background tracking (Android pauses web pages when the screen is off, so a native plugin is needed).
- Next: send me the result of your first Run (or the first error text) and we continue from there.
