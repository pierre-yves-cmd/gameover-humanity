const incidentTimes = [
  [0, 3],
  [7, 8],
  [9, 11],
  [12, 14],
];
// Narrative actors only: no alliance, readiness or operational response model.
const scenarioActors = [8, 1, 6];
function actorIndex(i) {
  const origin = Number($("origin").value);
  return i === 0
    ? origin
    : scenarioActors
        .filter((n) => n !== origin)
        .concat(
          [0, 2, 7].filter((n) => n !== origin && !scenarioActors.includes(n)),
        )[i - 1];
}
const fictionalModes = {
  fr: [
    "Événement initial",
    "Réaction fictive",
    "Réaction fictive",
    "Réaction fictive",
  ],
  en: [
    "Initial event",
    "Fictional response",
    "Fictional response",
    "Fictional response",
  ],
};
let incidentKey = "";
function incidentName(i) {
  return (lang === "fr" ? fr : countries)[actorIndex(i)];
}
function incidentDestination(i) {
  return i === 0
    ? tr[lang].regions[Number($("target").value)]
    : lang === "fr"
      ? "Conséquences mondiales"
      : "Global consequences";
}
function updateIncidents(t) {
  const list = incidentTimes
    .map(([a, b], i) => ({ i, active: t >= a, done: t >= b }))
    .filter((e) => e.active);
  const key = lang + list.map((e) => e.i + ":" + e.done).join(",");
  if (key === incidentKey) return;
  incidentKey = key;
  $("incidentFeed").replaceChildren(
    ...list.map(({ i, done }) => {
      const el = document.createElement("div"),
        label = document.createElement("b"),
        status = document.createElement("span");
      el.className = "incident";
      el.dataset.done = String(done);
      label.textContent =
        "0" +
        (i + 1) +
        " · " +
        incidentName(i) +
        " → " +
        incidentDestination(i);
      status.textContent =
        (done
          ? lang === "fr"
            ? "Impact"
            : "Impact"
          : lang === "fr"
            ? "En vol"
            : "In flight") +
        " · " +
        fictionalModes[lang][i];
      el.append(label, status);
      return el;
    }),
  );
}
function clearIncidents() {
  incidentKey = "";
  $("incidentFeed").replaceChildren();
}

const EventManager = {
  reset() {
    this.last = -1;
  },
  tick(t) {
    const beats = [
      ...new Set([
        ...times,
        ...civilEvents.map((e) => e.at),
        ...incidentTimes.flat(),
        21,
        23,
        27,
        29,
        33,
        35,
        37,
        39,
        40,
        41,
        42,
      ]),
    ];
    if (t < 43 && beats.some((b) => this.last < b && t >= b))
      cue(Math.floor(t / 7));
    this.last = t;
  },
};
