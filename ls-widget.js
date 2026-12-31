(function () {
  var el = document.getElementById('ls-widget');
  if (!el) return;

  var BLOG_URL = 'https://www.linksdaselva.online';
  var ref = encodeURIComponent(el.getAttribute('data-ref') || 'parceiro');
  var qtd = Math.min(Math.max(parseInt(el.getAttribute('data-qtd'), 10) || 4, 1), 10);
  var imgSize = Math.min(Math.max(parseInt(el.getAttribute('data-img'), 10) || 56, 32), 160);
  var layout = (el.getAttribute('data-layout') || 'vertical').toLowerCase();

  var style = document.createElement('style');
  style.textContent =
    '#ls-widget{font-family:Arial,sans-serif;background:#fff;border:1px solid #e5e7eb;border-top:3px solid #7a33eb;border-radius:10px;padding:12px}' +
    '.ls-w-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:13px;font-weight:700;color:#111827}' +
    '.ls-w-top a{color:#7a33eb;text-decoration:none;font-size:11px}' +
    '.ls-w-list{display:flex;gap:10px;flex-direction:' + (layout === 'horizontal' ? 'row' : 'column') + ';flex-wrap:wrap}' +
    '.ls-w-item{display:flex;align-items:center;gap:8px;text-decoration:none;color:#1f2937;padding:6px;border-radius:8px;flex:' + (layout === 'horizontal' ? '1 1 180px' : 'none') + '}' +
    '.ls-w-item:hover{background:#f5f3ff}' +
    '.ls-w-item img{width:' + imgSize + 'px!important;height:' + imgSize + 'px!important;object-fit:cover;border-radius:6px;flex-shrink:0}' +
    '.ls-w-title{font-size:12px;line-height:1.3;font-weight:600}';
  document.head.appendChild(style);

  var cbName = 'lsFeedCb_' + Math.random().toString(36).slice(2, 8);
  window[cbName] = function (data) {
    var entries = (data && data.feed && data.feed.entry) ? data.feed.entry.slice() : [];
    entries.sort(function () { return Math.random() - 0.5; });
    entries = entries.slice(0, qtd);

    var utm = 'utm_source=' + ref + '&utm_medium=widget&utm_campaign=selva';
    var items = entries.map(function (e) {
      var title = (e.title && e.title.$t) || 'Post da Selva';
      var href = BLOG_URL;
      if (e.link) {
        for (var i = 0; i < e.link.length; i++) {
          if (e.link[i].rel === 'alternate') { href = e.link[i].href; break; }
        }
      }
      href += (href.indexOf('?') === -1 ? '?' : '&') + utm;
      var thumb = (e.media$thumbnail && e.media$thumbnail.url)
        ? e.media$thumbnail.url.replace(/\/s72(-c)?\//, '/w' + (imgSize * 2) + '-h' + (imgSize * 2) + '-p/')
        : '';
      return '<a class="ls-w-item" href="' + href + '" target="_blank" rel="noopener">' +
        (thumb ? '<img src="' + thumb + '" alt="' + title.replace(/"/g, '&quot;') + '" loading="lazy"/>' : '') +
        '<span class="ls-w-title">' + title + '</span></a>';
    }).join('');

    el.innerHTML =
      '<div class="ls-w-top"><span>Links da Selva</span><a href="' + BLOG_URL + '/?' + utm + '" target="_blank" rel="noopener">Ver mais</a></div>' +
      '<div class="ls-w-list">' + items + '</div>';
    delete window[cbName];
  };

  var s = document.createElement('script');
  s.src = BLOG_URL + '/feeds/posts/default?alt=json-in-script&max-results=25&callback=' + cbName;
  document.body.appendChild(s);
})();
