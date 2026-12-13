const detailText = {
  fr: [
    "Des vies et des communautés bouleversées.",
    "Les canaux de coopération se fragmentent.",
    "Les services essentiels deviennent indisponibles.",
    "Les récoltes et les échanges sont perturbés.",
    "Les soins et les solidarités sont mis à rude épreuve.",
  ],
  en: [
    "Lives and communities are shattered.",
    "Channels of cooperation fragment.",
    "Essential services become unavailable.",
    "Harvests and trade are disrupted.",
    "Healthcare and social support come under strain.",
  ],
};
function summary() {
  $("routeSummary").textContent =
    routeLabel() +
    " / " +
    (lang === "fr" ? "Observation civile · " : "Civilian observation · ") +
    observedName();
  $("finalScore").textContent = fmt(total);
  $("details").replaceChildren(
    ...civilSystems.map((system, i) => {
      const w = system.weight;
      let p = document.createElement("div");
      p.className = "metric";
      let row = document.createElement("span"),
        a = document.createElement("b"),
        b = document.createElement("strong");
      a.textContent = system[lang];
      b.textContent = fmt(total * w);
      b.title =
        lang === "fr"
          ? "Contribution à l’indice fictif"
          : "Contribution to the fictional index";
      row.append(a, b);
      let bar = document.createElement("div"),
        fill = document.createElement("i");
      bar.className = "bar";
      fill.style.width = w * 100 + "%";
      bar.append(fill);
      let note = document.createElement("small");
      note.textContent =
        lang === "fr"
          ? "Contribution narrative à l’indice global."
          : "Narrative contribution to the global index.";
      p.append(row, bar, note);
      return p;
    }),
  );
  $("history").replaceChildren(
    ...times.map((t, i) => {
      let p = document.createElement("div");
      p.textContent =
        "T+ " + String(t).padStart(2, "0") + "s — " + tr[lang].phases[i];
      let note = document.createElement("small");
      note.className = "eventNote";
      note.textContent = narrativeText(i);
      p.append(note);
      return p;
    }),
  );
  const cascadeHeading = document.createElement("h3");
  cascadeHeading.textContent =
    lang === "fr"
      ? "Évolution des crises simultanées"
      : "Overlapping humanitarian crises";
  $("history").append(
    cascadeHeading,
    ...civilEvents.map((e) => {
      const line = document.createElement("div");
      line.textContent =
        "T+ " +
        String(e.at).padStart(2, "0") +
        "s — 0" +
        (civilEvents.indexOf(e) + 1) +
        " / " +
        e[lang];
      return line;
    }),
  );
  const focusLine = document.createElement("p");
  focusLine.textContent =
    observedName() +
    " · " +
    focusTopics[lang][$("focus").selectedIndex][focusTopic] +
    " · " +
    focusOptions[lang][$("focus").selectedIndex] +
    " — " +
    focusDescriptions[lang][$("focus").selectedIndex];
  $("history").append(focusLine);
  const refNote = document.createElement("p"),
    ref = selectedReference();
  refNote.append(
    document.createTextNode(
      (lang === "fr"
        ? "Repère documentaire (indépendant du scénario) : "
        : "Reference note (independent of scenario): ") +
        ref[lang] +
        " ",
    ),
    makeReferenceLink(ref),
  );
  $("history").append(refNote);
  const heading = document.createElement("h3");
  heading.textContent =
    lang === "fr"
      ? "Journal des tirs fictifs — scénario non prédictif"
      : "Fictional launch log — non-predictive scenario";
  $("history").append(
    heading,
    ...incidentTimes.map(([a, b], i) => {
      const line = document.createElement("div");
      line.textContent =
        "T+ " +
        a +
        "–" +
        b +
        "s · " +
        incidentName(i) +
        " → " +
        incidentDestination(i) +
        " · " +
        fictionalModes[lang][i];
      return line;
    }),
  );
  const country = document.createElement("a");
  country.href =
    "https://data.worldbank.org/country/" + observationCode.toLowerCase();
  country.target = "_blank";
  country.textContent =
    observedName() + " / " + observationCode + " · World Bank";
  $("history").append(country);
  const glossary = document.createElement("section"),
    gh = document.createElement("h3"),
    gp = document.createElement("p"),
    link = document.createElement("button");
  gh.textContent =
    lang === "fr"
      ? "Repères documentaires : matériels réels"
      : "Reference notes: real equipment";
  gp.textContent =
    lang === "fr"
      ? "Le B-52H est un bombardier américain et le Rafale est un avion de combat français. Ces exemples documentaires ne sont pas attribués aux tirs du scénario."
      : "The B-52H is a US bomber and the Rafale is a French combat aircraft. These reference examples are not assigned to scenario launches.";
  link.textContent =
    lang === "fr" ? "Ouvrir les repères documentaires" : "Open reference notes";
  link.onclick = () => {
    $("reference").showModal();
  };
  glossary.append(gh, gp, link);
  $("history").append(glossary);
}
