let CACHE = "izgaraci-v20260318043331";
let CORE = ["/","/site.css","/site.js","/logo.png","/favicon.png","/favicon.ico"];
let PRODUCTS = ["/products/adana-durum-120-gr.html","/products/adana-kebap-120-gr.html","/products/ayran-27-cl.html","/products/ciger-sis-durum.html","/products/ciger-sis.html","/products/et-sis-durum.html","/products/gazoz-33cl.html","/products/izgara-kofte.html","/products/izgara-tavuk.html","/products/izgara-tavuk-kanat.html","/products/karisik-izgara-tavuk.html","/products/kola-33-cl.html","/products/kola-zero-33-cl.html","/products/sarıkola-33-cl.html","/products/su-50-cl.html","/products/tavuk-sis-durum.html","/products/tavuk-sis-servis.html","/products/urfa-durum-120-gr.html","/products/urfa-kebap-120-gr.html","/img/products/adana-durum-120-gr-k.webp","/img/products/adana-durum-120-gr.webp","/img/products/adana-kebap-120-gr-k.webp","/img/products/adana-kebap-120-gr.webp","/img/products/ayran-27-cl-k.webp","/img/products/ayran-27-cl.webp","/img/products/ciger-sis-durum-k.webp","/img/products/ciger-sis-durum.webp","/img/products/ciger-sis-k.webp","/img/products/ciger-sis.webp","/img/products/et-sis-durum-k.webp","/img/products/et-sis-durum.webp","/img/products/gazoz-33cl-k.webp","/img/products/gazoz-33cl.webp","/img/products/izgara-kofte-k.webp","/img/products/izgara-kofte.webp","/img/products/izgara-tavuk-kanat-k.webp","/img/products/izgara-tavuk-kanat.webp","/img/products/izgara-tavuk-k.webp","/img/products/izgara-tavuk.webp","/img/products/karisik-izgara-tavuk-k.webp","/img/products/karisik-izgara-tavuk.webp","/img/products/kola-33-cl-k.webp","/img/products/kola-33-cl.webp","/img/products/kola-zero-33-cl-k.webp","/img/products/kola-zero-33-cl.webp","/img/products/sarıkola-33-cl-k.webp","/img/products/sarıkola-33-cl.webp","/img/products/su-50-cl-k.webp","/img/products/su-50-cl.webp","/img/products/tavuk-sis-durum-k.webp","/img/products/tavuk-sis-durum.webp","/img/products/tavuk-sis-servis-k.webp","/img/products/tavuk-sis-servis.webp","/img/products/urfa-durum-120-gr-k.webp","/img/products/urfa-durum-120-gr.webp","/img/products/urfa-kebap-120-gr-k.webp","/img/products/urfa-kebap-120-gr.webp"];
let PAGES = ["/pages/gizlilik-politikasi.html","/pages/hakkimizda.html","/pages/satis-sozlesmesi.html","/pages/site-haritasi.html","/pages/urunlerimiz.html","/index.html","/404.html","/img/address.png","/img/basket.png","/img/delete.png","/img/email.png","/img/facebook.png","/img/instagram.png","/img/linkedin.png","/img/map.png","/img/menu-close.png","/img/menu-open.png","/img/minus.png","/img/phone.png","/img/plus.png","/img/telegram.png","/img/whatsapp.png","/img/youtube.png","/img/pages/hero-header-k.webp","/img/pages/hero-header.webp"];

self.addEventListener("install", function(e) {
  e.waitUntil(
    caches.open(CACHE).then(function(c) { return c.addAll(CORE); })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE; })
            .map(function(k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("message", function(e) {
  if (e.data === "cache-all") {
    caches.open(CACHE).then(function(c) {
      let urls = PRODUCTS.concat(PAGES);
      Promise.allSettled(
        urls.map(function(url) { return c.add(url); })
      );
    });
  }
});

self.addEventListener("fetch", function(e) {
  if (e.request.method !== "GET") return;

  let url = new URL(e.request.url);
  let isCore = CORE.indexOf(url.pathname) !== -1;

  if (isCore) {
    e.respondWith(
      fetch(e.request).then(function(res) {
        let clone = res.clone();
        caches.open(CACHE).then(function(c) { c.put(url.pathname, clone); });
        return res;
      }).catch(function() {
        return caches.match(url.pathname);
      })
    );
    return;
  }

  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function(cached) {
      let fetched = fetch(e.request).then(function(res) {
        let clone = res.clone();
        caches.open(CACHE).then(function(c) { c.put(url.pathname, clone); });
        return res;
      }).catch(function() {
        return cached;
      });
      return cached || fetched;
    })
  );
});
