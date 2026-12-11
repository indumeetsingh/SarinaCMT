# SARINA CMT: host it on Carrd (step by step)

Your repo: https://github.com/indumeetsingh/SarinaCMT (project is at the repo root)
Carrd site: https://sarinacmt.crd.co
Hosted page script (must open in a browser and show JavaScript text):
https://indumeetsingh.github.io/SarinaCMT/dist/sarinacmt.js

## Why the site was blank
Carrd only holds a 335-character loader. The loader downloads the real page (`dist/sarinacmt.js`) from GitHub Pages.
The loader was still pointing at the placeholder `YOUR-GITHUB-USER.github.io/sarinacmt-site/site/dist`, which does not exist.
`site.config.json` and `dist/carrd-embed.html` now point at the real address above.

## Step 1. Push the fixed files
In the SarinaCMT folder:
```bash
npm run build
git add -A
git commit -m "Point Carrd loader at GitHub Pages"
git push origin main
```
Make sure `dist/` is committed (it is not in .gitignore).

## Step 2. Turn on GitHub Pages
1. GitHub > indumeetsingh/SarinaCMT > Settings > Pages.
2. Source: Deploy from a branch. Branch: main. Folder: / (root). Save.
3. Free Pages needs a public repo (or a paid GitHub plan for private).
4. Wait 1-2 minutes, then open https://indumeetsingh.github.io/SarinaCMT/dist/sarinacmt.js. You must see JavaScript code. A 404 means Pages is off, the repo is private, or dist/ was not pushed.

## Step 3. Put the loader in Carrd
Carrd Pro is required for Embed elements.
1. carrd.co dashboard > open the site `sarinacmt`.
2. Click the grey background > Background colour #FFFFFF > Done.
3. Click the page box > Page panel: Style Default, Position Top, Width 100, Padding 0 and 0.
4. Add (+) > Embed. Type: Code. Style: Inline. Title: portfolio.
5. Paste the whole content of `dist/carrd-embed.html` (3 lines, 335 characters) into Code. Done.
6. Delete the two placeholder text elements (select > trash; if asked "Preserve contents?" choose No).
7. If an old embed already exists, replace its code, do not add a second one.
8. Save icon > Title "Sarina CMT | Mobile Massage Therapist in Montréal", Description "Mobile massage therapy in Ville Saint-Laurent and the West Island. Swedish, therapeutic, prenatal and corporate chair massage." > Publish (.crd.co, name sarinacmt).

The editor shows only a grey box for Code embeds and offline drafts render nothing. Judge the result on https://sarinacmt.crd.co.

## Step 4. Check it
1. Hard refresh (Ctrl+Shift+R). GitHub Pages caches up to 10 minutes.
2. Test on a phone: buttons, menu, WhatsApp, booking.
3. Still blank? Press F12 > Network, reload, look for `sarinacmt.js`:
   - 404: Step 2 not done or wrong URL.
   - Not requested: the embed is missing, a draft, or the Carrd plan is not Pro.
   - Blocked: disable ad blockers and retry.
4. Console error: copy it and send it to Claude.

## Step 5. Fill in the placeholders (site.config.json and content.json)
- `bookingUrl`: create a free account at cal.com, add events (30, 45, 60, 75, 90 min, chair massage), copy the link.
- `reviewUrl`: Google Business Profile > Ask for reviews link.
- `whatsappNumber`: confirm 15149935481 is her WhatsApp.
- Every [BRACKETED] line in content.json: bio, real reviews, prep note, cancellation policy, rates check.
- Photos: replace the leaf in src/partials/hero.html and about.html with `<img src="data:image/jpeg;base64,..." alt="Sarina">` (400x400 JPEG about 20 KB).

## Every future change
1. Edit content.json / site.config.json (words, links) or src/ (design).
2. `npm run build`
3. Commit including dist/, `git push origin main`.
4. Wait up to 10 minutes, hard refresh. Carrd does not need re-pasting unless the loader URL changes.
5. Tag releases: `git tag carrd-2026-12-11 && git push --tags`.
