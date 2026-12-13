// All effects are evaluated at simulation time, including on slow frames.
const ParticleSystem = {
  pulse(ctx, [x, y], age, color, quiet) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.globalAlpha = Math.min(1, Math.max(0, 1 - age / 4));
    const r = quiet ? 10 : 4 + age * 15;
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    halo.addColorStop(0, color + "99");
    halo.addColorStop(1, color + "00");
    ctx.fillStyle = halo;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.fillStyle = color;
    ctx.lineWidth = 1.6;
    for (const radius of [r, r * 0.6]) {
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, 7);
      ctx.stroke();
    }
    if (!quiet)
      for (let i = 0; i < 32; i++) {
        const a = i * 2.4,
          d = (1 - Math.exp(-age * 2)) * (12 + (i % 9) * 5);
        ctx.fillRect(Math.cos(a) * d, Math.sin(a) * d, 2, 2);
      }
    ctx.restore();
  },
  trail(ctx, [x, y], [u, v], p, color, quiet) {
    const point = (k) => [
      x + (u - x) * k,
      y +
        (v - y) * k -
        Math.min(95, Math.min(y, v) * 0.7 + 10) * 4 * k * (1 - k),
    ];
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.shadowColor = color;
    ctx.shadowBlur = quiet ? 0 : 7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let j = 1; j <= 48; j++) ctx.lineTo(...point((p * j) / 48));
    ctx.stroke();
    ctx.fillStyle = "#fffade";
    ctx.beginPath();
    ctx.arc(...point(p), 4, 0, 7);
    ctx.fill();
    ctx.restore();
  },
};
