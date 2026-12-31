"use strict";
// Le partage (`.share`) : les liens marchent sans script ; celui-ci ajoute la copie du lien et, quand le
// navigateur la propose, la feuille de partage du téléphone, seul chemin vers Instagram.
document.querySelectorAll(".share").forEach((box) => {
  const url = document.querySelector('meta[property="og:url"]').content;
  const add = (label, action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn--ghost btn--small";
    button.textContent = label;
    button.addEventListener("click", () => action(button));
    box.append(button);
  };
  add("Copier le lien", async (button) => {
    try {
      await navigator.clipboard.writeText(url);
      button.textContent = "Lien copié";
      setTimeout(() => { button.textContent = "Copier le lien"; }, 2000);
    } catch { prompt("Le lien à copier :", url); }
  });
  if (navigator.share) add("Autre…", () => navigator.share({ title: document.title, url }).catch(() => {}));
});
// La bande-annonce et le baladeur ne jouent pas ensemble.
const trailer = document.getElementById("trailer");
if (trailer) {
  const music = document.getElementById("amp-audio");
  trailer.addEventListener("play", () => {
    music.pause();
    // Déplié, il couvre le bouton plein écran.
    document.getElementById("amp").classList.add("is-mini");
  });
  music.addEventListener("play", () => trailer.pause());
}
