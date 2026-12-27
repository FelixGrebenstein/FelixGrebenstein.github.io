# felixgrebenstein.de

Website for my apps, games and browser extensions, plain HTML, published with GitHub Pages at https://felixgrebenstein.de/

The start page (`index.html`) lists them all. To add one, copy the `<li>` block, give it its own folder and add its privacy policy to the footer. Give its page the same `<header>` as the others: that is the home button, with the paper boat (`boat.svg`). The boat is also the icon of the start page in the browser tab, and the sign of the [developer page on Google Play](https://play.google.com/store/apps/dev?id=8531313132232461423).

The same pages are also at https://felixgrebenstein.github.io/: a workflow copies this repo there after every push to `main` (see [The older address](#the-older-address)). Change the site only here.

## Full Circle: To-Do & Streaks

- App page: https://felixgrebenstein.de/todo-app/
- Privacy policy in English (`todo-app/privacy/`) and German (`todo-app/datenschutz/`). Change both together, along with the date at the top.

These are the home page and privacy policy on the app's Google sign-in screen, for the import from Google Tasks. Google checks them, so don't move them, and keep the name on the app page the same as on that screen: "Full Circle: To-Do & Streaks". The folder keeps the app's first name, `todo-app`, so that the addresses stay the same.

The app and its Google Play listing link to the same pages at the older address, felixgrebenstein.github.io.

Calendar entries made by the app link to `todo-app/task/` at the older address. On phones with the app, `.well-known/assetlinks.json` there makes these links open the task in the app. That file has to list the fingerprint of every key the app is signed with. Don't move or delete either of them.

## Text Highlighter Pen

Up to version 2.1.0 it was called "1Click Text Highlighter & Marker".

- Extension page: https://felixgrebenstein.de/highlighter-extension/
- Help page, "Where it can't highlight": https://felixgrebenstein.de/highlighter-extension/help/. The extension's window links to it from version 2.2.2 on pages where it can't highlight, so the reasons and the list of websites can change here without a new version. Add websites that people report.
- Privacy policy in English (`highlighter-extension/privacy/`) and German (`highlighter-extension/datenschutz/`). Change both together, along with the date at the top.

The extension's Chrome Web Store listing links to these pages and to the contact page, and the extension itself links to the help page, so don't move them.

Up to version 2.0.1, the extension asked one-click-marker-chrome.w3spaces.com for its mouse pointer picture. The policy still mentions that for people who haven't been updated yet. It can go from both languages once hardly anyone uses 2.0.1 any more.

## Checkmouse

- Game: https://felixgrebenstein.de/checkmouse/
- Privacy policy in English and German: https://felixgrebenstein.de/checkmouse/privacy.html (`#en` and `#de`). Google Play gets this address too, so don't move it.

The folder `checkmouse/` is the finished browser version of the game, built from a private repository. Don't change anything in it by hand, not even line endings (see `.gitattributes`): its `sw.js` checks every file and refuses changed ones. The policy is made by the build too, so change its text there.

The game is not free to copy: this repository has no licence, and being able to see the files here gives nobody the right to use them elsewhere. The two fonts in the folder are the exception. They are changed versions of Lilita One and Nunito, under the SIL Open Font License.

To replace it with a newer version:

1. In the game's repository, run `./gradlew :web:jsBrowserDistribution` and its browser tests.
2. Delete everything in `checkmouse/` here and copy the content of `web/build/dist/js/productionExecutable` into it.
3. Before committing, and because this repository is public also before pushing any branch, make sure that the source code stays out: no `*.map` file, and no `sourceMappingURL` in `checkmouse.js`.
4. Once it is online, open the page, switch the connection off and load it again. If it opens, everything is right.

## Contact

https://felixgrebenstein.de/contact/ is the support link in the Chrome Web Store, so don't move it either.

## The older address

The app's first website was https://felixgrebenstein.github.io/ (repo `FelixGrebenstein.github.io`). The app, its Google Play listing and its calendar entries link there, so it stays. Since December 2026 it is a copy of this repo: the workflow Mirror (`.github/workflows/mirror.yml`) copies everything here to that repo after every push to `main`, and anything changed over there is overwritten by the next copy. A pull request gets a dry run that lists what would change over there.

The copy leaves out `CNAME`, and the workflow stops if `CNAME` would get there or if `.well-known/assetlinks.json` or `todo-app/task/` is missing. `FelixGrebenstein.github.io` must never get a custom domain: GitHub would then redirect the whole of felixgrebenstein.github.io, Android doesn't accept `assetlinks.json` behind a redirect, and calendar links would stop opening the app. The domain belongs to this repo only.

Every page names its felixgrebenstein.de address as canonical, so that search engines show this one. A new page needs that line too.

The workflow pushes with a deploy key: the public half is the deploy key "Mirror from felixgrebenstein.de" (with write access) on `FelixGrebenstein.github.io`, the private half the Actions secret `MIRROR_DEPLOY_KEY` here. To replace it, make a new pair, add the public half there, put the private half into the secret, and delete the old deploy key.
