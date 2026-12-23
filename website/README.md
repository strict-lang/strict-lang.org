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


`blog.deltaengine.net` and `benjaminnitschke.com` use permanent `301` redirects to `https://strict-lang.org/blog/` for known posts, categories, archives, feeds, and media, and temporary `302` redirects for unknown fallback paths.
