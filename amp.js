"use strict";
(() => {
  // ---------------------------------------------------------------- Baladeur
  // Une page donne sa liste par `window.AMP` (No Quarter) ; sans lui, celle de Grim Streets.
  const { tracks: TRACKS, dir: DIR, ost: OST, key: KEY } = window.AMP ?? {
    tracks: [
      ["theme", "Rainy Night Theme", "Le menu, la pluie, la lune rouge", "4:00"],
      ["comic", "Rainy Night Loop", "Les planches de BD", "3:28"],
      ["inferno", "Inferno Loop", "La piste de l'INFERNO, 123 BPM", "3:13"],
      ["borrowed_light", "Borrowed Light", "Opaline, sur la scène de l'INFERNO", "4:37"],
      ["turf_law", "Turf Law", "Les grands combats, 101 BPM", "2:46"],
      ["five_stars", "Five Stars", "La police aux trousses", "3:22"],
      ["purgatory", "Dungeon Crawl", "Le Purgatoire", "4:19"],
    ],
    dir: "assets/music/", ost: "GRIM STREETS O.S.T.", key: "gs-track",
  };

  const amp = document.getElementById("amp");
  const audio = document.getElementById("amp-audio");
  const title = document.getElementById("amp-title");
  const time = document.getElementById("amp-time");
  const seek = document.getElementById("amp-seek");
  const volume = document.getElementById("amp-vol");
  const playKey = document.getElementById("amp-play");
  const list = document.getElementById("amp-list");
  const listToggle = document.getElementById("amp-list-toggle");
  const tracksEl = document.getElementById("tracks");
  const eq = document.getElementById("amp-eq");
  const pen = eq.getContext("2d");

  const store = {
    get(key, fallback) {
      try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch { /* stockage indisponible : tant pis */ }
    },
  };

  // Sur un téléphone le baladeur démarre réduit : déplié, il couvre un quart de l'écran.
  const narrow = window.matchMedia("(max-width: 720px)").matches;
  if (narrow) amp.classList.add("is-mini");

  let current = Math.min(Number(store.get(KEY, 0)) || 0, TRACKS.length - 1);
  let analyser = null;
  let bins = null;

  TRACKS.forEach(([, name, where, length], index) => {
    const row = document.createElement("li");
    row.innerHTML = `<button type="button" data-track="${index}"><span>${name}<small>${where}</small></span><time>${length}</time></button>`;
    tracksEl.append(row);
    const item = document.createElement("li");
    item.innerHTML = `<button type="button" data-track="${index}">${index + 1}. ${name}</button>`;
    list.append(item);
  });

  function mark() {
    document.querySelectorAll("[data-track]").forEach((button) => {
      button.classList.toggle("is-on", Number(button.dataset.track) === current && amp.classList.contains("is-started"));
    });
  }

  function load(index) {
    current = (index + TRACKS.length) % TRACKS.length;
    audio.src = `${DIR}${TRACKS[current][0]}.mp3`;
    title.textContent = `${current + 1}. ${TRACKS[current][1]} — ${OST} ★ `;
    store.set(KEY, current);
  }

  function wire() {
    if (analyser || !(window.AudioContext || window.webkitAudioContext)) return;
    try {
      const context = new (window.AudioContext || window.webkitAudioContext)();
      const source = context.createMediaElementSource(audio);
      analyser = context.createAnalyser();
      analyser.fftSize = 64;
      bins = new Uint8Array(analyser.frequencyBinCount);
      source.connect(analyser);
      analyser.connect(context.destination);
    } catch {
      analyser = null;
    }
  }

  function play(index) {
    if (index !== undefined || !audio.src) load(index ?? current);
    amp.classList.add("is-started");
    if (!narrow) amp.classList.remove("is-mini");
    wire();
    audio.play().catch(() => {});
    mark();
  }

  function toggle() {
    if (!audio.src || audio.paused) play();
    else audio.pause();
  }

  function clock(seconds) {
    const whole = Math.floor(seconds || 0);
    return `${String(Math.floor(whole / 60)).padStart(2, "0")}:${String(whole % 60).padStart(2, "0")}`;
  }

  audio.volume = Number(store.get("gs-volume", 70)) / 100;
  volume.value = audio.volume * 100;
  volume.addEventListener("input", () => {
    audio.volume = volume.value / 100;
    store.set("gs-volume", volume.value);
  });
  seek.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration;
  });
  audio.addEventListener("timeupdate", () => {
    time.textContent = clock(audio.currentTime);
    if (audio.duration) seek.value = (audio.currentTime / audio.duration) * 1000;
  });
  audio.addEventListener("play", () => { playKey.textContent = "⏸"; playKey.setAttribute("aria-label", "Pause"); });
  audio.addEventListener("pause", () => { playKey.textContent = "▶"; playKey.setAttribute("aria-label", "Lecture"); });
  audio.addEventListener("ended", () => play(current + 1));

  playKey.addEventListener("click", toggle);
  document.getElementById("amp-prev").addEventListener("click", () => play(current - 1));
  document.getElementById("amp-next").addEventListener("click", () => play(current + 1));
  document.getElementById("amp-mini").addEventListener("click", () => amp.classList.toggle("is-mini"));
  listToggle.addEventListener("click", () => {
    list.hidden = !list.hidden;
    listToggle.setAttribute("aria-expanded", String(!list.hidden));
  });
  document.addEventListener("click", (event) => {
    const track = event.target.closest("[data-track]");
    if (track) play(Number(track.dataset.track));
    if (event.target.closest("[data-play]")) play();
  });
  amp.querySelector(".amp__lcd").addEventListener("click", () => { if (!amp.classList.contains("is-started")) play(); });

  // Égaliseur : huit barres de six pixels, tout ou rien. Sans Web Audio, des barres au hasard.
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let last = 0;
  function draw(now) {
    requestAnimationFrame(draw);
    if (now - last < 70) return;
    last = now;
    pen.clearRect(0, 0, eq.width, eq.height);
    const live = !audio.paused && amp.classList.contains("is-started");
    if (analyser && live) analyser.getByteFrequencyData(bins);
    for (let bar = 0; bar < 8; bar++) {
      let level = 1;
      if (live && !still) {
        level = analyser ? Math.round((bins[1 + bar * 2] / 255) * 8) : 2 + Math.floor(Math.random() * 6);
      }
      for (let step = 0; step < Math.max(level, 1); step++) {
        pen.fillStyle = step > 5 ? "#e0161e" : step > 3 ? "#dea83e" : "#7cf06a";
        pen.fillRect(bar * 7, eq.height - 2 - step * 2, 6, 1);
      }
    }
  }
  requestAnimationFrame(draw);
})();
