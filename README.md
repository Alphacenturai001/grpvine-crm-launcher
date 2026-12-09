# GRPVine GROUP — Android launcher for GitHub Pages

Version 3.2-pages.2. This is a static installable launcher, not a standalone CRM. The original private Apps Script dashboard and master spreadsheet remain unchanged.

## Deploy (no build tools)

1. Create a dedicated public GitHub repository named `grpvine-crm-launcher` (GitHub Free Pages supports public repositories). Confirm you are comfortable publishing the branded launcher assets; GitHub Pages is public. Do not upload private CRM code, exports, email copies, API keys, credentials, or deployment URLs.
2. Extract the provided ZIP. Upload the **contents**, not the ZIP or its enclosing directory, to the root of the `main` branch. Include `.nojekyll` if possible; if your upload tool hides it, create an empty file with that name on GitHub. Commit.
3. Repository Settings > Pages > Build and deployment > Source: Deploy from a branch > main > /(root) > Save. Once GitHub shows that deployment succeeded, use the Visit site link. Enable Enforce HTTPS when available. Typical project address: `https://YOUR-USERNAME.github.io/grpvine-crm-launcher/`.
4. Open the site in Android Chrome (normal tab, not Incognito or an in-app browser). Paste your own private Apps Script deployment URL ending in `/exec`, then choose Save CRM address. This value is stored locally on the device only. Never commit it to GitHub.
5. Choose Install GRPVine CRM when offered, or Chrome menu > Add to Home screen / Install app / Install and create shortcut (wording varies). Open the launcher icon and choose Open private CRM. Authenticate with your authorized Google account if needed.

## Privacy and verification

Keep Apps Script access restricted to yourself. The launcher validates HTTPS `script.google.com/macros/s/.../exec` URLs, opens the live CRM in the browser, and never proxies requests to Google. The service worker caches only static launcher files, not messages, financials, tokens or Google responses. Local storage is not encrypted; use a trusted phone and remove the saved address on shared devices. No offline CRM functions, background research or email sending are added. Your original logo is included unchanged; publishing this launcher makes the logo publicly accessible.

Verify the app opens the intended private dashboard, your records appear as expected, the home-screen icon works and an unauthorized Google account cannot open the private CRM. If Install is unavailable, check HTTPS, manifest and service worker via Chrome DevTools, and use the browser shortcut if supported. Updates to the private CRM still happen through its existing Apps Script deployment. Launcher updates are published by committing files to the repository; close/reopen all launcher tabs after deployment so the new service worker can activate.

Official references:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://developer.chrome.com/docs/lighthouse/pwa/installable-manifest

## Installation repair
Replace index.html and sw.js and add launcher-v2.js and manifest-v2.webmanifest. Upload all files in this package if unsure. After Pages deploys, open the normal project URL in Chrome, reload, confirm build 3.2-pages.2, expand Installation diagnostics, and copy the report if the install prompt is still absent. Chrome controls installation eligibility; the always-visible button provides guidance when no prompt is available.
