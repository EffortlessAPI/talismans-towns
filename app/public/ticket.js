// A copy of the site (one person's town engine) is shown inside the front's page, which makes it another site, and the browsers that keep no cookie for another site
// (Safari, every browser on an iPhone) would answer "This town is not open to you" to everything after the first page. So the page keeps the ticket it was opened with
// (the address says it once: ?ticket=) in sessionStorage, which every frame of the same tab shares, takes it out of the address, and says it in a header with every
// request it makes to its own site. This file is loaded first by every page; where there is no ticket (the front, the tests' one town) it does nothing.
(function () {
  try {
    const key = 'town-ticket', url = new URL(location.href), given = url.searchParams.get('ticket');
    if (given) {
      sessionStorage.setItem(key, given);
      url.searchParams.delete('ticket');
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    }
    const ticket = sessionStorage.getItem(key);
    if (!ticket || window.__townTicket) return;
    window.__townTicket = true;
    const plain = window.fetch;
    window.fetch = function (input, init) {
      const target = new URL(typeof input === 'string' || input instanceof URL ? String(input) : input.url, location.href);
      if (target.origin !== location.origin) return plain.call(this, input, init);
      const headers = new Headers((init && init.headers) || (input instanceof Request ? input.headers : undefined));
      if (!headers.has('X-Town-Ticket')) headers.set('X-Town-Ticket', ticket);
      return plain.call(this, input, { ...(init || {}), headers });
    };
  } catch (e) { /* a browser with no sessionStorage: the cookie, where it is kept, still works */ }
})();
