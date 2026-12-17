const CACHE = "work-time-v1";
const FILES = ["./", "index.html", "style.css", "app.js", "manifest.json"];

/* save copy of app*/
self.addEventListener("install", (event) => {
    event.witUntil(
        caches.open(CACHE).then((cache) => cache.addAll(FILES))
    );
});

/* use internet first then save copy of file offline */
self.addEventListener("fetch", (event) => {
    event.respondWith(
        fetch(event.request)
            .then((response) => {
                if(response.ok) {
                    const copy = response.clone();
                    caches.open(CACHE).then((cache) => cache.put(event.request, copy));
                }
                return response;
            })
            .catch(() => caches.match(event.request))
    );
})

/* make app work offline */
if("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js");
}