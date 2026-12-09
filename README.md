# Developer Portfolio

A personal portfolio for a Java Full Stack Developer. Cinematic noir look (obsidian, warm white, muted amber), frosted-glass surfaces, a rotating dial motif and live background scenes.

Plain HTML, CSS and JavaScript. **No build step and no dependencies**, so it deploys to Vercel (or any static host) as-is.

## Project structure

```
index.html          page structure
css/styles.css      all styling (themes, glass, layout)
js/content.js       <- YOUR CONTENT: name, about, skills, projects, contact
js/utils.js         small helpers
js/logos.js         ~70 official tech logos (picked automatically by skill name)
js/icons.js         icons, custom icons and the logo-matching logic
js/app.js           navigation, rendering, scroll reveals
js/effects.js       rotating dial, glass shine
js/scenes.js        live background scenes (hero city, projector beam, ...)
js/explore.js       optional look switcher (add #explore to the URL)
assets/images/      project screenshots
favicon.svg  vercel.json  package.json  robots.txt
```

## Update your content

Everything personal lives in **`js/content.js`**:

- `profile`: your name, role, intro and About text
- `skills`: groups of tech tiles. Add or rename a skill and its **logo is picked automatically from the name** (e.g. "Docker", "React", "MongoDB", "Spring Boot", "C++"). Second value `1` = use often, `0` = still learning (dashed). Names with no logo get a neat initials badge.
- `projects`: title, description, two highlights, tech, GitHub and demo links
- `contact`: email, LinkedIn, GitHub, resume

For a project screenshot, put the file in `assets/images/` and add `image: "assets/images/my-project.png"` to that project.
For a resume button, put `resume.pdf` in `assets/` and set its `href` to `assets/resume.pdf`.

### Skills and logos

- Logos are matched by name, ignoring case, spaces and dots, so `"Node.js"`, `"node"` and `"NodeJS"` all show the Node logo.
- Other spellings (e.g. `"AWS"`, `"Postgres"`, `"VS Code"`) are mapped in `LOGO_ALIASES` in `js/icons.js`. Add your own there.
- To use your own icon for something with no standard logo, add it to `CUSTOM_ICONS` in `js/icons.js` as `"Name": ["#F1EEE8", "#101010", "<svg ...>"]`.
- Groups are free-form: rename, merge or add groups in `skills` (for example one group called "Backend & Databases").

## Run locally

Any static server works:

```
npm run dev          # uses npx serve
# or
python -m http.server 8000
```

Open the printed address. (Opening `index.html` directly also works for most things.)

## Deploy to Vercel

1. Create a GitHub repository and push this folder.
2. On vercel.com choose **Add New, Project** and import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty.
4. Deploy. Every `git push` redeploys automatically.
5. Optional: add a custom domain under Project Settings, Domains.

CLI alternative: `npm i -g vercel`, then run `vercel` in this folder.

## Notes

- Fonts (Cormorant Garamond and Manrope) load from Google Fonts.
- The look is fixed to Noir with the hero-city-to-projector-beam scene. Open `/#explore` to try other themes, backgrounds and scenes.
- Animations respect the visitor's "reduce motion" setting.
- `css/styles.css` still contains some rules left over from design experiments; they are safe to prune later.
