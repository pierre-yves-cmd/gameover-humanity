function drawGlobe() {
  const g = $("globe").getContext("2d");
  g.translate(350, 350);
  function circle(r) {
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.stroke();
  }
  g.strokeStyle = "#5ad4dd50";
  for (const r of [272, 282, 315]) circle(r);
  for (let i = 0; i < 180; i++) {
    g.rotate(Math.PI / 90);
    g.fillStyle = i % 5 ? "#5ad4dd44" : "#7ceded";
    g.fillRect(0, 304, 1, i % 5 ? 4 : 11);
  }
  const glow = g.createRadialGradient(0, 0, 25, 0, 0, 272);
  glow.addColorStop(0, "#06131e");
  glow.addColorStop(0.9, "#0e3341");
  glow.addColorStop(1, "#176177");
  circle(272);
  g.fillStyle = glow;
  g.fill();
  for (let n = 1; n < 9; n++) {
    g.beginPath();
    g.ellipse(0, 0, 272 * Math.sin((n * Math.PI) / 18), 272, 0, 0, 7);
    g.stroke();
    const y = 272 * Math.cos((n * Math.PI) / 9),
      x = Math.sqrt(272 ** 2 - y * y);
    g.beginPath();
    g.moveTo(-x, y);
    g.lineTo(x, y);
    g.stroke();
  }
  const land = document.createElement("canvas");
  land.width = 720;
  land.height = 360;
  const l = land.getContext("2d");
  for (const { geometry: m } of atlas.features)
    for (const poly of m.type === "Polygon" ? [m.coordinates] : m.coordinates) {
      l.beginPath();
      for (const ring of poly)
        ring.forEach(([x, y], i) =>
          l[i ? "lineTo" : "moveTo"](360 + 2 * x, 180 - 2 * y),
        );
      l.fill("evenodd");
    }
  const data = l.getImageData(0, 0, 720, 360).data;
  for (let y = -268; y < 270; y += 4)
    for (let x = -268; x < 270; x += 4) {
      const z = Math.sqrt(272 ** 2 - x * x - y * y);
      if (!z) continue;
      const lon = (Math.atan2(x, z) * 180) / Math.PI + 24,
        lat = (Math.asin(-y / 272) * 180) / Math.PI;
      if (
        data[
          4 * (Math.floor(360 + 2 * lon) + 720 * Math.floor(180 - 2 * lat)) + 3
        ] > 90
      ) {
        g.fillStyle = y < 0 ? "#84ede4" : "#48aeb3";
        g.fillRect(x, y, 2.7, 2.7);
      }
    }
  for (const [x, y] of [
    [-60, -189],
    [28, 22],
    [162, -111],
    [-93, 109],
  ]) {
    g.save();
    g.translate(x, y);
    g.strokeStyle = "#ff9165";
    g.shadowBlur = 10;
    g.shadowColor = "#ff6033";
    circle(11);
    circle(18);
    g.fillStyle = "#ff946b";
    g.fillRect(-3, -3, 6, 6);
    g.restore();
  }
}
