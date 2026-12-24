/* Blog Fox Games : fabrique la page fixe de chaque article et le flux RSS (utilisé par admin.html) */
(function (root) {
  var SITE = 'https://foxlabedave.github.io/blog/';
  var BLOG = 'https://foxgames.odoo.com/blog';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function xml(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]; }); }
  function frDate(d) { return new Date(d + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }
  function url(p) { return SITE + 'a/' + p.slug + '/'; }
  function odoo(p) { return BLOG + '#' + encodeURIComponent(p.slug); }
  function page(p) {
    var thumb = p.main || p.cover || '';
    // Le lecteur est envoyé sur le site Odoo. L'app lit cette page sans exécuter le script : elle garde le résumé et l'image « main ».
    return '<!DOCTYPE html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<script>location.replace(' + JSON.stringify(odoo(p)) + ')</script>\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      '<title>' + esc(p.title) + ' | Blog Fox Games</title>\n<meta name="robots" content="noindex">\n' +
      '<meta name="description" content="' + esc(p.excerpt) + '">\n' +
      '<meta property="og:type" content="article">\n<meta property="og:title" content="' + esc(p.title) + '">\n' +
      '<meta property="og:description" content="' + esc(p.excerpt) + '">\n' +
      (thumb ? '<meta property="og:image" content="' + esc(thumb) + '">\n' : '') +
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap">\n' +
      '<link rel="stylesheet" href="../../blog.css">\n<link rel="icon" href="../../favicon.png">\n</head>\n<body>\n<div class="wrap">\n' +
      '<header class="top"><a href="' + BLOG + '">Blog Fox Games</a><nav><a href="https://foxgames.odoo.com">Site</a></nav></header>\n' +
      '<article class="post">\n<span class="meta">' + frDate(p.date) + (p.sponsored ? ' · <b>Sponsorisé</b>' : '') + '</span>\n' +
      '<h1>' + esc(p.title) + '</h1>\n' +
      (p.cover ? '<img class="cover" src="' + esc(p.cover) + '" alt="">\n' : '') +
      '<div class="body">' + p.body + '</div>\n' +
      (p.main ? '<img class="mainimg" src="' + esc(p.main) + '" alt="" hidden>\n' : '') +
      (p.sponsored ? '<p class="note">Cet article est sponsorisé : il a été rédigé dans le cadre d\'un partenariat avec la marque citée.</p>\n' : '') +
      '</article>\n<footer class="foot"><a href="' + BLOG + '">Tous les articles</a><a href="mailto:foxgames.help@gmail.com">foxgames.help@gmail.com</a></footer>\n</div>\n</body>\n</html>\n';
  }
  function feed(posts) {
    var pub = posts.filter(function (p) { return p.published; }).sort(function (a, b) { return b.date.localeCompare(a.date); });
    var items = pub.map(function (p) {
      var img = p.main || p.cover;
      return '  <item>\n    <title>' + xml(p.title) + '</title>\n    <link>' + url(p) + '</link>\n    <guid isPermaLink="false">foxgames-blog-' + p.slug + '</guid>\n' +
        '    <pubDate>' + new Date(p.date + 'T12:00:00Z').toUTCString() + '</pubDate>\n    <description>' + xml(p.excerpt) + '</description>\n' +
        (p.sponsored ? '    <category>Sponsorisé</category>\n' : '') +
        (img ? '    <enclosure url="' + xml(img) + '" type="image/jpeg" length="0"/>\n    <media:content url="' + xml(img) + '" medium="image"/>\n' : '') +
        '    <content:encoded><![CDATA[' + p.body.replace(/]]>/g, ']]&gt;') + ']]></content:encoded>\n  </item>';
    }).join('\n');
    return '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:content="http://purl.org/rss/1.0/modules/content/">\n<channel>\n' +
      '  <title>Blog Fox Games</title>\n  <link>' + BLOG + '</link>\n  <description>Articles, nouveautés et partenaires du studio Fox Games.</description>\n  <language>fr</language>\n' +
      (items ? items + '\n' : '') + '</channel>\n</rss>\n';
  }
  root.FGB = { page: page, feed: feed, url: url, odoo: odoo, esc: esc, SITE: SITE, BLOG: BLOG };
  if (typeof module !== 'undefined') module.exports = root.FGB;
})(typeof window !== 'undefined' ? window : globalThis);
