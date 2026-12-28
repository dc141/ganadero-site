(function () {
  var sections = document.querySelectorAll('[data-lang]');
  var switcher = document.querySelector('.lang');
  var buttons = switcher.querySelectorAll('button');

  function pick() {
    var requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'es' || requested === 'en') return requested;
    var browser = (navigator.language || 'es').slice(0, 2).toLowerCase();
    return browser === 'en' ? 'en' : 'es';
  }

  function show(lang) {
    document.documentElement.lang = lang;
    sections.forEach(function (section) {
      section.hidden = section.getAttribute('data-lang') !== lang;
      if (!section.hidden && section.dataset.title) {
        document.title = section.dataset.title;
      }
    });
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.value === lang));
    });
    document.querySelectorAll('a[data-internal]').forEach(function (link) {
      var url = new URL(link.getAttribute('href'), location.href);
      url.searchParams.set('lang', lang);
      link.href = url.href;
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var url = new URL(location.href);
      url.searchParams.set('lang', button.value);
      history.replaceState(null, '', url);
      show(button.value);
    });
  });

  switcher.hidden = false;
  show(pick());
})();
