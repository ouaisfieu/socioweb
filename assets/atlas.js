// Filtre de l'atlas et fiche au hasard. Sans JavaScript, toutes les fiches restent visibles.
(function () {
  var form = document.querySelector('.filtre'), q = document.getElementById('q'), compte = document.getElementById('compte');
  if (!form) return;
  var plat = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[’']/g, ' '); };
  var tous = [].slice.call(document.querySelectorAll('.fiches li')).map(function (li) {
    return { li: li, t: plat(li.dataset.t), autre: !!li.closest('.ailleurs') };
  });
  var familles = [].slice.call(document.querySelectorAll('.famille'));
  form.hidden = false;
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  q.addEventListener('input', function () {
    var mots = plat(q.value).split(/\s+/).filter(Boolean), n = 0;
    tous.forEach(function (f) {
      var ok = mots.length ? mots.every(function (m) { return f.t.indexOf(m) > -1; }) : !f.autre;
      f.li.hidden = !ok; if (ok) n++;
    });
    familles.forEach(function (s) { s.hidden = !s.querySelector('.fiches li:not([hidden])'); });
    compte.textContent = !mots.length ? '' : n === 0 ? 'Rien pour ce mot. Essayez plus court.' : n === 1 ? '1 page trouvée' : n + ' pages trouvées';
  });
  var h = document.getElementById('hasard'), liens = tous.filter(function (f) { return !f.autre; });
  h.hidden = false;
  h.addEventListener('click', function () { location.href = liens[Math.floor(Math.random() * liens.length)].li.querySelector('a').href; });
})();
