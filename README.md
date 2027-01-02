# martintinkerhess.com

A plain static website: HTML, CSS and a little JavaScript. No build step, no framework.
It is hosted free on GitHub Pages.

## What's in here

```
index.html                 Home page for patients (office, hours, scheduling) with links to the sims and templates
sims/index.html            List of simulations, one row each
sims/<name>/index.html     One folder per simulation (placeholder until you replace it)
templates/index.html       List of templates and prompts
games/index.html           List of games, one row each
games/<name>/index.html    One folder per game (Rainy Pup is in games/rainy-pup/)
templates/<name>/index.html   The page for one template (you don't need to edit it)
templates/<name>/template.txt The template text itself: paste yours here
assets/style.css           Shared look for every page
assets/template-page.js    Copy button, download button and size count on template pages
assets/blank-icon.png      Browser tab icon: blank on purpose (see-through)
assets/blank-touch-icon.png  iPhone Home Screen icon: blank on purpose (plain white, because iPhones turn see-through black)
favicon.ico, apple-touch-icon.png, assets/favicon.svg
                           The same blank icons at the addresses browsers try by themselves
CNAME                      Tells GitHub Pages the site's domain (martintinkerhess.com)
404.html                   "Page not found" page
```

## Put the site online (one time, about 20 minutes plus DNS wait)

1. **Make the repository.** Sign in at github.com, press **New repository**, name it
   `martintinkerhess-site`, choose **Public** (free Pages needs a public repository,
   so everything in it is readable by anyone), and press **Create repository**.
2. **Upload the files.** On the new repository's page, choose **uploading an existing file**
   (or **Add file > Upload files**). Unzip the zip on your computer, open the
   `martintinkerhess-site` folder, select everything inside it, and drag it into the page.
   Press **Commit changes**. Folders upload as long as you drag them in, not just the files.
3. **Turn on Pages.** Repository **Settings > Pages**. Under **Build and deployment**, set
   Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**, then **Save**.
   In a minute the site works at `https://<your-username>.github.io/martintinkerhess-site/`.
4. **(Recommended) Verify the domain.** Your profile picture > **Settings > Pages >
   Add a domain**, enter `martintinkerhess.com`, and add the TXT record it shows at your
   registrar. This stops anyone else from ever claiming your domain on GitHub.
5. **Add the custom domain.** Back in the repository's **Settings > Pages**, type
   `martintinkerhess.com` under **Custom domain** and press **Save**. (The CNAME file already
   says this, so it should fill in by itself.) Do this before changing DNS.
6. **Point the domain at GitHub** in your domain registrar's DNS settings:
   - Turn off the current **URL forwarding / redirect** for the domain.
   - Delete any existing **A**, **AAAA** or **ALIAS** records for `@` (the bare domain) and
     any record for `www`.
   - **Leave MX and TXT records alone.** Those run email and verification; deleting them
     can break email at the domain.
   - Add these four **A** records, host `@`:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Optional but good: four **AAAA** records, host `@`:
     `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - Add one **CNAME** record: host `www`, value `<your-username>.github.io`
     (your GitHub username, no repository name).
   Values checked against GitHub's documentation on December 1, 2026.
7. **Turn on HTTPS.** When **Settings > Pages** shows the DNS check passed, tick
   **Enforce HTTPS**. DNS can take up to 24 hours, and the HTTPS option can take up to
   24 hours after that to appear.

Before step 6: the domain currently forwards to your Trinity Health profile. Once DNS
changes, patients who use martintinkerhess.com will see this home page instead, which has
your office address, phone, hours, online scheduling and MyChart links.

## Edit the home page

`index.html` is the patient-facing home page. The office details (address, phone, fax,
hours, scheduling link) were copied from the official Trinity Health provider and South
Lyon office pages on December 1, 2026. If anything changes, edit those lines in
`index.html` (search for the old value). The "About me" text is a draft in your voice:
change it to suit you.

**Your photo:** save a square photo as `assets/photo.jpg`, then in `index.html` replace
`<div class="avatar" aria-hidden="true">MT</div>` with
`<img class="avatar" src="assets/photo.jpg" alt="Martin Tinkerhess, MD">`.
Use a photo you own the rights to (not one copied from another website).

## Add a simulation

1. Rename your simulation's HTML file to `index.html`.
2. In GitHub, open `sims/<name>/`, press **Add file > Upload files**, drop it in, and commit.
   It replaces the placeholder. The link is `https://martintinkerhess.com/sims/<name>/`.
3. Optional "back" button: paste this just after `<body>` in your file:
   `<a href="../" style="position:fixed;top:10px;left:10px;z-index:1000;background:rgba(0,0,0,.55);color:#fff;text-decoration:none;font:14px sans-serif;padding:10px 14px;border-radius:999px">&larr; All simulations</a>`

If the simulation uses separate files (a .js file, images, sounds), upload them into the
same folder; links between them keep working.

**New simulation that isn't listed yet:** make a new folder under `sims/` (lowercase,
dashes instead of spaces, for example `sims/heart-valves/`), put the `index.html` in it,
then edit `sims/index.html` and copy one of the `<li><a class="row" ...>` blocks, changing
the folder name, title and description.

## Add a game

Same as a new simulation, but under `games/`: make a folder such as `games/my-game/`,
put the game in it as `index.html`, then copy the Rainy Pup row in `games/index.html`
and change its link, title and description.

## Add or update a template

Open `templates/<name>/template.txt` in GitHub, press the pencil icon, replace everything
with your current template text, and commit. The page updates within a minute or two.
The page shows the character count and the byte count with Windows line endings, the way
DAX counts. Check every template for patient information before you commit it: the
repository and the site are public.

## Mobile tips for Three.js

- `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`: sharp on phones without
  rendering 3x the pixels.
- `touch-action: none` on the canvas, plus OrbitControls: one finger turns, two fingers
  pinch and pan, and the page doesn't scroll by accident.
- Pause on `visibilitychange` so the simulation stops when someone switches apps.
- Handle `resize` so rotating the phone keeps the scene full screen.
- Use `InstancedMesh` for many particles (one draw call), and pin the Three.js version
  in the CDN link so an upstream update can't break a finished simulation.

## Preview on your computer (optional)

Template text loads only from a web server, not from a double-clicked file. To preview:
open a terminal in this folder, run `python3 -m http.server`, and visit http://localhost:8000.
