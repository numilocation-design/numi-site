// Vidéo de fond de « Comment ça marche » : bouton pause, et arrêt quand la section n'est pas à l'écran.
(function () {
  var video = document.querySelector('.fond-video video');
  var bouton = document.querySelector('.video-pause');
  if (!video || !bouton || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var arretVoulu = false;
  var PAUSE = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>';
  var LECTURE = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>';

  function afficher() {
    bouton.innerHTML = video.paused ? LECTURE : PAUSE;
    bouton.setAttribute('aria-label', video.paused ? bouton.dataset.lecture : bouton.dataset.pause);
  }
  function jouer() {
    var essai = video.play();
    if (essai) essai.catch(function () {}); // lecture refusée (ex. économie d'énergie) : l'image fixe reste
  }

  bouton.addEventListener('click', function () {
    arretVoulu = !video.paused;
    if (arretVoulu) video.pause(); else jouer();
  });
  video.addEventListener('play', afficher);
  video.addEventListener('pause', afficher);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entrees) {
      if (!entrees[0].isIntersecting) video.pause();
      else if (!arretVoulu) jouer();
    }).observe(video);
  }
  afficher();
  bouton.hidden = false;
})();
