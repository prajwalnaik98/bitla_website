# Bitla & Associates website

The project uses the Cloudflare Vinext scaffold and the Next.js App Router.

Use Node 24.22 or newer on the Node 24 release line. In Windows PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`.

- `npm run dev` starts the local development server. Open the URL printed in the terminal.
- `npm run build` builds the Cloudflare Worker.
- `npm run preview` builds and previews the Worker locally.
- `npm run deploy` deploys the Cloudflare Worker.
- `node scripts/prepare-brand.mjs` regenerates the logo and site icon.

Open the browser's responsive view at 375px and verify the hamburger menu, Services dropdown, and Enquire Now link. Open each service from the Services page and check the legal links in the footer.

To open the admin placeholder locally, set `ADMIN_PASSWORD` in an untracked `.dev.vars` file and restart the server. Visit `/admin` and sign in with the username `admin` and the configured password. Set `ADMIN_PASSWORD` as a Worker secret for deployment.

If Windows Application Control blocks `workerd.exe`, local Cloudflare development and preview require an approved environment that can run the executable.
