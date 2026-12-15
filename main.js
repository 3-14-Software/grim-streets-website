// Grim Streets — site vitrine : galerie, visionneuse, baladeur. Aucune dépendance.
(() => {
  "use strict";

  // ---------------------------------------------------------------- Planches de BD
  // Les cases sont celles du jeu (IntroComic.PAGES et assets/ui/comic_layout.json) : des
  // quadrilatères sur une planche de 640 × 360, dont l'image est la boîte englobante,
  // transparente hors de la forme. Le cartouche se colle à son coin, ramené dans la forme.
  const PAGE_W = 640, PAGE_H = 360;
  const PAGES = [
    [
      ["p1_c1", [[8, 8], [331, 8], [301.5, 147.7], [8, 159]], "TL", 226, "Cette ville mange ses enfants. J'ai été l'un d'eux. Quinze ans à cogner pour le compte des autres."],
      ["p1_c2", [[337, 8], [632, 8], [632, 135], [307.5, 147.5]], "BR", 140, "Puis il y a eu Lena. Ensuite, Mia. On ne serre pas le poing avec une main d'enfant dedans."],
      ["p1_c3", [[8, 165], [395, 150.1], [427, 352], [8, 352]], "TL", 190, "Trois ans sans lever la main sur personne. Un boulot de nuit aux entrepôts. Un blouson rouge que Lena m'avait choisi, pour me voir revenir de loin."],
      ["p1_c4", [[401, 149.9], [632, 141], [632, 352], [433, 352]], "TL", 118, "La rue ne rend rien. Elle prête. Un soir, elle est venue se faire payer."],
    ],
  ];
  const comic = document.getElementById("comic");
  let page = 0;
  const pct = (value, of) => `${(value / of) * 100}%`;
  const boxOf = (quad) => {
    const xs = quad.map((p) => p[0]), ys = quad.map((p) => p[1]);
    const x = Math.floor(Math.min(...xs)), y = Math.floor(Math.min(...ys));
    return { x, y, w: Math.ceil(Math.max(...xs)) - x, h: Math.ceil(Math.max(...ys)) - y };
  };
  const inside = (quad, x, y) => {
    let hit = false;
    for (let i = 0, j = quad.length - 1; i < quad.length; j = i++) {
      const [xi, yi] = quad[i], [xj, yj] = quad[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
    }
    return hit;
  };
  // Le plus petit décalage qui fait tenir le cartouche (en pixels de planche) dans sa case.
  function tuck(quad, at, w, h) {
    const fits = (x, y) => [[x - 2, y - 2], [x + w + 2, y - 2], [x - 2, y + h + 2], [x + w + 2, y + h + 2]]
      .every(([px, py]) => inside(quad, px, py));
    for (let reach = 0; reach < 120; reach++) {
      let best = null;
      for (let dy = -reach; dy <= reach; dy++) {
        for (let dx = -reach; dx <= reach; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== reach) continue;
          if ((!best || dx * dx + dy * dy < best[0] * best[0] + best[1] * best[1]) && fits(at[0] + dx, at[1] + dy)) best = [dx, dy];
        }
      }
      if (best) return [at[0] + best[0], at[1] + best[1]];
    }
    return at;
  }
  function placeCaptions() {
    const scale = comic.clientWidth / PAGE_W;
    if (!scale) return;
    comic.querySelectorAll(".comic__case").forEach((box, i) => {
      const [, quad, corner] = PAGES[page][i];
      const r = boxOf(quad);
      const cap = box.querySelector(".comic__cap");
      const w = cap.offsetWidth / scale, h = cap.offsetHeight / scale;
      let at = [r.x + 4, r.y + 4];
      if (corner[1] === "R") at[0] = r.x + r.w - 4 - w;
      if (corner[0] === "B") at[1] = r.y + r.h - 4 - h;
      at = tuck(quad, at, w, h);
      cap.style.left = pct(at[0] - r.x, r.w);
      cap.style.top = pct(at[1] - r.y, r.h);
    });
  }

  // La planche est montrée entière, d'un bloc : pas de lecture case par case.
  function drawPage(index) {
    page = index;
    comic.textContent = "";
    PAGES[page].forEach(([image, quad, , width, text]) => {
      const r = boxOf(quad);
      const box = document.createElement("figure");
      box.className = "comic__case";
      Object.assign(box.style, { left: pct(r.x, PAGE_W), top: pct(r.y, PAGE_H), width: pct(r.w, PAGE_W), height: pct(r.h, PAGE_H) });
      const cap = document.createElement("figcaption");
      cap.className = "comic__cap";
      cap.textContent = text;
      cap.style.maxWidth = pct(width, r.w);
      box.innerHTML = `<img src="assets/comic/${image}.webp" alt="" draggable="false">`;
      box.append(cap);
      comic.append(box);
    });
    placeCaptions();
  }
  new ResizeObserver(placeCaptions).observe(comic);
  if (document.fonts) document.fonts.ready.then(placeCaptions);
  drawPage(0);

  // ---------------------------------------------------------------- Captures
  // [fichier, légende, texte alternatif] ; l'ordre est celui de la galerie.
  const SHOTS = [
    ["01", "Nuit de pluie sur la PLAZA", "La nuit, sous la pluie, la petite galerie de la PLAZA\u00a0: les néons LAUNDROMAT, PAWN et TATTOO se reflètent dans les flaques, Ray attend au milieu, et un Caïman lâche «\u00a0Le Bayou t'a à la bonne. Pas nous.\u00a0»"],
    ["02", "Basket au soleil", "Un terrain de basket en plein jour\u00a0: deux Sirops ont posé leurs battes pour jouer au ballon, l'un tire au panier pendant que l'autre attend le rebond"],
    ["03", "La plage", "La plage en début d'après-midi\u00a0: baigneurs allongés sur les transats sous les parasols, promeneurs sur le sable, et Ray au bord de l'eau"],
    ["04", "L'église St Jude", "Dans l'église St Jude, Ray rejoint le père Amos devant l'autel, entre les bancs et les vitraux\u00a0; dehors, le petit cimetière"],
    ["05", "Rixe au carrefour", "Une rixe entre Sirops violets et Caïmans verts dans un carrefour, en fin de journée\u00a0: Ray arrose les deux bandes au pistolet-mitrailleur, les corps et le sang s'accumulent, et un Sirop lâche «\u00a0T'es perdu, mon pote\u00a0?\u00a0»"],
    ["06", "Le port", "Le terminal à conteneurs du port en plein jour, ses piles colorées et sa grue rouge"],
    ["07", "Devant le casino", "Une nuit de pluie devant le casino, ses néons et son tapis rouge\u00a0: les Requins en jaune surveillent Ray, et l'un d'eux prévient «\u00a0On t'a à l'œil, le client.\u00a0»"],
    ["08", "La banque", "La banque en plein jour\u00a0: la file au guichet, les bureaux des conseillers et, derrière la grille, la salle des coffres"],
    ["09", "Cinq étoiles", "Cinq étoiles de recherche\u00a0: un agent du SWAT au bouclier et le chien de l'escouade passent à l'attaque dans un carrefour de nuit"],
    ["10", "La voie ferrée", "La voie ferrée à l'ouest de la ville, un matin\u00a0: wagons de marchandises, citerne, grillage et talus"],
    ["11", "L'hôpital", "L'hôpital\u00a0: la salle d'attente, l'accueil où Ray se présente, les lits des urgences et l'ambulance garée devant"],
    ["12", "Au volant", "Au volant d'une berline volée, en fin d'après-midi, dans un carrefour où passent d'autres voitures, phares allumés"],
    ["13", "Les bateaux du port", "Un ponton du port en fin de matinée\u00a0: un pneumatique orange et une barque amarrés, une bouée rouge au large"],
    ["14", "Explosion", "Une voiture de police explose devant le commissariat, de nuit, dans une boule de feu"],
    ["15", "Le casino", "Les salles du casino, la nuit\u00a0: machines à sous, roulette, tables de jeu, bar et caisse, et Ray au milieu des joueurs"],
    ["16", "La voie rapide", "La voie rapide sur son viaduc au nord de la ville, en fin d'après-midi, ses piles plantées dans un parking"],
    ["17", "Le culte du Dieu Cornu", "De nuit, combat contre les fidèles du Dieu Cornu autour de leur cercle rituel, le signe du dieu peint au mur"],
    ["18", "Une place à midi", "Une place à midi\u00a0: fontaine, palmiers, pelouses et passants"],
    ["19", "L'INFERNO", "La boîte de nuit INFERNO\u00a0: piste de danse lumineuse, danseurs, et Ray accoudé au bar"],
    ["20", "St Jude, la nuit", "L'église St Jude la nuit, ses vitraux allumés\u00a0; dans le petit cimetière, des démons rôdent entre les tombes"],
    ["21", "La barricade du pont", "La barricade des Sirops au pied du pont à haubans du port\u00a0: braseros, voyous en violet, pylône et câbles"],
    ["22", "La salle de boxe", "La salle de boxe\u00a0: Ray au comptoir du coach, des boxeurs sur le ring\u00a0; à côté, la pizzeria"],
    ["23", "Le repaire des Caïmans", "Le repaire des Caïmans, la nuit\u00a0: le diner, son enseigne EAT et la bande en vert devant"],
    ["24", "Le Purgatoire", "Le Purgatoire\u00a0: la ville en enfer, sol fendu de lave, pentagrammes et voitures en flammes"],
    ["25", "L'inventaire", "L'inventaire\u00a0: Ray tout en légendaires, de la casquette aux santiags, la Canne du Baron en main, et de quoi tenir la nuit dans le sac"],
    ["26", "Chez l'armurier", "Le comptoir de l'armurerie\u00a0: pistolets, pistolets-mitrailleurs, fusils et boîtes de balles en rayon, le fusil à pompe en vitrine à 380\u00a0$, et en face un sac plein de vêtements, de soins et d'armes"],
    ["27", "Le journal", "Le journal\u00a0: les chapitres de l'histoire déjà vécus, et une prime de l'agent de cautions sur la tête de Rico la Seringue, un Sirop qui se tient à la station"],
    ["28", "Les compétences", "Les compétences d'un Ray de niveau 12\u00a0: sept familles, vingt techniques connues sur quarante et une, la bagarre presque complète et six raccourcis en place"],
  ];

  const grid = document.getElementById("shots");
  SHOTS.forEach(([id, caption, alt], index) => {
    const button = document.createElement("button");
    button.className = "shot";
    button.type = "button";
    button.dataset.shot = index;
    button.innerHTML = `<img src="assets/shots/${id}_s.webp" alt="${alt}" loading="lazy" width="640" height="360"><span>${caption}</span>`;
    grid.append(button);
  });
  // Sur un petit écran, six captures d'abord ; les autres derrière un lien discret.
  const FOLD = 6;
  if (SHOTS.length > FOLD) {
    grid.classList.add("shots--folded");
    const more = document.createElement("button");
    more.type = "button";
    more.className = "shots__more";
    more.textContent = `Voir les ${SHOTS.length - FOLD} autres captures`;
    more.addEventListener("click", () => { grid.classList.remove("shots--folded"); more.remove(); });
    grid.after(more);
  }

  const viewer = document.getElementById("viewer");
  const viewerImg = document.getElementById("viewer-img");
  const viewerCap = document.getElementById("viewer-cap");
  let shown = 0;
  let opener = null;

  function show(index) {
    shown = (index + SHOTS.length) % SHOTS.length;
    const [id, caption, alt] = SHOTS[shown];
    viewerImg.src = `assets/shots/${id}.webp`;
    viewerImg.alt = alt;
    viewerCap.textContent = `${shown + 1} / ${SHOTS.length} — ${caption}`;
  }
  function open(index, from) {
    opener = from;
    show(index);
    viewer.hidden = false;
    viewer.querySelector(".viewer__close").focus();
  }
  function close() {
    viewer.hidden = true;
    viewerImg.removeAttribute("src");
    if (opener) opener.focus();
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-shot]");
    if (!target) return;
    // Une image hors de la galerie retrouve sa capture par son fichier : l'ordre peut changer.
    const file = target.tagName === "IMG" && target.getAttribute("src").match(/shots\/(\d+)\.webp/);
    const index = file ? SHOTS.findIndex(([id]) => id === file[1]) : -1;
    open(index >= 0 ? index : Number(target.dataset.shot), target.closest("button") || target);
  });
  viewer.addEventListener("click", (event) => {
    if (event.target.closest(".viewer__nav--prev")) show(shown - 1);
    else if (event.target.closest(".viewer__nav--next")) show(shown + 1);
    else if (!event.target.closest("img")) close();
  });
  document.addEventListener("keydown", (event) => {
    if (viewer.hidden) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(shown - 1);
    if (event.key === "ArrowRight") show(shown + 1);
  });

  // ------------------------------------------------------------------ Boîte
  // On la retourne comme en magasin : la tranche passe, l'autre face paraît.
  const boxImg = document.getElementById("box-img");
  const boxFlip = document.getElementById("box-flip");
  new Image().src = "assets/img/bigbox_back.webp";
  let boxBack = false;
  function flipBox() {
    boxBack = !boxBack;
    boxImg.classList.add("is-turning");
    setTimeout(() => {
      boxImg.src = `assets/img/${boxBack ? "bigbox_back" : "bigbox"}.webp`;
      boxImg.alt = boxBack ? "Le dos de la boîte : captures, arguments, configuration requise" : "La boîte en carton de Grim Streets, comme en 1998";
      boxImg.classList.remove("is-turning");
    }, 170);
    boxFlip.setAttribute("aria-pressed", String(boxBack));
    boxFlip.textContent = boxBack ? "↻ Voir la face avant" : "↻ Retourner la boîte";
  }
  boxFlip.addEventListener("click", flipBox);
  boxImg.addEventListener("click", flipBox);

  // ---------------------------------------------------------- Téléchargement
  // Tant que la première version n'est pas publiée, les boutons ne mènent nulle part :
  // retirer la classe « prerelease » du <body> les allume.
  document.querySelectorAll("[data-dl]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (document.body.classList.contains("prerelease")) event.preventDefault();
    });
    if (document.body.classList.contains("prerelease")) link.setAttribute("aria-disabled", "true");
  });

  // ------------------------------------------------------- Compteur (factice)
  const counter = document.getElementById("counter");
  const days = Math.floor((Date.now() - Date.UTC(2026, 10, 29)) / 86400000);
  counter.textContent = String(1998 + Math.max(days, 0) * 7).padStart(6, "0");

  // ---------------------------------------------------------------- Baladeur
  const TRACKS = [
    ["theme", "Rainy Night Theme", "Le menu, la pluie, la lune rouge", "4:00"],
    ["comic", "Rainy Night Loop", "Les planches de BD", "3:28"],
    ["inferno", "Inferno Loop", "La piste de l'INFERNO, 123 BPM", "3:13"],
    ["borrowed_light", "Borrowed Light", "Opaline, sur la scène de l'INFERNO", "4:37"],
    ["turf_law", "Turf Law", "Les grands combats, 101 BPM", "2:46"],
    ["five_stars", "Five Stars", "La police aux trousses", "3:22"],
    ["purgatory", "Dungeon Crawl", "Le Purgatoire", "4:19"],
  ];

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

  let current = Math.min(Number(store.get("gs-track", 0)) || 0, TRACKS.length - 1);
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
    audio.src = `assets/music/${TRACKS[current][0]}.mp3`;
    title.textContent = `${current + 1}. ${TRACKS[current][1]} — GRIM STREETS O.S.T. ★ `;
    store.set("gs-track", current);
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
