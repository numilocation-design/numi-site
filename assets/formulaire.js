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
  champs: {
    prenom: "entry.2078265232",
    courriel: "entry.1372240799",
    telephone: "entry.98613356", // facultatif
    age: "entry.1089126943",
    taille: "entry.1406759575",
    sexe: "entry.2120306576",
    jour: "entry.976503761",
    ville: "entry.803615402",
    question: "entry.879700229"
  },
  // Questions obligatoires dans le Google Forms mais facultatives sur le site :
  // si le parent les laisse vides, on envoie « Non précisé » pour que Google accepte la réponse.
  parDefaut: {
    age: "Non précisé",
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
      message.textContent = form.dataset.texteBientot || "Les réservations ouvrent bientôt. Revenez dans quelques jours, ou écrivez-nous à numi.location@gmail.com.";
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
      message.textContent = form.dataset.texteMerci || "Merci! Votre place est réservée. On vous écrit par courriel pour confirmer les détails en janvier.";
    } catch (err) {
      message.textContent = form.dataset.texteErreur || "Oups, l'envoi n'a pas fonctionné. Réessayez, ou écrivez-nous à numi.location@gmail.com.";
    } finally {
      bouton.disabled = false;
    }
  });
})();
