// Treaty scope is distinct from the fictional choice to request talks or aid.
const nato =
  "ALB BEL BGR CAN HRV CZE DNK EST FIN FRA DEU GRC HUN ISL ITA LVA LTU LUX MNE NLD MKD NOR POL PRT ROU SVK SVN ESP SWE TUR GBR USA".split(
    " ",
  );
const eu =
  "AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE".split(
    " ",
  );
const civilPartners = eu.concat(
  "ALB BIH ISL MDA MNE MKD NOR SRB TUR UKR".split(" "),
);
// Conservative coverage: do not infer active participation from formal status alone.
const csto = "BLR KAZ KGZ RUS TJK".split(" ");
const rules = {
  nato: {
    members: nato,
    fr: [
      "OTAN · art. 4",
      "Consultation des alliés",
      "Le pays touché, membre de l’OTAN, estime sa sécurité menacée et demande une consultation. L’article 4 prévoit des échanges entre alliés. Il ne prescrit aucune riposte.",
    ],
    en: [
      "NATO · Art. 4",
      "Allied consultations",
      "The affected NATO member considers its security threatened and requests consultation. Article 4 provides for talks among allies and prescribes no retaliation.",
    ],
    sources: [
      "https://www.nato.int/cps/en/natohq/official_texts_17120.htm",
      "https://www.nato.int/cps/en/natohq/topics_52044.htm",
    ],
  },
  csto: {
    members: csto,
    fr: [
      "OTSC · art. 2",
      "Consultation conjointe",
      "Une menace pour la sécurité d’un État membre conduit ici à des consultations pour coordonner les positions. Le scénario ne déduit aucune action militaire de cet engagement.",
    ],
    en: [
      "CSTO · Art. 2",
      "Joint consultation",
      "A threat to a member’s security prompts talks to coordinate positions. The scenario infers no military action from this commitment.",
    ],
    sources: [
      "https://en.odkb-csto.org/documents/documents/dogovor_o_kollektivnoy_bezopasnosti/",
      "https://en.odkb-csto.org/countries/",
    ],
  },
  japan: {
    members: ["JPN", "USA"],
    fr: [
      "Japon–États-Unis · art. IV",
      "Consultation bilatérale",
      "Le Japon demande une consultation aux États-Unis. Le traité de 1960 prévoit cette démarche à la demande de l’une des parties lorsque la sécurité du Japon est menacée.",
    ],
    en: [
      "Japan–US · Art. IV",
      "Bilateral consultation",
      "Japan requests talks with the US. The 1960 treaty provides for consultation at either party’s request when Japan’s security is threatened.",
    ],
    sources: ["https://www.mofa.go.jp/region/n-america/us/q&a/ref/1.html"],
  },
  talks: {
    fr: [
      "ONU · art. 33",
      "Recherche de médiation",
      "Dans ce scénario, les parties cherchent une médiation. La Charte demande aux parties à un différend menaçant la paix de rechercher une solution pacifique. La médiation est une option.",
    ],
    en: [
      "UN · Art. 33",
      "Seeking mediation",
      "The parties seek mediation in this story. The Charter requires parties to a dispute endangering peace to seek a peaceful solution. Mediation is one option.",
    ],
    sources: ["https://legal.un.org/repertory/art33.shtml"],
  },
  inquiry: {
    fr: [
      "ONU · art. 34",
      "Examen de la crise",
      "Le Conseil de sécurité choisit ici d’examiner la crise. La Charte lui permet d’enquêter sur une situation risquant de provoquer des tensions internationales.",
    ],
    en: [
      "UN · Art. 34",
      "Crisis review",
      "The Security Council chooses to review the crisis. The Charter allows it to investigate a situation that might lead to international friction.",
    ],
    sources: ["https://legal.un.org/repertory/art34.shtml"],
  },
  aid: {
    members: civilPartners,
    fr: [
      "UE · protection civile",
      "Demande d’aide civile",
      "Le pays touché sollicite le mécanisme européen de protection civile. Tout pays sinistré peut le faire. Le centre européen coordonne les offres volontaires, sans garantie de livraison.",
    ],
    en: [
      "EU · civil protection",
      "Civil assistance request",
      "The affected country requests help through the EU Civil Protection Mechanism. Any disaster-stricken country can ask. The European centre coordinates voluntary offers without guaranteeing delivery.",
    ],
    sources: [
      "https://civil-protection-humanitarian-aid.ec.europa.eu/what/civil-protection/eu-civil-protection-mechanism_en",
      "https://european-union.europa.eu/principles-countries-history/eu-countries_en",
    ],
  },
};
function cooperationPlan(from, to) {
  const forum = nato.includes(to)
    ? "nato"
    : csto.includes(to)
      ? "csto"
      : to === "JPN" && from !== "USA"
        ? "japan"
        : "talks";
  return [forum, "inquiry", "aid"].map((kind, i) => ({
    kind,
    begin: [7, 15, 24][i],
    end: [13, 21, 31][i],
    focus: to,
    origin: from,
  }));
}
function contextText(e) {
  const rule = rules[e.kind];
  if (e.kind === "aid")
    return eu.includes(e.focus)
      ? lang === "fr"
        ? "État membre de l’UE"
        : "EU member"
      : civilPartners.includes(e.focus)
        ? lang === "fr"
          ? "État participant"
          : "Participating state"
        : lang === "fr"
          ? "Demande extérieure"
          : "External request";
  return rule[lang][1];
}
function renderCooperation(ctx, e, t, quiet) {
  const rule = rules[e.kind],
    color = e.kind === "aid" ? "#83ece0" : "#b3baff";
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  const wave = quiet ? 0.5 : ((t - e.begin) % 2) / 2;
  for (const p of countryPaths) {
    if (rule.members?.includes(p.code)) {
      ctx.globalAlpha = 0.16;
      ctx.fill(p.outline, "evenodd");
      ctx.globalAlpha = 0.65;
      ctx.stroke(p.outline);
    }
    if (p.code === e.focus || (e.kind === "talks" && p.code === e.origin)) {
      ctx.globalAlpha = 1 - wave * 0.65;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(...p.anchor, 10 + wave * 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1;
    }
  }
  ctx.restore();
}
