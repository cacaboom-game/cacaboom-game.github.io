(function () {
  var TEXTS = {
 "fr": {
  "title": "On t'invite à un duel de Cacaboom !",
  "codeLabel": "Code",
  "haveIt": "Tu as Cacaboom ?",
  "open": "Ouvrir le duel",
  "notYet": "Pas encore ?",
  "install": "Installer Cacaboom, c'est gratuit",
  "comeBack": "Reviens ici et touche « Ouvrir le duel ».",
  "help1": "Ça ne s'ouvre pas ? Ouvre Cacaboom, touche « J'ai un code » (sous « Jouer », ou dans « À deux » puis « Chacun son iPhone ») et tape {code}.",
  "help2": "Tu es dans Snapchat, Instagram ou TikTok ? Touche « … » puis « Ouvrir dans Safari ».",
  "help3": "Pas de bouton « J'ai un code » ? Mets Cacaboom à jour.",
  "noCode": "Ouvre Cacaboom pour jouer à deux."
 },
 "en": {
  "title": "You're invited to a Cacaboom duel!",
  "codeLabel": "Code",
  "haveIt": "Got Cacaboom?",
  "open": "Open the duel",
  "notYet": "Not yet?",
  "install": "Get Cacaboom, it's free",
  "comeBack": "Come back here and tap “Open the duel”.",
  "help1": "Nothing opens? Open Cacaboom, tap “I have a code” (under “Play”, or in “Two players” then “Each on your iPhone”) and type {code}.",
  "help2": "In Snapchat, Instagram or TikTok? Tap “…” then “Open in Safari”.",
  "help3": "No “I have a code” button? Update Cacaboom.",
  "noCode": "Open Cacaboom to play together."
 }
};
  var STORE = 'https://apps.apple.com/app/id6816433375';
  var lang = (navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en';
  var T = TEXTS[lang];
  // Le code (4 chiffres) et la clé du lien (4 lettres sans I, O, 0 ni 1) : rien d'autre n'est jamais recopié.
  var m = /^\/j\/([0-9]{4})(?:\.html)?\/?$/.exec(location.pathname);
  var params = new URLSearchParams(location.search);
  var code = m ? m[1] : null;
  var k = params.get('k');
  var key = k && /^[A-HJ-NP-Z2-9]{4}$/.test(k) ? k : null;
  var qr = params.get('q') === '1';
  var q = [key ? 'k=' + key : '', qr ? 'q=1' : ''].filter(Boolean).join('&');
  var open = code ? 'cacaboom://j/' + code + (q ? '?' + q : '') : 'cacaboom://';
  var page = document.getElementById('page');
  document.documentElement.lang = lang;
  page.textContent = '';
  function add(parent, tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  if (code) {
    add(page, 'div', 'label', T.codeLabel);
    var box = add(page, 'div', 'code');
    box.setAttribute('aria-label', T.codeLabel + ' ' + code);
    for (var i = 0; i < code.length; i++) add(box, 'span', '', code[i]);
    document.title = T.title;
    add(page, 'h1', '', T.title);
  } else {
    add(page, 'h1', '', T.noCode);
  }
  add(page, 'h2', '', T.haveIt);
  add(page, 'a', 'btn pink', T.open).href = open;
  add(page, 'h2', '', T.notYet);
  var s1 = add(page, 'div', 'step');
  add(s1, 'span', 'num', '1');
  add(s1, 'a', 'btn white', T.install).href = STORE;
  var s2 = add(page, 'div', 'step');
  add(s2, 'span', 'num', '2');
  add(s2, 'span', '', T.comeBack);
  var help = add(page, 'div', 'help');
  var lines = code ? [T.help1.replace('{code}', code), T.help2, T.help3] : [T.help2, T.help3];
  for (var j = 0; j < lines.length; j++) add(help, 'p', '', lines[j]);
})();
