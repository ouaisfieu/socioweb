// Filtre de l'atlas. Sans JavaScript, toutes les fiches restent visibles.
(function () {
  var form = document.querySelector('.filtre'), q = document.getElementById('q'), compte = document.getElementById('compte');
  if (!form) return;
  var plat = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' '); };
  var fiches = [].slice.call(document.querySelectorAll('.fiches li')).map(function (li) { return { li: li, t: plat(li.dataset.t) }; });
  var familles = [].slice.call(document.querySelectorAll('.famille'));
  form.hidden = false;
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  q.addEventListener('input', function () {
    var mots = plat(q.value).split(/\s+/).filter(Boolean), n = 0;
    fiches.forEach(function (f) {
      var ok = mots.every(function (m) { return f.t.indexOf(m) > -1; });
      f.li.hidden = !ok; if (ok) n++;
    });
    familles.forEach(function (s) { s.hidden = !s.querySelector('.fiches li:not([hidden])'); });
    compte.textContent = !mots.length ? '' : n === 0 ? 'Aucune fiche. Essayez un mot plus court.' : n === 1 ? '1 fiche' : n + ' fiches';
  });
})();
