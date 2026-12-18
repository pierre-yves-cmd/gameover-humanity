(() => {
  const L = (fr, en) => (lang === "fr" ? fr : en);
  const names = () =>
    L(
      [
        "Santé",
        "Services",
        "Liaisons",
        "Environnement",
        "Alimentation",
        "Protection",
      ],
      ["Health", "Services", "Comms", "Environment", "Food", "Shelter"],
    );
  const key = "gh.resilience.v1";
  let profile = { best: 0, badges: [] };
  try {
    const raw = JSON.parse(localStorage.getItem(key));
    if (
      Number.isInteger(raw?.best) &&
      raw.best >= 0 &&
      raw.best <= 10000 &&
      Array.isArray(raw.badges)
    )
      profile = raw;
  } catch {}
  let g,
    selected,
    origin,
    frame,
    paused,
    feedbackUntil,
    previous,
    earned,
    stored = true;
  const map = $("network").getContext("2d");
  const anchors = [
    [185, 163],
    [311, 310],
    [490, 130],
    [540, 250],
    [741, 160],
    [867, 320],
  ];
  const tiles = anchors.map((_, i) => {
    const btn = document.createElement("button");
    btn.innerHTML = "<span></span><strong></strong><i></i>";
    btn.onclick = () => {
      selected = i;
      note([440]);
      paint();
    };
    $("tiles").append(btn);
    return btn;
  });
  $("network").onclick = (event) => {
    const r = map.canvas.getBoundingClientRect();
    const scale = Math.min(r.width / 1000, r.height / 500);
    const x = (event.clientX - r.left - r.width / 2) / scale + 500;
    const y = (event.clientY - r.top - r.height / 2) / scale + 250;
    const id = anchors.findIndex(([u, v]) => Math.hypot(u - x, v - y) < 64);
    if (id >= 0) tiles[id].click();
  };
  function note(tones) {
    if (!audio || !master || muted) return;
    tones.forEach((f, i) => {
      const voice = audio.createOscillator(),
        level = audio.createGain(),
        t = audio.currentTime + i * 0.09;
      voice.frequency.value = f;
      level.gain.setValueAtTime(0, t);
      level.gain.linearRampToValueAtTime(0.08, t + 0.009);
      level.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      voice.connect(level).connect(master);
      voice.start(t);
      voice.stop(t + 0.3);
    });
  }
  $("volume").oninput = () => {
    if (master) master.gain.value = muted ? 0 : $("volume").value / 100;
  };
  const achievements = () =>
    L(
      [
        "4 services actifs",
        "9 chocs contenus",
        "6 services actifs",
        "6 000 points",
      ],
      ["4 online", "9 shocks contained", "6 online", "6,000 points"],
    );
  const today = () => Math.floor(Date.now() / 86400000);
  function labels() {
    $("daily").hidden = !profile.badges.includes(0);
    $("daily").textContent =
      L("Défi du jour", "Daily challenge") +
      " · " +
      (profile.day === today() ? profile.daily : 0);
    $("arcStart").textContent = L(
      "▶ Jouer · Résilience",
      "▶ Play · Resilience",
    );
    $("best").textContent =
      L("Record ", "Best ") +
      profile.best +
      L("  /  Succès ", "  /  Badges ") +
      profile.badges.length +
      "/4";
    $("mission").textContent = L("Objectif ≥ 4/6", "Goal ≥ 4/6");
    $("pause").textContent = L("Ⅱ Pause", "Ⅱ Pause");
    $("repair").innerHTML = L(
      "Réparer · 20<small>+25 au choix</small>",
      "Repair · 20<small>+25 selected</small>",
    );
    $("shield").innerHTML = L(
      "Protéger · 30<small>Bloque 6 s</small>",
      "Shield · 30<small>Block for 6s</small>",
    );
    $("fresh").textContent = L("Nouveau défi", "New challenge");
    $("exitArc").textContent = L("Accueil", "Home");
    if (g && $("report").open) report();
    else if (g) paint();
  }
  $("lang").addEventListener("click", labels);
  labels();
  let challenge;
  $("daily").onclick = () =>
    startRun(Math.imul(today(), 2654435761) >>> 0, today());
  function startRun(seed, day) {
    challenge = day;
    cancelAnimationFrame(frame);
    $("report").close();
    $("intro").hidden = true;
    $("arc").hidden = false;
    if (!mapLayer) renderMap(0, 0);
    g = resilience(seed);
    selected = g.queue[0].id;
    paused = false;
    feedbackUntil = 0;
    stopAudio();
    sound();
    note([330, 495, 660]);
    $("pause").focus({ preventScroll: true });
    window.scrollTo(0, 0);
    origin = performance.now();
    paint();
    frame = requestAnimationFrame(loop);
  }
  const fresh = () => startRun(crypto.getRandomValues(new Uint32Array(1))[0]);
  $("arcStart").onclick = $("fresh").onclick = fresh;
  function notify(message) {
    $("receipt").textContent = message;
    feedbackUntil = g.tick + 15;
  }
  function sync() {
    const due = Math.min(450, Math.floor((performance.now() - origin) / 100));
    if (g.tick >= due) return;
    const count = g.saved + g.queue.length;
    const before = g.log.length;
    while (g.tick < due) g.step();
    if (g.tick === 450) {
      finish();
      return;
    }
    if (g.log.length !== before) {
      const last = g.log.at(-1);
      notify(
        names()[last.id] +
          (last.safe
            ? L(" · Contenu", " · Contained")
            : L(" · Cascade", " · Cascade")),
      );
      note(last.safe ? [440, 660] : [245, 147]);
    } else if (g.tick % 50 === 30) note([320, 320]);
    if (osc)
      osc.frequency.setTargetAtTime(
        54 + g.tick * 0.055 + (9 - count) * 3,
        audio.currentTime,
        0.12,
      );
    paint();
  }
  function loop() {
    if (!g || paused || g.tick === 450) return;
    sync();
    if (!paused && g.tick < 450) frame = requestAnimationFrame(loop);
  }
  for (const type of ["repair", "shield", "aid"]) {
    $(type).onclick = () => {
      if (!g || paused) return;
      sync();
      if (!g.act(type, selected)) return;
      const ids = g.actions.at(-1).ids;
      notify(
        (type === "aid" ? L("3 services", "3 services") : names()[selected]) +
          (type === "shield" ? " ◈" : type === "aid" ? " +18" : " +25"),
      );
      note(type === "shield" ? [392, 587] : [330, 494, 659]);
      paint();
    };
  }
  function color(i) {
    return g.shields[i] > g.tick
      ? "#93b7ff"
      : g.health[i] < 30
        ? "#ff8768"
        : "#80ebda";
  }
  function drawNetwork(e) {
    const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
    map.drawImage(mapLayer, 0, 0);
    map.fillStyle = "#03132077";
    map.fillRect(0, 0, 1000, 500);
    map.strokeStyle = "#74cee320";
    map.lineWidth = 1;
    for (let x = 0; x < 1000; x += 50) {
      map.strokeRect(x, 0, 50, 500);
      if (x < 500) map.strokeRect(0, x, 1000, 50);
    }
    anchors.forEach(([x, y], i) => {
      const [u, v] = anchors[(i + 1) % 6];
      map.strokeStyle = color(i) + "77";
      map.lineWidth = 2;
      map.beginPath();
      map.moveTo(x, y);
      map.quadraticCurveTo((x + u) / 2, Math.min(y, v) - 65, u, v);
      map.stroke();
    });
    const [sx, sy] = anchors[e.id],
      [tx, ty] = anchors[e.target];
    map.save();
    map.strokeStyle = g.shields[e.id] >= e.at ? "#83ece0" : "#ffa47a";
    map.lineWidth = 4;
    map.setLineDash([12, 10]);
    map.lineDashOffset = quiet ? 0 : -g.tick * 2;
    map.beginPath();
    map.moveTo(sx, sy);
    map.lineTo(tx, ty);
    map.stroke();
    map.restore();
    anchors.forEach(([x, y], i) => {
      const ink = color(i);
      if (i === e.id) {
        map.strokeStyle = "#ff9267";
        map.lineWidth = 4;
        map.beginPath();
        map.arc(x, y, quiet ? 30 : 24 + (g.tick % 10), 0, 7);
        map.stroke();
      }
      map.fillStyle = ink;
      map.beginPath();
      map.arc(x, y, 6 + g.health[i] / 14, 0, 7);
      map.fill();
      if (selected === i) {
        map.strokeStyle = "white";
        map.lineWidth = 3;
        map.strokeRect(x - 18, y - 18, 36, 36);
      }
      map.font = "bold 22px monospace";
      map.textAlign = "center";
      map.lineWidth = 6;
      map.strokeStyle = "#04111e";
      map.strokeText(names()[i], x, y + 56);
      map.fillText(names()[i], x, y + 56);
    });
  }
  function paint() {
    const e = g.queue[0];
    if (!e) return;
    const n = names();
    $("remaining").textContent =
      "00:" + String(Math.ceil((450 - g.tick) / 10)).padStart(2, "0");
    $("points").textContent = g.parts().reduce((a, b) => a + b) + " pts";
    $("field").dataset.sector = "GH / " + g.seed.toString(16).toUpperCase();
    $("field").dataset.count = active() + L(" / 6 ACTIFS", " / 6 ONLINE");
    $("alert").dataset.safe = g.shields[e.id] >= e.at;
    const warning =
      n[e.id] +
      " −" +
      e.hit +
      (g.shields[e.id] >= e.at
        ? L(" · Protégé", " · Shielded")
        : L(" · Sous 30 → ", " · Below 30 → ") + n[e.target] + " −18");
    if ($("warning").textContent !== warning)
      $("warning").textContent = warning;
    $("eta").textContent = ((e.at - g.tick) / 10).toFixed(1) + " s";
    tiles.forEach((btn, i) => {
      btn.setAttribute("aria-pressed", i === selected);
      btn.classList.toggle("incoming", e.id === i);
      btn.firstChild.textContent = (e.id === i ? "⚠ " : "") + n[i];
      btn.children[1].textContent =
        (g.shields[i] > g.tick
          ? "◈" + Math.ceil((g.shields[i] - g.tick) / 10) + "s "
          : "") +
        Math.ceil(g.health[i]) +
        "%";
      btn.style.setProperty("--ink", color(i));
      btn.lastChild.style.width = g.health[i] + "%";
    });
    $("power").textContent =
      L("Énergie ", "Energy ") + Math.floor(g.energy / 10);
    $("charge").value = g.energy;
    if (g.tick >= feedbackUntil) {
      const message =
        g.tick < 45
          ? L(
              "Choisissez un service puis une action",
              "Pick a service, then an action",
            )
          : L("Cible · ", "Target · ") + n[selected];
      if ($("receipt").textContent !== message)
        $("receipt").textContent = message;
    }
    const aid = g.aidUsed
      ? L("Envoyée", "Sent")
      : g.tick < 180
        ? L("Dans ", "In ") + Math.ceil((180 - g.tick) / 10) + " s"
        : g.tick >= 360
          ? L("Terminée", "Closed")
          : L("+18 aux 3 faibles · ", "+18 lowest 3 · ") +
            Math.ceil((360 - g.tick) / 10) +
            " s";
    if ($("aid").dataset.label !== aid) {
      $("aid").dataset.label = aid;
      $("aid").innerHTML =
        L("Aide · 45", "Aid · 45") + "<small>" + aid + "</small>";
    }
    for (const type of ["repair", "shield", "aid"])
      $(type).disabled = !g.can(type, selected);
    drawNetwork(e);
  }
  function score() {
    return g.parts().reduce((a, b) => a + b);
  }
  function active() {
    return g.health.filter((h) => h > 0).length;
  }
  function finish() {
    $("remaining").textContent = "00:00";
    $("points").textContent = score() + " pts";
    if (challenge !== undefined) {
      profile.daily = Math.max(
        profile.day === challenge ? profile.daily : 0,
        score(),
      );
      profile.day = challenge;
    }
    previous = profile.best;
    profile.best = Math.max(previous, score());
    earned = [
      active() >= 4,
      g.saved === 9,
      active() === 6,
      score() >= 6000,
    ].flatMap((ok, i) => (ok && !profile.badges.includes(i) ? [i] : []));
    profile.badges.push(...earned);
    try {
      localStorage.setItem(key, JSON.stringify(profile));
    } catch {
      stored = false;
    }
    labels();
    note(active() >= 4 ? [330, 494, 660, 988] : [330, 247, 165]);
    if (gain) gain.gain.setTargetAtTime(0, audio.currentTime, 0.08);
    report();
  }
  function report() {
    const win = active() >= 4;
    $("case").textContent = "GH / " + g.seed.toString(16).toUpperCase();
    $("verdict").textContent = paused
      ? L("Simulation suspendue", "Simulation paused")
      : win
        ? L("Mission réussie", "Mission complete")
        : L("Mission échouée", "Mission failed");
    $("again").textContent = paused
      ? L("Reprendre", "Resume")
      : L("↻ Rejouer ce scénario", "↻ Retry this scenario");
    $("outcome").innerHTML = paused
      ? L(
          "Sélectionnez un service puis réparez-le ou protégez-le avant le choc. Sous 30 après impact, un autre service perd 18. Gardez 4 services actifs à la fin.",
          "Pick a service and repair or shield it before impact. Below 30 after impact, another service loses 18. Finish with 4 online.",
        )
      : '<div id="totalPoints">' +
        score() +
        "</div>" +
        (score() > previous
          ? L("Nouveau record", "New best")
          : L("Record ", "Best ") + profile.best) +
        " · " +
        active() +
        L("/6 actifs", "/6 online") +
        " · " +
        g.saved +
        L("/9 contenus", "/9 contained");
    const miss = g.log.find((e) => !e.safe);
    $("review").innerHTML = paused
      ? ""
      : L(
          ["Moyenne", "Fin", "Prévention", "Actifs"],
          ["Average", "Final", "Prevention", "Online"],
        )
          .map((label, i) => label + " " + g.parts()[i])
          .join(" · ") +
        "<br>" +
        (miss
          ? miss.at / 10 +
            " s · " +
            names()[miss.id] +
            " → " +
            names()[miss.target] +
            L(" · Protégez avant le choc", " · Shield before impact")
          : L("Aucune cascade", "No cascades")) +
        "<br>" +
        achievements()
          .map(
            (a, i) =>
              (earned.includes(i)
                ? "★ "
                : profile.badges.includes(i)
                  ? "✓ "
                  : "○ ") + a,
          )
          .join(" · ") +
        (stored
          ? ""
          : L("<br>Record en mémoire uniquement", "<br>Session record only"));
    if (!paused && earned.includes(0))
      $("review").append(
        document.createElement("br"),
        L(
          "Défi quotidien débloqué à l’accueil",
          "Daily challenge unlocked on home screen",
        ),
      );
    if (challenge !== undefined)
      $("case").textContent += L(" · Défi du jour", " · Daily challenge");
    if (!$("report").open) $("report").showModal();
    $("again").focus();
  }
  function pause() {
    if (!g || g.tick === 450 || paused) return;
    sync();
    if (g.tick === 450) return;
    paused = true;
    cancelAnimationFrame(frame);
    audio?.suspend();
    report();
  }
  $("pause").onclick = pause;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  $("report").oncancel = (e) => e.preventDefault();
  $("again").onclick = () => {
    if (!paused) return startRun(g.seed, challenge);
    paused = false;
    $("report").close();
    audio?.resume();
    origin = performance.now() - 100 * g.tick;
    frame = requestAnimationFrame(loop);
    $("pause").focus();
  };
  $("exitArc").onclick = () => {
    cancelAnimationFrame(frame);
    g = null;
    stopAudio();
    $("report").close();
    $("arc").hidden = true;
    $("intro").hidden = false;
    $("arcStart").focus();
  };
})();
