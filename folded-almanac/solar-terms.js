(() => {
  // Approximate local start dates as [month * 100 + day, term number].
  const starts = [
    [105, 23], [120, 24], [204, 1], [219, 2], [305, 3], [320, 4],
    [404, 5], [420, 6], [505, 7], [521, 8], [605, 9], [621, 10],
    [707, 11], [722, 12], [807, 13], [823, 14], [907, 15], [923, 16],
    [1008, 17], [1023, 18], [1107, 19], [1122, 20], [1207, 21], [1221, 22]
  ];

  function highlightTerms() {
    const now = new Date();
    const today = (now.getMonth() + 1) * 100 + now.getDate();
    let current = 22; // Winter Solstice continues through January 4.
    for (const [start, term] of starts) {
      if (start > today) break;
      current = term;
    }
    const next = current % 24 + 1;

    const links = document.querySelectorAll(':is(.term-row, .term-item, .nav-season) a[href^="shop.html?term="]');
    for (const link of links) {
      const term = Number(new URL(link.href).searchParams.get('term'));
      link.classList.toggle('term-highlight', term === current || term === next);
    }

    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    setTimeout(highlightTerms, midnight - now);
  }

  highlightTerms();
})();
