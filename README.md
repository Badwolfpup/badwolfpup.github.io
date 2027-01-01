# Portfolio

The site at https://badwolfpup.com (and https://badwolfpup.github.io/). Plain HTML, CSS and JavaScript with no build step: what is pushed to `main` is published.

- **Add or change a project:** `projects.js`. The top of the file explains each field.
- **Pictures and film:** put them in `media/`. A YouTube video is added with the `youtube` field.
- **The space scene on the start page:** `rymden.js`.
- **Cloudflare:** `wrangler.jsonc` says what is published there, `.assetsignore` what is left out, and `worker.js` sends the films in parts so that they play on iPhone. The name in `wrangler.jsonc` must be the same as the Worker's name in Cloudflare.

The pictures from the course admin system only show made-up people.

**After a change:** raise the number in `?v=26` everywhere it appears (`index.html`, `project.html`, `delat.js`, `project.js`, `hero.js`). Otherwise returning visitors can be shown the old files for a while.
