# Website for my apps

Plain HTML, published with GitHub Pages at https://felixgrebenstein.github.io/

The start page (`index.html`) lists all apps. To add one, copy the `<li>` block and give the app its own folder.

## Todo App

https://felixgrebenstein.github.io/todo-app/

The privacy policy exists in English (`todo-app/privacy/`) and German (`todo-app/datenschutz/`). Change both together, along with the date at the top.

Google Play and the app link to these addresses, so don't move the pages.

Calendar entries made by the app link to `todo-app/task/`. On phones with the app, `.well-known/assetlinks.json` makes these links open the task in the app. That file has to list the fingerprint of every key the app is signed with, so add Google Play's key once the app is published there.
