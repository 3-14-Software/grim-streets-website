// Grim Streets — site vitrine : galerie, visionneuse, baladeur. Aucune dépendance.
(() => {
  "use strict";

  // ---------------------------------------------------------------- Captures
  // [fichier, légende, texte alternatif] ; l'ordre est celui de la galerie.
  const SHOTS = [
    ["01", "La PLAZA\u00a0: ici, même la pluie est au néon", "La nuit, sous la pluie, la petite galerie de la PLAZA\u00a0: les néons LAUNDROMAT, PAWN et TATTOO se reflètent dans les flaques, Ray attend au milieu, et un Caïman lâche «\u00a0Le Bayou t'a à la bonne. Pas nous.\u00a0»"],
    ["05", "Il a commencé. Les autres aussi.", "Une rixe à un carrefour, en fin de journée\u00a0: Ray tire sur les Sirops en violet pendant que les Caïmans en vert arrivent, et deux bulles crient «\u00a0On se casse\u00a0!\u00a0» et «\u00a0On nous attaque\u00a0!\u00a0»"],
    ["31", "Le bayou, acte III\u00a0: les travaux avancent, les alligators aussi", "Un hameau sur pilotis dans le bayou, la nuit\u00a0: le bar, la boutique d'appâts et la chapelle éclairés, les pontons, l'arbre à bouteilles bleues et l'eau sombre entre les cyprès"],
    ["09", "Cinq étoiles, et ce n'est pas l'hôtel", "Cinq étoiles de recherche, la nuit\u00a0: le fourgon du SWAT et une voiture de police barrent la rue, deux agents au bouclier avancent sur Ray et un policier crie «\u00a0Les mains en l'air\u00a0!\u00a0»"],
    ["08", "La banque\u00a0: retraits en tout genre", "La banque en plein jour\u00a0: la file au guichet, les bureaux des conseillers et, derrière la grille, la salle des coffres"],
    ["35", "Lui aussi avait de la monnaie", "Caméra au ras du sol, la nuit\u00a0: un colosse au gilet vert vient de recevoir le coup de trop, et ses billets s'envolent"],
    ["34", "Le cabaret\u00a0: on vient pour la chanteuse, bien sûr", "Le cabaret à l'étage de l'INFERNO\u00a0: une chanteuse en robe blanche sous le projecteur, les clients attablés, la loge à droite, et Ray au milieu de la salle"],
    ["29", "La Gazette\u00a0: vos exploits, livrés avant le café", "La une du Grim City Post\u00a0: «\u00a0Chasse à l'homme\u00a0: 4 étoiles et toujours personne en cellule\u00a0», avec le portrait d'un policier, la météo, l'horoscope et une réclame pour le bar"],
    ["12", "La sellerie est d'époque, le propriétaire à pied", "Au volant d'un coupé rouge volé, la nuit, deux étoiles de recherche\u00a0: des flèches vertes au sol montrent la route au carrefour"],
    ["14", "Le commissariat perd une voiture de fonction", "Une voiture de police explose devant le commissariat, de nuit, dans une boule de feu"],
    ["32", "Il a juste un petit creux", "Au ras de l'eau, la nuit, devant le bar sur pilotis du bayou\u00a0: deux yeux orange approchent à la surface"],
    ["30", "Un halo bleu, un halo orange, et vous au milieu", "Sous la pluie, une élite au halo bleu et son meneur au halo orange encerclent Ray\u00a0; l'un promet «\u00a0Tu vas repartir en ambulance\u00a0!\u00a0»"],
    ["17", "Réunion paroissiale, parking du fond", "De nuit, Ray se bat contre les fidèles du Dieu Cornu près de leur cercle rituel\u00a0; l'un d'eux crie «\u00a0Gloire au Cornu\u00a0!\u00a0»"],
    ["02", "Trêve sportive, battes au vestiaire", "Un terrain de basket en plein jour\u00a0: des Sirops en violet jouent au ballon, l'un d'eux part au panier"],
    ["03", "La plage\u00a0: rangez au moins le katana", "La plage en début d'après-midi\u00a0: parasols, transats, promeneurs, et Ray au bord de l'eau, le katana à la main"],
    ["07", "Le casino\u00a0: tapis rouge, accueil jaune", "Une nuit de pluie devant le casino, ses néons et son tapis rouge\u00a0: les Requins en jaune surveillent Ray, et l'un d'eux demande «\u00a0T'as un rendez-vous\u00a0?\u00a0»"],
    ["15", "La maison gagne toujours. Sauf braquage.", "Les salles du casino, la nuit\u00a0: machines à sous, roulette, tables de jeu, bar et caisse, et Ray au milieu des joueurs"],
    ["19", "L'INFERNO\u00a0: la sortie de secours, c'est la bagarre", "La boîte de nuit INFERNO\u00a0: piste de danse lumineuse, danseurs, et Ray accoudé au bar"],
    ["04", "St Jude\u00a0: confessions sans rendez-vous", "Dans l'église St Jude, Ray rejoint le père Amos devant l'autel, entre les bancs et les vitraux\u00a0; dehors, le petit cimetière"],
    ["20", "St Jude, la nuit\u00a0: les paroissiens se relèvent", "L'église St Jude la nuit, ses vitraux allumés\u00a0; dans le petit cimetière, des démons rôdent entre les tombes"],
    ["33", "Une autre chapelle. N'entrez pas. Il va entrer.", "La nuit, dans le bayou, Ray en blouson rouge devant une chapelle blanche décrépie, la porte entrouverte sur des dizaines de bougies"],
    ["24", "Le Purgatoire\u00a0: quartier calme, chauffage compris", "Le Purgatoire\u00a0: la ville en enfer, sol fendu de lave, pentagrammes et carcasses en flammes"],
    ["11", "L'hôpital\u00a0: abonnement au bout de dix séjours", "L'hôpital\u00a0: la salle d'attente, l'accueil où Ray se présente, les lits des urgences et l'ambulance garée devant"],
    ["23", "Chez les Caïmans\u00a0: EAT, c'est une menace", "Le repaire des Caïmans, la nuit\u00a0: le diner, son enseigne EAT et la bande en vert autour d'un brasero"],
    ["21", "Péage du pont\u00a0: ils ne rendent pas la monnaie", "La barricade des Sirops au pied du pont à haubans du port\u00a0: braseros, voyous en violet, pylône et câbles"],
    ["22", "La boxe et la pizza\u00a0: le régime du coach", "La salle de boxe\u00a0: Ray au comptoir du coach, des boxeurs sur le ring\u00a0; à côté, la pizzeria"],
    ["06", "Le port\u00a0: rien à déclarer, surtout pas ça", "Le terminal à conteneurs du port en plein jour, ses piles colorées et sa grue rouge"],
    ["13", "Location de bateaux, caution non rendue", "Un ponton du port en fin de matinée\u00a0: un pneumatique et des barques amarrés, une bouée rouge au large"],
    ["10", "Le train de 8\u00a0h\u00a012, celui de 1987", "La voie ferrée à l'ouest de la ville, un matin\u00a0: locomotive bleue, wagons de marchandises, citerne, grillage et talus"],
    ["18", "Une place à midi\u00a0: profitez, ça ne dure pas", "Une place à midi\u00a0: la fontaine, les palmiers, les pelouses et les passants"],
    ["37", "La mairie\u00a0: fermée, comme toujours", "La mairie au crépuscule, ses colonnes éclairées, sa place pavée et ses bancs"],
    ["36", "La maison de Ray\u00a0: travaux à prévoir", "La maison de Ray en banlieue\u00a0: toit de tuiles rouges, herbes folles, balançoire vide et château d'eau"],
    ["25", "L'inventaire\u00a0: habillé pour l'hiver, armé pour la guerre", "L'inventaire\u00a0: Ray tout en légendaires, du casque aux santiags, la Veuve en main, et de quoi tenir la nuit dans le sac"],
    ["26", "Chez l'armurier\u00a0: satisfait ou abattu", "Le comptoir de l'armurerie\u00a0: pistolets, pistolets-mitrailleurs, fusils et boîtes de balles en rayon, le fusil à pompe à 380\u00a0$, et en face un sac plein de vêtements, de soins et d'armes"],
    ["27", "Le journal\u00a0: la liste des courses de Ray", "Le journal\u00a0: les chapitres de l'histoire déjà vécus, et une prime de l'agent de cautions sur la tête de Goutte-à-Goutte, un Sirop qui se tient à la station"],
    ["28", "Vingt techniques, zéro diplomatie", "Les compétences d'un Ray de niveau 12\u00a0: sept familles, vingt techniques connues sur quarante-deux et la barre de raccourcis, avec les nouvelles icônes"],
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

  // Les images des films s'ouvrent dans la même visionneuse, à la suite des captures.
  document.querySelectorAll(".films img").forEach((img) => {
    img.dataset.shot = SHOTS.length;
    SHOTS.push([img.getAttribute("src").slice(-7, -5), img.dataset.caption, img.alt]);
  });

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
})();
