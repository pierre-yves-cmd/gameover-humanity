function cue(i) {
  if (muted || !audio || audio.state !== "running") return;
  try {
    const o = audio.createOscillator(),
      g = audio.createGain(),
      n = audio.currentTime;
    o.type = "sine";
    o.frequency.setValueAtTime(110 + i * 18, n);
    o.frequency.exponentialRampToValueAtTime(45, n + 0.7);
    g.gain.setValueAtTime(0.0001, n);
    g.gain.exponentialRampToValueAtTime(0.09, n + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, n + 0.8);
    o.connect(g).connect(master || audio.destination);
    o.start(n);
    o.stop(n + 0.85);
  } catch {}
}
function stopAudio() {
  for (const node of music) {
    try {
      node.stop();
    } catch {}
  }
  music = [];
  if (master) {
    master.disconnect();
    master = null;
  }
  if (osc) {
    try {
      osc.stop();
    } catch {}
    osc = null;
  }
  gain = null;
}
function sound() {
  try {
    audio ??= new AudioContext();
    audio.resume();
    osc = audio.createOscillator();
    gain = audio.createGain();
    osc.type = "triangle";
    osc.frequency.value = 55;
    gain.gain.value = muted ? 0 : 0.04;
    master = audio.createGain();
    master.gain.value = muted ? 0 : Number($("volume").value) / 100;
    master.connect(audio.destination);
    osc.connect(gain).connect(master);
    osc.start();
    for (const f of [82.41, 110, 164.81]) {
      let voice = audio.createOscillator(),
        level = audio.createGain();
      voice.type = "sine";
      voice.frequency.value = f;
      level.gain.value = 0.012;
      voice.connect(level).connect(gain);
      voice.start();
      music.push(voice);
    }
  } catch {}
}
