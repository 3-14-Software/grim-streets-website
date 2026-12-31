// Grim Streets : l'arbre des compétences. Ce qui se compte vient du jeu (`data.js`), les textes d'ici, par identifiant :
// [nom, ce que ça fait, ce qu'on en pense, l'atout du rang affûté, nom du légendaire, son effet, comment on le mérite].
"use strict";
(() => {
  const TEXTS = {
    sweep: ["Coup circulaire", "Ray tourne sur lui-même et fauche tout autour.", "Comme une valse, mais tout le monde a mal aux pieds.", "Chaque mort rend de l'adrénaline.", "Le Manège", "Bouton tenu, il enchaîne les tours en avançant.", "6 ennemis touchés d'un seul tour"],
    kick: ["Coup de pied", "Repousse un ennemi d'un coup de botte.", "La seule technique connue d'office. Il l'avait gardée pour les portes.", "Jetée contre un mur ou un voisin, la cible tombe.", "Strike", "La cible part comme une boule et renverse les quilles.", "20 ennemis jetés contre un mur"],
    charge: ["Charge", "Fonce tout droit et renverse ce qui gêne.", "Le chemin le plus court entre deux points passe par quelqu'un.", "Le premier touché tombe à terre.", "Le Train de marchandises", "Tous tombent, les balles font moitié moins mal, et la suivante est gratuite s'il tue.", "5 ennemis traversés d'une charge"],
    headbutt: ["Coup de boule", "Un coup de tête qui sonne l'ennemi.", "Il faut bien que la tête serve à quelque chose.", "Un ennemi sonné encaisse 25 % de plus.", "Le Bisou de Glasgow", "Sonne aussi les voisins, et les chefs comme les autres.", "15 ennemis achevés sonnés"],
    throw: ["Projection", "Soulève un ennemi et le jette sur les autres.", "Le recyclage commence par un geste simple.", "Contre un mur : moitié plus de dégâts. Le chien se jette aussi.", "Le Déménageur", "Touche tenue, l'ennemi sert de bouclier, puis part.", "20 ennemis jetés sur d'autres"],
    combo: ["Enchaînement", "Une rafale de coups sur la même cible.", "Au cas où elle n'aurait pas compris les quatre premiers.", "Le dernier coup sonne.", "La Leçon", "Si la cible meurt, la leçon passe au voisin, trois fois au plus.", "3 morts en 3 enchaînements de suite"],
    parry: ["Parade", "Bloque les coups de face, puis riposte.", "La politesse : on attend son tour, puis on rend.", "Pare aussi les morsures, et la riposte sonne.", "Intouchable", "Une lame dévie une balle de face sur deux.", "25 ripostes"],
    double_tap: ["Doublé", "Deux balles coup sur coup, même cible.", "La seconde, c'est pour être poli.", "La cible recule de 2 m et cesse de viser.", "Le Mozambique", "Une troisième balle part d'office, trois fois plus forte.", "25 ennemis abattus d'un doublé"],
    kneecap: ["Tir aux jambes", "Une balle dans la jambe : la cible boite.", "Il voulait courir. Il voulait.", "La cible tombe à terre.", "La Rotule", "À terre 5 secondes, elle hurle, et les siens hésitent.", "10 ennemis arrêtés en pleine charge"],
    spray: ["Arrosage", "Une rafale en éventail, pour les groupes.", "Quand on ne sait plus qui a commencé.", "Les touchés reculent d'un mètre.", "Le Tour du propriétaire", "Tout le chargeur, en tournant sur 360 degrés.", "5 ennemis touchés d'un arrosage"],
    quick_draw: ["Dégaine éclair", "Tire sans lâcher l'arme de mêlée.", "Une main pour la batte, l'autre pour le dernier mot.", "Aucune dispersion, et le tireur d'en face cesse de viser.", "Plus vite que son ombre", "Part toute seule sur qui met Ray en joue, toutes les 10 secondes.", "10 tireurs abattus pendant qu'ils visaient"],
    aimed: ["Tir posé", "Prend son temps : un tir précis et lourd.", "Inspirez. Expirez. Facturez.", "Traverse le premier corps.", "Une balle, un nom", "Six fois plus fort sur qui ne s'occupe pas de Ray.", "15 ennemis abattus sans l'avoir vu"],
    dodge: ["Esquive", "Une roulade qui évite coups et balles.", "Le blouson, lui, n'évite rien.", "Le coup qui suit dans la seconde fait moitié plus mal.", "L'Anguille", "Deux roulades en réserve, et l'ennemi traversé reste dos tourné.", "40 coups esquivés"],
    sprint: ["Sprint", "Court plus vite, le temps de fuir.", "Ce n'est pas de la lâcheté, c'est du cardio.", "Rien ne le renverse pendant le sprint.", "Les Jambes à son cou", "Tant qu'il ne frappe pas, il court à travers les ennemis.", "Semer 5 fois la police à 3 étoiles"],
    glare: ["Regard de Mad Dog", "Un regard, et les ennemis devant lui fuient.", "Il pensait à sa facture d'hôpital.", "Un voyou resté seul s'enfuit pour de bon.", "Lâche ça", "Les plus proches lâchent leur arme.", ""],
    holdup: ["Braquage", "Braque un passant ou un commerçant.", "Un distributeur, mais avec une conversation.", "Marche aussi sur un voyou isolé et mal en point.", "Haut les mains, tout le monde", "Tous les civils à 8 m paient.", "10 caisses vidées sans une étoile"],
    taunt: ["Provocation", "Attire sur lui les ennemis alentour.", "Il a dit un mot sur leur mère. Un seul a suffi.", "Leur premier coup se voit venir de loin.", "Viens chercher", "Le premier coup de chacun le manque.", "10 passants sauvés"],
    pump: ["Monter en pression", "Remplit la jauge et l'empêche de retomber.", "Respiration, colère, respiration, colère.", "25 % d'adrénaline en plus pendant ce temps.", "Le Rouge aux yeux", "Une demi-jauge d'un coup, et la première technique est gratuite.", "3 îlots vidés sans jauge à zéro"],
    finisher: ["Coup de grâce", "Achève un ennemi mal en point.", "Par compassion. Officiellement.", "Ceux qui le voient hésitent.", "Sans témoin", "S'il tue, le suivant est gratuit.", "5 coups de grâce en 10 secondes"],
    grit: ["Serrer les dents", "Change l'adrénaline en points de vie.", "Son médecin n'approuve pas. Son médecin est mort.", "Lève boiterie, saignement et brûlure.", "Dur à cuire", "Une fois par jour, un coup fatal vide la jauge à sa place.", "10 combats gagnés sous 10 % de vie"],
    berserk: ["Chien enragé", "Brûle la jauge : frappe plus fort, plus vite.", "C'est de là que vient le surnom.", "Chaque mort prolonge la rage d'une seconde.", "Mad Dog", "Tant que la rage dure, il ne meurt pas.", ""],
    hurl: ["Lancer d'arme", "Jette l'arme qu'il tient en main.", "La batte n'a jamais été aussi loin de chez elle.", "Une lame traverse, et l'arme suivante vient en main.", "Retour à l'envoyeur", "L'arme revient. Personne ne sait pourquoi. Personne ne demande.", "20 morts d'une arme lancée"],
    bottle: ["Bouteille", "Une bouteille en pleine tête : sonne.", "Consignée.", "Les éclats font saigner autour.", "La Tournée du patron", "Trois pour une, en éventail.", "30 ennemis sonnés"],
    molotov: ["Cocktail Molotov", "Met le feu au sol et à ceux qui y sont.", "Le caviste recommande un rouge.", "Le feu prend aux corps voisins.", "Feu de joie", "Ray ne brûle pas dans son feu, et les brûlés en rallument un.", "5 ennemis en feu à la fois"],
    smoke: ["Fumigène", "Un nuage pour disparaître aux regards.", "Interdit dans les lieux publics. C'est bien le but.", "Dedans, tout le monde tousse et ralentit.", "Rideau", "Dans la fumée, tout coup est un coup en traître.", "5 recherches semées sous la fumée"],
    crackers: ["Pétards", "Un faux échange de tirs attire les ennemis.", "Trois dollars de carton, quinze voyous perplexes.", "Deux camps attirés au même endroit s'empoignent.", "Nouvel An", "La police croit à une fusillade et vient, sans étoile pour Ray.", "5 mêlées provoquées"],
    plastic: ["Pain de plastic", "Une charge collante, qui saute à distance.", "Ne pas confondre avec l'autre pain.", "Le souffle porte à 3 m.", "Le Feu d'artifice", "Huit charges posées au lieu de cinq.", "10 véhicules sautés au plastic"],
    sight: ["Œil du Cornu", "Révèle le culte et les succubes cachées.", "On voit mieux. On dort moins bien.", "Montre aussi les ennemis nommés et le butin légendaire.", "Le Troisième Œil", "Permanent. Il ne se referme plus.", "La corne de la reine, portée à la voyante"],
    ember: ["Lame de braise", "Enflamme son arme, redoutable contre le culte.", "Pratique aussi pour les saucisses.", "Un démon tué ainsi n'est pas rappelé tout de suite.", "Le Tison", "Le coup circulaire laisse un cercle de feu.", "Le grand prêtre abattu 3 nuits"],
    thrall: ["Diablotin retourné", "Un démon mineur se bat pour lui.", "Meilleur salaire, meilleure mutuelle.", "Deux à la fois.", "Le Chenil", "Trois, jusqu'à l'aube.", "Le grimoire du Cornu, lu chez la voyante"],
    salt: ["Cercle de sel", "Un cercle que les démons ne passent pas.", "Sel fin, cadre légal flou.", "Un démon au bord prend un coup et recule.", "Terre consacrée", "Tracé sur un cercle rituel, il le fait taire une minute.", "Les deux cercles éteints la même nuit"],
    hex: ["Mauvais œil", "Maudit un ennemi : il encaisse davantage.", "Cinq bougies, un nom, et une très mauvaise semaine.", "La marque saute au plus proche, trois fois.", "Le Baiser de la succube", "Un marqué finit par se battre pour Ray.", "10 succubes abattues"],
    thick_hide: ["Cuir épais", "Encaisse mieux tous les coups.", "À force, on ne sent plus que la pluie.", "Encore un peu plus épais.", "Increvable", "La vie remonte seule jusqu'à 65 %.", "5 000 dégâts encaissés"],
    hot_blood: ["Sang chaud", "Garde son adrénaline plus longtemps.", "Il est encore énervé d'hier.", "La jauge attend 13 secondes avant de retomber.", "Sang bouillant", "La jauge ne retombe plus sous le quart.", "20 jauges pleines"],
    sure_hands: ["Mains sûres", "Recharge plus vite ses armes à feu.", "Quinze ans de métier, dont trois à l'essuyer.", "Change d'arme sans délai.", "Prestidigitateur", "Une esquive recharge l'arme à feu.", "100 rechargements en combat"],
    backstab: ["Coup en traître", "Frappe plus fort de dos ou par surprise.", "L'honneur, c'est pour ceux qui survivent.", "45 % de dégâts en plus.", "Le Couteau dans le dos", "Sur une cible intacte, il sonne 2 secondes.", "50 coups en traître"],
    deep_pockets: ["Poches profondes", "Porte plus d'objets dans la même case.", "Huit bouteilles, aucune ne tinte. Du grand art.", "Des piles de 8, au lieu de 4.", "Sac sans fond", "Une rangée de plus au sac.", "1 000 $ vendus au prêteur"],
    patter: ["Baratin", "Achète moins cher, revend plus cher.", "« C'est tombé d'un camion. » Le camion passait, c'est vrai.", "Prix en baisse de 15 %, rachats en hausse de 30 %.", "L'Ardoise", "Jusqu'à 100 $ de crédit chez les commerçants.", "3 000 $ dépensés"],
    low_profile: ["Profil bas", "Bandes et témoins le repèrent de moins loin.", "Difficile, avec ces épaules.", "Il faut presque lui marcher dessus.", "Monsieur Tout-le-monde", "Une étoile s'éteint 10 secondes plus tôt.", "10 recherches semées sans caution"],
    marksman: ["Œil du tireur", "Tire plus droit et plus loin.", "Il ferme l'autre pour ne pas voir le prix des balles.", "Presque moitié moins de dispersion.", "Gâchette", "La première balle d'un chargeur plein porte double.", "200 balles au but"],
    scavenger: ["Charognard", "Trouve plus d'armes et de soins sur les morts.", "Ils n'en auront plus l'usage, il a vérifié.", "Une arme lâchée sur trois morts, au lieu d'une sur cinq.", "Fossoyeur", "Tout mort laisse quelques dollars de plus, démons compris.", "500 ennemis tués"],
    brawler: ["Bagarreur né", "Frappe plus fort à mains nues.", "Sa mère disait « vif ».", "Le coup circulaire se fait aussi aux poings.", "Les Poings de Mad Dog", "Un coup de poing sur cinq sonne.", "Un chef de bande abattu aux poings"],
  };
  const FAMILIES = [
    ["brawl", "Bagarre", "#c8443c"], ["guns", "Tir", "#4f83cc"], ["street", "Rue", "#3aa394"], ["rage", "Rage", "#e08433"],
    ["throw", "Lancer", "#6fae45"], ["occult", "Occulte", "#9a5bd0"], ["passive", "Passif", "#9a939f"],
  ];
  const MASTERS = { coach: "le coach", bouncer: "le videur, la nuit", gunsmith: "l'armurier", vintner: "le caviste", psychic: "la voyante" };
  const FINDS = { bottle: "À la première bouteille ramassée", plastic: "Au premier pain de plastic reçu", ember: "Le grand prêtre abattu" };
  const board = document.getElementById("skills");
  const read = document.getElementById("skills-read");

  const make = (tag, name, text) => {
    const el = document.createElement(tag);
    if (name) el.className = name;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  const learned = (skill) => {
    const level = skill.level ? `, niveau ${skill.level}` : "";
    if (skill.learn === "known") return "Connue au départ";
    if (skill.learn === "find") return FINDS[skill.id];
    if (skill.learn === "memory") return `Un souvenir : 1 point${level}`;
    const price = skill.price ? `${skill.price} $` : skill.trade_text.toLowerCase();
    return `Chez ${MASTERS[skill.master]} : ${price}${level}`;
  };

  const buttons = [];
  FAMILIES.forEach(([family, title, tint]) => {
    const branch = make("section", "branch");
    branch.style.setProperty("--tint", tint);
    branch.append(make("h3", "", title));
    const list = make("ul");
    // Du plus facile à apprendre au plus tardif : l'ordre où on les rencontre.
    const skills = window.SKILLS.filter((skill) => skill.family === family).sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
    for (const skill of skills) {
      const item = make("li");
      const button = make("button", "skill");
      button.type = "button";
      const img = make("img");
      Object.assign(img, { src: `assets/skills/icons/${skill.id}.png`, alt: "", width: 24, height: 24, loading: "lazy" });
      button.append(img, make("span", "", TEXTS[skill.id][0]));
      for (const event of ["mouseenter", "focus", "click"]) button.addEventListener(event, () => show(skill, title, button));
      // Sur un petit écran, la fiche vient sous la famille touchée : en bas de l'arbre, on ne la verrait pas.
      button.addEventListener("click", () => {
        if (!matchMedia("(max-width: 760px)").matches) return;
        branch.after(read);
        read.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
      buttons.push(button);
      item.append(button);
      list.append(item);
    }
    branch.append(list);
    board.append(branch);
  });

  function show(skill, family, button) {
    const [title, effect, joke, perk, legend, power, feat] = TEXTS[skill.id];
    for (const other of buttons) other.classList.toggle("is-on", other === button);
    const img = make("img");
    Object.assign(img, { src: `assets/skills/icons/${skill.id}.png`, alt: "", width: 24, height: 24 });
    const text = make("div");
    text.append(make("h3", "", title), make("p", "skills__meta", `${family} · ${learned(skill)}`), make("p", "", effect), make("p", "skills__joke", joke));
    const ranks = make("ol", "ranks");
    const rank = (name, cost, ...what) => {
      const item = make("li");
      item.append(make("b", "", name), make("small", "", cost), ...what);
      ranks.append(item);
    };
    const occult = skill.family === "occult";
    rank(occult ? "Balbutié" : "Rouillé", "appris", occult ? "Le démon rit un peu." : "Ça grince, mais ça tape.");
    rank("Rodé", "1 point", "Comme avant. Presque.");
    rank("Affûté", "2 points, niveau 5", perk);
    rank("Légendaire", feat || "jamais par points", make("strong", "", `${legend}.`), ` ${power}`);
    read.replaceChildren(img, text, ranks);
  }
})();
