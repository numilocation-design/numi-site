/*
  Formulaire de réservation : une question à la fois, avec une barre de progression en haut.
  Chaque bloc .champ du formulaire est une question. Sans JavaScript, toutes les questions s'affichent comme avant.
  Ce fichier ne change rien à l'envoi (voir formulaire.js).
  Textes : en français par défaut ; une page dans une autre langue les donne dans les attributs data-texte-* du formulaire.
*/
(function () {
  // Image de l'ourson à côté de ce script (fonctionne aussi depuis /en/).
  const script = document.currentScript;
  const imageOurson = script && script.src ? new URL("ourson.png", script.src).href : "assets/ourson.png";
  const form = document.getElementById("formulaire-reservation");
  if (!form) return;

  const questions = Array.from(form.querySelectorAll(".champ"));
  const total = questions.length;
  const envoyer = form.querySelector("button[type=submit]");
  if (!total || !envoyer) return;
  let actuelle = 0;

  // Barre de progression, tout en haut du formulaire.
  const progression = document.createElement("div");
  progression.className = "progression";
  // L'ourson du logo avance sur la barre jusqu'au drapeau d'arrivée. Pas de texte visible ; les lecteurs d'écran lisent « Étape X sur 3 ».
  progression.innerHTML =
    '<div class="progression-piste">' +
      '<div class="progression-barre" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '"><span></span></div>' +
      '<img class="progression-ourson" src="' + imageOurson + '" alt="" aria-hidden="true">' +
    '</div>' +
    '<span class="progression-arrivee" aria-hidden="true">🏁</span>';
  form.insertBefore(progression, form.firstChild);
  const barre = progression.querySelector(".progression-barre");
  const remplissage = barre.querySelector("span");
  const ourson = progression.querySelector(".progression-ourson");

  // Place l'ourson et remplit la barre (0 = départ, 1 = arrivée).
  function avancerOurson(part) {
    const pct = (part * 100).toFixed(2) + "%";
    remplissage.style.width = pct;
    ourson.style.left = pct;
    ourson.style.transform = "translateX(-" + pct + ")";
    ourson.classList.remove("saute");
    void ourson.offsetWidth; // relance la petite animation de saut
    ourson.classList.add("saute");
  }

  // Boutons Précédent / Suivant ; le bouton d'envoi apparaît à la dernière question.
  const nav = document.createElement("div");
  nav.className = "formulaire-nav";
  const precedent = document.createElement("button");
  precedent.type = "button";
  precedent.className = "bouton bouton-contour";
  precedent.textContent = form.dataset.textePrecedent || "Précédent";
  const suivant = document.createElement("button");
  suivant.type = "button";
  suivant.className = "bouton bouton-plein";
  suivant.textContent = form.dataset.texteSuivant || "Suivant";
  envoyer.parentNode.insertBefore(nav, envoyer);
  nav.append(precedent, suivant, envoyer);

  form.classList.add("en-etapes");
  // Une seule colonne en mode étapes (même si une ancienne feuille de style est en cache).
  form.querySelectorAll(".deux-colonnes").forEach(function (d) { d.style.display = "block"; });

  function champsDe(q) {
    return Array.from(q.querySelectorAll("input, select, textarea"));
  }

  function afficher(i, donnerFocus) {
    actuelle = Math.max(0, Math.min(total - 1, i));
    questions.forEach(function (q, n) {
      q.classList.toggle("question-active", n === actuelle);
      q.hidden = n !== actuelle; // cache les autres questions, même sans la nouvelle feuille de style
    });
    const derniere = actuelle === total - 1;
    precedent.hidden = actuelle === 0;
    suivant.hidden = derniere;
    envoyer.hidden = !derniere;
    barre.setAttribute("aria-valuenow", String(actuelle + 1));
    const modele = form.dataset.texteProgression || "Étape {n} sur {total}";
    barre.setAttribute("aria-valuetext", modele.replace("{n}", actuelle + 1).replace("{total}", total));
    avancerOurson(actuelle / total);
    if (actuelle === 1 && window.numiCompter) window.numiCompter("formulaire-etape-2"); // statistiques : nom d'événement seulement
    if (donnerFocus) {
      const premier = champsDe(questions[actuelle])[0];
      if (premier) premier.focus({ preventScroll: true });
    }
  }

  // Vérifie la question affichée avant de passer à la suivante.
  function questionValide() {
    const champs = champsDe(questions[actuelle]);
    for (const c of champs) {
      if (!c.checkValidity()) { c.reportValidity(); return false; }
    }
    return true;
  }

  function avancer() {
    if (questionValide()) afficher(actuelle + 1, true);
  }

  suivant.addEventListener("click", avancer);
  precedent.addEventListener("click", function () { afficher(actuelle - 1, true); });

  // Entrée passe à la question suivante (sauf dans la zone de texte libre et à la dernière question).
  form.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || e.target.tagName === "TEXTAREA" || e.target.tagName === "BUTTON") return;
    if (actuelle < total - 1) { e.preventDefault(); avancer(); }
  });

  // Un choix Samedi / Dimanche fait passer tout seul à l'étape suivante, seulement si l'étape n'a pas d'autre question.
  form.addEventListener("change", function (e) {
    const seulementDesChoix = champsDe(questions[actuelle]).every(function (c) { return c.type === "radio"; });
    if (e.target.type === "radio" && seulementDesChoix && questions[actuelle].contains(e.target) && actuelle < total - 1) {
      setTimeout(avancer, 250);
    }
  });

  // Formulaire complet : l'ourson arrive au drapeau.
  form.addEventListener("submit", function () {
    if (form.checkValidity()) avancerOurson(1);
  });

  // Après un envoi réussi (le formulaire est vidé), on revient à la première question.
  form.addEventListener("reset", function () { setTimeout(function () { afficher(0, false); }, 0); });

  afficher(0, false);
})();
