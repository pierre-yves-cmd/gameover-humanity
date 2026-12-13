const narrative = {
  fr: [
    [
      "Les communications civiles sont interrompues.",
      "Les secours sont débordés.",
    ],
    [
      "Les négociations internationales se dégradent.",
      "La coopération transfrontalière se fragilise.",
    ],
    [
      "Des familles doivent quitter leur foyer.",
      "Les réseaux de soins et de distribution sont perturbés.",
    ],
    [
      "Les récoltes sont menacées.",
      "Les réserves alimentaires deviennent difficiles à distribuer.",
    ],
    [
      "Les communautés manquent de ressources essentielles.",
      "Les services publics peinent à répondre aux besoins.",
    ],
  ],
  en: [
    [
      "Civilian communications are disrupted.",
      "Emergency services are overwhelmed.",
    ],
    [
      "International negotiations deteriorate.",
      "Cross-border cooperation weakens.",
    ],
    [
      "Families are forced to leave their homes.",
      "Healthcare and distribution networks are disrupted.",
    ],
    [
      "Harvests are threatened.",
      "Food reserves become difficult to distribute.",
    ],
    [
      "Communities lack essential resources.",
      "Public services struggle to meet basic needs.",
    ],
  ],
};
function narrativeText(i) {
  return narrative[lang][i][(Math.floor(total * 100) + i) % 2];
} // Fictional global humanitarian indicators. No real infrastructure, targeting or vulnerability data.
const civilSystems = [
  {
    id: "care",
    fr: "Santé",
    en: "Healthcare",
    start: 3,
    duration: 28,
    weight: 0.22,
  },
  {
    id: "services",
    fr: "Services civils",
    en: "Civil services",
    start: 6,
    duration: 30,
    weight: 0.2,
  },
  {
    id: "contact",
    fr: "Communications",
    en: "Communications",
    start: 8,
    duration: 26,
    weight: 0.14,
  },
  {
    id: "climate",
    fr: "Environnement",
    en: "Environment",
    start: 15,
    duration: 28,
    weight: 0.16,
  },
  {
    id: "food",
    fr: "Alimentation",
    en: "Food security",
    start: 18,
    duration: 25,
    weight: 0.16,
  },
  {
    id: "shelter",
    fr: "Protection civile",
    en: "Civilian protection",
    start: 10,
    duration: 35,
    weight: 0.12,
  },
];
const civilEvents = [
  {
    at: 3,
    fr: "Les besoins de soins augmentent.",
    en: "Healthcare needs increase.",
  },
  {
    at: 8,
    fr: "Le maintien des services civils devient difficile.",
    en: "Maintaining civilian services becomes difficult.",
  },
  {
    at: 13,
    fr: "Des familles ont besoin d’assistance et de protection.",
    en: "Families need assistance and protection.",
  },
  {
    at: 19,
    fr: "Les difficultés humanitaires se cumulent.",
    en: "Humanitarian challenges accumulate.",
  },
  {
    at: 25,
    fr: "Les perturbations environnementales aggravent la crise alimentaire.",
    en: "Environmental disruption worsens the food crisis.",
  },
  {
    at: 31,
    fr: "Les besoins de soins, d’alimentation et d’hébergement se superposent.",
    en: "Healthcare, food and shelter needs overlap.",
  },
  {
    at: 38,
    fr: "Les capacités d’assistance sont soumises à une pression durable.",
    en: "Relief capacity faces sustained pressure.",
  },
];
civilEvents.forEach((e, i) => (e.system = [0, 1, 5, 2, 3, 4, 0][i]));
function civilState(t) {
  return civilSystems.map((x) =>
    Math.max(0, Math.min(1, (t - x.start) / x.duration)),
  );
}
let civilUiKey = "";
function renderSystems(
  t = finished
    ? 45
    : running
      ? Math.min(45, (performance.now() - start) / 1000)
      : 0,
) {
  const values = civilState(t),
    rounded = values.map((v) => Math.round(v * 100));
  const latest = civilEvents.filter((e) => e.at <= t).at(-1);
  const key = lang + "|" + rounded.join(",") + "|" + (latest?.at || 0);
  if (key === civilUiKey) return;
  civilUiKey = key;
  $("cascadeTitle").textContent =
    lang === "fr"
      ? "CRISES SIMULTANÉES · INDICES FICTIFS"
      : "SIMULTANEOUS CRISES · FICTIONAL INDICES";
  $("systems").replaceChildren(
    ...civilSystems.map((x, i) => {
      const box = document.createElement("div"),
        label = document.createElement("small"),
        status = document.createElement("strong"),
        track = document.createElement("div"),
        fill = document.createElement("i");
      box.className = "system";
      box.dataset.state = values[i] >= 0.65 ? 2 : values[i] > 0 ? 1 : 0;
      label.textContent = x[lang];
      status.textContent = rounded[i] + " %";
      track.className = "civilBar";
      fill.style.width = rounded[i] + "%";
      track.append(fill);
      box.append(label, status, track);
      return box;
    }),
  );
  $("cascadeEvent").textContent = latest
    ? "0" + (civilEvents.indexOf(latest) + 1) + " / " + latest[lang]
    : "";
}
