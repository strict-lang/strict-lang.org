# Website setup

From this folder run `yarn` to install dependencies.
Use `yarn start` for local development and `yarn build` for deployment.

## Deployment

1. Back up AiServer's live folder `C:\inetpub\wwwroot\strict-lang.org` to `C:\code\OldWebsites\strict-lang.org-previous` outside the web root.
2. Copy changed pictures, CSS and JavaScript first. Publish HTML last.
3. Leave out the games folder. Restore the backup if the site fails.

## Games and redirects

`static/js/strict-theater.js` lists games from https://deltaengine.net/games and opens them in an iframe.
`static/web.config` redirects old game URLs there.

`blog.deltaengine.net` and `benjaminnitschke.com` use permanent `301` redirects to `https://strict-lang.org/blog/` for known posts, categories, archives, feeds, and media, and temporary `302` redirects for unknown fallback paths.
