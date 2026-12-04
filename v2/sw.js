/* ReadTrail 2 offline helper: keeps a copy of the page so it opens with no internet.
   Newest first: every visit asks the website for the latest version. The saved copy is
   only used when there is no internet, or when the internet is too slow to answer within
   a few seconds. */
const C = "readtrail2-v3";
const WAIT = 4000; // ms to wait for the website before falling back to the saved copy
self.addEventListener("install", e => {
  e.waitUntil(caches.open(C).then(c => c.addAll([new Request("./", { cache: "no-cache" }), new Request("./index.html", { cache: "no-cache" }), new Request("./classic.html", { cache: "no-cache" })])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(C).then(c => {
    // "no-cache" makes the browser check with the website instead of reusing its own short-term copy
    const net = fetch(r, { cache: "no-cache" }).then(res => { if (res.ok) c.put(r, res.clone()); return res; });
    const saved = () => c.match(r, { ignoreSearch: true }).then(h => h || c.match(/classic\.html$/.test(new URL(r.url).pathname) ? "./classic.html" : "./index.html"));
    const slow = new Promise(ok => setTimeout(ok, WAIT)).then(saved);
    // whichever comes first: the fresh page, or (after a few seconds with no answer) the saved one
    return Promise.race([net.catch(saved), slow.then(h => h || net)]).then(res => res || net);
  }));
});
