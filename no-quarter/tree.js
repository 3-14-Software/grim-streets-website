// No Quarter : l'arbre des technologies. Les chiffres viennent du jeu (`catalogue.js`), les textes d'ici, rangés par identifiant :
// [nom, ce que ça fait, ce qu'on en pense].
"use strict";
(() => {
  const TEXTS = {
    b_qg: ["Le QG", "Forme les larbins et fait passer d'un âge à l'autre.", "Le chef y habite. Le loyer est réglé en regards appuyés."],
    b_0: ["Labo", "Un larbin y prépare la drogue, puis la porte au QG ou au point de deal.", "Aérez. Non, vraiment, aérez."],
    b_1: ["Point de deal", "Vend la drogue par lots, quand vous le dites. On peut aussi y vider son bidon.", "Une caravane, un parasol, aucun ticket de caisse."],
    b_2: ["Maison", "Loge 6 troupes de plus.", "Six gaillards, une salle de bains. La vraie guerre est à l'étage."],
    b_3: ["Armurerie", "Forme tireurs et fusils d'assaut. Armes et gilets s'y recherchent.", "Les balles sur le toit sont décoratives. Celles du dedans, moins."],
    b_4: ["Salle de muscu", "Forme battes, brutes et katanas.", "Premier mois offert, les suivants aussi, si vous rendez la batte."],
    b_5: ["Chenil", "Dresse les chiens et lâche la meute. Chez les Caïmans, c'est un vivier, et ce n'est pas mieux.", "Aucun n'est propre."],
    b_6: ["Tente de secours", "Forme les medics.", "Salle d'attente en plein air, magazines de 1994."],
    b_7: ["Rue chaude", "Forme les escorts et rapporte un peu d'argent.", "Le néon consomme plus que le quartier."],
    b_8: ["Cabine", "Appelle la patrouille, puis le repérage et le raid.", "Prévoyez de la monnaie. Le crime organisé n'a pas de forfait."],
    b_9: ["Garage", "Forme les guetteurs. Motos et bateaux s'y améliorent.", "Devis gratuit. Le reste ne l'est pas."],
    b_10: ["Église", "Appelle le cercle du culte.", "Messe à minuit, tenue sombre, venez avec votre bougie."],
    b_11: ["Ponton", "Forme zodiacs et vedettes, à moins de 12 m de l'eau.", "Oui, le toit est une coque retournée. L'architecte avait bu la tasse."],
    b_12: ["Dépôt", "Les larbins y vident leur charge. À poser près des épaves.", "La déchetterie, mais motivée."],
    b_13: ["Clôture", "Arrête tout le monde, pas les balles. Se pose à la chaîne, en glissant la souris.", "Bons voisins, bonnes clôtures. Ici, il a fallu choisir."],
    b_14: ["Portail", "Une porte dans la clôture, qui ne s'ouvre qu'aux vôtres.", "Pas de sonnette. Les colis repartent."],
    b_15: ["La fac", "On y cherche le béton, le blindage et les roquettes.", "Occupée depuis trois ans. Les étudiants n'ont pas remarqué."],
    b_16: ["Casino", "Debout dix minutes, il fait gagner la partie. Coûte aussi 800 $, et tout le monde le voit.", "La maison gagne toujours. Reste à savoir laquelle."],
    b_17: ["Tourelle", "Tire sur ce qui approche. Où l'on veut, autant qu'on veut.", "Des sacs de sable et quelqu'un qui n'aime pas les visites."],
    k_0: ["Batte", "Forte contre les tireurs.", "Il n'a jamais joué au base-ball."],
    k_1: ["Tireur", "Fort contre les brutes, faible contre les tourelles.", "Vise de loin, s'excuse de près."],
    k_2: ["Brute", "Forte contre les battes et les tourelles.", "Passe par les portes. Pas toujours par l'ouverture."],
    k_3: ["Chien", "Chasse tireurs et guetteurs, faible contre les brutes.", "Bon chien. Très mauvais voisin."],
    k_4: ["Guetteur", "Très rapide, voit très loin, sans arme.", "Il a tout vu. Il ne dira rien. Il klaxonne."],
    k_5: ["Medic", "Soigne d'elle-même les blessés les plus proches.", "Diplôme à vérifier après la bataille."],
    k_6: ["Escort", "Fait changer de camp l'ennemi tout proche.", "Cinq secondes de conversation, et il a oublié le nom de son chef."],
    k_7: ["Zodiac", "Porte 6 troupes d'une rive à l'autre.", "S'il coule, tout le monde coule. Le canard, à l'avant, flotte."],
    k_8: ["Vedette", "Coule les zodiacs, tire sur les rives.", "Un zodiac qui a mal tourné."],
    k_9: ["Larbin", "Démonte les épaves, bâtit, répare. Se bat très mal.", "Un stage, pas payé, avec beaucoup de responsabilités."],
    k_10: ["Lance-roquettes", "Rase bâtiments et tourelles près de l'eau. Craint les vedettes.", "Pour les propriétaires qui tenaient à leur vue sur le fleuve."],
    k_11: ["Katana", "Fauche tout ce qui l'approche. Craint les balles et les tourelles.", "Il a vu un film. Un seul, mais souvent."],
    k_12: ["Fusil d'assaut", "Tire par rafales, de loin, fort contre tireurs et brutes. Craint le contact en nombre.", "Trois balles à chaque fois : deux pour prévenir, une pour s'excuser."],
    k_13: ["Mortier", "Rase tourelles et bâtiments de très loin, si l'un des vôtres les voit. Perdu au contact.", "Un pick-up rouillé, un tube, des feux d'artifice. Le 14 juillet, mais chez les voisins."],
    c_0: ["Repérage", "L'hélico dévoile une zone quelques secondes.", "Il fait semblant de chercher un parking."],
    c_1: ["Raid", "L'hélico mitraille le cercle 5 secondes après l'appel, amis compris.", "Il ne demande pas qui est avec qui."],
    c_2: ["Meute", "Des chiens de casse mordent l'ennemi pendant 28 secondes.", "Puis ils rentrent. Ils ont une gamelle."],
    c_3: ["Patrouille", "La police tire dans le cercle pendant 38 secondes, sur les vôtres aussi.", "Impartiale, pour une fois."],
    c_4: ["Cercle", "Trois cultistes le tracent, puis des démons en sortent et chassent l'ennemi.", "Ne pas marcher sur la craie. Ce n'est pas de la craie."],
    s_0: ["Jumelles", "Les troupes et le chef voient 4 m plus loin.", "Pour surveiller les oiseaux. Surtout ceux d'en face."],
    s_1: ["Béton", "Bâtiments : +40 % de vie.", "On y retrouvera peut-être quelqu'un."],
    s_2: ["Blindage", "Tourelles : +50 % de vie, +30 % de dégâts.", "Le trou au milieu, c'est le contrôle qualité."],
    s_3: ["Clous", "Battes et brutes : +20 % de dégâts.", "Un marteau, dix minutes, et adieu la garantie."],
    s_4: ["Balles creuses", "Tireurs et fusils d'assaut : +20 % de dégâts.", "Moins de métal, plus d'effet. Le marketing adore."],
    s_5: ["Visée laser", "Tireurs et fusils d'assaut : +2 m de portée.", "Fait aussi courir les chats."],
    s_6: ["Gilets", "Toutes les troupes, sauf les chiens : +15 % de vie.", "Écrit GANG dans le dos, au cas où l'on hésiterait."],
    s_7: ["Céramique", "Toutes les troupes, sauf les chiens : encore +20 % de vie.", "Le carreleur n'a pas posé de question."],
    s_8: ["Protéines", "Brutes : +20 % de vie.", "Goût vanille. Enfin, goût."],
    s_9: ["Stéroïdes", "Brutes : frappent 25 % plus vite.", "Lire la notice. Trop tard, il a mangé la notice."],
    s_10: ["Footing", "Battes, tireurs et katanas : courent 12 % plus vite.", "Ils disent que c'est pour la santé."],
    s_11: ["Muselière d'acier", "Chiens : qui les fuit reste 2 secondes par terre, au lieu d'une.", "Elle n'empêche rien. Elle ajoute."],
    s_12: ["Collier à pointes", "Chiens : +40 % de vie.", "Il se trouve très beau."],
    s_13: ["Grande meute", "La meute vient à 8 chiens, au lieu de 6.", "Les deux nouveaux n'ont pas de prénom. Ils ont un surnom."],
    s_14: ["Trousse", "Medics : +50 % de soins.", "Avec de vrais pansements, cette fois."],
    s_15: ["Clinique", "Les blessés guérissent près de ses murs.", "Prend la carte Vitale, ne la rend pas."],
    s_16: ["Perfusion", "Medics : soignent 2 blessés à la fois.", "Partager, c'est guérir."],
    s_17: ["Adrénaline", "Les troupes guérissent seules 4 secondes après un coup, au lieu de 8.", "Il ne sent plus rien. Il ne sent pas bon non plus."],
    s_18: ["Parfum", "Escorts : retournent un ennemi en 3,5 secondes, au lieu de 5.", "Notes de tête : musc. Notes de fond : trahison."],
    s_19: ["Maison close", "Chacune rapporte 0,5 $ de plus par seconde.", "Close, mais très fréquentée."],
    s_20: ["Champagne", "Escorts : 9 secondes de repos après un ennemi retourné, au lieu de 15.", "Notes de frais non communiquées."],
    s_21: ["Confidences", "Leur chef se voit toujours sur le plan.", "Il parle en dormant."],
    s_22: ["Poste de police", "La cabine devient un poste, et permet le repérage : l'hélico dévoile une zone.", "On n'a pas acheté la police. On a acheté les murs."],
    s_23: ["Raid aérien", "Permet le raid : l'hélico mitraille un cercle.", "La facture précise « entretien des espaces verts »."],
    s_24: ["Pots-de-vin", "La patrouille ne tire plus sur les vôtres.", "Une enveloppe, un sourire, et la vue baisse d'un coup."],
    s_25: ["Prêtre", "Les démons vous font 30 % de dégâts en moins, et vous leur en faites 50 % de plus.", "Pas regardant sur les paroissiens."],
    s_26: ["Église de Satan", "Cercle tracé deux fois plus vite, et davantage de molosses.", "Changement de direction, même parking."],
    s_27: ["Rendement", "Labos : +30 % de drogue.", "Le chimiste a découvert le café."],
    s_28: ["Pureté", "Votre drogue se vend 25 % plus cher.", "Bio, local, illégal."],
    s_29: ["Clientèle", "Votre drogue se vend 25 % plus cher, en plus de la pureté.", "Le client est roi. Le roi a mauvaise mine."],
    s_30: ["Livreurs", "Les larbins portent 50 % de drogue en plus.", "Livré en vingt minutes, ou on ne vous connaît pas."],
    s_31: ["Rabatteurs", "Toutes les recrues arrivent 30 % plus vite.", "« Tu fais quoi samedi ? » Voilà, embauché."],
    s_32: ["Dortoirs", "Une maison loge 8 troupes, au lieu de 6.", "Celui du haut ronfle. Celui du bas aussi."],
    s_33: ["Carburateur Malaussi", "Guetteurs et bateaux : 25 % plus vite.", "Plus vite, plus fort, plus réveillé, le voisinage."],
    s_34: ["Longue portée", "Guetteurs : voient à 40 m, au lieu de 32.", "Il éblouit tout le monde, mais il voit bien."],
    s_35: ["Pare-buffle", "Guetteurs et bateaux : +60 % de vie.", "Aucun buffle recensé dans le quartier. Vous voyez, ça marche."],
    s_36: ["Double réservoir", "L'hélico du repérage reste 22 secondes, au lieu de 12.", "Le plein est à vos frais."],
    s_37: ["Roquettes", "Les tourelles tirent des roquettes, et le ponton forme la vedette lance-roquettes.", "La subtilité avait fait son temps."],
    s_38: ["Affûtage", "Katanas : +25 % de dégâts.", "Coupe une feuille de papier en deux. Et ce qu'il y a derrière."],
    s_39: ["Plans de tourelle", "Permet de monter des tourelles.", "Notice en suédois, il reste toujours une vis."],
    s_40: ["Barbelé", "Permet de poser clôtures et portails.", "Le lierre mettait trop longtemps."],
    s_41: ["Barricade", "Clôtures et portails : trois fois plus solides, et ils arrêtent les balles.", "De la tôle, des planches et beaucoup de mauvaise foi."],
  };
  const NQ = window.NQ;
  const board = document.getElementById("tree");
  const read = document.getElementById("tree-read");
  const ROMAN = ["I", "II", "III", "IV"];
  const AGES = ["La rue", "Le quartier", "Le business", "L'empire"];

  // Tout ce qui se pose dans l'arbre : son lieu, son âge, ce qu'il faut avant.
  const nodes = new Map();
  const homeOf = (home) => (home === -1 ? "b_qg" : `b_${home}`);
  const add = (id, data, kind, home, needs) => nodes.set(id, { id, data, kind, home, needs, age: data.age ?? 1 });
  add("b_qg", {}, "build", "b_qg", []);
  const needsOf = (data) => [homeOf(data.home), ...(data.after >= 0 ? [`s_${data.after}`] : [])];
  // Clôture, portail et tourelle n'ont pas de colonne : ils se rangent sous la recherche qui les permet, au dépôt.
  [...NQ.builds, NQ.turret].forEach((data) => ("home" in data ? add(data.id, data, "build", homeOf(data.home), needsOf(data)) : add(data.id, data, "build", data.id, [])));
  NQ.kinds.forEach((data) => add(data.id, data, "unit", homeOf(data.home), needsOf(data)));
  NQ.calls.forEach((data) => add(data.id, data, "call", homeOf(data.home), needsOf(data)));
  NQ.studies.forEach((data) => add(data.id, data, "study", homeOf(data.home), needsOf(data)));
  // Un appel n'a pas d'âge à lui : celui de ce qu'il demande.
  for (const node of nodes.values()) node.age = Math.max(node.age, ...node.needs.map((id) => nodes.get(id).age));

  const make = (tag, name, text) => {
    const el = document.createElement(tag);
    if (name) el.className = name;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const price = (node) => {
    const { cost, dope, respect } = node.data;
    const parts = [];
    if (node.kind === "call") parts.push(`${cost} de respect`);
    else if (cost) parts.push(node.kind === "build" ? `${cost} matériaux` : `${cost} $`);
    if (dope) parts.push(`${dope} doses`);
    if (respect) parts.push(`${respect} de respect`);
    return parts.join(" + ") || "Offert par la maison";
  };

  // Une colonne par lieu, une rangée par âge.
  const lines = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  lines.classList.add("tree__lines");
  lines.setAttribute("aria-hidden", "true");
  board.append(lines, make("div", "tree__corner"));
  const homes = NQ.homes.map(homeOf);
  homes.forEach((home, x) => {
    const head = make("div", "tree__head", TEXTS[home][0]);
    head.style.gridColumn = x + 2;
    board.append(head);
  });
  AGES.forEach((name, y) => {
    const age = make("div", "tree__age");
    age.style.gridRow = y + 2;
    const { cost: toll, respect } = NQ.ages[y];
    age.append(make("b", "", ROMAN[y]), make("span", "", name), make("small", "", toll ? `${toll} $${respect ? ` + ${respect} respect` : ""}` : "d'office"));
    board.append(age);
    homes.forEach((home, x) => {
      const cell = make("div", "tree__cell");
      cell.style.gridArea = `${y + 2} / ${x + 2}`;
      for (const node of nodes.values()) {
        if (node.home !== home || node.age !== y + 1) continue;
        const [title, effect] = TEXTS[node.id];
        const button = make("button", `node node--${node.kind}`);
        button.type = "button";
        const img = make("img");
        Object.assign(img, { src: `icons/${node.id}.png`, alt: "", width: 60, height: 60, loading: "lazy" });
        button.append(img, make("span", "", title));
        button.setAttribute("aria-label", `${title} : ${effect}`);
        button.addEventListener("mouseenter", () => show(node.id));
        button.addEventListener("focus", () => show(node.id));
        button.addEventListener("click", () => show(node.id));
        node.el = button;
        cell.append(button);
      }
      board.append(cell);
    });
  });

  const before = (id, all = new Set()) => {
    all.add(id);
    for (const need of nodes.get(id).needs) if (!all.has(need)) before(need, all);
    return all;
  };
  const KINDS = { build: "Bâtiment", unit: "Unité", call: "Appel", study: "Recherche" };

  function show(id) {
    const node = nodes.get(id);
    const [title, effect, joke] = TEXTS[id];
    const past = before(id);
    const opens = [...nodes.values()].filter((other) => other.needs.includes(id));
    for (const other of nodes.values()) {
      other.el.classList.toggle("is-on", other === node);
      other.el.classList.toggle("is-path", other !== node && past.has(other.id));
      other.el.classList.toggle("is-next", opens.includes(other));
    }
    board.classList.add("is-lit");
    for (const line of lines.children) line.classList.toggle("is-path", past.has(line.dataset.to) || line.dataset.from === id);
    const img = make("img");
    Object.assign(img, { src: `icons/${id}.png`, alt: "", width: 120, height: 120 });
    const text = make("div");
    text.append(make("h3", "", title), make("p", "tree__meta", `${KINDS[node.kind]} · Âge ${ROMAN[node.age - 1]} · ${price(node)}`), make("p", "", effect), make("p", "tree__joke", joke));
    const facts = [];
    if (node.needs.length) facts.push(["Il faut", node.needs]);
    if (opens.length) facts.push(["Ouvre", opens.map((other) => other.id)]);
    for (const [label, ids] of facts) {
      const row = make("p", "tree__fact");
      row.append(make("b", "", `${label} : `), ids.map((one) => TEXTS[one][0]).join(", "));
      text.append(row);
    }
    read.replaceChildren(img, text);
  }

  // Un trait de chaque recherche à ce qu'elle débloque.
  function draw() {
    const origin = board.getBoundingClientRect();
    lines.setAttribute("width", board.scrollWidth);
    lines.setAttribute("height", board.scrollHeight);
    lines.replaceChildren();
    for (const node of nodes.values()) {
      for (const need of node.needs) {
        // Le lieu est en tête de sa colonne : un trait vers lui ne dirait rien.
        if (need.startsWith("b_")) continue;
        const [a, b] = [nodes.get(need).el, node.el].map((el) => el.firstChild.getBoundingClientRect());
        const x = (box) => box.left + box.width / 2 - origin.left;
        const y = (box) => box.top + box.height / 2 - origin.top;
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        // Voisins : tout droit. Sinon par le dessus, pour ne pas paraître passer par une case d'à côté.
        const turn = Math.abs(a.top - b.top) < 4 && Math.abs(x(a) - x(b)) < 110 ? y(a) : b.top - origin.top - 7;
        path.setAttribute("d", `M${x(a)} ${y(a)}V${turn}H${x(b)}V${y(b)}`);
        // D'un lieu à l'autre, il traverse tout l'arbre : seulement quand on regarde l'un des deux.
        if (nodes.get(need).home !== node.home) path.classList.add("is-far");
        path.dataset.from = need;
        path.dataset.to = node.id;
        lines.append(path);
      }
    }
  }
  new ResizeObserver(draw).observe(board);
  draw();
})();
