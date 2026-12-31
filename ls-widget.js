(function () {
  var el = document.getElementById('ls-widget');
  if (!el) return;

  var BLOG_URL = 'https://www.linksdaselva.online';
  var ref = encodeURIComponent(el.getAttribute('data-ref') || 'parceiro');
  var qtd = Math.min(Math.max(parseInt(el.getAttribute('data-qtd'), 10) || 4, 1), 10);
  var imgHeight = Math.min(Math.max(parseInt(el.getAttribute('data-img'), 10) || 120, 70), 220);
  var layout = (el.getAttribute('data-layout') || 'horizontal').toLowerCase();

  var styleId = 'ls-widget-style';
  var oldStyle = document.getElementById(styleId);
  if (oldStyle) oldStyle.remove();

  var style = document.createElement('style');
  style.id = styleId;
  style.textContent =
    '#ls-widget{' +
      'font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;' +
      'background:#122017;' +
      'border:1px solid #2c4a35;' +
      'border-radius:14px;' +
      'padding:14px;' +
      'color:#f3f7f4;' +
      'box-sizing:border-box;' +
    '}' +
    '.ls-w-top{' +
      'display:flex;' +
      'justify-content:space-between;' +
      'align-items:center;' +
      'margin-bottom:12px;' +
      'padding-bottom:8px;' +
      'border-bottom:1px solid #2c4a35;' +
      'font-size:14px;' +
      'font-weight:800;' +
      'color:#facc15;' +
    '}' +
    '.ls-w-top a{' +
      'color:#a7beae;' +
      'text-decoration:none;' +
      'font-size:11px;' +
      'font-weight:700;' +
      'padding:4px 8px;' +
      'border-radius:6px;' +
      'border:1px solid #2c4a35;' +
      'transition:all 0.2s ease;' +
    '}' +
    '.ls-w-top a:hover{' +
      'color:#111827;' +
      'background:#facc15;' +
      'border-color:#facc15;' +
      'text-decoration:none;' +
    '}' +
    '.ls-w-list{' +
      'display:grid;' +
      'gap:12px;' +
      'grid-template-columns:' + (layout === 'horizontal' ? 'repeat(auto-fill, minmax(170px, 1fr))' : '1fr') + ';' +
    '}' +
    '.ls-w-card{' +
      'display:flex;' +
      'flex-direction:column;' +
      'background:#182a1e;' +
      'border:1px solid #2c4a35;' +
      'border-radius:10px;' +
      'overflow:hidden;' +
      'text-decoration:none !important;' +
      'color:#f3f7f4;' +
      'transition:transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;' +
    '}' +
    '.ls-w-card:hover{' +
      'transform:translateY(-3px);' +
      'border-color:#facc15;' +
      'background:#1f3627;' +
      'box-shadow:0 8px 20px rgba(0,0,0,0.35);' +
      'text-decoration:none !important;' +
    '}' +
    '.ls-w-thumb{' +
      'width:100%;' +
      'height:' + imgHeight + 'px;' +
      'overflow:hidden;' +
      'background:#0b140e;' +
      'position:relative;' +
    '}' +
    '.ls-w-thumb img{' +
      'width:100% !important;' +
      'height:100% !important;' +
      'object-fit:cover;' +
      'display:block;' +
      'transition:transform 0.35s ease;' +
    '}' +
    '.ls-w-card:hover .ls-w-thumb img{' +
      'transform:scale(1.06);' +
    '}' +
    '.ls-w-body{' +
      'padding:10px;' +
      'display:flex;' +
      'flex-direction:column;' +
      'gap:4px;' +
    '}' +
    '.ls-w-title{' +
      'font-size:13px;' +
      'line-height:1.35;' +
      'font-weight:700;' +
      'color:#f3f7f4;' +
      'text-decoration:none !important;' +
      'display:-webkit-box;' +
      '-webkit-line-clamp:2;' +
      '-webkit-box-orient:vertical;' +
      'overflow:hidden;' +
      'transition:color 0.2s ease;' +
    '}' +
    '.ls-w-card:hover .ls-w-title{' +
      'color:#facc15;' +
      'text-decoration:none !important;' +
    '}';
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
        ? e.media$thumbnail.url.replace(/\/s72(-c)?\//, '/w400-h260-p/')
        : '';

      return '<a class="ls-w-card" href="' + href + '" target="_blank" rel="noopener">' +
        (thumb ? '<div class="ls-w-thumb"><img src="' + thumb + '" alt="' + title.replace(/"/g, '&quot;') + '" loading="lazy"/></div>' : '') +
        '<div class="ls-w-body"><span class="ls-w-title">' + title + '</span></div>' +
      '</a>';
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
