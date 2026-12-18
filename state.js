const $ = (id) => document.getElementById(id),
  c = $("world"),
  ctx = c.getContext("2d");
let lang =
    new URLSearchParams(location.search).get("lang") === "en" ? "en" : "fr",
  running = false,
  finished = false,
  start = 0,
  score = 0,
  events = [],
  muted = false,
  audio,
  osc,
  gain,
  geo = null,
  loadFailed = false;
const tr = {
  fr: {
    intro:
      "Gardez au moins 4 services sur 6 actifs à la fin des 45 secondes.",
    play: "Expérience originale",
    disclaimer:
      "Expérience de fiction : indice narratif, non scientifique. Les événements ne prédisent aucune réaction réelle. Des années sont condensées en 45 secondes.",
    index: "INDICE D’EFFONDREMENT",
    origin: "Pays de départ",
    category: "Indice fictif final",
    target: "Continent cible",
    targetCountry: "Pays cible",
    launch: "Autoriser le tir",
    end: "Simulation terminée",
    timeline: "Chronologie",
    message: "Vous avez pris une décision. Le reste vous a échappé.",
    reset: "Recommencer",
    ready: "Monde stable. En attente.",
    loading: "Chargement de la carte…",
    fail: "Carte indisponible : rechargez la page.",
    phases: [
      "Impact initial",
      "Escalade internationale",
      "Contamination et infrastructures",
      "Crise climatique et alimentaire",
      "Effondrement sanitaire et social",
    ],
    regions: [
      "Europe",
      "Asie",
      "Afrique",
      "Amérique du Nord",
      "Amérique du Sud",
      "Océanie",
    ],
  },
  en: {
    intro: "Keep at least 4 of 6 services online at the end of 45 seconds.",
    play: "Original experience",
    disclaimer:
      "Fictional experience: narrative index, not scientific. Events do not predict real responses. Years are compressed into 45 seconds.",
    index: "COLLAPSE INDEX",
    origin: "Country of origin",
    category: "Final fictional index",
    target: "Target continent",
    targetCountry: "Target country",
    launch: "Authorize launch",
    end: "Simulation complete",
    timeline: "Timeline",
    message: "You made one decision. The rest was beyond your control.",
    reset: "Restart",
    ready: "World stable. Standing by.",
    loading: "Loading map…",
    fail: "Map unavailable: reload the page.",
    phases: [
      "Initial impact",
      "International escalation",
      "Contamination and infrastructure",
      "Climate and food crisis",
      "Health and social collapse",
    ],
    regions: [
      "Europe",
      "Asia",
      "Africa",
      "North America",
      "South America",
      "Oceania",
    ],
  },
};
const countryCodes = [
  "CHN",
  "FRA",
  "IND",
  "ISR",
  "PRK",
  "PAK",
  "RUS",
  "GBR",
  "USA",
];
const countries = [
    "China",
    "France",
    "India",
    "Israel",
    "North Korea",
    "Pakistan",
    "Russia",
    "United Kingdom",
    "United States",
  ],
  fr = [
    "Chine",
    "France",
    "Inde",
    "Israël",
    "Corée du Nord",
    "Pakistan",
    "Russie",
    "Royaume-Uni",
    "États-Unis",
  ];
const times = [3, 7, 16, 25, 34],
  weights = [0.13, 0.19, 0.21, 0.25, 0.22],
  points = [
    [0.52, 0.29],
    [0.72, 0.35],
    [0.53, 0.55],
    [0.23, 0.32],
    [0.34, 0.69],
    [0.84, 0.76],
  ];
let total = 0;
let mapLayer = null;
let countryPaths = [];
let music = [];
let master = null;
document.addEventListener("visibilitychange", () => {
  if (document.hidden && audio) audio.suspend();
  else if (running && audio) audio.resume();
});
function translate() {
  $("fictionLink").textContent =
    lang === "fr" ? "Mode cartographique fictif" : "Fictional map mode";
  $("fictionLink").href = "fiction.html?lang=" + lang;
  renderReference();
  renderRegions();
  renderObservation();
  renderFocus();
  const fsLabel = lang === "fr" ? "Plein écran" : "Fullscreen";
  $("fullscreen").title = fsLabel;
  $("fullscreen").setAttribute("aria-label", fsLabel);
  document.documentElement.lang = lang;
  $("world").setAttribute(
    "aria-label",
    lang === "fr"
      ? "Mappemonde, représentation symbolique"
      : "World map, symbolic representation",
  );
  $("lang").textContent = lang === "fr" ? "EN" : "FR";
  document
    .querySelectorAll("[data-k]")
    .forEach((e) => (e.textContent = tr[lang][e.dataset.k]));
  for (const [id, arr] of [
    ["origin", lang === "fr" ? fr : countries],
    ["target", tr[lang].regions],
  ]) {
    const el = $(id),
      old = el.selectedIndex;
    el.replaceChildren(...arr.map((s, i) => new Option(s, i)));
    el.selectedIndex = Math.max(0, old);
  }
  renderDestinations();
  renderLog();
  $("score").textContent = fmt(score);
  if (finished) summary();
  $("mute").setAttribute(
    "aria-label",
    lang === "fr" ? "Activer ou couper le son" : "Toggle sound",
  );
}
function fmt(n) {
  return (
    n.toLocaleString(lang, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) + " %"
  );
}
function renderLog() {
  $("liveEvent").textContent = events.length
    ? narrativeText(events[events.length - 1])
    : "";
  $("game").dataset.phase = finished ? "end" : running ? "running" : "idle";
  renderSystems();
  $("mapCredit").textContent = geo
    ? lang === "fr"
      ? "Frontières : Natural Earth 1:50m · lumières symboliques"
      : "Borders: Natural Earth 1:50m · symbolic lights"
    : "";
  $("mapNotice").textContent = loadFailed
    ? tr[lang].fail
    : geo
      ? ""
      : tr[lang].loading;
  $("retry").hidden = !loadFailed;
  $("retry").textContent = lang === "fr" ? "Réessayer" : "Retry";
  $("mapTag").textContent =
    running || finished
      ? lang === "fr"
        ? "DÉGRADATION SYMBOLIQUE"
        : "SYMBOLIC DEGRADATION"
      : "WORLD MONITOR";
  $("phase").textContent = events.length
    ? tr[lang].phases[events[events.length - 1]].toUpperCase()
    : (running
        ? lang === "fr"
          ? "Alerte initiale"
          : "Initial alert"
        : tr[lang].ready
      ).toUpperCase();
  $("log").replaceChildren(
    ...(events.length
      ? events.map((i) => {
          let e = document.createElement("div");
          e.textContent =
            "T+ " +
            String(times[i]).padStart(2, "0") +
            "s — " +
            tr[lang].phases[i];
          let note = document.createElement("small");
          note.className = "eventNote";
          note.textContent = narrativeText(i);
          e.append(note);
          return e;
        })
      : [
          document.createTextNode(
            loadFailed
              ? tr[lang].fail
              : geo
                ? tr[lang].ready
                : tr[lang].loading,
          ),
        ]),
  );
  $("log").scrollTop = $("log").scrollHeight;
}
function project(p) {
  return [((p[0] + 180) / 360) * 1000, ((90 - p[1]) / 180) * 500];
}
let cachedObservationAnchor = null;
function drawObservationMarker(selected) {
  cachedObservationAnchor = selected.anchor;
  if (!cachedObservationAnchor) return;
  const [x, y] = cachedObservationAnchor;
  ctx.save();
  ctx.strokeStyle = "#a5e0f6";
  ctx.fillStyle = "#a5e0f6";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y, 7, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "bold 14px system-ui";
  ctx.textAlign = x > 830 ? "right" : "left";
  ctx.strokeStyle = "#0c1721";
  ctx.lineWidth = 4;
  const label = observedName(),
    lx = x + (x > 830 ? -12 : 12),
    ly = Math.max(16, y - 10);
  ctx.strokeText(label, lx, ly, 160);
  ctx.fillText(label, lx, ly, 160);
  ctx.restore();
}

let lastFrame = 0;
