// Marks the sidebar category anchor that matches the current tab (shown in the header dropdown).
(function () {
  // Capability colours (BRAND-GUIDELINES §2.2): group title -> capability.
  var CAPS = { persona: 'personality', voice: 'voice', knowledge: 'knowledge', actions: 'actions', channels: 'channels' };
  function markGroups() {
    document.querySelectorAll('.sidebar-group-header').forEach(function (h) {
      var key = (h.textContent || '').trim().toLowerCase();
      if (CAPS[key]) h.setAttribute('data-capability', CAPS[key]);
      else h.removeAttribute('data-capability');
    });
  }
  function mark() {
    markGroups();
    var btn = document.querySelector('header button, [role="banner"] button, div[class*="banner"] button');
    var banner = document.querySelector('[role="banner"]') || document.querySelector('header');
    if (!banner) return;
    var current = null;
    var buttons = banner.querySelectorAll('button');
    for (var i = 0; i < buttons.length; i++) {
      var t = (buttons[i].textContent || '').trim();
      if (t && !/search|theme/i.test(t)) { current = t; break; }
    }
    if (!current) return;
    document.querySelectorAll('a.nav-anchor').forEach(function (a) {
      var label = (a.textContent || '').trim();
      a.setAttribute('data-cat', label.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, ''));
      var on = label === current;
      if (on) a.setAttribute('data-active-category', 'true');
      else a.removeAttribute('data-active-category');
    });
  }
  var timer;
  new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(mark, 50); })
    .observe(document.documentElement, { childList: true, subtree: true });
  mark();
})();
