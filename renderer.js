let landTint = null;
const visualLabels = {
  fr: [
    "Tir et impact — animation fictive",
    "Escalade — signaux d’alerte fictifs",
    "Réseaux civils — perte de continuité",
    "Atmosphère — obscurcissement et perturbations",
    "Civilisation — extinction des signaux",
  ],
  en: [
    "Launch and impact — fictional animation",
    "Escalation — fictional warning signals",
    "Civil networks — loss of continuity",
    "Atmosphere — dimming and disruption",
    "Civilization — signals fading",
  ],
};
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const visualStarts = [0, 7, 16, 25, 34, 45];
function updatePhaseTrack(t) {
  const track = $("phaseTrack");
  if (!track.children.length) {
    for (let i = 0; i < 5; i++) {
      const node = document.createElement("i");
      node.append(document.createElement("b"));
      track.append(node);
    }
  }
  for (let i = 0; i < 5; i++)
    track.children[i].firstChild.style.width =
      100 *
        clamp01(
          (t - visualStarts[i]) / (visualStarts[i + 1] - visualStarts[i]),
        ) +
      "%";
}
// Visual layers are global narrative effects, not geographic damage estimates.
const layerColors = [
  "#ed9990",
  "#e6c18a",
  "#8dbed8",
  "#b9a89a",
  "#c5b88a",
  "#b1a3cf",
];

const linkColors = ["#ffb04e", "#ff7869", "#dfacf9", "#91edb9"];
function pin(country, color, label, side) {
  const [x, y] = country.anchor;
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillRect(x - 2, y - 2, 4, 4);
  ctx.font = "bold 19px monospace";
  ctx.textAlign = "center";
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#04111e";
  const px = Math.max(55, Math.min(945, x)),
    py = y < 38 ? y + 24 : y + side * 24;
  ctx.strokeText(label, px, py);
  ctx.fillText(label, px, py);
  ctx.restore();
}
const AnimationManager = {
  render(t, quiet) {
    if (t >= 43) {
      $("phase").textContent =
        lang === "fr" ? "SIGNAL INTERROMPU" : "SIGNAL LOST";
      return;
    }
    const links = running ? scenarioLinks : buildLinks();
    links.forEach(({ from, to, begin, end }, i) => {
      if ((!running && i !== 0) || t < begin || t > end + 4) return;
      if (i > 0) {
        if (t <= end) renderCooperation(ctx, links[i], t, quiet);
        return;
      }
      const a = countryPaths.find((p) => p.code === from),
        b = countryPaths.find((p) => p.code === to);
      if (!a) return;
      const color = linkColors[i];
      ctx.save();
      ctx.globalAlpha = clamp01((end + 4 - t) / 2);
      if (b) {
        const progress =
          quiet || !running ? 1 : clamp01((t - begin) / (end - begin));
        if (!running) {
          ctx.setLineDash([6, 6]);
          ctx.globalAlpha = 0.7;
        }
        ParticleSystem.trail(ctx, a.anchor, b.anchor, progress, color, quiet);
        ctx.setLineDash([]);
        if (running && t >= end)
          ParticleSystem.pulse(ctx, b.anchor, t - end, color, quiet);
        pin(b, color, to, 1);
      }
      pin(a, color, from, -1);
      ctx.restore();
    });
    if (running && cachedObservationAnchor) {
      const event = civilEvents.filter((e) => e.at <= t).at(-1);
      if (event && t - event.at < 2) {
        ctx.save();
        ctx.strokeStyle = layerColors[event.system];
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(
          ...cachedObservationAnchor,
          quiet ? 12 : 9 + 9 * (t - event.at),
          0,
          7,
        );
        ctx.stroke();
        ctx.restore();
      }
    }
  },
};
function visualEffects(t) {
  updatePhaseTrack(t);
  updateIncidents(t);
  const v = civilState(t),
    reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("visualLegend").textContent =
    lang === "fr"
      ? "Observation civile · signal géographique, crise fictive"
      : "Civilian observation · geographic beacon, fictional crisis";
  ctx.save();
  // Global atmosphere: progressively muted color and suspended particles.
  if (v[3] > 0) {
    ctx.fillStyle = "rgba(100,91,79," + v[3] * 0.16 + ")";
    ctx.fillRect(0, 0, 1000, 500);
    if (!reduced) {
      for (let i = 0; i < 64; i++) {
        const x = (i * 173.37 + t * (1 + (i % 3))) % 1000,
          y = (i * 91.71 + t * 0.65) % 410;
        ctx.fillStyle = "rgba(210,198,177," + v[3] * 0.24 + ")";
        ctx.fillRect(x, y, 1 + (i % 3), 1 + (i % 2));
      }
    }
  }
  const severity = v.reduce((sum, n) => sum + n, 0) / 6;
  const vignette = ctx.createRadialGradient(500, 245, 180, 500, 245, 570);
  vignette.addColorStop(0, "rgba(5,10,16,0)");
  vignette.addColorStop(1, "rgba(5,10,16," + severity * 0.48 + ")");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 1000, 500);
  AnimationManager.render(t, reduced);
  if (t >= 43) {
    ctx.fillStyle = "rgba(2,9,13," + (t - 43) * 0.35 + ")";
    ctx.fillRect(0, 0, 1000, 500);
  }
  ctx.restore();
}

function draw(now) {
  if ($("game").hidden || finished || now - lastFrame < 30) {
    requestAnimationFrame(draw);
    return;
  }
  lastFrame = now;
  let t = running ? Math.min(45, (now - start) / 1000) : finished ? 45 : 0;
  renderMap(now, t);
  advance(t);
  requestAnimationFrame(draw);
}
function renderMap(now, t) {
  ctx.fillStyle = "#081a25";
  ctx.fillRect(0, 0, 1000, 500);
  if (mapLayer) {
    ctx.drawImage(mapLayer, 0, 0);
  } else if (geo) {
    const terrain = ctx.createLinearGradient(0, 0, 0, 500);
    terrain.addColorStop(0, "#58babb");
    terrain.addColorStop(0.24, "#216170");
    terrain.addColorStop(0.5, "#265464");
    terrain.addColorStop(0.76, "#216170");
    terrain.addColorStop(1, "#a1afb1");
    ctx.fillStyle = terrain;
    ctx.strokeStyle = "#80ded9";
    ctx.lineWidth = 0.85;
    countryPaths = [];
    for (const f of geo.features) {
      const g = f.geometry;
      if (!g) continue;
      const outline = new Path2D();
      for (const poly of g.type === "Polygon"
        ? [g.coordinates]
        : g.type === "MultiPolygon"
          ? g.coordinates
          : []) {
        ctx.beginPath();
        for (const ring of poly) {
          ring.forEach((p, i) => {
            const [x, y] = project(p);
            i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
            i ? outline.lineTo(x, y) : outline.moveTo(x, y);
          });
          ctx.closePath();
          outline.closePath();
        }
        ctx.fill("evenodd");
        ctx.stroke();
      }
      const k = countryPaths.length;
      countryPaths.push({
        outline,
        anchor: project(f.properties.anchor),
        code: f.properties?.["ISO3166-1-Alpha-3"] || f.properties?.ISO_A3 || "",
        name: f.properties?.name || f.properties?.ADMIN || "",
        offset: ((k * 137.508) % 100) / 100,
      });
    }
    mapLayer = document.createElement("canvas");
    mapLayer.width = 1000;
    mapLayer.height = 500;
    mapLayer.getContext("2d").drawImage(c, 0, 0);
  }
  ctx.save();
  ctx.strokeStyle = "#92adbb22";
  ctx.lineWidth = 0.6;
  for (let i = 1; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo((i * 1000) / 12, 0);
    ctx.lineTo((i * 1000) / 12, 500);
    ctx.stroke();
  }
  for (let i = 1; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(0, (i * 500) / 6);
    ctx.lineTo(1000, (i * 500) / 6);
    ctx.stroke();
  }
  ctx.restore();
  const x =
    (matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 300
      : ((finished ? start + 45000 : now) / 90) % 1600) - 300;
  let grad = ctx.createLinearGradient(x - 300, 0, x + 300, 0);
  grad.addColorStop(0, "#0008");
  grad.addColorStop(0.5, "#0000");
  grad.addColorStop(1, "#0008");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1000, 500);
  if (mapLayer) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, 0.35 - t / 95);
    ctx.fillStyle = "#ffe2a1";
    const land = mapLayer.getContext("2d");
    if (!window.lightDots) {
      const data = land.getImageData(0, 0, 1000, 500).data;
      window.lightDots = [];
      for (let i = 0; i < 3500; i++) {
        const x = ((i * 137.51) % 1000) | 0,
          y = ((i * 83.73) % 500) | 0;
        if (data[(y * 1000 + x) * 4] > 30 && data[(y * 1000 + x) * 4 + 1] > 65)
          window.lightDots.push([x, y]);
      }
    }
    for (
      let i = 0;
      i < window.lightDots.length * (1 - Math.min(1, t / 40));
      i++
    ) {
      const [x, y] = window.lightDots[i];
      ctx.fillRect(x, y, 1.3, 1.3);
    }
    ctx.restore();
  }
  if (t >= 3) {
    ctx.save();
    const fade = civilState(t).reduce((sum, v) => sum + v, 0) / 6;
    if (!landTint) {
      landTint = document.createElement("canvas");
      landTint.width = 1000;
      landTint.height = 500;
      const tint = landTint.getContext("2d");
      tint.fillStyle = "#bc6c4c";
      for (const item of countryPaths) tint.fill(item.outline, "evenodd");
    }
    ctx.globalAlpha = fade * 0.27;
    ctx.drawImage(landTint, 0, 0);
    ctx.restore();
    const pulse =
      matchMedia("(prefers-reduced-motion: reduce)").matches || t < 3
        ? 0
        : Math.max(0, 1 - (t - 3) / 5);
    ctx.fillStyle = "rgba(255,120,90," + pulse * 0.25 + ")";
    ctx.fillRect(0, 0, 1000, 500);
    ctx.fillStyle = "rgba(125,75,60," + Math.min(0.18, t / 200) + ")";
    ctx.fillRect(0, 0, 1000, 500);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      for (let i = 0; i < 6; i++) {
        const x = ((i * 137.51 + t * 2) % 1100) - 50,
          y = (i * 83.7) % 500;
        const a = Math.min(0.18, Math.max(0, t - 12) / 100);
        const haze = ctx.createRadialGradient(
          x,
          y,
          0,
          x,
          y,
          100 + (i % 4) * 25,
        );
        haze.addColorStop(0, "rgba(155,132,108," + a + ")");
        haze.addColorStop(1, "rgba(155,132,108,0)");
        ctx.fillStyle = haze;
        ctx.fillRect(x - 180, y - 180, 360, 360);
      }
    ctx.fillStyle =
      "rgba(0,0,0," + Math.min(0.24, Math.max(0, t - 15) / 125) + ")";
    ctx.fillRect(0, 0, 1000, 500);
  }
  {
    const selected = countryPaths.find((p) => p.code === observationCode);
    if (!selected) {
      cachedObservationAnchor = null;
    }
    if (selected && t < 43 && ($("targetCountry").value || running)) {
      ctx.save();
      ctx.fillStyle = running || finished ? "#73b9d414" : "#73b9d44d";
      ctx.strokeStyle = "#a9e3ff";
      ctx.lineWidth = 2;
      ctx.fill(selected.outline, "evenodd");
      ctx.stroke(selected.outline);
      ctx.restore();
      cachedObservationAnchor = selected.anchor;
      if (running && t > 18) drawObservationMarker(selected);
    }
    const label =
      routeLabel() +
      ($("targetCountry").value
        ? "  |  " +
          (lang === "fr" ? "Observation civile : " : "Civilian observation: ") +
          observedName()
        : "");
    if ($("geoSelection").textContent !== label)
      $("geoSelection").textContent = label;
  }
  if (!running) AnimationManager.render(0, true);
  if (t > 0) {
    visualEffects(t);
    renderObservationLive(t);
    renderSystems(t);
  }
}
function advance(t) {
  if (running) {
    EventManager.tick(t);
    let next = times
      .map((s, i) => (t >= (i === 0 ? 3 : s) ? i : -1))
      .filter((i) => i >= 0);
    if (next.length !== events.length) {
      events = next;
      renderLog();
    }
    score =
      total *
      civilState(t).reduce((sum, v, i) => sum + v * civilSystems[i].weight, 0);
    if (t >= 45) score = total;
    $("score").textContent = fmt(score);
    $("progress").value = score;
    $("clock").textContent = String(Math.floor(t)).padStart(2, "0") + " / 45";
    if (osc && audio)
      osc.frequency.setTargetAtTime(
        55 + Math.sin(t * 0.8) * 9 + Math.min(t, 25),
        audio.currentTime,
        0.2,
      );
    if (gain && audio)
      gain.gain.setTargetAtTime(
        muted || t >= 43 ? 0 : 0.045 * (1 - t / 45),
        audio.currentTime,
        0.1,
      );
    if (t >= 45) {
      running = false;
      finished = true;
      renderLog();
      stopAudio();
      summary();
      $("result").hidden = false;
      $("result").scrollIntoView();
    }
  }
}
