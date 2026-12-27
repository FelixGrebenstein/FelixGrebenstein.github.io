// Keeps the whole game in the browser, so that it also opens without a connection.
// The build writes down here the mark of this version, which it makes from all files, and what every file has to look like.
const MARK = "735465993a01";
const FILES = {
  "checkmouse.js": "sha256-DF6hTAyjL+u7SK0u25mTG9H4gld7KvLIkA07phMGkgw=",
  "days.txt": "sha256-PYvsJQQws9Y5Gw3AfAx/4IJO2b6vqdXZDRFzfFcBnSU=",
  "duels.txt": "sha256-12m9N4vGiUnY6OxAcwONGX4J/4J6DyEj8m1JPX0j9vI=",
  "icon-192.png": "sha256-8U+UF38GQuzA2D7MNbobOIEKgiT3ga7xgdmhh71KLXw=",
  "icon-512.png": "sha256-3Df5UhLFxbOpEFuX+HD1kBdyRUQ/XY8/jEoqKgSiarQ=",
  "icon-iphone.png": "sha256-f6ReIgeiuCaCTzmkzYzuREd4XXOOo9TapAK7sTT2wtg=",
  "icon-mask.png": "sha256-B53YFoHL7TLO3oD/2EsEQW8pV8UQxqtAONsIEJsBCQ8=",
  "icon-tab.png": "sha256-VlLLlg4LOz9OjdEdCmqkaaBr4osMfFar3ENQl/PhHtY=",
  "licences.txt": "sha256-YLydWCt6PIRmyaKYiINujItuRdGgQClP7i3WP1diJp8=",
  "manifest.json": "sha256-du7MV1z9hPgjrntTRx589zQYnLSD8uGrMrP+x1vdmQw=",
  "rooms.txt": "sha256-uwvnOjjgd4awrx+gmCHAxJCCOZb5uouF+gTccLeeYio=",
  "series.txt": "sha256-a21WmhlvkAlRWT+JfnTLi+g+mQCcP/oEBBY20Vx2LLQ=",
  "style.css": "sha256-aKgrUF2S6XJdC6xaTOQL+Nkud3TEMWhe7GN+iEhJr4M=",
  "text.woff2": "sha256-zOmmGj2L0fVzkYBG3MJx95zK3c8toL2mZScLvkrCUqU=",
  "title.woff2": "sha256-F54K9J/fvEzEhDdPjzSFCIjG9chKqr1pVP5nrxax5tk=",
};

const OURS = "checkmouse " + registration.scope + " "; // another page of the same server may keep something too
const VERSION = OURS + MARK;

// All files or none. If one is missing or belongs to another version, the old version stays, and the browser tries again at the next visit.
addEventListener("install", event => event.waitUntil((async () => {
  // Some servers write something of their own into index.html. So it has no hash and only has to ask for the right files.
  const page = await fetch("./?" + MARK, { cache: "reload" });
  if (!page.ok || !(await page.clone().text()).includes("?" + MARK)) throw Error("The page belongs to another version");
  const cache = await caches.open(VERSION);
  await cache.addAll(Object.keys(FILES).map(name => new Request(name + "?" + MARK, { cache: "no-cache", integrity: FILES[name] })));
  await cache.put("./?" + MARK, page);
})()));

// The version before this one stays too, because a page may just be on its way.
addEventListener("activate", event => event.waitUntil(
  caches.keys().then(names => Promise.all(names.filter(name => name.startsWith(OURS) && name !== VERSION).slice(0, -1).map(name => caches.delete(name))))
));

// Whatever is kept comes from here, also when there is a connection. The privacy policy is not kept, so that everybody reads the newest one.
addEventListener("fetch", event => event.respondWith(
  find(event.request.url.replace("/index.html", "/")).catch(() => undefined).then(kept => kept ?? fetch(event.request))
));

// A page asks for its files with its own mark. So it gets the right ones, even if a new version has just taken over.
async function find(address) {
  return await caches.match(address, { ignoreVary: true })
    ?? (await caches.open(VERSION)).match(address, { ignoreSearch: true, ignoreVary: true });
}

// A new version waits until the old one is closed everywhere. A page that nobody has touched yet asks it to come at once.
// But not if there is another tab, where somebody may be playing.
addEventListener("message", event => event.waitUntil(
  clients.matchAll({ type: "window", includeUncontrolled: true })
    .then(pages => { if (pages.filter(page => page.url.startsWith(registration.scope)).length === 1) return skipWaiting(); })
));
