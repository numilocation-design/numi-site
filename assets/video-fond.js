// Vidéo de fond de « Comment ça marche » : départ automatique, bouton pause, arrêt hors écran.
// Si le téléphone refuse la lecture automatique (ex. mode économie d'énergie de l'iPhone),
// une image animée prend la place de la vidéo.
(function () {
  var video = document.querySelector('.fond-video video');
  var bouton = document.querySelector('.video-pause');
  if (!video || !bouton || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var arretVoulu = false;
  var visible = !('IntersectionObserver' in window);
  var secours = null;
  var PAUSE = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>';
  var LECTURE = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>';

  function enMouvement() { return secours ? !secours.hidden : !video.paused; }
  function afficher() {
    var joue = enMouvement();
    bouton.innerHTML = joue ? PAUSE : LECTURE;
    bouton.setAttribute('aria-label', joue ? bouton.dataset.pause : bouton.dataset.lecture);
  }
  function passerAuSecours() {
    if (secours) return;
    secours = document.createElement('img');
    secours.className = 'video-secours';
    secours.alt = '';
    secours.hidden = arretVoulu;
    secours.src = video.dataset.secours;
    video.pause();
    video.hidden = true;
    video.parentNode.insertBefore(secours, video);
    afficher();
  }
  function jouer() {
    if (secours) { secours.hidden = false; afficher(); return; }
    var essai = video.play();
    if (essai) essai.catch(function (erreur) {
      // AbortError : simple pause pendant le chargement. Le reste : lecture refusée ou fichier illisible.
      if (erreur.name !== 'AbortError') passerAuSecours();
    });
  }
  function arreter() {
    if (secours) { secours.hidden = true; afficher(); } else video.pause();
  }

  video.muted = true;
  video.addEventListener('play', afficher);
  video.addEventListener('pause', afficher);
  // Aucun des fichiers vidéo n'est lisible (l'erreur arrive sur la dernière source)
  video.querySelector('source:last-of-type').addEventListener('error', passerAuSecours);
  if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) passerAuSecours();
  bouton.addEventListener('click', function () {
    arretVoulu = enMouvement();
    if (arretVoulu) arreter(); else jouer();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entrees) {
      visible = entrees[entrees.length - 1].isIntersecting;
      if (visible && !arretVoulu) jouer();
      else if (!visible && !secours) video.pause();
    }, { rootMargin: '200px 0px' }).observe(video.parentNode);
  } else {
    jouer();
  }
  // Retour sur l'onglet : certains téléphones laissent la vidéo arrêtée
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && visible && !arretVoulu) jouer();
  });
  afficher();
  bouton.hidden = false;
})();
