/*
  Fenêtre pop-up de réservation.
  Seul le bouton « Réserver » de l'en-tête (data-ouvre-fenetre) l'ouvre.
  Les autres boutons « Réserver » gardent leur comportement : défiler jusqu'au formulaire.
  Il n'y a qu'un seul formulaire : on le déplace dans la fenêtre à l'ouverture et on le remet à sa place à la fermeture.
  Fermeture : bouton X, touche Échap, ou clic en dehors de la fenêtre.
*/
(function () {
  const fenetre = document.getElementById("fenetre-reservation");
  const form = document.getElementById("formulaire-reservation");
  if (!fenetre || !form || typeof fenetre.showModal !== "function") return; // sans prise en charge : le lien défile simplement

  const corps = fenetre.querySelector(".fenetre-corps");
  const place = document.createComment("place du formulaire");
  form.parentNode.insertBefore(place, form);

  function ouvrir(e) {
    e.preventDefault();
    corps.appendChild(form);
    fenetre.showModal();
    document.documentElement.classList.add("fenetre-ouverte");
    corps.scrollTop = 0;
    if (window.numiCompter) window.numiCompter("formulaire-ouvert"); // statistiques : nom d'événement seulement
  }

  document.querySelectorAll("[data-ouvre-fenetre]").forEach(function (lien) {
    lien.addEventListener("click", ouvrir);
  });

  fenetre.querySelector(".fenetre-fermer").addEventListener("click", function () {
    fenetre.close();
  });

  // Clic sur le fond assombri (en dehors du contenu).
  fenetre.addEventListener("click", function (e) {
    if (e.target === fenetre) fenetre.close();
  });

  // Échap est géré par le navigateur ; dans tous les cas, on remet le formulaire à sa place.
  fenetre.addEventListener("close", function () {
    place.parentNode.insertBefore(form, place.nextSibling);
    document.documentElement.classList.remove("fenetre-ouverte");
  });
})();
