/*
  Formulaire de réservation nümi.
  Les réponses sont envoyées au formulaire Google Forms de nümi (compte numi.location@gmail.com),
  Aucun outil de statistiques, aucun témoin.

  TANT QUE "action" EST VIDE, RIEN N'EST ENVOYÉ : le formulaire affiche un message d'attente.
  Pour l'ouvrir (seulement avec l'accord du fondateur ET l'avis de confidentialité en ligne) :
    1. Publier le formulaire Google Forms.
    2. Copier son adresse .../formResponse dans "action".
    3. Copier les identifiants "entry.XXXX" de chaque question dans "champs".
*/
const GOOGLE_FORMS = {
  // Formulaire « nümi — Réserver ma place » (compte numi.location@gmail.com), publié le 4 déc. 2026.
  action: "https://docs.google.com/forms/d/e/1FAIpQLSfaoixuWQKP4suPcGvD1_j8BVGtVbPgZ8nljWu1yO0OebgJGw/formResponse",
  // Formulaire allégé (19 déc. 2026) : 4 questions sur le site.
  // AVANT LA MISE EN LIGNE : dans Google Forms, rendre facultatives les questions retirées du site
  // (âge, sexe, jour de livraison, téléphone, question). Sinon Google refuse la réponse sans le dire (envoi no-cors).
  champs: {
    prenom: "entry.2078265232",
    courriel: "entry.1372240799",
    taille: "entry.1406759575",
    ville: "entry.803615402"
  },
  // Question obligatoire dans le Google Forms mais facultative sur le site :
  // si le parent la laisse vide, on envoie « Non précisé » pour que Google accepte la réponse.
  parDefaut: {
    ville: "Non précisé"
  }
};

(function () {
  const form = document.getElementById("formulaire-reservation");
  const message = document.getElementById("message-formulaire");
  if (!form) return;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    message.textContent = "";

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!GOOGLE_FORMS.action) {
      message.textContent = form.dataset.texteBientot || "Le formulaire est indisponible pour le moment. Écrivez-nous à numi.location@gmail.com.";
      return;
    }

    const donnees = new FormData(form);
    const envoi = new URLSearchParams();
    for (const [nom, entree] of Object.entries(GOOGLE_FORMS.champs)) {
      const saisie = (donnees.get(nom) || "").toString().trim();
      const valeur = saisie || GOOGLE_FORMS.parDefaut[nom] || "";
      if (entree && valeur) envoi.append(entree, valeur);
    }

    const bouton = form.querySelector("button[type=submit]");
    bouton.disabled = true;
    try {
      // Google Forms ne renvoie pas de réponse lisible (mode no-cors) : on considère l'envoi réussi s'il n'y a pas d'erreur réseau.
      await fetch(GOOGLE_FORMS.action, { method: "POST", mode: "no-cors", body: envoi });
      form.reset();
      if (window.numiCompter) window.numiCompter("formulaire-envoye"); // statistiques : nom d'événement seulement
      message.textContent = form.dataset.texteMerci || "Merci! Votre place est réservée. On vous écrit par courriel pour confirmer les détails en janvier.";
    } catch (err) {
      message.textContent = form.dataset.texteErreur || "Oups, l'envoi n'a pas fonctionné. Réessayez, ou écrivez-nous à numi.location@gmail.com.";
    } finally {
      bouton.disabled = false;
    }
  });
})();
