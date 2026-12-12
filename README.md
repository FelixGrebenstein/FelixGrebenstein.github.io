# Website for my apps

Plain HTML, published with GitHub Pages at https://felixgrebenstein.github.io/

The start page (`index.html`) lists all apps. To add one, copy the `<li>` block and give the app its own folder.

## Full Circle: To-Do & Streaks

https://felixgrebenstein.github.io/todo-app/

That's the name on Google Play; the German listing says Full Circle: To-Do-Liste. On the phone, the app is called Full Circle To-Do. It was called Todo App at first and Swipe Streak until December 2026, and the folder keeps the first name so that the addresses stay the same.

The privacy policy exists in English (`todo-app/privacy/`) and German (`todo-app/datenschutz/`). Change both together, along with the date at the top.

Google Play and the app link to these addresses, so don't move the pages.

Calendar entries made by the app link to `todo-app/task/`. On phones with the app, `.well-known/assetlinks.json` makes these links open the task in the app. That file has to list the fingerprint of every key the app is signed with, so add Google Play's key once the app is published there.
