/* Ana sayfa: tanıtım, adımlar, tarihler, düğmeler (data/site.json). */
(function () {
  'use strict';
  var Y = window.Yuzey;
  var hedef = document.getElementById('ana-icerik');

  Y.site.then(function (d) {
    var a = d.ana || {};
    var h = '';

    h += '<section class="tanitim" aria-label="Tanıtım">';
    (a.tanitim || []).forEach(function (p) { h += '<p>' + Y.fmt(p) + '</p>'; });
    h += '<div class="dugmeler">' +
      Y.baglanti(a.cta_birincil && a.cta_birincil.href, a.cta_birincil && a.cta_birincil.metin, 'dugme dugme-ana') +
      Y.baglanti(a.cta_ikincil && a.cta_ikincil.href, a.cta_ikincil && a.cta_ikincil.metin, 'dugme dugme-ikincil') +
      '</div></section>';

    h += '<section aria-labelledby="adim-baslik"><h2 id="adim-baslik" class="bolum-baslik">' + Y.fmt(a.adimlar_baslik) + '</h2>';
    h += '<ol class="adimlar">';
    (a.adimlar || []).forEach(function (s, i) {
      h += '<li class="kart kraterli"><span class="no">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<h3>' + Y.fmt(s.baslik) + '</h3><p>' + Y.fmt(s.metin) + '</p></li>';
    });
    h += '</ol></section>';

    h += '<section aria-labelledby="tarih-baslik"><h2 id="tarih-baslik" class="bolum-baslik">' + Y.fmt(a.tarihler_baslik) + '</h2>';
    h += '<ol class="tarihler">';
    (d.tarihler || []).forEach(function (t) {
      h += '<li><span class="tarih">' + Y.fmt(t.tarih) + '</span><span class="tarih-etiket">' + Y.fmt(t.etiket) + '</span></li>';
    });
    h += '</ol></section>';

    hedef.innerHTML = h;
  }).catch(function () { Y.hataGoster(hedef); });
})();
