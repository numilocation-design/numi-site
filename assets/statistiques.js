/*
  Compteur de visites GoatCounter (numi.goatcounter.com), approuvé par le fondateur le 21 déc. 2026,
  mis en ligne avec l'avis de confidentialité qui le mentionne (sections 5 et 10).
  Ce fichier doit être chargé AVANT count.js.

  Règles (A6) :
  - aucun témoin, aucun stockage local ajouté par notre code ;
  - les événements n'envoient que leur nom, jamais le contenu d'un champ ;
  - les paramètres d'adresse autres que utm_* (fbclid de Meta, etc.) ne sont jamais envoyés.
*/
(function () {
  // 1. Retire de l'adresse les paramètres autres que utm_* (ex. fbclid), sans recharger la page.
  //    count.js envoie location.search : il ne reste donc que les repères utm, sans donnée personnelle.
  try {
    var url = new URL(window.location.href);
    var garde = new URLSearchParams();
    url.searchParams.forEach(function (valeur, nom) {
      if (/^utm_[a-z]+$/.test(nom)) garde.append(nom, valeur);
    });
    var recherche = garde.toString();
    var nouvelle = url.pathname + (recherche ? "?" + recherche : "") + url.hash;
    if (nouvelle !== url.pathname + url.search + url.hash) {
      window.history.replaceState(window.history.state, "", nouvelle);
    }
  } catch (e) { /* vieux navigateur : on laisse l'adresse telle quelle */ }

  // 2. Réglages de count.js : le chemin compté est seulement la page, sans aucun paramètre.
  window.goatcounter = {
    path: function (p) { return String(p || "/").split("?")[0].split("#")[0] || "/"; }
  };

  // 3. Événements de l'entonnoir : seulement un nom fixe, une seule fois par chargement de page.
  var dejaComptes = {};
  window.numiCompter = function (nom) {
    if (dejaComptes[nom]) return;
    dejaComptes[nom] = true;
    var essayer = function (essais) {
      if (window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: nom, title: nom, event: true });
      } else if (essais > 0) {
        setTimeout(function () { essayer(essais - 1); }, 500); // count.js est chargé en async
      }
    };
    essayer(10);
  };

  // « formulaire-ouvert » : le parent ouvre la fenêtre de réservation, ou commence à remplir le formulaire de la page.
  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("formulaire-reservation");
    if (form) form.addEventListener("focusin", function () { window.numiCompter("formulaire-ouvert"); });
  });
})();
