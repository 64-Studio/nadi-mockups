/* NADI · Mtavruli (Georgian capitals) · design system v2.3
   Browsers do NOT turn Georgian into capitals with CSS (text-transform does nothing), and FiraGO has no Mtavruli.
   Noto Serif Georgian has them. This function swaps each modern Georgian letter (U+10D0-10F0) for its Mtavruli
   letter (+0xBC0) in the text of every label. Only text nodes change, so icons and links inside stay intact.
   Safe to run twice. In the real site, do it on the server or at render time so there is no flash. */
(function () {
  var SEL = '.nd-label,.nd-section-head h2,.nd-cap,.hm-more,.hm-blk__btn,.ft-h,[data-mtavruli]';
  function up(s) {
    return Array.from(s).map(function (c) {
      var n = c.codePointAt(0);
      return n >= 0x10D0 && n <= 0x10F0 ? String.fromCodePoint(n + 0xBC0) : c;
    }).join('');
  }
  function run(root) {
    (root || document).querySelectorAll(SEL).forEach(function (el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), t;
      while ((t = w.nextNode())) t.nodeValue = up(t.nodeValue);
    });
  }
  window.nadiMtavruli = run;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { run(); });
  else run();
})();
