# Build the Android app in the cloud (for a weak laptop, tested on an Android 14 phone)

**Your laptop needs only a web browser.** No Android Studio, no emulator, no Node, no Gradle. GitHub's servers build the app for free, and you install the finished file on your real Android 14 phone.

I could not run GitHub's build or a phone here, so the first build is yours to confirm. Each step below says what you should see. I checked the workflow file's format, the action versions and every step before the Gradle build on a clean copy.

---

## Why this solves your problems

| Your worry | Answer |
|---|---|
| Android Studio is too heavy | You do not use it. GitHub builds the app on its own powerful machine |
| An Android 17 emulator would be too heavy | You do not need an emulator. You test on your **real Android 14 phone** |
| Will it work on Android 14? | Yes. The app supports **Android 8 up to the newest** (Android 17 and later too). The number 37 in the build settings is only the version it is *built with*, not the minimum. It does not stop the app from installing on Android 14 |
| Do I need to emulate other Android versions? | No. For the jury, Android 14 on your own phone is the right test |

---

## STEP 1. Make a GitHub repository for the app

1. Go to https://github.com and sign in.
2. Click the **+** at the top right, then **New repository**.
3. Repository name: `smartplanner-app`
4. Choose **Public**. (Why: your phone can then download the APK without logging in. This repository holds no secrets: only the public address of your site.)
5. Do **not** tick "Add a README". Click **Create repository**.

CHECK: you see an empty repository page with a box saying "Quick setup".

## STEP 2. Upload the project files

1. On your laptop, unzip `smartplanner-app-cloud.zip`. Open the folder `smartplanner-app`. You will see: `.github`, `assets`, `scripts`, `www`, `.gitignore`, `capacitor.config.json`, `package.json`, `package-lock.json` and two guide files.
2. On the GitHub page click the link **uploading an existing file**.
3. Open the unzipped folder, press **Ctrl+A** to select **everything inside it** and drag it into the GitHub page. (Drag the *contents*, not the outer `smartplanner-app` folder itself.)
4. Wait until every file is listed and shows a green tick or progress finishes.
5. Scroll down and click **Commit changes**.

**Check the hidden workflow folder.** Open the repository front page and look for a folder named **`.github`**.

- Folder `.github` is there: go to Step 3.
- It is missing (some browsers skip dot-folders): create it by hand.
  1. Click **Add file > Create new file**.
  2. In the name box type exactly `.github/workflows/build-apk.yml` (when you type each `/` GitHub turns it into a folder).
  3. Open `build-apk.yml` from your unzipped folder in Notepad, copy everything, paste it into the big editor box on GitHub.
  4. Click **Commit changes** and **Commit changes** again in the popup.

CHECK: the repository now shows the files `package.json`, `capacitor.config.json`, `package-lock.json` and folders `www`, `assets`, `scripts`, `.github`.

**Using Git instead (optional):**
```
cd smartplanner-app
git init
git add .
git commit -m "SmartPlanner app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/smartplanner-app.git
git push -u origin main
```

## STEP 3. Check the server address (1 minute)

1. In the repository click `www`, then `index.html`, then the **pencil icon** (Edit).
2. Find the line `const SERVER = "https://smart-planner-jln3.onrender.com";` Use **Ctrl+F** to search `const SERVER`.
3. If your Render address is different, change it. Click **Commit changes**.
4. Open `capacitor.config.json`, pencil icon. The host under `allowNavigation` must be the same address **without** `https://`. Change it if needed and commit.

(If both are already correct, change nothing.)

## STEP 4. Start the build and wait

1. Click the **Actions** tab at the top of the repository.
2. If GitHub says "Workflows aren't being run on this repository", click the green **I understand my workflows, go ahead and enable them** button.
3. In the left list click **Build Android APK**, then the grey **Run workflow** button on the right, then the green **Run workflow**.
   (Every later commit also starts a build by itself.)
4. Click the new run (a line with a yellow dot). The first build takes about **10 to 20 minutes**. You can close the browser; it keeps running.
5. A **green tick** means success. A **red cross** means a step failed.

CHECK: green tick. On the repository front page, on the right side, a **Releases** box now shows **"SmartPlanner (latest build)"**.

If it is red: click the run, click the step with the red cross, copy the last 30 lines of its log and send them to me. See also the table at the end.

## STEP 5. Install on your Android 14 phone

1. On the **phone**, open Chrome and go to your repository:
   `https://github.com/YOUR-USERNAME/smartplanner-app/releases/tag/latest`
2. Under **Assets** tap **SmartPlanner.apk**.
3. Chrome says "This type of file can harm your device". Tap **Download anyway** (or **Keep**).
4. When it finishes, tap **Open** in the download notice (or open it from the **Files** app > **Downloads**).
5. Android says "For your security, your phone isn't allowed to install unknown apps from this source". Tap **Settings**, turn on **Allow from this source**, press Back.
6. Tap **Install**.
7. Google Play Protect may show "Unrecognized app" or "Scan app". Tap **More details**, then **Install anyway** (or **Scan app** and then install). This appears because the app is not from the Play Store.
8. Tap **Open**.

CHECK: you see the dark splash, then the "Starting SmartPlanner" screen with the timer, then your login page.

When Android asks for **location** the first time you use "My location", choose **While using the app** and **Precise**.

## STEP 6. Install updates later

Every time you change the app files (or press Run workflow) a new APK is built. Each build is signed with a new temporary key, so Android refuses to install it **over** the old one ("App not installed ... conflicts").

So for each new APK: **uninstall the old SmartPlanner first** (long-press the icon, **Uninstall**), then install the new one. Your account and data are safe, they live on the server.

Changes to your **website** (Python, HTML, CSS) need no new APK: the app shows the new site by itself.

---

## Test list for the jury (on your Android 14 phone)

- [ ] Open the app after 20+ minutes unused: waking-up screen with the timer, then login
- [ ] Wrong email format, unknown email, wrong password: each shows its own red message
- [ ] Log in, fully close the app (swipe it away), reopen: still logged in
- [ ] **Options** opens the panel, it scrolls; **Hide panel** closes it
- [ ] Set A and B (tap the map, search, or the target icon for GPS), **Calculate Routes**
- [ ] The map re-centres on the route; the route details scroll
- [ ] Drag a pin; remove with the X button
- [ ] Long-press the map: obstacle report works
- [ ] Phone **Back** button goes back; on the first page it leaves the app
- [ ] Airplane mode: a clear message, not a blank screen

---

## If something goes wrong

| Where | Problem | Fix |
|---|---|---|
| Actions | Build step "Install dependencies" fails: `package-lock.json` not found | The file was not uploaded. Add it through **Add file > Upload files** and rebuild |
| Actions | "Create (or refresh) the Android project" fails | Send me the last 30 log lines |
| Actions | "Build debug APK" fails with `Could not resolve ...` or a network timeout | Temporary download problem. Click the run, then **Re-run failed jobs** |
| Actions | "Build debug APK" fails mentioning `platforms;android-37` or "Failed to find Platform SDK" | Send me the last 40 log lines. I will add an explicit SDK install step |
| Actions | Last step fails: `Resource not accessible by integration` | Repository **Settings > Actions > General > Workflow permissions**, choose **Read and write permissions**, **Save**, then re-run |
| Actions | No Releases box on the front page | The build failed before the last step, or the repository is private. Open the run and read the red step |
| Phone | Release page asks to log in or shows 404 | The repository is private. Settings > bottom of page > **Change visibility** > Public |
| Phone | "App not installed" | An older SmartPlanner is installed. Uninstall it first (Step 6) |
| Phone | Install is blocked by Play Protect | **More details > Install anyway** |
| Phone | Waking screen loops forever | The server address in `www/index.html` is wrong, or Render is not Live. Open your Render address in the phone browser to test |
| Phone | Link opens in Chrome instead of in the app | `allowNavigation` host differs from the real host (write it without `https://`) |
| Phone | "My location" does nothing | Phone Settings > Apps > SmartPlanner > Permissions > Location > **Allow only while using the app**, and switch Location on |
| Phone | Top of the page under the clock, or a big empty gap | Add to `capacitor.config.json`, after the `server` block and a comma: `"plugins": { "SystemBars": { "insetsHandling": "css" } }`, commit, install the new build |

## What is not included yet

- A signed release build for the Play Store (needs a permanent keystore and a one-time Google fee). A stable signing key also removes the "uninstall first" rule.
- Turn-by-turn voice navigation and background tracking (later phases).
- Optional: if you ever want to try other Android versions without a phone, online device-testing services exist, but I have not checked their current free limits and you do not need them for your jury demo.
