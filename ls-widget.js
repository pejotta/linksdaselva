(function () {
  var el = document.getElementById('ls-widget');
  if (!el) return;

  var BLOG_URL = 'https://www.linksdaselva.online';
  var LOGO_URL = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgZdAG6QVFX5rw_uR6yuEdXcoDB6yut2i0MQ2K4Mj92EH3pjG6RkHglh685WXADLYcAOPUeKTqIWzoCLnw9HUK_zUk0lJQ7kA60iwLg4PPnRklRYuDE145mx0vhTA5VYXi5k_0mj_h0xVs7Oj943g5YIbg89AZjGe1XwPwkwKFgCCHkgaI/s1600/logo-linksdaselva27.png';

  var ref = encodeURIComponent(el.getAttribute('data-ref') || 'parceiro');
  var qtd = Math.min(Math.max(parseInt(el.getAttribute('data-qtd'), 10) || 4, 1), 10);
  var imgSize = Math.min(Math.max(parseInt(el.getAttribute('data-img'), 10) || 165, 110), 260);
  var layout = (el.getAttribute('data-layout') || 'horizontal').toLowerCase();
  var isVertical = layout === 'vertical';
  var verticalThumbHeight = Math.max(imgSize, 160);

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
      (isVertical ? 'max-width:300px;width:100%;margin:0 auto;' : 'width:100%;') +
    '}' +
    '#ls-widget *,#ls-widget *::before,#ls-widget *::after{box-sizing:border-box;}' +
    '.ls-w-top{' +
      'display:flex;' +
      'justify-content:space-between;' +
      'align-items:center;' +
      'gap:8px;' +
      'margin-bottom:12px;' +
      'padding-bottom:9px;' +
      'border-bottom:1px solid #2c4a35;' +
    '}' +
    '.ls-w-title-brand{' +
      'font-size:14px;' +
      'font-weight:800;' +
      'color:#facc15;' +
      'white-space:nowrap;' +
      'overflow:hidden;' +
      'text-overflow:ellipsis;' +
    '}' +
    '.ls-w-top a{' +
      'color:#a7beae;' +
      'text-decoration:none !important;' +
      'font-size:11px;' +
      'font-weight:700;' +
      'padding:4px 8px;' +
      'border-radius:6px;' +
      'border:1px solid #2c4a35;' +
      'flex-shrink:0;' +
      'transition:all 0.2s ease;' +
    '}' +
    '.ls-w-top a:hover{' +
      'color:#111827;' +
      'background:#facc15;' +
      'border-color:#facc15;' +
      'text-decoration:none !important;' +
    '}' +
    '.ls-w-list{' +
      'display:grid;' +
      'gap:12px;' +
      'grid-template-columns:' + (isVertical ? '1fr' : 'repeat(auto-fill,minmax(175px,1fr))') + ';' +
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
      'transition:transform 0.22s ease,border-color 0.22s ease,box-shadow 0.22s ease,background 0.22s ease;' +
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
      (isVertical
        ? 'aspect-ratio:16 / 10;height:' + verticalThumbHeight + 'px;min-height:160px;'
        : 'aspect-ratio:4 / 3;') +
      'overflow:hidden;' +
      'background:#0b140e;' +
      'position:relative;' +
    '}' +
    '.ls-w-thumb img{' +
      'width:100% !important;' +
      'height:100% !important;' +
      'object-fit:cover;' +
      'object-position:center 25%;' +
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
    '}' +
    '.ls-w-footer{' +
      'display:flex;' +
      'justify-content:flex-end;' +
      'align-items:center;' +
      'margin-top:12px;' +
      'padding-top:8px;' +
      'border-top:1px solid rgba(44,74,53,0.65);' +
    '}' +
    '.ls-w-footer a{' +
      'display:inline-flex;' +
      'align-items:center;' +
      'text-decoration:none !important;' +
      'opacity:0.88;' +
      'transition:opacity 0.2s ease,transform 0.2s ease;' +
    '}' +
    '.ls-w-footer a:hover{' +
      'opacity:1;' +
      'transform:translateY(-1px);' +
      'text-decoration:none !important;' +
    '}' +
    '.ls-w-logo{' +
      'width:auto !important;' +
      'height:20px !important;' +
      'max-width:140px !important;' +
      'object-fit:contain;' +
      'display:block;' +
    '}';
  document.head.appendChild(style);

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function melhorarThumb(url) {
    if (!url) return '';
    var u = url.replace(/^http:\/\//i, 'https://');

    var yt = u.match(/ytimg\.com\/vi\/([^/]+)/i);
    if (yt && yt[1]) {
      return 'https://i.ytimg.com/vi/' + yt[1] + '/hqdefault.jpg';
    }

    if (/\/(s\d+(-[a-z]+)?|w\d+-h\d+(-[a-z]+)?)\//i.test(u)) {
      return u.replace(/\/(s\d+(-[a-z]+)?|w\d+-h\d+(-[a-z]+)?)\//i, '/s800/');
    }

    if (/=(s\d+|w\d+-h\d+)(-[a-z]+)?$/i.test(u)) {
      return u.replace(/=(s\d+|w\d+-h\d+)(-[a-z]+)?$/i, '=s800');
    }

    return u;
  }

  function extrairThumbDoPost(entry) {
    var html = (entry && entry.content && entry.content.$t) ? entry.content.$t : '';
    var match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
    var rawThumb = (entry && entry.media$thumbnail && entry.media$thumbnail.url) ? entry.media$thumbnail.url : '';

    if (match && match[1]) {
      return {
        best: melhorarThumb(match[1]),
        fallback: rawThumb || match[1]
      };
    }

    return {
      best: melhorarThumb(rawThumb),
      fallback: rawThumb
    };
  }

  window.lsImgFallback = function (img) {
    var step = parseInt(img.getAttribute('data-fb-step') || '0', 10);
    var orig = img.getAttribute('data-orig') || '';

    if (step === 0 && orig) {
      img.setAttribute('data-fb-step', '1');
      img.src = orig.replace(/^http:\/\//i, 'https://');
      return;
    }

    var wrap = img.closest ? img.closest('.ls-w-thumb') : img.parentNode;
    if (wrap) {
      wrap.style.display = 'none';
    } else {
      img.style.display = 'none';
    }
  };

  var cbName = 'lsFeedCb_' + Math.random().toString(36).slice(2, 8);
  window[cbName] = function (data) {
    var entries = (data && data.feed && data.feed.entry) ? data.feed.entry.slice() : [];
    for (var i = entries.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = entries[i];
      entries[i] = entries[j];
      entries[j] = tmp;
    }
    entries = entries.slice(0, qtd);

    var utm = 'utm_source=' + ref + '&utm_medium=widget&utm_campaign=selva';
    var items = entries.map(function (e) {
      var title = (e.title && e.title.$t) || 'Post da Selva';
      var href = BLOG_URL;
      if (e.link) {
        for (var k = 0; k < e.link.length; k++) {
          if (e.link[k].rel === 'alternate') { href = e.link[k].href; break; }
        }
      }
      href += (href.indexOf('?') === -1 ? '?' : '&') + utm;

      var imgs = extrairThumbDoPost(e);

      return '<a class="ls-w-card" href="' + escapeAttr(href) + '" target="_blank" rel="noopener">' +
        (imgs.best
          ? '<div class="ls-w-thumb"><img src="' + escapeAttr(imgs.best) + '" data-orig="' + escapeAttr(imgs.fallback) + '" data-fb-step="0" alt="' + escapeAttr(title) + '" loading="lazy" onerror="window.lsImgFallback(this)"/></div>'
          : '') +
        '<div class="ls-w-body"><span class="ls-w-title">' + escapeAttr(title) + '</span></div>' +
      '</a>';
    }).join('');

    el.innerHTML =
      '<div class="ls-w-top">' +
        '<span class="ls-w-title-brand">Galho Comunitário</span>' +
        '<a href="' + BLOG_URL + '/?' + utm + '" target="_blank" rel="noopener">Ver mais</a>' +
      '</div>' +
      '<div class="ls-w-list">' + items + '</div>' +
      '<div class="ls-w-footer">' +
        '<a href="' + BLOG_URL + '/?' + utm + '" target="_blank" rel="noopener" title="Links da Selva">' +
          '<img class="ls-w-logo" src="' + LOGO_URL + '" alt="Links da Selva" loading="lazy"/>' +
        '</a>' +
      '</div>';

    try { delete window[cbName]; } catch (err) { window[cbName] = undefined; }
  };

  var s = document.createElement('script');
  s.src = BLOG_URL + '/feeds/posts/default?alt=json-in-script&max-results=25&callback=' + cbName;
  document.body.appendChild(s);
})();
