Contains all documentation and the overview site for the Strict Programming Language. This website was created with [Docusaurus](https://docusaurus.io/).

Make sure all the dependencies for the website are installed (all of the following in this /website folder):
```sh
$ yarn
```

Run your dev server:
```sh
$ yarn start
```

Build to create all the html/js files to copy onto production webserver:
```sh
$ yarn build
```

The games are hosted on https://deltaengine.net only: `static/js/strict-theater.js` fills the games part of the main page from https://deltaengine.net/games and opens a game in an iframe, `static/web.config` sends old `/games/...` addresses there. The live folder is `C:\inetpub\wwwroot\strict-lang.org` on AiServer, the only one for this site: copy the changed build files into it, pictures, css and js first and html last, without a `games` folder. Save the live folder outside of wwwroot before (`C:\code\OldWebsites\strict-lang.org-previous`) as the way back.


Open points for the blog migration:
- `blog.deltaengine.net` and `benjaminnitschke.com` currently use temporary `302` (`Found`) redirects in IIS `web.config`; switch `redirectType="Found"` to `redirectType="Permanent"` (`301`) after a few days without complaints.
