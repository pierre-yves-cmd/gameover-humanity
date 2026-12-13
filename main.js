$("fullscreen").hidden = !document.documentElement.requestFullscreen;
$("fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {}
};
document.addEventListener("fullscreenchange", () => {
  $("fullscreen").setAttribute(
    "aria-pressed",
    String(!!document.fullscreenElement),
  );
});
$("target").onchange = $("origin").onchange = renderDestinations;
$("targetCountry").onchange = followDestination;
$("focus").onchange = () => {
  focusTopic = 0;
  renderTopics();
};
$("topic").onchange = () => {
  focusTopic = $("topic").selectedIndex;
  renderTopics();
};
$("observeSearch").oninput = () => {
  renderObservation();
  renderTopics();
};
$("region").onchange = () => {
  $("observeSearch").value = "";
  $("observeSearch").oninput();
};
$("observeCountry").onchange = () => {
  observationCode = $("observeCountry").value;
  renderObservation();
  renderTopics();
};
$("referenceOpen").onclick = () => {
  $("reference").showModal();
};
$("referenceClose").onclick = () => {
  $("reference").close();
};
$("lang").onclick = () => {
  lang = lang === "fr" ? "en" : "fr";
  $("observeSearch").value = "";
  translate();
};
$("mute").onclick = () => {
  muted = !muted;
  $("mute").setAttribute("aria-pressed", String(muted));
  if (master) master.gain.value = muted ? 0 : 0.7;
  $("mute").textContent = muted ? "♪ ×" : "♫";
  if (gain) gain.gain.value = muted ? 0 : 0.03;
};
$("play").onclick = () => {
  $("intro").hidden = true;
  $("game").hidden = false;
};
$("launch").onclick = () => {
  if (running || finished || !geo || $("launch").disabled) return;
  total =
    70 +
    ((Number($("origin").value) * 7919 +
      Number($("target").value) * 3571 +
      $("category").selectedIndex * 1237 +
      1729) %
      3001) /
      100;
  scenarioLinks = buildLinks();
  EventManager.reset();
  running = true;
  start = performance.now();
  events = [];
  clearIncidents();
  renderLog();
  window.scrollTo(0, 0);
  document
    .querySelectorAll("#controls select,#launch")
    .forEach((e) => (e.disabled = true));
  sound();
};
$("reset").onclick = () => {
  $("result").hidden = true;
  scenarioLinks = [];
  finished = false;
  running = false;
  score = 0;
  events = [];
  lastObservation = "";
  $("observationLive").textContent = "";
  clearIncidents();
  $("score").textContent = fmt(0);
  $("progress").value = 0;
  $("clock").textContent = "00 / 45";
  document
    .querySelectorAll("#controls select,#launch")
    .forEach((e) => (e.disabled = false));
  updateLaunch();
  renderLog();
  window.scrollTo(0, 0);
};
$("launch").disabled = true;
translate();
geo = atlas;
prepareObservationCountries();
renderDestinations();
renderTopics();
renderLog();
drawGlobe();
requestAnimationFrame(draw);
