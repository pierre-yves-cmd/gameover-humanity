const assert = require("node:assert/strict");
const run = require("../resilience.js");
const s = run(0);
assert(!s.act("repair", 0));
assert(s.act("shield", s.queue[0].id));
assert(!s.act("shield", s.queue[0].id));
for (let t = 0; t < 50; t++) s.step();
assert(s.log[0].protectedNow);
while (s.tick < 180) s.step();
assert(s.act("aid", 0));
assert(!s.act("aid", 0));
function trial(seed, policy) {
  const g = run(seed);
  let sum = 0;
  while (g.tick < 450) {
    const e = g.queue[0];
    if (policy === 1 && g.tick % 10 === 0) g.act("repair", g.weakest()[0]);
    if (policy === 2) {
      if (e.at - g.tick === 10 && g.health[e.id] < e.hit + 34)
        g.act("shield", e.id);
      if (g.tick === 190) g.act("aid", 0);
      if (g.energy >= 800 || g.tick > 430) g.act("repair", g.weakest()[0]);
    }
    g.step();
    sum += Math.round(g.health.reduce((a, b) => a + b) * 400);
  }
  assert.equal(g.parts()[0], Math.round((sum * 5000) / (270000 * 400)));
  assert(!g.act("shield", 1));
  assert.equal(g.log.length, 9);
  assert(g.health.every((v) => v >= 0 && v <= 100));
  const score = g.parts().reduce((a, b) => a + b);
  assert(score >= 0 && score <= 10000);
  return score;
}
const totals = [0, 1, 2].map(
  (p) =>
    Array.from({ length: 1000 }, (_, i) => trial(i, p)).reduce(
      (a, b) => a + b,
    ) / 1000,
);
console.log("idle / weakest / forecast", totals);
assert(totals[2] > totals[0]);
assert.deepEqual(run(1).queue, run(1).queue);
assert.notDeepEqual(run(1).queue, run(2).queue);
