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

The games are hosted on https://deltaengine.net only: `static/js/strict-theater.js` fills the games part of the main page from https://deltaengine.net/games and opens a game in an iframe, `static/web.config` sends old `/games/...` addresses there. Publish without a `games` folder, and only after the games are live there.
