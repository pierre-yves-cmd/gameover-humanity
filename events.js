let scenarioLinks = [],
  incidentKey = "";
function buildLinks() {
  const from = countryCodes[$("origin").selectedIndex],
    to = $("targetCountry").value;
  return [
    { kind: "initial", from, to, begin: 0, end: 3 },
    ...cooperationPlan(from, to),
  ];
}
function countryName(code) {
  const item = observationCountries.find((c) => c.code === code);
  return item ? observationName(item) : code;
}
function routeLabel() {
  const from = countryCodes[$("origin").selectedIndex],
    to = $("targetCountry").value;
  return (
    countryName(from) +
    " → " +
    (to ? countryName(to) + " · " : "") +
    tr[lang].regions[$("target").selectedIndex]
  );
}
function updateIncidents(t) {
  const list = scenarioLinks.filter((e) => t >= e.begin);
  const key = lang + list.map((e) => e.kind + (t >= e.end)).join(",");
  if (key === incidentKey) return;
  incidentKey = key;
  const active = list.at(-1);
  const rule = rules[active?.kind];
  $("context").textContent =
    rule && t < active.end
      ? rule[lang][0] +
        " · " +
        countryName(active.focus) +
        " — " +
        rule[lang][2] +
        (rule.members
          ? lang === "fr"
            ? " Couleur = réseau, participation hypothétique."
            : " Colour = network, participation hypothetical."
          : "")
      : "";
  $("incidentFeed").replaceChildren(
    ...list.map((e) => {
      const el = document.createElement("div"),
        label = document.createElement("b"),
        status = document.createElement("span");
      el.className = "incident";
      el.dataset.done = String(t >= e.end);
      const initial = e.kind === "initial";
      label.textContent = initial
        ? countryName(e.from) + " → " + countryName(e.to)
        : rules[e.kind][lang][0];
      status.textContent = initial
        ? lang === "fr"
          ? "Événement fictif"
          : "Fictional event"
        : contextText(e);
      if (!initial && e.kind === "aid") status.textContent = rules.aid[lang][1];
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
        ...scenarioLinks.flatMap((e) => [e.begin, e.end]),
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
