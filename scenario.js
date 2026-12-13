let observationCountries = [],
  observationCode = "";
function featureCode(f) {
  return f.properties?.["ISO3166-1-Alpha-3"] || f.properties?.ISO_A3 || "";
}
function featureName(f) {
  return f.properties?.name || f.properties?.ADMIN || "";
}
const names = {
  fr: new Intl.DisplayNames(["fr"], { type: "region" }),
  en: new Intl.DisplayNames(["en"], { type: "region" }),
};
function observationName(item) {
  try {
    return item.iso2 ? names[lang].of(item.iso2) : item.name;
  } catch {
    return item.name;
  }
}
function normalizeName(x) {
  return x
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
function prepareObservationCountries() {
  const unique = new Map();
  for (const f of geo.features) {
    const code = featureCode(f),
      name = featureName(f),
      iso2 = f.properties?.["ISO3166-1-Alpha-2"] || f.properties?.ISO_A2 || "";
    if (!name || !code || code === "-99" || code === "ATA") continue;
    unique.set(code, {
      code,
      name,
      region: f.properties.region,
      iso2: /^[A-Z]{2}$/.test(iso2) ? iso2 : "",
    });
  }
  observationCountries = [...unique.values()];
  if (!unique.has(observationCode))
    observationCode = unique.has("FRA")
      ? "FRA"
      : observationCountries[0]?.code || "";
  renderObservation();
}
function renderObservation() {
  const search = $("observeSearch"),
    select = $("observeCountry");
  $("observeLabel").textContent =
    lang === "fr"
      ? "Pays observé (conséquences civiles)"
      : "Country observed (civilian consequences)";
  search.placeholder =
    lang === "fr" ? "Rechercher un pays" : "Search for a country";
  search.setAttribute("aria-label", search.placeholder);
  const query = normalizeName(search.value.trim());
  const list = observationCountries
    .filter(
      (x) =>
        (!$("region").value || x.region === $("region").value) &&
        normalizeName(
          observationName(x) + " " + x.name + " " + x.code,
        ).includes(query),
    )
    .sort((a, b) => observationName(a).localeCompare(observationName(b), lang));
  select.replaceChildren(
    ...list.map((x) => new Option(observationName(x), x.code)),
  );
  if (!list.some((x) => x.code === observationCode))
    observationCode = list[0]?.code || "";
  select.value = observationCode;
  updateLaunch();
  if (!list.length)
    select.add(new Option(lang === "fr" ? "Aucun résultat" : "No results", ""));
  select.disabled = !list.length || running || finished;
}
function observedName() {
  const item = observationCountries.find((x) => x.code === observationCode);
  return item ? observationName(item) : "—";
}
const focusOptions = {
  fr: [
    "Conséquences humaines",
    "Accès aux soins",
    "Continuité électrique",
    "Communications civiles",
    "Sécurité alimentaire",
    "Déplacements de population",
  ],
  en: [
    "Human consequences",
    "Access to healthcare",
    "Electricity continuity",
    "Civil communications",
    "Food security",
    "Population displacement",
  ],
};
const focusDescriptions = {
  fr: [
    "Vies et communautés bouleversées",
    "Pression sur les services de santé",
    "Perturbation des services électriques",
    "Difficultés à maintenir les contacts",
    "Ruptures des chaînes alimentaires",
    "Personnes contraintes de quitter leur foyer",
  ],
  en: [
    "Lives and communities disrupted",
    "Pressure on health services",
    "Disruption of electricity services",
    "Difficulty maintaining contact",
    "Disruption of food supply chains",
    "People forced to leave their homes",
  ],
};
const focusTopics = {
  fr: [
    ["Protection des personnes", "Solidarité communautaire"],
    ["Continuité des soins", "Soutien psychosocial"],
    ["Services publics essentiels", "Accès quotidien à l’électricité"],
    ["Contact avec les proches", "Information de la population"],
    ["Accès à l’alimentation", "Soutien aux familles"],
    ["Accueil et hébergement", "Protection des personnes déplacées"],
  ],
  en: [
    ["Protection of people", "Community solidarity"],
    ["Continuity of care", "Psychosocial support"],
    ["Essential public services", "Everyday electricity access"],
    ["Contact with loved ones", "Public information"],
    ["Access to food", "Support for families"],
    ["Shelter and reception", "Protection of displaced people"],
  ],
};
for (const l of ["fr", "en"]) {
  const french = l === "fr";
  focusOptions[l].push(
    ...(french
      ? ["Environnement", "Services publics"]
      : ["Environment", "Public services"]),
  );
  focusDescriptions[l].push(
    ...(french
      ? [
          "Dégradation des écosystèmes",
          "Interruption des services de proximité",
        ]
      : ["Damage to ecosystems", "Local services interrupted"]),
  );
  focusTopics[l].push(
    ...(french
      ? [
          ["Qualité de l’eau", "Écosystèmes"],
          ["Assainissement", "Eau potable"],
        ]
      : [
          ["Water quality", "Ecosystems"],
          ["Sanitation", "Drinking water"],
        ]),
  );
}
function renderRegions() {
  const el = $("region"),
    old = el.value;
  $("regionLabel").textContent =
    lang === "fr" ? "Zone d’observation" : "Observation area";
  el.replaceChildren(
    new Option(lang === "fr" ? "Monde entier" : "Worldwide", ""),
    ...tr.en.regions.map((r, i) => new Option(tr[lang].regions[i], r)),
  );
  el.value = old;
}
let focusTopic = 0;
function renderFocus() {
  const el = $("focus"),
    old = el.selectedIndex;
  $("focusLabel").textContent =
    lang === "fr" ? "Conséquence à observer" : "Consequence to observe";
  el.replaceChildren(...focusOptions[lang].map((x, i) => new Option(x, i)));
  el.selectedIndex = Math.max(0, old);
  $("setupTitle").textContent =
    lang === "fr" ? "01 / Scénario fictif" : "01 / Fictional scenario";
  $("observeTitle").textContent =
    lang === "fr"
      ? "02 / Observation humanitaire"
      : "02 / Humanitarian observation";
  renderTopics();
}
function renderTopics() {
  const el = $("topic");
  const i = Math.max(0, $("focus").selectedIndex);
  el.replaceChildren(...focusTopics[lang][i].map((x, j) => new Option(x, j)));
  el.selectedIndex = focusTopic;
  $("topicLabel").textContent =
    lang === "fr" ? "Thème documentaire" : "Reference topic";
  $("focusPreview").textContent =
    observedName() +
    " — " +
    focusDescriptions[lang][i] +
    ". " +
    (lang === "fr"
      ? "Observation narrative, sans données locales de vulnérabilité."
      : "Narrative observation, no local vulnerability data.");
  const item = selectedReference(),
    box = $("focusReference");
  box.replaceChildren(
    document.createTextNode(item[lang] + " "),
    makeReferenceLink(item),
  );
}
let lastObservation = "";
function renderObservationLive(t) {
  const phase = t < 3 ? 0 : t < 16 ? 1 : t < 34 ? 2 : 3;
  const i = Math.max(0, $("focus").selectedIndex);
  const key = [lang, phase, i, observationCode, focusTopic].join("|");
  if (lastObservation === key) return;
  lastObservation = key;
  const levels =
    lang === "fr"
      ? [
          "Observation en cours",
          "Premières perturbations fictives",
          "Crise humanitaire fictive",
          "Bilan de la crise fictive",
        ]
      : [
          "Monitoring",
          "Initial fictional disruption",
          "Fictional humanitarian crisis",
          "Fictional crisis overview",
        ];
  $("observationLive").textContent =
    observedName() +
    " · " +
    focusTopics[lang][i][focusTopic] +
    " — " +
    levels[phase];
}

function renderDestinations() {
  const select = $("targetCountry"),
    old = select.value;
  const region = tr.en.regions[$("target").selectedIndex];
  const choices = observationCountries
    .filter(
      (item) =>
        item.region === region &&
        item.code !== countryCodes[$("origin").selectedIndex],
    )
    .sort((a, b) => observationName(a).localeCompare(observationName(b), lang));
  select.replaceChildren(
    new Option(lang === "fr" ? "Choisir un pays…" : "Choose country…", ""),
    ...choices.map((item) => new Option(observationName(item), item.code)),
  );
  if (choices.some((item) => item.code === old)) select.value = old;
  updateLaunch();
}
function updateLaunch() {
  $("launch").disabled =
    running || finished || !observationCode || !$("targetCountry").value;
}
function followDestination() {
  if (!$("targetCountry").value) return updateLaunch();
  observationCode = $("targetCountry").value;
  $("region").value = tr.en.regions[$("target").selectedIndex];
  $("observeSearch").value = "";
  renderObservation();
  renderTopics();
}
