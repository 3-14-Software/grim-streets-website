// No Quarter : la visionneuse de la page principale, sur les liens de capture de cette page.
"use strict";
(() => {
  const viewer = document.getElementById("viewer");
  const img = document.getElementById("viewer-img");
  const cap = document.getElementById("viewer-cap");
  // Une capture par fichier : la galerie d'abord, dans son ordre, puis les cadres qui n'y sont pas.
  const shots = [];
  for (const link of [...document.querySelectorAll('.shots a[href^="shots/"]'), ...document.querySelectorAll('a[href^="shots/"]')]) {
    const href = link.getAttribute("href");
    const alt = link.querySelector("img")?.alt ?? "";
    if (!shots.some((shot) => shot.href === href)) shots.push({ href, alt, caption: link.querySelector("span")?.textContent ?? alt });
  }

  // Sur téléphone, six captures puis un bouton, comme sur la page principale (`style.css`) ; sans script, elles y sont toutes.
  const FOLD = 6;
  const grid = document.querySelector(".shots");
  if (grid.children.length > FOLD) {
    grid.classList.add("shots--folded");
    const more = document.createElement("button");
    more.type = "button";
    more.className = "shots__more";
    more.textContent = `Voir les ${grid.children.length - FOLD} autres captures`;
    more.addEventListener("click", () => {
      grid.classList.remove("shots--folded");
      more.remove();
      grid.children[FOLD].focus({ preventScroll: true });
    });
    grid.after(more);
  }

  let shown = 0;
  let opener = null;

  function show(index) {
    shown = (index + shots.length) % shots.length;
    img.src = shots[shown].href;
    img.alt = shots[shown].alt;
    cap.textContent = `${shown + 1} / ${shots.length} — ${shots[shown].caption}`;
  }
  function close() {
    viewer.hidden = true;
    img.removeAttribute("src");
    if (opener) opener.focus();
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="shots/"]');
    // Un clic modifié (nouvel onglet) garde le lien tel quel.
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.button) return;
    event.preventDefault();
    opener = link;
    show(shots.findIndex((shot) => shot.href === link.getAttribute("href")));
    viewer.hidden = false;
    viewer.querySelector(".viewer__close").focus();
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
})();
