// Fixed 100 ms steps. Inputs at a deadline resolve after the incident.
function resilience(seed) {
  let rng = seed >>> 0;
  function roll(n) {
    rng = (Math.imul(1664525, rng) + 1013904223) >>> 0;
    return Math.floor((rng * n) / 4294967296);
  }
  const health = Array(6).fill(100);
  const shields = Array(6).fill(0);
  const rates = health.map(() => 14 + roll(7)); // tenths per second
  const queue = [];
  let bag = [];
  for (let at = 50; at <= 450; at += 50) {
    if (!bag.length) bag = [0, 1, 2, 3, 4, 5];
    const id = bag.splice(roll(bag.length), 1)[0];
    const target = (id + 1 + roll(5)) % 6;
    queue.push({ at, id, target, hit: 18 + roll(9) });
  }
  const state = {
    seed,
    health,
    shields,
    queue,
    tick: 0,
    energy: 600,
    saved: 0,
    log: [],
    actions: [],
    aidUsed: false,
    parts,
    step,
    act,
    can,
    weakest,
  };
  let area = 0;
  function units() {
    return health.reduce((sum, h) => sum + Math.round(h * 400), 0);
  }
  function parts() {
    return [
      (5000 * area) / (450 * 240000),
      (3000 * units()) / 240000,
      (1500 * state.saved) / 9,
      (500 * health.filter((h) => h > 0).length) / 6,
    ].map(Math.round);
  }
  function hurt(i, amount) {
    health[i] = Math.max(0, Math.round((health[i] - amount) * 400) / 400);
  }
  function step() {
    if (state.tick >= 450) return;
    const t = ++state.tick;
    state.energy = Math.min(1000, state.energy + 3);
    health.forEach((_, i) =>
      hurt(i, (rates[i] / 100) * (shields[i] >= t ? 0.25 : 1)),
    );
    const e = queue[0];
    if (e && t === e.at) {
      queue.shift();
      const protectedNow = shields[e.id] >= t;
      if (!protectedNow) hurt(e.id, e.hit);
      const safe = protectedNow || health[e.id] >= 30;
      if (safe) state.saved++;
      else if (shields[e.target] < t) hurt(e.target, 18);
      state.log.push({ ...e, safe, protectedNow });
    }
    area += units();
  }
  function weakest() {
    return health
      .map((_, i) => i)
      .sort((a, b) => health[a] - health[b])
      .slice(0, 3);
  }
  const costs = { repair: 200, shield: 300, aid: 450 };
  function can(type, i) {
    if (
      state.tick >= 450 ||
      !(state.energy >= costs[type]) ||
      !Number.isInteger(i) ||
      i < 0 ||
      i >= 6
    )
      return false;
    if (type === "aid")
      return state.tick >= 180 && state.tick < 360 && !state.aidUsed;
    return type === "shield" ? shields[i] <= state.tick : health[i] < 100;
  }
  function act(type, i) {
    if (!can(type, i)) return false;
    state.energy -= costs[type];
    const ids = type === "aid" ? weakest() : [i];
    if (type === "shield") shields[i] = state.tick + 60;
    else
      for (const j of ids)
        health[j] = Math.min(100, health[j] + (type === "aid" ? 18 : 25));
    if (type === "aid") state.aidUsed = true;
    state.actions.push({ type, ids, tick: state.tick });
    return true;
  }
  return state;
}
if (typeof module !== "undefined") module.exports = resilience;
