/* Golden Hour Golf website. Plain JavaScript, no build step. */

/* ------------------------------------------------------------------
   SITE SETTINGS: the only lines you normally change.
   store: "soon"  -> "Coming soon to the App Store" (not a link)
          "beta"  -> "Join the beta on TestFlight" (needs betaUrl)
          "live"  -> "Download on the App Store" (links to appStoreUrl)
   ------------------------------------------------------------------ */
var SITE = {
  store: "soon",
  appStoreUrl: "https://apps.apple.com/app/id6820908266",
  betaUrl: "" // public TestFlight link, e.g. "https://testflight.apple.com/join/XXXXXXXX"
};

(function () {
  "use strict";

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Dutch texts for the home page (English lives in the HTML) ---------- */
  var NL = {
    "skip": "Naar de inhoud",
    "nav.features": "Het spel",
    "nav.shots": "Screenshots",
    "nav.support": "Support",
    "hero.eyebrow": "Verhaalspel · Een golfersleven · iPhone",
    "hero.t1": "Het begint met",
    "hero.t2": "één emmer ballen",
    "hero.lead": "Je bent negen. Het is zaterdag, kwart voor zeven. De oude golftas van opa staat in de gang, het ijzer is te lang, en hij heeft één emmer ballen meegenomen.",
    "hero.more": "Bekijk wat erin zit",
    "hero.note": "Voor iPhone · Geen reclame · Geen aankopen in de app · Geen account",
    "video.pause": "Achtergrondvideo pauzeren",
    "video.play": "Achtergrondvideo afspelen",
    "video.playclip": "Clip afspelen",
    "video.pauseclip": "Clip pauzeren",
    "f1.n": "9 tot 15",
    "f1.t": "Deel één: de jaren bij de club",
    "f2.n": "3 seizoenen",
    "f2.t": "Elk zes jeugdwedstrijden",
    "f3.n": "6 holes",
    "f3.t": "Twaalf kinderen, één houten bord",
    "f4.n": "18 holes",
    "f4.t": "Autumn Ridge, in laag herfstlicht",
    "feat.eyebrow": "Verhaalspel: een golfersleven",
    "feat.t1": "Een golfersleven.",
    "feat.t2": "Jij speelt het.",
    "feat.lead": "Golden Hour Golf is het verhaal van een golfersleven, en jij speelt het. Deel één gaat over de jaren bij de club: van je eerste emmer ballen op je negende tot je laatste jeugdseizoen op je vijftiende.",
    "c.eyebrow": "De club",
    "c.t1": "Groei op",
    "c.t2": "bij de club",
    "c.lead": "Sla je eerste emmer op de range met opa. Dan gaan er vier jaar voorbij, en ben je lid.",
    "c.l1": "De club is je menu: loop naar de drivingrange, de golfwinkel, het bord in het clubhuis, de eerste tee en de bushalte",
    "c.l2": "Leg één bal bij de verste vlag en verdien de uitnodiging voor je eerste jeugdwedstrijd",
    "c.l3": "Je bent een kind. Je slaat korter en minder vast dan een volwassene, en elk seizoen groei je een beetje",
    "j.eyebrow": "Geld, reizen en energie",
    "j.t1": "Een spaarpot,",
    "j.t2": "geen highscore",
    "j.lead": "Zakgeld, waardebonnen als prijs, en 's avonds ballen rapen op de range voor de winkelbaas.",
    "j.l1": "Een golfwinkel waar je doorheen loopt: clubs, ballen, kleding, schoenen en tees. Vul een mandje, reken af aan de toonbank en merk het kleine verschil op de baan",
    "j.l2": "Elke wedstrijd kost inschrijfgeld en een reis: op de fiets, met de bus, of met opa als hij de auto heeft. Hoe je reist bepaalt hoe fit je aankomt",
    "j.l3": "Energie: van elke hole die je loopt word je een beetje moe. Op het bankje halverwege kies je: je boterham opeten, of je clubs poetsen",
    "j.l4": "Het geld in het verhaal is speelgeld. Het is niet te koop",
    "e.eyebrow": "Jeugdwedstrijden en seizoenen",
    "e.t1": "Je eerste",
    "e.t2": "jeugdwedstrijden",
    "e.lead": "Zes holes, twaalf kinderen, één houten bord, en een rivaal die het al twee jaar op rij wint.",
    "e.l1": "Drie jeugdseizoenen van elk zes wedstrijden",
    "e.l2": "Een ranglijst voor het seizoen. Win hem, en je naam komt op het jeugdbord",
    "e.l3": "Opa's potloodnotities in je baanboekje, en na elke ronde een woord van hem",
    "e.l4": "Korte films markeren de keerpunten van het verhaal. Alles daartussen speel je zelf",
    "e.l5": "Deel één eindigt als de selectie van de regio je naam opschrijft",
    "s.eyebrow": "Het golf",
    "s.t1": "Echt golf",
    "s.t2": "eronder",
    "s.lead": "Slaan met één swipe: trek omlaag voor kracht, veeg omhoog om te slaan.",
    "s.l1": "Balvlucht met spin, wind, ligging en helling, op greens met plateaus en ruggen",
    "s.l2": "Putten op gevoel: een spookbal laat zien waar je tempo hem brengt",
    "s.l3": "Autumn Ridge: 18 verzonnen parkbaanholes in laag herfstlicht, gespeeld in lussen van zes vanaf de jeugdtees",
    "s.l4": "Poets je clubs zelf, met een borstel onder je vinger",
    "m.eyebrow": "Meer om te spelen",
    "m.t1": "Verhaal, training,",
    "m.t2": "vrij spelen",
    "m.lead": "En om de beurt tegen vrienden.",
    "m.l1": "Training: doelen op de range, puttoefeningen en trickshots, elk met brons, zilver en goud. Opa betaalt een beetje voor oefenen",
    "m.l2": "Vrij spelen: elke hole, een hele ronde of een toernooi op Autumn Ridge, en elke maandag een nieuwe wekelijkse uitdaging",
    "m.l3": "Multiplayer: om de beurt tegen vrienden via Game Center",
    "m.l4": "In vrij spelen zitten ook herhalingen, en clips van je mooiste slagen die je kunt delen",
    "g.eyebrow": "Screenshots",
    "g.t1": "Rechtstreeks uit",
    "g.t2": "het spel",
    "g.lead": "Echte schermen uit het spel. Er is niets aan bijgewerkt.",
    "g.prev": "Vorige screenshot",
    "g.next": "Volgende screenshot",
    "g.track": "Screenshots, schuif opzij",
    "alt.range": "De drivingrange bij zonsopgang. Een kind van negen staat op de mat met een ijzer, naast een oude golftas en een mandje ballen. Vlaggen wijzen drie doelen aan: tussen de palen, de rode vlag en de verste vlag.",
    "alt.club": "De golfclub van bovenaf in herfstlicht. Vlaggen wijzen de weg naar de drivingrange, de golfwinkel, het clubhuis, de eerste tee en de bushalte. Alex is 13, heeft 38 euro in de spaarpot en 82 energie.",
    "alt.shop": "De golfwinkel: houten schappen met clubs, ballen, tees en kleding, elk met een prijskaartje. In het mandje liggen twee dingen, samen 38 euro.",
    "alt.bus": "De bushalte op een herfstochtend, een kind met een golftas en de bus die eraan komt. Een paneel vraagt hoe je er komt: op de fiets, met de bus of met opa, elk met de prijs en de energie waarmee je aankomt.",
    "alt.bench": "Het houten scorebord van de Openingswedstrijd na hole 3. Alex staat derde van de twaalf. Halverwege kies je: je boterham opeten, of je clubs poetsen.",
    "alt.event": "Een jeugdwedstrijd op Autumn Ridge: hole 1 van 6, een par 4. De tweede slag, een ijzer 7 uit de lichte rough, 85 meter tot de vlag, met herfstbomen langs de fairway.",
    "alt.road": "Een baanboekje, opengeslagen bij Deel één: de jaren bij de club. De weg loopt van de droom op je negende tot jeugdseizoen 3 op je vijftiende. Jeugdseizoen 2 is bezig, 2 van de 6 wedstrijden gespeeld.",
    "alt.start": "Het hoofdmenu met vier deuren: Verhaal, Vrij spelen, Multiplayer en Training.",
    "sp.eyebrow": "De feiten",
    "sp.t1": "Geen reclame,",
    "sp.t2": "geen aankopen in de app",
    "sp.a.h": "Geen reclame",
    "sp.a.p": "Er zit geen reclame in het spel.",
    "sp.b.h": "Geen aankopen in de app",
    "sp.b.p": "Het geld in het verhaal is speelgeld en is niet te koop.",
    "sp.c.h": "Geen account nodig",
    "sp.c.p": "Je speelt zonder je aan te melden. Multiplayer loopt via Game Center.",
    "sp.d.h": "Het verhaal speel je offline",
    "sp.d.p": "Voor het verhaal heb je geen verbinding nodig.",
    "sp.e.h": "21 talen",
    "sp.e.p": "Het spel volgt de taal van je iPhone. Je kunt er ook zelf een kiezen in de instellingen.",
    "sp.f.h": "Voor iPhone",
    "sp.f.p": "Je hebt iOS 17 of nieuwer nodig.",
    "end.eyebrow": "Deel één: de jaren bij de club",
    "end.t1": "Zaterdag,",
    "end.t2": "kwart voor zeven",
    "end.lead": "De tas staat in de gang. Opa heeft één emmer ballen meegenomen.",
    "ft.made": "Gemaakt in Nederland door AI Adviesbureau",
    "ft.fiction": "Alle personen, wedstrijden en de baan in Golden Hour Golf zijn verzonnen.",
    "ft.help": "Hulp",
    "ft.support": "Support en veelgestelde vragen",
    "ft.privacy": "Privacyverklaring",
    "ft.game": "Spel",
    "ft.tm": "Apple, iPhone, App Store, Game Center en TestFlight zijn handelsmerken van Apple Inc., geregistreerd in de VS en andere landen en regio's.",
    "close": "Sluiten"
  };

  var STORE_TEXT = {
    en: { soonSmall: "Coming soon to the", liveSmall: "Download on the", betaSmall: "Join the beta on", app: "App Store", tf: "TestFlight" },
    nl: { soonSmall: "Binnenkort in de", liveSmall: "Download in de", betaSmall: "Doe mee met de bèta via", app: "App Store", tf: "TestFlight" }
  };

  var ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 17h16M7 21h10M12 3v2M4.2 8.2l1.4 1.4M19.8 8.2l-1.4 1.4M7 17a5 5 0 0 1 10 0"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 3v12M6.5 10.5L12 16l5.5-5.5M5 21h14"/></svg>',
    beta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9"/></svg>'
  };

  function lang() { return doc.lang === "nl" ? "nl" : "en"; }

  function renderStore() {
    var t = STORE_TEXT[lang()];
    var html;
    if (SITE.store === "live") {
      html = '<a class="store-btn" href="' + SITE.appStoreUrl + '">' + ICONS.down +
        '<span><span class="small">' + t.liveSmall + '</span><span class="big">' + t.app + "</span></span></a>";
    } else if (SITE.store === "beta" && SITE.betaUrl) {
      html = '<a class="store-btn" href="' + SITE.betaUrl + '">' + ICONS.beta +
        '<span><span class="small">' + t.betaSmall + '</span><span class="big">' + t.tf + "</span></span></a>";
    } else {
      html = '<span class="store-btn is-soon">' + ICONS.sun +
        '<span><span class="small">' + t.soonSmall + '</span><span class="big">' + t.app + "</span></span></span>";
    }
    document.querySelectorAll("[data-store-cta]").forEach(function (el) { el.innerHTML = html; });
  }

  /* ---------- Language (home page only; other pages are separate files) ---------- */
  var i18nEls = document.querySelectorAll("[data-i18n]");
  var labelEls = document.querySelectorAll("[data-i18n-label]");
  var altEls = document.querySelectorAll("[data-i18n-alt]");
  var english = new Map();
  var englishAlt = new Map();
  i18nEls.forEach(function (el) { english.set(el, el.textContent); });
  labelEls.forEach(function (el) { english.set(el, el.getAttribute("aria-label")); });
  altEls.forEach(function (el) { englishAlt.set(el, el.getAttribute("alt")); });
  var hrefEls = document.querySelectorAll("[data-href-nl]");
  hrefEls.forEach(function (el) { el.dataset.hrefEn = el.getAttribute("href"); });

  function labelFor(key, fallback) { return lang() === "nl" && NL[key] ? NL[key] : fallback; }

  function setLang(l, remember) {
    if (!i18nEls.length) return;
    doc.lang = l;
    i18nEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = l === "nl" && NL[key] ? NL[key] : english.get(el);
    });
    labelEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n-label");
      el.setAttribute("aria-label", l === "nl" && NL[key] ? NL[key] : english.get(el));
    });
    altEls.forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", l === "nl" && NL[key] ? NL[key] : englishAlt.get(el));
    });
    hrefEls.forEach(function (el) { el.setAttribute("href", l === "nl" ? el.dataset.hrefNl : el.dataset.hrefEn); });
    document.querySelectorAll("img[data-shot]").forEach(function (img) {
      var from = l === "nl" ? "/en/" : "/nl/";
      var to = l === "nl" ? "/nl/" : "/en/";
      img.src = img.getAttribute("src").replace(from, to);
      if (img.getAttribute("srcset")) img.setAttribute("srcset", img.getAttribute("srcset").split(from).join(to));
    });
    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l));
    });
    document.title = l === "nl" ? "Golden Hour Golf: een golfersleven, een verhaalspel voor iPhone" : "Golden Hour Golf: a golfer's life, a story game for iPhone";
    renderStore();
    syncVideoButtons();
    if (remember) { try { localStorage.setItem("ghg-lang", l); } catch (e) { /* storage blocked */ } }
  }

  document.querySelectorAll(".lang-switch button[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); });
  });

  /* ---------- Header turns solid after the hero ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { if (header) header.classList.toggle("is-solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Videos: autoplay only without reduced motion; always pausable ---------- */
  var videos = [
    { v: document.getElementById("hero-video"), b: document.getElementById("hero-toggle"), play: "video.play", pause: "video.pause", en: ["Play background video", "Pause background video"] },
    { v: document.getElementById("clip-video"), b: document.getElementById("clip-toggle"), play: "video.playclip", pause: "video.pauseclip", en: ["Play highlight clip", "Pause highlight clip"] }
  ].filter(function (x) { return x.v; });

  function syncVideoButtons() {
    videos.forEach(function (x) {
      if (!x.b) return;
      var playing = !x.v.paused;
      x.b.querySelector(".i-pause").toggleAttribute("hidden", !playing);
      x.b.querySelector(".i-play").toggleAttribute("hidden", playing);
      x.b.setAttribute("aria-label", playing ? labelFor(x.pause, x.en[1]) : labelFor(x.play, x.en[0]));
    });
  }

  videos.forEach(function (x) {
    x.v.addEventListener("play", syncVideoButtons);
    x.v.addEventListener("pause", syncVideoButtons);
    if (x.b) {
      x.b.hidden = false;
      x.b.addEventListener("click", function () {
        if (x.v.paused) { x.v.play().catch(function () {}); x.v.dataset.userPaused = ""; }
        else { x.v.pause(); x.v.dataset.userPaused = "1"; }
      });
    }
  });

  function tryAutoplay(x) {
    if (reduceMotion.matches || x.v.dataset.userPaused === "1") return;
    if (x.v.preload !== "auto") x.v.preload = "auto";
    var p = x.v.play();
    if (p && p.catch) p.catch(function () { syncVideoButtons(); });
  }

  if ("IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var x = videos.filter(function (y) { return y.v === e.target; })[0];
        if (!x) return;
        if (e.isIntersecting) tryAutoplay(x); else if (!x.v.paused) x.v.pause();
      });
    }, { threshold: 0.25 });
    videos.forEach(function (x) { vio.observe(x.v); });
  } else {
    videos.forEach(tryAutoplay);
  }
  reduceMotion.addEventListener && reduceMotion.addEventListener("change", function () {
    if (reduceMotion.matches) videos.forEach(function (x) { x.v.pause(); });
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (doc.classList.contains("js-motion") && "IntersectionObserver" in window) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); rio.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { rio.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Screenshot gallery ---------- */
  var track = document.getElementById("gallery");
  if (track) {
    document.querySelectorAll("[data-gallery]").forEach(function (b) {
      b.addEventListener("click", function () {
        var item = track.querySelector("li");
        var step = item ? item.getBoundingClientRect().width + 18 : track.clientWidth * 0.8;
        track.scrollBy({ left: b.getAttribute("data-gallery") === "next" ? step : -step, behavior: reduceMotion.matches ? "auto" : "smooth" });
      });
    });
    var box = document.getElementById("lightbox");
    if (box && typeof box.showModal === "function") {
      var big = box.querySelector("img");
      track.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function () {
          var img = b.querySelector("img");
          big.src = img.getAttribute("src").replace("-800.webp", ".webp");
          big.alt = img.alt;
          box.showModal();
        });
      });
      box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    }
  }

  /* ---------- Start ---------- */
  var start = "en";
  var q = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("ghg-lang"); } catch (e) { /* storage blocked */ }
  if (q === "nl" || q === "en") start = q;
  else if (saved === "nl" || saved === "en") start = saved;
  else if ((navigator.language || "").toLowerCase().indexOf("nl") === 0) start = "nl";
  if (i18nEls.length) setLang(start, false); else renderStore();
})();
