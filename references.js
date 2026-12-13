const humanitarianReferences = [
  {
    title: "CICR / ICRC",
    fr: "Les effets humanitaires des armes nucléaires peuvent se prolonger bien au-delà de l’explosion et affecter la santé, le climat et les sociétés.",
    en: "The humanitarian effects of nuclear weapons can extend far beyond the explosion, affecting health, climate and societies.",
    url: "https://www.icrc.org/en/document/humanitarian-impacts-and-risks-use-nuclear-weapons",
    source: "ICRC",
  },
  {
    title: "OMS / WHO",
    fr: "La continuité des soins essentiels et le soutien aux patients sont au cœur de la résilience sanitaire lors des urgences.",
    en: "Continuity of essential care and patient support are central to health resilience in emergencies.",
    url: "https://www.who.int/teams/primary-health-care/health-systems-resilience/essential-services-during-emergencies",
    source: "WHO",
  },
  {
    title: "Services essentiels / Essential services",
    fr: "La protection des services civils contribue à préserver la dignité et les conditions de vie des populations en période de crise.",
    en: "Protecting civilian services helps preserve dignity and living conditions during crises.",
    url: "https://www.icrc.org/en/law-and-policy/nuclear-weapons",
    source: "ICRC",
  },
  {
    title: "UIT / ITU",
    fr: "Les télécommunications d’urgence soutiennent la diffusion des alertes, l’information du public et les secours.",
    en: "Emergency telecommunications support warnings, public information and relief efforts.",
    url: "https://www.itu.int/itu-d/sites/emergency-telecommunications/fr/",
    source: "ITU",
  },
  {
    title: "PAM / WFP",
    fr: "Les conflits aggravent l’insécurité alimentaire et rendent l’accès à une alimentation suffisante plus difficile.",
    en: "Conflict worsens food insecurity and makes adequate food harder to access.",
    url: "https://www.wfp.org/conflict-and-hunger",
    source: "WFP",
  },
  {
    title: "Protection humanitaire / Humanitarian protection",
    fr: "Les crises imposent de protéger les personnes et de préserver leur accès à l’assistance, notamment lorsqu’elles doivent quitter leur foyer.",
    en: "Crises require protecting people and preserving access to assistance, including when people must leave their homes.",
    url: "https://www.icrc.org/en/law-and-policy/nuclear-weapons",
    source: "ICRC",
  },
];
function selectedReference() {
  return humanitarianReferences[Math.max(0, $("focus").selectedIndex)];
}
function makeReferenceLink(item) {
  const a = document.createElement("a");
  a.href = item.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent =
    item.source + " — " + (lang === "fr" ? "Lire la source" : "Read source");
  return a;
}
humanitarianReferences.push(
  {
    title: "UNEP / PNUE",
    fr: "Les conflits peuvent contaminer les sols et les ressources en eau.",
    en: "Conflict can contaminate soil and water resources.",
    source: "UNEP",
    url: "https://www.unep.org/topics/disasters-and-conflicts",
  },
  {
    title: "Eau / Water",
    fr: "Une eau sûre et des services d’assainissement limitent la propagation des maladies.",
    en: "Safe water and sanitation limit the spread of disease.",
    source: "WHO",
    url: "https://www.who.int/news-room/fact-sheets/detail/drinking-water",
  },
);
const referenceEntries = [
  {
    title: "1968 / TNP · NPT",
    fr: "Ouvert à la signature en 1968, le traité de non-prolifération entre en vigueur en 1970, pendant la guerre froide.",
    en: "Opened for signature in 1968, the Non-Proliferation Treaty entered into force in 1970 during the Cold War.",
    source: "UNODA",
    url: "https://disarmament.unoda.org/wmd/nuclear/npt/",
  },
  {
    title: "Droit humanitaire / Humanitarian law",
    fr: "Le droit humanitaire impose la protection des civils en temps de guerre.",
    en: "Humanitarian law requires the protection of civilians in war.",
    source: "ICRC",
    url: "https://ihl-databases.icrc.org/",
  },

  {
    title: "B-52H Stratofortress",
    fr: "Bombardier américain. Exemple documentaire de la terminologie aéronautique militaire.",
    en: "US bomber. A documentary example of military aviation terminology.",
    url: "https://www.afgsc.af.mil/About/Fact-Sheets/Article/630716/b-52-stratofortress/",
    source: "US Air Force",
  },
  {
    title: "Dassault Rafale",
    fr: "Avion de combat de conception française. Exemple de la distinction entre avion de combat et bombardier.",
    en: "French-designed combat aircraft. An example of the distinction between fighter aircraft and bombers.",
    url: "https://www.dassault-aviation.com/fr/defense/rafale/introduction/",
    source: "Dassault Aviation",
  },
  {
    title: "SNLE / SSBN",
    fr: "Sous-marin nucléaire lanceur d’engins : terme français correspondant à SSBN. Ne désigne pas une position ou un navire en opération.",
    en: "Ballistic missile submarine: the English abbreviation SSBN. This does not identify a vessel or its operational location.",
    url: "https://www.sipri.org/research/armament-and-disarmament/nuclear-disarmament-arms-control-and-non-proliferation",
    source: "SIPRI",
  },
  {
    title: "M49 / ONU",
    fr: "Classification statistique des régions géographiques, indépendante des alliances militaires.",
    en: "Statistical classification of geographic regions, independent of military alliances.",
    url: "https://unstats.un.org/unsd/methodology/m49/",
    source: "UN Statistics Division",
  },
];
function renderReference() {
  const french = lang === "fr";
  $("referenceOpen").textContent = french
    ? "Repères documentaires"
    : "Reference notes";
  $("referenceTitle").textContent = french
    ? "Comprendre la terminologie"
    : "Understanding terminology";
  $("referenceIntro").textContent = french
    ? "Informations publiques à vocation documentaire, distinctes des tirs fictifs du jeu."
    : "Public reference information, separate from fictional launches.";
  $("referenceClose").textContent = french ? "Fermer" : "Close";
  $("referenceCards").replaceChildren(
    ...[...humanitarianReferences, ...referenceEntries].map((item) => {
      const el = document.createElement("article"),
        h = document.createElement("h3"),
        p = document.createElement("p"),
        a = document.createElement("a");
      h.textContent = item.title;
      p.textContent = item[lang];
      a.href = item.url;
      a.textContent = item.source;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      el.append(h, p, a);
      return el;
    }),
  );
}
