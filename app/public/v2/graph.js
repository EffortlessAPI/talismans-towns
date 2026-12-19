// The town, as a page shows it: the graph beside a stop, the Town panel, and one individual's card.
//
// This page decides nothing about facts or rules. It draws what the town answers (GET /api/town): who is in it, the
// links that hold between them, what each is and says, each as stated or as concluded and by which kinds of rule (the
// answer of the town's tables, which the platform writes from the stored rulebook), and the rules, kinds of fact and
// classes there are, which are rows of the stored rulebook. A change made here is sent as what it is (POST
// /api/town/edit: a fact stated or taken back, a rule switched, somebody joining), and every view of the town then
// shows it its own way. No table of any rulebook is named here.
//
// What the page does itself is presentation: where a portrait stands in the graph, which line is solid or dashed,
// which facts sit together on a card, what is lit while you point at something.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = $('graph');
  let V = null;                                  // the town, as the server last answered
  let F = null;                                  // its facts, as the page draws them (readFacts)
  let G = null;                                  // the graph as last drawn: where everybody stands
  // This page is one of three things, each inside a frame of another page:
  // ?frame=graph   the town's graph, on the right of every stop, where the town is edited by hand: a drag from the ring
  //                round one person to another draws the link to be, a menu says which link; a mark on each person
  //                opens their card; whoever no link names waits under the picture to be dragged in.
  // ?frame=town    the Town panel alone (what the town runs, who is in it, which version it is), which the stop's page
  //                drops from the header's version (owner, 2026-12-13).
  // ?frame=card    one individual's card, alone, in a frame of another page (the street's).
  const FRAMED = new URLSearchParams(location.search).get('frame');
  const GRAPH = FRAMED === 'graph', CARD = FRAMED === 'card';
  const TOWN = FRAMED === 'town', PANEL = GRAPH || TOWN;
  let popped = null;                             // ?frame=graph: the individual whose card is open over the graph
  // Beside a stop the key under the graph says what a hand does there (its own text row).
  if (GRAPH) for (const el of document.querySelectorAll('[data-text="key-help"]')) el.dataset.text = 'key-help-graph';
  let selected = null;                           // the individual picked in the graph or on a card
  const group = new Set();                       // the individuals gathered with Shift or Ctrl-click, or a box drawn on the canvas: dragged together (beside a stop)
  let lightKey = '';                             // what the pointer is on: 'rule:<id>', 'fact:<id>' or 'who:<id>'
  let drag = null;
  const moved = {};                              // individual -> [x, y], where a reader dragged it
  const drawn = new Set();                       // people and lines already shown once: a new one fades in
  let wore = new Set();                          // the badges the graph wore when it was last drawn

  // The header every page wears (the line of stops, Save, the engine, More). ?backend= names an engine for one visit. An
  // engine that cannot compute the town says why, and the page stays with the one that can (load throws; the bar goes back).
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 4, form: 'tables', engine: new URLSearchParams(location.search).get('backend'),
    onEngine: () => load(), reload: () => load(),
    quiet: () => !!drag || !!document.getElementById('person-pop')?.open,
  });
  const T = (key, values = {}) => {
    if (V.texts[key] == null) throw new Error(`The rulebook has no town text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`);
    return V.texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]);
  };
  // A name of the rulebook as the page says it: its own text row when it has one, the name itself otherwise.
  const worded = (key, name) => V.texts[key] ?? name;
  // raw: a file's bytes, sent as they are.
  async function api(method, url, body, raw) {
    const headers = raw ? {} : { 'content-type': 'application/json' };
    headers['X-ERB-Backend'] = H.engine();
    const res = await fetch(url, { method, headers, body: raw || (body ? JSON.stringify(body) : undefined) });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  const say = H.say;

  // ---- the town, as it answers
  const isBlank = (v) => v === null || v === undefined || v === '';
  const things = () => V.individuals;                                       // who is in town, in the cast's order: { id, label, image, portrait, ... }
  const person = (id) => V.individuals.find((r) => r.id === String(id));
  const nameOf = (id) => person(id)?.label ?? id;
  const world = () => V.world;                                              // the one world row: the settings, and what the pages show
  const factId = (s, p, o) => `${s}|${p}|${o}`;    // a fact's key, as the stored rulebook gives it
  // The property a class is said with (is a): the one the rulebook marks as that.
  const typeProperty = () => { const p = V.properties.find((x) => x.PropertyKind === 'type'); if (!p) throw new Error('The rulebook has no property that says what somebody is (PropertyKind type)'); return p; };
  // The kinds of thing the page draws and switches, each as rows of the rulebook say it. The id of a kind (FactPatternId) is what a
  // pick, a menu or a form names it by: a link's or a value's is its property's id, a rule's rule:<id>, a class the town works
  // out class:<id>, a setting setting:<the field of the world row>.
  const KINDS = {
    link: () => V.properties.filter((p) => p.PropertyKind === 'object').map((p) => ({ FactPatternId: p.PropertyId, Kind: 'link', Property: p.PropertyId, Wording: p.Label, InverseWording: p.InverseWording ?? null, lineage: p.Lineage ?? null })),
    value: () => V.properties.filter((p) => p.PropertyKind === 'datatype').map((p) => ({ FactPatternId: p.PropertyId, Kind: 'value', Property: p.PropertyId, Wording: p.Label, number: p.Datatype === 'xsd:integer', boolean: p.Datatype === 'xsd:boolean' })),
    class: () => { const defined = new Set(V.definitions.map((d) => d.ClassDefinitionId)); return V.classes.filter((c) => !defined.has(c.id)).map((c) => ({ FactPatternId: `isA:${c.id}`, Kind: 'class', Property: typeProperty().PropertyId, ObjectClass: c.id, Label: c.label ?? c.id, Wording: typeProperty().Label, Badge: c.badge ?? null })); },
    defined: () => V.definitions.map((d) => ({ FactPatternId: `class:${d.ClassDefinitionId}`, Kind: 'defined', Property: typeProperty().PropertyId, ObjectClass: d.ClassDefinitionId, Wording: typeProperty().Label, SwitchField: d.SwitchField ?? null, Badge: d.Badge ?? null, PickGroup: d.PickGroup ?? null, row: d })),
    switch: () => V.rules.map((r) => ({ FactPatternId: `rule:${r.RuleId}`, Kind: 'switch', Property: r.RuleId, Wording: r.Label, description: r.Explanation ?? '', on: r.IsEnabled === true, IsAddition: r.IsAddition === true, RuleGlyph: r.Glyph ?? null, PickGroup: r.PickGroup ?? null, AxiomColumn: r.AxiomColumn ?? null, IsRequired: r.IsRequired === true })),
    setting: () => [...new Set(V.definitions.map((d) => d.MinCountFrom).filter((x) => !isBlank(x)).map((x) => String(x).split('.').pop()))].map((field) => ({ FactPatternId: `setting:${field}`, Kind: 'setting', ObjectField: field })),
  };
  const kind = (k) => { if (!KINDS[k]) throw new Error(`This page draws no kind of thing called ${k}`); return KINDS[k](); };
  const classText = (p) => (isBlank(p.ObjectClass) ? p.Wording : `${p.Wording} ${p.ObjectClass}`);
  // A change of the town, said as what it is.
  const stateOp = (subject, property, object) => ({ op: 'state', subject, property, object });
  const unstateOp = (subject, property, object) => ({ op: 'unstate', subject, property, object });
  const setWorld = (values) => ({ op: 'set', values });

  async function edit(ops) {
    say('');
    try {
      const r = await api('POST', '/api/town/edit', { ops });
      V = r.view;
      render();
      await H.refresh();   // the bar's count of what is unsaved
      if (TOWN) await loadVersions();      // and the panel's unsaved row
    } catch (e) { console.error(e); say(e.message, true); await load(); }
  }
  // A new property of the town, added on a card: the stored rulebook's own way of adding one (the concept form's column, for a
  // person or for a school: the platform's mapping makes it), and every card can then state it.
  const camel = (text) => text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join('');
  async function addProperty(form) {
    const label = form.querySelector('input[type="text"]').value.trim(), type = form.querySelector('input[type="radio"]:checked').value;
    const id = form.closest('.person').dataset.id, name = camel(label);
    if (!label) return;
    say('');
    try {
      if (!/^[a-z]/.test(name)) throw new Error(T('add-property-name'));
      const home = classesOf(id).some(({ c, state }) => c.ObjectClass === 'School' && state !== 'off') ? 'School' : 'Person';
      await api('POST', '/api/concepts/edit', [{ op: 'addColumn', table: home, name, label, ...(type === 'link' ? { object: 'Things' } : { datatype: type }) }]);
      await load();
      await H.refresh();
      say(T('add-property-done', { name: label }));
    } catch (e) { console.error(e); say(e.message, true); await load(); }
  }
  async function load() {
    V = await api('GET', '/api/town');
    render();
    if (TOWN && !load.versions) { load.versions = true; loadVersions(); }
  }

  // ---- which rules answer for a conclusion: the kinds of rule the town's tables say a fact of its kind can come from, that are on.
  const ruled = (ids) => kind('switch').filter((s) => (ids || []).includes(s.Property) && s.on);
  const ruleNames = (rules) => rules.map((r) => r.Wording).join(', ');
  // the rules behind a concluded chip or row, as the ids a rule switch lights (data-light="rule:<id>"): hovering a rule lights them
  const ruleAttr = (rules) => ` data-rules="${esc((rules || []).map((r) => r.Property).join(' '))}"`;
  const ruleIds = (rules) => rules.map((r) => r.Property).join(' ');

  // ---- the facts of the town: every link that holds, stated or concluded, and every contradiction, as the town's tables
  // answer them. The page only gathers them.
  function readFacts() {
    const links = new Map(kind('link').map((p) => [p.Property, p]));
    const clashes = [], clashing = new Set();
    for (const c of V.checks) {
      if (c.object == null) continue;
      const terms = String(c.terms).split(/,\s*/), s = String(c.subject), o = String(c.object);
      for (const t of terms) clashing.add(factId(s, t, o));
      clashes.push({ s, o, at: c.at, sentence: `${nameOf(s)} ${worded(`check-${c.kind}-${terms.join('-')}`, terms.map((t) => links.get(t)?.Wording ?? t).join(' and '))} ${nameOf(o)}`, rules: ruled([c.kind]) });
    }
    const facts = [];
    for (const l of V.links) {
      const p = links.get(l.property);
      if (!p || !isDefined(l.property)) continue;
      const s = String(l.subject), o = String(l.object), id = factId(s, l.property, o);
      facts.push({ id, state: l.stated ? 'stated' : 'concluded', p, key: id, s, o, bad: clashing.has(id), rules: l.stated ? [] : ruled(l.rules), at: l.at });
    }
    return { facts, clashes, clashing, is: (id, state) => facts.some((f) => f.id === id && f.state === state) };
  }
  // What an individual is known to be: each class as stated, concluded or not known; and each class the town works out that it is.
  const classesOf = (id) => {
    const mine = V.isA.filter((m) => String(m.individual) === String(id));
    return [...kind('class').map((c) => {
      const m = mine.find((x) => x.class === c.ObjectClass);
      const state = m?.stated ? 'stated' : (m ? 'concluded' : 'off');
      return { c, state, at: m?.at ?? null, rules: state === 'concluded' ? ruled(m.rules) : [] };
    }),
    // A class the town defines: concluded by its definition, never stated, and only shown while it holds and its switch is on.
    ...kind('defined').filter((c) => classOn(c) && mine.some((x) => x.class === c.ObjectClass)).map((c) => ({ c, state: 'defined', at: mine.find((x) => x.class === c.ObjectClass).at, rules: [] }))];
  };
  // A class the town works out is computed from the facts whatever any switch says; the pages show it only while its switch (a field of the world row) is on.
  const classOn = (c) => isBlank(c.SwitchField) || world()?.[c.SwitchField] !== false;
  const className = (c) => worded(`class-name-${c.ObjectClass}`, c.row?.Label ?? c.ObjectClass);
  const clashesOf = (id) => F.clashes.filter((c) => c.s === id || c.o === id);
  // What an individual says in a property whose values are not individuals: the current value of each.
  const valuesOf = (id) => { const mine = V.values.filter((v) => String(v.individual) === String(id)); return kind('value').filter((p) => isDefined(p.Property)).map((p) => ({ p, value: mine.find((v) => v.property === p.Property)?.value ?? null })); };

  // ---- which kinds of fact are part of the town's ontology now (a row per property; its switch is the stored rulebook's
  // IsOutOfOntology). One that is not is offered nowhere; its facts are kept, none in effect.
  // A kind of fact the town brought that the platform does not model (IsCarried) is listed in a group of its own, whatever else is said of it.
  const CARRIED = '~carried';
  const definitions = () => V.properties.map((r) => ({ id: r.PropertyId, label: r.Label, on: r.IsOutOfOntology !== true, sort: Number(r.SortOrder) || 0, group: r.IsCarried === true ? CARRIED : r.PickGroup ?? null, carried: r.IsCarried === true, kind: r.PropertyKind }));
  const isDefined = (property) => definitions().find((d) => d.id === property)?.on !== false;
  const linkKinds = () => kind('link').filter((p) => isDefined(p.Property));
  const patternById = (id) => [...kind('link'), ...kind('value')].find((p) => p.FactPatternId === id);
  // The kinds of link the town can have but does not yet (the property is out of its ontology in this version).
  const absentKinds = () => kind('link').filter((p) => !isDefined(p.Property));
  // The explainer's visible mark (owner, 2026-12-18: "All of the concluded facts need an explainer icon"): a small i after a fact, with the same marker as the
  // fact, so pointing at it opens the rule and the facts behind it. The icon IS the marked value: the explainer puts its own mark inside it, and the stylesheet
  // lays that mark over the whole icon (style.css, .why-icon), so what is pointed at is the icon, never a smaller mark beside it (it took the owner four tries
  // on camera, 2026-12-18).
  const whyIcon = (at, field) => (at && field ? `<span class="why-icon" role="img" aria-label="${esc(worded('explain-icon', 'Why this holds'))}" data-er-dag="${esc(at.table)}.${esc(field)}" data-er-row="${esc(at.key)}">i</span>` : '');

  // ---- pictures: the linked image, with one crop for everybody: as wide as the circle, from the top. Nothing is downloaded.
  const initial = (row) => [...String(row.label || row.id)][0].toUpperCase();
  function avatar(row, size = '') {
    if (!row) return '';
    if (!row.image) return `<span class="avatar nopic ${size}" aria-hidden="true">${esc(initial(row))}</span>`;
    return `<span class="avatar ${size}" data-initial="${esc(initial(row))}" aria-hidden="true"><img src="${esc(row.image)}" alt="" referrerpolicy="no-referrer" loading="lazy"></span>`;
  }
  // (the ids of the two ends, when they are individuals, ride on their names: data-who, which a page beside a stop is told of on hover)
  const who = (id) => (id == null ? '' : ` data-who="${esc(id)}"`);
  const triple = (s, wording, o, sid = null, oid = null) => `<span class="triple"><b${who(sid)}>${esc(s)}</b><i>${esc(wording)}</i><b${who(oid)}>${esc(o)}</b></span>`;
  // A derived value the explainer opens: hover it for its rule and the values it came from, down to what was stated. The mark is
  // where the town's tables hold the fact (at: the table, the row's key, and the field that says it holds or that it is concluded).
  const dag = (at, field, inner) => (at && field ? `<span data-er-dag="${esc(at.table)}.${esc(field)}" data-er-row="${esc(at.key)}">${inner}</span>` : inner);
  // One of the town's own totals (a field of the tables' one world row).
  const townCount = (fieldName, inner) => dag(V.totalsAt, fieldName, inner);

  // =====================================================================================
  // The graph: everybody in town as a portrait, generations top to bottom. A stated link is
  // a solid line, a concluded one is dashed in the page's colour, a contradiction is red.
  // =====================================================================================
  // Beside the cards the graph is as wide as it is tall (a family tree); on a phone it stands taller, like hers.
  const twoColumns = window.matchMedia('(min-width: 981px)');
  const isWide = () => twoColumns.matches || $('stage').clientWidth >= 520;

  // Where each individual stands. Generations come from the stated facts of the properties the rulebook says run down
  // the generations (Properties.Lineage: the subject of is parent of stands a generation above its object, the subject
  // of is child of a generation below), whichever end stated it and whatever the rules say; everybody else stands with
  // the first one a line joins them to.
  function layout(ids, edges, wide) {
    const order = new Map(ids.map((id, i) => [id, i]));
    const byOrder = (a, b) => order.get(a) - order.get(b);
    const lineage = new Map(kind('link').filter((p) => !isBlank(p.lineage)).map((p) => [p.Property, p.lineage]));
    const above = new Map(), below = new Map();
    for (const l of V.links) {
      if (!l.stated || !lineage.has(l.property)) continue;
      const [a, b] = lineage.get(l.property) === 'below' ? [String(l.object), String(l.subject)] : [String(l.subject), String(l.object)];
      if (!order.has(a) || !order.has(b) || a === b) continue;
      above.set(b, [...new Set([...(above.get(b) || []), a])]);
      below.set(a, [...new Set([...(below.get(a) || []), b])]);
    }
    const tier = new Map();
    const depth = (id, trail) => {
      if (tier.has(id)) return tier.get(id);
      if (trail.has(id)) return 0;                       // a circle of parents: stop here
      trail.add(id);
      const d = Math.max(-1, ...(above.get(id) || []).map((x) => depth(x, trail))) + 1;
      trail.delete(id);
      tier.set(id, d);
      return d;
    };
    const rooted = ids.filter((id) => above.has(id) || below.has(id));
    for (const id of rooted) depth(id, new Set());
    // Somebody with no parents here stands just above their own children (beside the other parent).
    for (const id of rooted) if (!above.has(id)) tier.set(id, Math.max(0, Math.min(...below.get(id).map((c) => tier.get(c))) - 1));

    const host = new Map(), placed = new Set(rooted);
    for (let grew = true; grew;) {
      grew = false;
      for (const e of edges) {
        const [a, b] = placed.has(e.s) && !placed.has(e.o) ? [e.s, e.o] : (placed.has(e.o) && !placed.has(e.s) ? [e.o, e.s] : []);
        if (!a) continue;
        host.set(b, a); placed.add(b); grew = true;
      }
    }
    const guests = (id) => ids.filter((g) => host.get(g) === id);
    // A place in each row: a parent stands over the middle of its children, a guest beside its host
    // (on a narrow screen, under a host that has nobody below it).
    const x = new Map(), row = new Map(), free = [];
    const put = (id, r, want) => { const at = Math.max(want, free[r] ?? -Infinity); x.set(id, at); row.set(id, r); free[r] = at + 1; };
    const settle = (id, beside) => {
      const mine = guests(id), r = row.get(id);
      mine.forEach((g, i) => {
        put(g, beside ? r : r + 1, beside ? x.get(id) + 1 + i : x.get(id) + i - (mine.length - 1) / 2);
        settle(g, true);
      });
    };
    const visit = (id) => {
      if (row.has(id)) return;
      const r = tier.get(id);
      row.set(id, r);                                       // met: a circle of parents stops here
      const children = (below.get(id) || []).slice().sort((a, b) => (guests(a).length - guests(b).length) || byOrder(a, b));
      for (const c of children) visit(c);
      const under = children.filter((c) => x.has(c) && row.get(c) > r).map((c) => x.get(c));
      put(id, r, under.length ? (Math.min(...under) + Math.max(...under)) / 2 : (free[r] ?? 0));
      settle(id, wide || children.length > 0);
    };
    for (const id of rooted.filter((n) => !above.has(n)).sort(byOrder)) visit(id);
    for (const id of rooted) visit(id);
    // Nobody links the rest to a family yet: they stand in rows of their own, underneath.
    const per = wide ? 6 : 3, left = Math.min(0, ...x.values()), last = Math.max(-1, ...row.values());
    ids.filter((id) => !x.has(id)).forEach((id, i) => { x.set(id, left + (i % per)); row.set(id, last + 1 + Math.floor(i / per)); });

    const gapX = wide ? 160 : 128, gapY = 154, top = 50;
    const from = Math.min(0, ...x.values()), span = Math.max(0, ...x.values()) - from;
    const W = Math.max(wide ? 600 : 360, span * gapX + 170);
    const H = top + Math.max(0, ...row.values()) * gapY + 86;
    const pos = {};
    for (const id of ids) pos[id] = [(W - span * gapX) / 2 + (x.get(id) - from) * gapX, top + row.get(id) * gapY];
    return { pos, W, H };
  }

  const twoLines = (name, x) => {
    const parts = name.split(' '), cut = Math.ceil(parts.length / 2);
    return `<tspan x="${x}">${esc(parts.slice(0, cut).join(' '))}</tspan><tspan x="${x}" dy="14">${esc(parts.slice(cut).join(' '))}</tspan>`;
  };
  // The street's markers, small, on a portrait (FactPatterns Badge): student, a graduation cap on blue at the lower left; bus, a white
  // bus on orange at the lower right (both as the street draws them); big, the big school's BIG sign across the bottom of its picture;
  // empty, an empty building's EMPTY sign in the same place (a school nobody attends is never big: the setting is at least one).
  const badgeSvg = (kind, x, y, r, title, fresh) => {
    // The bus badge sits off the face, at its bottom right; the student's cap is worn on the top edge of the head (owner, 2026-12-18).
    const at = (dx) => `transform="translate(${(x + dx * r * 0.98).toFixed(1)} ${(y + r * 0.98).toFixed(1)}) scale(0.72)"`;
    if (kind === 'student') return `<g class="node-badge${fresh}" data-badge="student" transform="translate(${x} ${(y - r * 0.875).toFixed(1)}) rotate(-5) scale(${(r / 16).toFixed(3)})">${title}` +
      '<path d="M-8 1 Q-8 -2.5 0 -2.5 Q8 -2.5 8 1 V4.5 Q0 7.5 -8 4.5 Z" fill="#1b2a5c" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>' +
      '<path d="M-13 -3 L0 -9 L13 -3 L0 3 Z" fill="#1b2a5c" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="M0 -3 L10.5 -0.5 V5" fill="none" stroke="#ffc400" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10.5" cy="5.6" r="1.5" fill="#ffc400"/></g>';
    if (kind === 'bus') return `<g class="node-badge${fresh}" data-badge="bus" ${at(1)}>${title}<circle r="12.5" class="rim"/><circle r="10" fill="#ff6a00"/>` +
      '<rect x="-7.5" y="-5" width="15" height="9" rx="2.2" fill="#fff"/>' + [-5.5, -1.3, 2.9].map((wx) => `<rect x="${wx}" y="-3.4" width="3.2" height="3.2" rx="0.6" fill="#ff6a00"/>`).join('') +
      [-4.2, 4.2].map((wx) => `<circle cx="${wx}" cy="4.6" r="1.9" fill="#fff" stroke="#ff6a00" stroke-width="0.8"/>`).join('') + '</g>';
    if (kind === 'big') return `<g class="node-badge${fresh}" data-badge="big" transform="translate(${x} ${(y + r * 0.62).toFixed(1)})">${title}` +
      '<rect x="-16" y="-8.5" width="32" height="17" rx="4"/><text y="4.6" text-anchor="middle">BIG</text></g>';
    if (kind === 'empty') return `<g class="node-badge${fresh}" data-badge="empty" transform="translate(${x} ${(y + r * 0.62).toFixed(1)})">${title}` +
      '<rect x="-25" y="-8.5" width="50" height="17" rx="4"/><text y="4.6" text-anchor="middle">EMPTY</text></g>';
    return '';
  };
  const edgePoint = (c, r, toward) => {
    const dx = toward[0] - c[0], dy = toward[1] - c[1];
    if (!dx && !dy) return c.slice();
    const t = r / Math.hypot(dx, dy);
    return [c[0] + dx * t, c[1] + dy * t];
  };

  function drawGraph() {
    const rows = things().map((r) => ({ ...r }));
    const people = rows.map((r) => r.id);
    const said = new Set(people);
    const edges = F.facts.filter((f) => said.has(f.s) && said.has(f.o) && f.s !== f.o);
    // Beside a stop, what somebody is (stated, or concluded by Domain and range or Subclass) is drawn as on her
    // page: the class is a node of its own and "is a" a line to it, dashed while a rule concludes it.
    const classLabel = new Map();
    if (GRAPH) for (const row of rows.slice()) for (const k of classesOf(row.id)) {
      if (k.state !== 'stated' && k.state !== 'concluded') continue;
      const cid = `class:${k.c.ObjectClass}`;
      if (!classLabel.has(cid)) { classLabel.set(cid, k.c.ObjectClass); rows.push({ id: cid, label: k.c.ObjectClass, image: null, isClass: true }); }
      edges.push({ id: `${row.id}|${k.c.Property}|${k.c.ObjectClass}`, s: row.id, o: cid, p: k.c, state: k.state, rules: k.rules, bad: false });
    }
    const ids = rows.map((r) => r.id);
    const here = new Set(ids);
    if (selected && !here.has(selected)) selected = null;
    // Beside a stop, the picture holds whoever a link names; the others wait in a row under it, to be dragged in.
    const linked = new Set(edges.flatMap((e) => [e.s, e.o]));
    const waiting = GRAPH ? ids.filter((id) => !linked.has(id)) : [];
    const inPicture = GRAPH ? ids.filter((id) => linked.has(id)) : ids;
    const laid = inPicture.length ? layout(inPicture, edges, isWide()) : { pos: {}, W: isWide() ? 600 : 360, H: 60 };
    const pos = laid.pos, W = laid.W;
    let H = laid.H;
    const radius = Object.fromEntries(rows.map((r) => [r.id, waiting.includes(r.id) ? 20 : r.image ? 31 : 25]));
    const benchTop = H;
    if (waiting.length) {
      const per = Math.max(1, Math.floor((W - 40) / 84));
      waiting.forEach((id, i) => { pos[id] = [42 + (i % per) * 84 + (W - 40 - Math.min(per, waiting.length) * 84) / 2, benchTop + 52 + Math.floor(i / per) * 84]; });
      H = benchTop + 30 + Math.ceil(waiting.length / per) * 84;
    }
    // The picture grows downward to hold whoever is dragged below it (and shrinks back when they are brought up again).
    for (const id of ids) if (moved[id]) H = Math.max(H, Math.min(2400, moved[id][1] + radius[id] + 36));
    for (const id of ids) {
      if (!moved[id]) continue;
      const r = radius[id];
      pos[id] = [Math.max(r + 4, Math.min(W - r - 4, moved[id][0])), Math.max(r + 4, Math.min(H - r - 36, moved[id][1]))];
    }
    G = { pos, radius, W, H, classes: new Set(classLabel.keys()) };
    const before = new Set(drawn);                 // what the last drawing showed: anything else fades in
    const woreBefore = wore; wore = new Set();     // the badges of the last drawing: one put on since pops in, every time
    drawn.clear();

    const near = new Set(selected ? [selected] : []);
    if (selected) for (const e of edges) { if (e.s === selected) near.add(e.o); if (e.o === selected) near.add(e.s); }
    const inClash = new Set(F.clashes.flatMap((c) => [c.s, c.o]));

    const marker = (id, size, colour) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="${size}" markerHeight="${size}" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${colour}"/></marker>`;
    const bench = waiting.length ? `<g class="bench"><line x1="16" y1="${benchTop + 4}" x2="${W - 16}" y2="${benchTop + 4}"/><text x="16" y="${benchTop + 22}">${esc(T('bench-title'))}</text></g>` : '';
    let out = `<defs>${marker('arrow-stated', 7, 'var(--ink)')}${marker('arrow-concluded', 6, 'var(--fx)')}${marker('arrow-bad', 5, 'var(--alarm)')}${marker('arrow-rubber', 6, 'var(--fx)')}` +
      ids.map((id, i) => `<clipPath id="face-${i}" clipPathUnits="userSpaceOnUse"><circle cx="${pos[id][0]}" cy="${pos[id][1]}" r="${radius[id] - 1}"/></clipPath>`).join('') + '</defs>';

    // A line's label looks for a place along its line that is clear of the people, their names and the labels before it.
    const taken = rows.flatMap((row) => {
      const id = row.id, [x, y] = pos[id], r = radius[id], w = Math.min(row.label.length, 14) * 7 + 10;
      return [[x - r - 4, y - r - 4, x + r + 4, y + r + 4], [x - w / 2, y + r + 3, x + w / 2, y + r + 32]];
    });
    const overlap = (b) => taken.reduce((n, o) => n + Math.max(0, Math.min(b[2], o[2]) - Math.max(b[0], o[0])) * Math.max(0, Math.min(b[3], o[3]) - Math.max(b[1], o[1])), 0);
    // The lines. Two people can be joined by several: they fan out, and a line that would run
    // through somebody standing between its ends bends round them.
    const pairs = new Map();
    for (const e of edges) { const k = e.s < e.o ? `${e.s}\n${e.o}` : `${e.o}\n${e.s}`; pairs.set(k, [...(pairs.get(k) || []), e]); }
    for (const [k, group] of pairs) {
      const [ka, kb] = k.split('\n'), A = pos[ka], B = pos[kb];
      const vx = B[0] - A[0], vy = B[1] - A[1], len = Math.hypot(vx, vy) || 1, px = -vy / len, py = vx / len;
      let bow = 0;
      for (const id of ids) {
        if (id === ka || id === kb) continue;
        const N = pos[id], along = ((N[0] - A[0]) * vx + (N[1] - A[1]) * vy) / (len * len);
        if (along < 0.08 || along > 0.92) continue;
        const side = (N[0] - A[0]) * px + (N[1] - A[1]) * py, room = radius[id] + 50 - Math.abs(side);
        if (room <= 0) continue;
        const away = side > 0.5 ? -1 : (side < -0.5 ? 1 : (py > 0 ? -1 : 1));    // somebody right on the line: go over them
        const need = away * room / (4 * along * (1 - along));
        if (Math.abs(need) > Math.abs(bow)) bow = need;
      }
      group.forEach((e, i) => {
        const fan = (i - (group.length - 1) / 2) * 32, off = bow + fan;
        const c = [(A[0] + B[0]) / 2 + px * off * 2, (A[1] + B[1]) / 2 + py * off * 2];
        const a = edgePoint(A, radius[ka], c), b = edgePoint(B, radius[kb], c);
        const [from, to] = e.s === ka ? [a, b] : [b, a];
        const at = group.length === 1 ? 0.5 : 0.5 + (i - (group.length - 1) / 2) * (0.36 / (group.length - 1));
        const lift = Math.sign(fan) * 7, half = e.p.Wording.length * 2.9 + 4;      // a label sits on the outer side of its own line
        let best = null;
        for (const step of [0, -0.13, 0.13, -0.25, 0.25]) {
          const u = Math.max(0.16, Math.min(0.84, at + step));
          const x = (1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u ** 2 * b[0] + px * lift, y = (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u ** 2 * b[1] + py * lift;
          const box = [x - half, y - 8, x + half, y + 6], cost = overlap(box);
          if (!best || cost < best.cost) best = { x, y, box, cost };
          if (!cost) break;
        }
        taken.push(best.box);
        const lx = best.x, ly = best.y;
        const sentence = `${nameOf(e.s)} ${e.p.Wording} ${classLabel.get(e.o) ?? nameOf(e.o)}`;
        const why = e.state === 'stated' ? T('stated-tag') : T('concluded-by', { rule: ruleNames(e.rules) });
        const key = `${e.state} ${e.id}`;
        const cls = ['edge', e.state === 'concluded' ? 'con' : '', e.bad ? 'bad' : '', selected && e.s !== selected && e.o !== selected ? 'dim' : '', selected && (e.s === selected || e.o === selected) ? 'incident' : '', before.has(key) ? '' : 'fresh'].filter(Boolean).join(' ');
        drawn.add(key);
        const d = `M${from[0].toFixed(1)} ${from[1].toFixed(1)}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}`;
        out += `<g class="${cls}" data-edge="${esc(e.id)}" data-state="${e.state}" data-s="${esc(e.s)}" data-o="${esc(e.o)}" data-rules="${esc(ruleIds(e.rules))}">` +
          `<title>${esc(`${sentence} · ${why}`)}</title><path d="${d}" marker-end="url(#arrow-${e.bad ? 'bad' : e.state})"/><path class="hit" d="${d}"/>` +
          `<text x="${lx.toFixed(1)}" y="${(ly + 3.5).toFixed(1)}" text-anchor="middle">${esc(e.p.Wording)}</text></g>`;
      });
    }

    // The people: the same portrait circles as her graph, with what each is known to be underneath.
    let valuesBox = '';
    rows.forEach((row, i) => {
      const id = row.id, [x, y] = pos[id], r = radius[id];
      const classes = row.isClass ? [] : classesOf(id).filter((c) => c.state !== 'off');
      // What is said of them that is a value, not a link to somebody.
      const values = row.isClass ? [] : valuesOf(id).filter((v) => !isBlank(v.value)).map((v) => [v.p.Wording, v.value]);
      const known = [...classes.map((c) => (c.state === 'defined' ? `${c.c.Wording} ${className(c.c)}` : classText(c.c))), ...values.map((v) => v.join(' '))];
      // Beside a stop, whoever is picked shows their values beside them (her page draws each as a node of its own).
      if (GRAPH && selected === id && values.length) {
        const w = Math.max(...values.map(([p, v]) => `${p} ${v}`.length)) * 6.1 + 16, h = values.length * 15 + 8;
        const left = x + r + 12 + w > W ? x - r - 12 - w : x + r + 12, top = Math.max(4, Math.min(H - h - 4, y - h / 2));
        valuesBox = `<g class="node-values" data-values-of="${esc(id)}"><rect x="${left}" y="${top}" width="${w}" height="${h}" rx="7"/>` +
          values.map(([p, v], n) => `<text x="${left + 8}" y="${top + 16 + n * 15}">${esc(p)} <tspan>${esc(v)}</tspan></text>`).join('') + '</g>';
      }
      // Beside a stop: the ring round an individual, where a link to somebody is drawn from (the middle moves them),
      // and the mark that opens their card (their name, what they are, their facts) over the graph.
      const more = !GRAPH || row.isClass ? '' : `<circle class="ring" data-link-from="${esc(id)}" cx="${x}" cy="${y}" r="${r + 6}"><title>${esc(T('link-from', { name: row.label }))}</title></circle><g class="node-edit" data-edit-person="${esc(id)}" role="button" aria-label="${esc(T('node-edit', { name: row.label }))}"><title>${esc(T('node-edit', { name: row.label }))}</title>` +
        `<circle cx="${x + r * 0.74}" cy="${y - r * 0.74}" r="9"/><path d="M${x + r * 0.74 - 4} ${y - r * 0.74 + 4}l1-3.4 5.2-5.2 2.4 2.4-5.2 5.2z"/></g>`;
      const cls = ['node', row.isClass ? 'class-node' : '', waiting.includes(id) ? 'waiting' : '', row.image ? 'has-picture' : 'nopic', selected === id ? 'sel' : '', group.has(id) ? 'grouped' : '', selected && !near.has(id) ? 'dim' : '', selected && selected !== id && near.has(id) ? 'near' : '', inClash.has(id) ? 'bad' : '', classes.some((c) => c.state === 'defined' && !isBlank(c.c.row?.MinCountFrom)) ? 'defined' : '', before.has(`who ${id}`) ? '' : 'fresh'].filter(Boolean).join(' ');
      drawn.add(`who ${id}`);
      const letter = `<text class="initial"${row.image ? ' style="display:none"' : ''} x="${x}" y="${y + 7}" text-anchor="middle">${esc(initial(row))}</text>`;
      const face = !row.image ? '' : `<circle class="picture-backdrop" cx="${x}" cy="${y}" r="${r}"/><g class="node-picture" clip-path="url(#face-${i})" aria-hidden="true">` +
        `<image href="${esc(row.image)}" x="${x - r}" y="${y - r}" width="${r * 2}" height="${r * 2}" preserveAspectRatio="xMidYMin slice"/></g>`;
      const long = row.label.split(' ').length > 2;
      const nameY = y + r + 15;
      const under = GRAPH ? classes.filter((c) => c.state === 'defined') : classes;   // beside a stop the other classes are nodes
      const kinds = under.length ? `<text class="kind" x="${x}" y="${nameY + (long ? 27 : 13)}" text-anchor="middle">` +
        under.map((c, n) => `${n ? '<tspan> · </tspan>' : ''}<tspan class="${c.state}">${esc(c.state === 'defined' ? className(c.c) : c.c.ObjectClass)}</tspan>`).join('') + '</text>' : '';
      // Beside a stop each individual wears the street's markers while their class holds (FactPatterns Badge): a cap, a bus, a big
      // school's BIG sign, so every stop shows the same state as the street, and a change shows on it at once.
      const marks = !GRAPH || row.isClass ? '' : classes.filter((c) => !isBlank(c.c.Badge)).map((c) => {
        const b = c.c.Badge, key = `${id} ${b}`, fresh = woreBefore.has(key) ? '' : ' fresh';
        wore.add(key);
        return badgeSvg(b, x, y, r, `<title>${esc(`${row.label}: ${className(c.c)}`)}</title>`, fresh);
      }).join('');
      out += `<g class="${cls}" data-node="${esc(id)}" data-rules="${esc(ruleIds(classes.flatMap((c) => c.rules)))}" tabindex="0" role="button" aria-pressed="${selected === id}" aria-label="${esc(row.label)}">` +
        `<title>${esc([row.label, ...known].join(' · '))}</title>${face}<circle class="shape" cx="${x}" cy="${y}" r="${r}"/>${letter}` +
        `<text x="${x}" y="${nameY}" text-anchor="middle">${long ? twoLines(row.label, x) : esc(row.label)}</text>${kinds}${marks}${more}</g>`;
    });
    out += bench + valuesBox;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMin meet');       // the picture is at the top of its room, never centred in it
    svg.setAttribute('aria-label', T('aria-graph', { summary: `${things().length} ${T('tab-people')}` }));
    svg.innerHTML = out;
    applyLight();
  }

  // What the pointer is on lights its part of the graph: a rule's conclusions, one conclusion, one person.
  function applyLight() {
    const [what, ...rest] = lightKey.split(':'), value = rest.join(':');
    const lit = new Set();
    for (const g of svg.querySelectorAll('.edge, .node')) {
      const mine = what === 'rule' ? (g.getAttribute('data-rules') || '').split(' ').includes(value)
        : (what === 'fact' ? g.getAttribute('data-edge') === value : false);          // a stated fact lights its link as a concluded one does
      if (mine) lit.add(g);
    }
    const ends = new Set([...lit].flatMap((g) => [g.getAttribute('data-s'), g.getAttribute('data-o')]));
    if (what === 'fact') ends.add(value.split('|')[0]);
    if (lit.size || what === 'fact') for (const g of svg.querySelectorAll('.node')) if (ends.has(g.getAttribute('data-node'))) lit.add(g);
    svg.classList.toggle('lighting', lit.size > 0);
    for (const g of svg.querySelectorAll('.edge, .node')) {
      g.classList.toggle('lit', lit.has(g));
      g.classList.toggle('hot', what === 'who' && g.getAttribute('data-node') === value);
    }
    // A rule hovered lights what it concluded on the cards and in What follows, not only in the tree.
    const rule = what === 'rule' ? value : null;
    document.body.classList.toggle('rule-lighting', !!rule);
    for (const el of document.querySelectorAll('.chip[data-rules], #inferences li[data-rules]')) el.classList.toggle('rule-lit', !!rule && el.dataset.rules.split(' ').includes(rule));
    groupLit();
  }
  // Beside a stop the lines of What is stated, What follows and What is defined are lit two ways: by a rule pointed at
  // (rule-lit), and by what is picked there. A click on a name picks that individual, a click on the rest of a line (its
  // predicate) picks that one fact; a click on another picks that one instead, a Ctrl-click (or Command-click) adds it to what
  // is picked or takes it away, a click on the only one picked lets it go, and Escape lets everything go. What is picked stays
  // as though it were pointed at: its lines are lit here (an individual's: every line that names it, the ones that say what it is too) and the page on the other
  // side draws its links (tellBeside). Lit lines next to each other are one box: the first of a run has its top edge, the last
  // its bottom one (hl-first, hl-last; the box is v2/framed.css), so a film can point at several facts at once.
  const picks = new Set();                             // 'who:<id>' and 'fact:<id>'
  // The individuals and the facts picked here, with the person picked on the graph (select), as two sets.
  function picked() {
    const who = new Set([...picks].filter((k) => k.startsWith('who:')).map((k) => k.slice('who:'.length)));
    if (selected && !(G && G.classes.has(selected))) who.add(selected);
    return { who, facts: new Set([...picks].filter((k) => k.startsWith('fact:')).map((k) => k.slice('fact:'.length))) };
  }
  function groupLit() {
    const { who, facts } = picked();
    // A line is lit when it is a fact picked, or names an individual picked: as the subject or the object of a fact (its id is subject|property|object,
    // so "Bremen Elementary is a School" names the school as well as "Donny attends Bremen Elementary" does), or a line the town defines
    // for it (who:<id>: "Bremen Elementary is a Big school").
    const isPicked = (li) => {
      const k = li.dataset.light || '';
      if (k.startsWith('who:')) return who.has(k.slice(4));
      if (!k.startsWith('fact:')) return false;
      const id = k.slice(5), [subject, , ...object] = id.split('|');
      return facts.has(id) || who.has(subject) || who.has(object.join('|'));
    };
    for (const name of document.querySelectorAll('.follows [data-who]')) name.classList.toggle('picked', who.has(name.dataset.who));
    for (const ul of document.querySelectorAll('.follows ul.inferred')) {
      const lines = [...ul.children], mine = lines.map(isPicked), on = lines.map((li, i) => li.classList.contains('rule-lit') || mine[i]);
      lines.forEach((li, i) => {
        li.classList.toggle('marked', mine[i]);
        li.classList.toggle('hl', on[i]);
        li.classList.toggle('hl-first', on[i] && !on[i - 1]);
        li.classList.toggle('hl-last', on[i] && !on[i + 1]);
      });
    }
    tellBeside();
  }

  // Picking somebody: the graph marks them and who they are linked to, and their card comes into view.
  function select(id, from) {
    selected = selected === id ? null : id;
    drawGraph();
    markSelected();
    // Beside a stop: the page on the other side finds whoever was picked (or lets go).
    if (GRAPH && from === 'graph') {
      const isClass = selected && G.classes.has(selected), name = isClass ? selected.slice('class:'.length) : selected;
      parent.postMessage({ type: 'erb-select', id: name, label: selected && !isClass ? nameOf(selected) : name }, location.origin);
    }
    if (!selected) return;
    const target = document.querySelector(`.person[data-id="${CSS.escape(selected)}"]`);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (from === 'graph' && target) target.scrollIntoView({ behavior, block: 'nearest' });
    if (from === 'card' && $('stage').getBoundingClientRect().bottom < 80) $('stage').scrollIntoView({ behavior, block: 'start' });
  }
  function markSelected() {
    for (const el of document.querySelectorAll('.person')) {
      el.classList.toggle('sel', el.dataset.id === selected);
      el.querySelector('[data-select]')?.setAttribute('aria-pressed', String(el.dataset.id === selected));
    }
  }

  // ---- the town in numbers, the rules, and what follows from them
  function renderWorld() {
    const switches = kind('switch');
    // The headline: the town's totals, as its tables count them.
    const TOTALS = [['CountOfStatedFacts', 'total-stated', 'Stated facts', ''], ['CountOfConclusions', 'total-concluded', 'Conclusions', 'concluded'], ['CountOfContradictions', 'total-contradiction', 'Contradictions', 'clash']];
    $('headline').innerHTML = TOTALS.map(([field, key, words, cls]) => {
      const n = V.totals[field] ?? 0;
      return `<div class="${cls === 'clash' ? `clash${n > 0 ? ' some' : ''}` : cls}"><dt>${esc(worded(key, words))}</dt><dd>${townCount(field, esc(n))}</dd></div>`;
    }).join('');
    // Beside a stop the rule switches stay under the graph and what follows is a list beside it; the how-to is one
    // pop-up, opened from the question mark.
    if (GRAPH) { const bar = document.querySelector('.follows-bar'); if (bar) bar.title = T('follows-resize'); }
    if (GRAPH && !document.getElementById('graph-bar')) {
      const bar = document.createElement('div');
      bar.id = 'graph-bar'; bar.className = 'graph-bar';
      // The graph's bar, in the top right corner: a plus that brings up the portraits nobody wears yet (to add someone to the canvas), the gear (the
      // relationships and rules that can be used, as a thumbnail) and the how-to. The gear is beside the plus, like every other control of the experience
      // (owner, 2026-12-15: "Move the settings button up to the top right corner next to the add people"); until then it was alone in the bottom right
      // corner of the frame and opened upward. Its pop-up opens under the bar, as the plus's does.
      bar.innerHTML = `<span class="join-wrap"><button type="button" id="join-open" class="pop-open quiet plus" aria-expanded="false" aria-controls="join-pop" title="${esc(T('join-title'))}" aria-label="${esc(T('join-title'))}">+</button><div id="join-pop" class="join-pop" hidden></div></span>` +
        `<span class="join-wrap"><button type="button" id="props-open" class="pop-open quiet gear" aria-expanded="false" aria-controls="props-pop">⚙</button><div id="props-pop" class="join-pop props-pop" hidden></div></span>` +
        `<button type="button" class="pop-open quiet" data-pop="help" aria-expanded="false" title="${esc(T('pop-help'))}" aria-label="${esc(T('pop-help'))}">?</button>`;
      $('headline').after(bar);
    }
    // A contradiction is an alarm.
    $('alarms').innerHTML = F.clashes.map((c) => `<div class="alarm">${esc(T('contradiction', { sentence: c.sentence }))}</div>`).join('');

    // Each rule is a checkbox, with the kinds of fact it concludes: the ones the town's tables say a fact of that kind can come from it
    // (lit while one does right now), and the checks it makes.
    const effectsOf = (p) => V.kinds.filter((k) => k.rules.includes(p.Property)).map((k) => {
      const some = k.kind === 'class' ? V.isA.some((m) => m.class === k.term && m.concluded) : V.links.some((l) => l.property === k.term && l.concluded);
      return `<span class="effect${some ? ' some' : ''}">${esc(k.kind === 'class' ? `${typeProperty().Label} ${k.words}` : k.words)}</span>`;
    }).join('') + V.checkKinds.filter((k) => k.kind === p.Property).map((k) => `<span class="effect clash${F.clashes.length ? ' some' : ''}">${esc(String(k.terms).split(/,\s*/).map((t) => kind('link').find((l) => l.Property === t)?.Wording ?? t).join(' / '))}</span>`).join('');
    ruleEffectsOf = effectsOf;
    const ruleRow = (p) => {
      const effects = effectsOf(p);
      // Its hover: what the rule does, and (beside a stop) the relationships it touches.
      const touches = PANEL ? governedBy(p).map((d) => d.label) : [];
      const hover = `${p.description}${touches.length ? ` · ${T('town-reads', { what: touches.join(', ') })}` : ''}${templateLine('rule', p.Property)}`;
      return `<li data-light="rule:${esc(p.Property)}"><label class="row" title="${esc(PANEL ? hover : p.description)}"><input type="checkbox" data-rule="${esc(p.Property)}" ${p.on ? 'checked' : ''}>` +
        `<span><span class="rule-name">${esc(p.Wording)}</span><span class="rule-desc">${esc(p.description)}</span>` +
        `<span class="effects" aria-label="${esc(T('rule-effects', { rule: p.Wording }))}">${effects}</span></span></label></li>`;
    };
    ruleChipOf = ruleRow;      // the pop-up draws each rule's chip inside its group
    if (GRAPH) { renderPlus(); renderProps(); }
    if (TOWN) renderTownPop();
    // Her five rules, then the ones this rebuild added (the rule's own row says which: IsAddition).
    const hers = switches.filter((p) => !p.IsAddition), added = switches.filter((p) => p.IsAddition);
    $('rules').innerHTML = hers.map(ruleRow).join('') +
      (added.length ? `<li class="rules-added"><span>${esc(T('rules-added-title'))}</span></li>` + added.map(ruleRow).join('') : '');

    // The lists are in alphabetical order, by the sentence each says, so a fact is where you look for it.
    const alpha = (a, b) => a.sort.localeCompare(b.sort, undefined, { sensitivity: 'base', numeric: true });
    const by = (rules) => (rules.length ? `<span class="by" title="${esc(T('concluded-by', { rule: ruleNames(rules) }))}">${esc(ruleNames(rules))}</span>` : '');
    // Why: the rules that concluded it, each as the rulebook describes it (hover, after a pause).
    const whyOf = (rules) => [rules.length ? T('concluded-by', { rule: ruleNames(rules) }) : '', ...rules.map((r) => r.description)].filter(Boolean).join(' ');
    const clashes = F.clashes.map((c) => `<li class="clash"><span>${dag(c.at, c.at.field, esc(T('contradiction', { sentence: c.sentence })))}</span>${whyIcon(c.at, c.at.field)}<span class="by">${esc(ruleNames(c.rules))}</span></li>`);
    const isA = typeProperty(), defined = new Set(V.definitions.map((d) => d.ClassDefinitionId)), classLabel = (id) => V.classes.find((c) => c.id === id)?.label ?? id;
    const concluded = [
      ...F.facts.filter((f) => f.state === 'concluded').map((f) => ({ sort: `${nameOf(f.s)} ${f.p.Wording} ${nameOf(f.o)}`,
        html: `<li data-light="fact:${esc(f.id)}"${ruleAttr(f.rules)} title="${esc(whyOf(f.rules))}">${dag(f.at, f.at.concluded, triple(nameOf(f.s), f.p.Wording, nameOf(f.o), f.s, f.o))}${whyIcon(f.at, f.at.concluded)}${by(f.rules)}</li>` })),
      ...V.isA.filter((m) => !m.stated && !defined.has(m.class)).map((m) => { const rules = ruled(m.rules), s = String(m.individual);
        return { sort: `${nameOf(s)} ${isA.Label} ${classLabel(m.class)}`, html: `<li data-light="fact:${esc(factId(s, isA.PropertyId, m.class))}"${ruleAttr(rules)} title="${esc(whyOf(rules))}">${dag(m.at, m.at.concluded, triple(nameOf(s), isA.Label, classLabel(m.class), s, null))}${whyIcon(m.at, m.at.concluded)}${by(rules)}</li>` }; }),
    ].sort(alpha).map((x) => x.html);
    // The facts that are on, above what follows from them: every stated fact that holds, as a sentence (hover: it is stated): a link,
    // a class stated of somebody, a value of theirs.
    const said = (sid, wording, value, property, oid = null) => ({ sort: `${nameOf(sid)} ${wording} ${oid ? nameOf(oid) : value}`,
      html: `<li data-light="fact:${esc(factId(sid, property, oid ?? value))}" title="${esc(T('stated-tag'))}">${triple(nameOf(sid), wording, oid ? nameOf(oid) : String(value), sid, oid)}</li>` });
    const stated = [...F.facts.filter((f) => f.state === 'stated').map((f) => said(f.s, f.p.Wording, null, f.p.Property, f.o)),
      ...V.isA.filter((m) => m.stated).map((m) => said(String(m.individual), isA.Label, classLabel(m.class), isA.PropertyId)),
      ...V.values.filter((v) => isDefined(v.property)).map((v) => said(String(v.individual), v.words, v.value, v.property))].sort(alpha).map((x) => x.html);
    $('stated-title').hidden = $('stated').hidden = !stated.length;
    $('stated').innerHTML = stated.join('');
    $('inferences').innerHTML = [...clashes, ...concluded].join('') || `<li class="none">${esc(T('none-concluded'))}</li>`;
    // What the town defines (a class its definition decides, never stated and never concluded by a rule): each individual that is one
    // now, as a sentence of its own, under What follows. Its hover is the definition, in the rulebook's own words.
    const definedNow = kind('defined').filter(classOn).flatMap((c) => V.isA.filter((m) => m.class === c.ObjectClass).map((m) => {
      const id = String(m.individual);
      return { sort: `${nameOf(id)} ${c.Wording} ${className(c)}`, html: `<li data-light="who:${esc(id)}" title="${esc(defineClass(c))}">${dag(m.at, m.at.holds, triple(nameOf(id), c.Wording, className(c), id))}${whyIcon(m.at, m.at.holds)}</li>` };
    })).sort(alpha).map((x) => x.html);
    $('defined-title').hidden = $('defined').hidden = !definedNow.length;
    $('defined').innerHTML = definedNow.join('');
    document.querySelector('.town-grid').classList.toggle('nothing-follows', !stated.length && !concluded.length && !clashes.length && !definedNow.length);

    const credited = new Map(things().filter((p) => p.portraitPage && /^https?:/.test(p.portraitPage)).map((p) => [p.portraitPage, p]));
    $('credits').innerHTML = [...credited.values()].map((p) => `<li><a href="${esc(p.portraitPage)}" target="_blank" rel="noopener noreferrer" data-kind="newtab">${esc(p.portraitName)}</a></li>`).join('');
  }

  // ---- the people: a card each
  // A card starts as small as a business card; its state-a-fact form and buttons are one fold, kept open across redraws.
  const openMore = new Set();
  const openChips = new Set();                  // a card's folds (its portrait picker, its new property), kept open across redraws: `<id>|portrait`
  // The portraits nobody wears yet, in their own order: people who have not joined the town. (A portrait is a row of the rulebook's
  // portraits: a drawing made from a town's description of a face, or the address of an image.)
  // (Who could join, what a pick needs, who holds it on and the change that switches picks are the shared reading of the town's answer,
  // v2/town-tools.js, which the street uses too: never a second reading here.)
  const Tools = window.TownTools;
  const joinable = () => Tools.waiting(V);                       // { id, label, name, image }
  const portraitLabel = (row) => Tools.spaced(row.PortraitId);       // as the cast's own are (Martin, Bremen Elementary)
  // One of them joins: a new individual with that portrait, named as its id is.
  let joinFrom = null, joinOpenedAt = 0;       // who an arrow was drawn from when the list was opened by dropping it on the canvas (so the new person is linked from them)
  function join(portraitId, from = null, at = null) {
    const row = V.portraits.find((r) => String(r.PortraitId) === portraitId);
    if (!row) throw new Error(`There is no portrait ${portraitId}`);
    const op = Tools.joinOp(portraitId), label = op.label;
    if (things().some((r) => r.label === label)) throw new Error(`${label} is in the town already`);
    return edit([op]).then(() => {
      const id = things().find((r) => r.label === label)?.id;
      say(T('join-done', { name: label }));
      if (TOWN && from) parent.postMessage({ type: 'erb-person-added', id, from }, location.origin); else if (from && at && id) linkMenu(from, id, at);
    });
  }
  // ---- the one pop-up beside a stop: Town v<n> (owner, 2026-12-13: "combine the whole 'the town' functionality along with the versioning ...
  // fewer buttons - and the whole process should be more coherent"). Everything that says what the town IS is in it, top to bottom: the
  // town's one big setting, the versions (switch to one, save the unsaved rows as the next, pull facts from one, start again from a
  // template), the avatars (click one to add that person) and the picks (the classes the town works out, the rules, the relationships and
  // values a fact can be stated with). Every pick is a row of the rulebook, read here, never a list in code; every chip's hover is its
  // definition, built from the rows that define it (the axioms of a relationship as the town's tables state them, a class's definition).
  let versionsView = null, resets = null, townOpen = new Set(JSON.parse(localStorage.getItem('towns.town.open') || '["rules","avatars","versions"]'));
  // What a relationship or a value is in the ontology: the Schema row of its table in the town's tables (named for it, or naming it as its
  // inverse), or of its column. The axioms are that row's columns, in the platform's own words (InverseLabel, IsSymmetric, ChainOf...).
  const AXIOMS = ['IsSymmetric', 'IsTransitive', 'IsIrreflexive', 'IsAsymmetric', 'InverseLabel', 'SubPropertyOf', 'DisjointWith', 'ChainOf', 'DomainClass', 'RangeClass'];
  const axiomWords = (row) => AXIOMS.filter((a) => row && !isBlank(row[a]) && row[a] !== false).map((a) => T(`axiom-${a}`, { value: row[a] }));
  const axiomRowOf = (d) => V.schema.tables.find((r) => r.OntologyLabel === d.id) || V.schema.tables.find((r) => r.InverseLabel === d.id)
    || V.schema.fields.find((r) => r.OntologyRole === 'property' && r.OntologyLabel === d.id) || null;
  const axiomCols = (p) => String(p.AxiomColumn || '').split(/,\s*/).filter(Boolean);
  const setCell = (row, c) => row && !isBlank(row[c]) && row[c] !== false;
  // The rules that touch a relationship: the ones whose axiom is set on its row.
  const touchedBy = (row) => kind('switch').filter((s) => axiomCols(s).some((c) => setCell(row, c))).map((s) => s.Wording);
  function defineProperty(d) {
    const lines = [], row = axiomRowOf(d);
    if (d.kind === 'type') lines.push(`${T('town-relationships-title')}: ${V.classes.map((c) => c.label).join(', ')}`);
    else if (row && row.TableName) lines.push(T('pick-kind-relationship', { table: row.TableName, subject: row.SubjectField, object: row.ObjectField }));
    else if (d.kind === 'datatype') lines.push(worded('pick-kind-value', 'a value each individual says'));
    lines.push(...axiomWords(row));
    const by = touchedBy(row); if (by.length) lines.push(T('town-touched-by', { rules: by.join(', ') }));
    lines.push(T('town-off-means'));
    return `${d.label} — ${lines.join(' · ')}`;
  }
  // The equation of a class the town works out, from its row of the rulebook's definitions.
  function classFormula(p) {
    const d = p.row, parts = [];
    if (!isBlank(d.IntersectionOf)) parts.push(d.IntersectionOf);
    if (!isBlank(d.OnProperty)) {
      const what = labelOfRel(d.OnProperty), n = isBlank(d.MinCountFrom) ? d.MinCount : world()[String(d.MinCountFrom).split('.').pop()];
      if (!isBlank(d.MinCountFrom) || !isBlank(d.MinCount)) parts.push(`≥ ${n ?? ''} ${d.OnClass || ''} that ${what} it`.replace(/\s+/g, ' '));
      else if (!isBlank(d.MaxCount)) parts.push(Number(d.MaxCount) === 0 ? `nobody that ${what} it` : `≤ ${d.MaxCount} that ${what} it`);
      else if (!isBlank(d.SomeValuesFrom)) parts.push(`${what} some ${d.SomeValuesFrom}`);
      else if (!isBlank(d.HasValue)) parts.push(`${what} ${d.HasValue}`);
    }
    return parts.join(' with ');
  }
  function defineClass(p) {
    const d = p.row, lines = [];
    if (!isBlank(d.Meaning)) lines.push(d.Meaning);
    lines.push(`${className(p)} ≡ ${classFormula(p)}`);
    if (d.IsClosedWorld === true) lines.push(T('town-defined-town-only-hint'));
    if (!isBlank(p.SwitchField)) lines.push(T('pick-kind-defined', { field: d.ClassDefinitionId, switch: p.SwitchField }));
    return `${className(p)} — ${lines.join(' · ')}`;
  }
  // What a relationship needs, from rows: the rules whose axiom is set on the relationship's row and that are required (Inverse for a child
  // link, Symmetric for a friend link). A rule that only enriches is not needed.
  let ruleChipOf = null, ruleEffectsOf = null, resetsCache = null;
  // What a link needs, from rows (owner, 2026-12-13: "if we turn on parent of, that does not REQUIRE inverse - but child of does"): a required rule is needed by the link that
  // IS its other end (is child of is the inverse of is parent of: it cannot exist without the Inverse rule), and by a link whose axiom cell is simply true (a friend link,
  // Symmetric) or names a class (attends, Domain and range); the link a cell names as its OTHER end is not needed by it (is parent of works without Inverse).
  // (read by the shared town tools; on this page a link is the pick `rel:<id>`, there it is the bare id)
  const toTool = (pickId) => (pickId.startsWith('rel:') ? pickId.slice(4) : pickId);
  const fromTool = (id) => (/^(rule|class):/.test(id) ? id : `rel:${id}`);
  let picksOf = null, picksAre = null;
  const townPicks = () => { if (picksOf !== V) { picksOf = V; picksAre = Tools.picks(V); } return picksAre; };
  const needsOf = (d) => { const needs = townPicks().byId.get(d.id)?.needs ?? []; return kind('switch').filter((r) => needs.includes(r.FactPatternId)); };
  // Which templates a pick is in (the template's own rows, read with the resets): a hover line.
  const templatesOf = (pickKind, key) => (resetsCache || []).filter((r) => { const row = r.picks.find((x) => x.kind === pickKind && x.pick === key); return row ? row.on : r.picksDefault === true; }).map((r) => r.label);
  const templateLine = (pickKind, key) => { if (!resetsCache) return ''; const names = templatesOf(pickKind, key); return ` · ${names.length ? T('town-in-templates', { names: names.join(', ') }) : T('town-in-no-template')}`; };
  // ------------------------------------------------------------------------------------------------------------------------------------------
  // The picks are three kinds of thing that LOOK different and are CONNECTED (owner, 2026-12-13: "the RULES and properties and classes are all totally mixed together ...
  // Inverse is a parent of certain property. Symmetry of others. Transitive of others ... Big School and the subclass and its properties"): a LINK (a relationship: a round
  // pill), a RULE (a square tab with a glyph and one line naming the links it acts on) and a CLASS the town works out (a dashed equation). Every connection is read from rows,
  // never listed twice: a rule acts on the links whose axiom row has the rule's axiom set, and the other end of its line is the value in that cell; a class reads what its
  // definition names; what no column can say is a row of the rulebook's pick links.
  const relPick = (id) => `rel:${id}`;
  const patternOf = (pickId) => [...kind('switch'), ...kind('defined')].find((x) => x.FactPatternId === pickId) || null;
  const labelOfRel = (id) => definitions().find((d) => d.id === id)?.label ?? id;
  // A table that holds several links (is parent of, is child of) has ONE axiom row, named for its first link: that link is what a rule acts
  // on, and the others (the inverse, the broader property, the one it is disjoint with, the links a chain is made of) are the other ends of its line.
  const isPrimary = (d) => { const row = axiomRowOf(d); return !row || isBlank(row.OntologyLabel) || row.OntologyLabel === d.id; };
  const governedBy = (p) => definitions().filter((d) => isPrimary(d) && axiomCols(p).some((c) => setCell(axiomRowOf(d), c)));
  const otherEnds = (p, d) => { const row = axiomRowOf(d), out = []; for (const c of axiomCols(p)) if (setCell(row, c) && typeof row[c] === 'string') for (const id of row[c].split(/,\s*/)) if (definitions().some((x) => x.id === id)) out.push(id); return out; };
  const touchesOf = (p) => { const ids = new Set(); for (const d of governedBy(p)) { ids.add(d.id); for (const id of otherEnds(p, d)) ids.add(id); } return ids; };
  const governingOf = (d) => kind('switch').filter((p) => touchesOf(p).has(d.id));
  const pickLinkRows = () => V.picks.links.map((r) => ({ from: r.FromPick, to: r.ToPick, relation: r.Relation, required: r.IsRequired === true }));
  // A pick named in a pick link: a rule or a defined class (its own id), a relationship (the pick `rel:<id>`), a setting, or a class name (not a pick: null).
  const asPick = (x) => (patternOf(x) || String(x).startsWith('setting:') ? x : definitions().some((d) => d.id === x) ? relPick(x) : null);
  const isPickOn = (pickId) => { if (pickId.startsWith('rel:')) return !!definitions().find((d) => d.id === pickId.slice(4))?.on; const p = patternOf(pickId); return !!p && (p.Kind === 'switch' ? p.on : world()[p.SwitchField] === true); };
  const pickLabel = (pickId) => (pickId.startsWith('rel:') ? labelOfRel(pickId.slice(4)) : patternOf(pickId) ? (patternOf(pickId).Kind === 'switch' ? patternOf(pickId).Wording : className(patternOf(pickId))) : pickId);
  // What a pick cannot work without (transitively): the required rule of a link, and the pick links that are required.
  const requiredOf = (pickId) => (townPicks().byId.get(toTool(pickId))?.needs ?? []).map(fromTool);
  // Who holds a pick on: the ticked picks that need it. A pick that is held cannot be switched off (it is locked, and says by whom).
  const heldBy = (pickId) => { const id = toTool(pickId); return townPicks().all.filter((x) => x.id !== id && x.on && x.needs.includes(id)).map((x) => fromTool(x.id)); };
  // What a pick is connected to, either way (the set that stays lit when it is pointed at).
  function relatedOf(pickId) {
    const out = new Set();
    const add = (x) => { if (x && x !== pickId) out.add(x); };
    if (pickId.startsWith('rel:')) {
      const d = definitions().find((x) => x.id === pickId.slice(4));
      for (const r of governingOf(d)) { add(r.FactPatternId); for (const id of touchesOf(r)) add(relPick(id)); }
    } else {
      const p = patternOf(pickId);
      if (p?.Kind === 'switch') for (const id of touchesOf(p)) add(relPick(id));
      if (p?.Kind === 'defined') {
        if (!isBlank(p.row.OnProperty) && definitions().some((x) => x.id === p.row.OnProperty)) add(relPick(p.row.OnProperty));
        if (!isBlank(p.row.SomeValuesFrom)) add(kind('defined').find((x) => x.ObjectClass === p.row.SomeValuesFrom)?.FactPatternId);
      }
    }
    for (const r of pickLinkRows()) { if (asPick(r.from) === pickId) add(asPick(r.to)); if (asPick(r.to) === pickId) add(asPick(r.from)); }
    return [...out];
  }
  // The line of a rule, built from the rows it acts on: "is parent of ⇄ is child of", "is friend of ↔", "is grandparent of = is parent of ∘ is parent of".
  function ruleSentence(p) {
    const glyph = p.RuleGlyph || '•', cols = axiomCols(p), links = governedBy(p);
    // A rule about classes (Subclass): each class that is a kind of another, as the rulebook's own classes say it.
    if (!links.length) return V.classes.filter((c) => !isBlank(c.subClassOf) && cols.includes('SubClassOf')).map((c) => `${c.label} ${glyph} ${V.classes.find((x) => x.id === c.subClassOf)?.label ?? c.subClassOf}`).join('; ');
    return links.map((d) => {
      const row = axiomRowOf(d), first = cols.find((c) => setCell(row, c)), v = row[first];
      if (first === 'ChainOf') return `${d.label} = ${String(v).split(/,\s*/).map(labelOfRel).join(' ∘ ')}`;
      if (first === 'DomainClass' || first === 'RangeClass') return `${d.label} ${glyph} ${[row.DomainClass, row.RangeClass].filter((x) => !isBlank(x)).join(' → ')}`;
      return typeof v === 'string' ? `${d.label} ${glyph} ${String(v).split(/,\s*/).map(labelOfRel).join(', ')}` : `${d.label} ${glyph}`;
    }).join(' · ');
  }
  const heldNote = (pickId) => { const by = heldBy(pickId); return by.length ? T('pick-locked', { links: by.map(pickLabel).join(', ') }) : ''; };
  const heldAttr = (pickId) => { const by = heldBy(pickId); return by.length ? ` data-held-by="${esc(by.join(' '))}"` : ''; };
  // A locked pick, clicked (owner, 2026-12-15: "why can't I uncheck the attends predicate?"; the lock stays, explained better): it says under itself which
  // ticked picks hold it, and those light up for a moment, so it is clear what to switch off first.
  document.addEventListener('click', (e) => {
    const li = e.target.closest('li.held[data-held-by]');
    if (!li) return;
    const by = li.dataset.heldBy.split(' ').filter(Boolean);
    for (const id of by) {
      const el = document.querySelector(`[data-pick="${CSS.escape(id)}"]`);
      if (!el) continue;
      el.classList.remove('holds-it'); void el.offsetWidth; el.classList.add('holds-it');
      setTimeout(() => el.classList.remove('holds-it'), 2600);
    }
    document.querySelector(`[data-pick="${CSS.escape(by[0])}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    let note = li.querySelector('.held-note');
    if (!note) { note = document.createElement('span'); note.className = 'held-note'; note.setAttribute('role', 'status'); li.append(note); }
    note.textContent = heldNote(li.dataset.pick);
    clearTimeout(note.timer); note.timer = setTimeout(() => note.remove(), 4500);
  });
  function relationshipChip(d) {
    const pick = relPick(d.id), needed = needsOf(d), missing = d.on ? needed.filter((s) => !s.on) : [], rules = governingOf(d);
    const carriedTag = d.carried ? `<small class="carried" title="${esc(T('town-carried-title', { what: d.label }))}">${esc(T('town-carried-tag'))}</small>` : '';
    const tag = carriedTag + (missing.length ? `<small class="needs" title="${esc(T('town-needs-title', { rules: missing.map((s) => s.Wording).join(', '), what: d.label }))}">${esc(T('town-needs', { rules: missing.map((s) => s.Wording).join(', ') }))}</small>` : '');
    const badges = rules.map((r) => `<i class="rule-badge${r.on ? ' on' : ''}" data-badge="${esc(r.FactPatternId)}" title="${esc(r.Wording)}">${esc(r.RuleGlyph || '•')}</i>`).join('');
    const held = heldNote(pick);
    const hover = `${held ? `${held} · ` : ''}${defineProperty(d)}${needed.length ? ` · ${T('town-needs-hover', { rules: needed.map((s) => s.Wording).join(', ') })}` : ''}${templateLine('relationship', d.id)}`;
    return `<li class="link-pill${held ? ' held' : ''}"${heldAttr(pick)} data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-light="rel:${esc(d.id)}"><label class="row" title="${esc(hover)}"><input type="checkbox" data-define="${esc(d.id)}" ${d.on ? 'checked' : ''}${held ? ' disabled' : ''}><span><span class="rule-name">${esc(d.label)}</span>${badges ? `<span class="badges">${badges}</span>` : ''}${tag}</span></label></li>`;
  }
  // A rule's tab: its switch, its glyph, its name, and the line that names the links it acts on (the effects it has now beside it).
  function ruleTab(p, ghostOf = null) {
    const pick = p.FactPatternId, sentence = ruleSentence(p), held = heldNote(pick);
    if (ghostOf) return `<li class="rule-tab ghost" data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-goto="${esc(pick)}" title="${esc(T('pick-ghost', { rule: p.Wording, links: ghostOf.join(', '), group: groupLabel(p.PickGroup) }))}"><span class="glyph">${esc(p.RuleGlyph || '•')}</span><b>${esc(p.Wording)}</b><span class="sentence">${esc(ghostOf.join(', '))}</span></li>`;
    const touches = governedBy(p).map((d) => d.label);
    const hover = `${held ? `${held} · ` : ''}${p.description}${touches.length ? ` · ${T('town-reads', { what: touches.join(', ') })}` : ''}${templateLine('rule', p.Property)}`;
    return `<li class="rule-tab${held ? ' held' : ''}"${heldAttr(pick)} data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-light="rule:${esc(p.Property)}" id="pick-${esc(pick.replace(/\W/g, '-'))}"><label class="row" title="${esc(hover)}"><input type="checkbox" data-rule="${esc(p.Property)}" ${p.on ? 'checked' : ''}${held ? ' disabled' : ''}>` +
      `<span class="glyph">${esc(p.RuleGlyph || '•')}</span><span class="rule-main"><b class="rule-name">${esc(p.Wording)}</b><span class="sentence">${esc(sentence)}</span></span><span class="effects">${ruleEffectsOf ? ruleEffectsOf(p) : ''}</span></label></li>`;
  }
  // A class the town works out: a dashed equation, with the number a class reads (the big-school minimum) kept where it is read.
  function definedChip(p, w) {
    const pick = p.FactPatternId, held = heldNote(pick), some = V.isA.some((m) => m.class === p.ObjectClass);
    return `<li class="class-eq${held ? ' held' : ''}"${heldAttr(pick)} data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-light="class:${esc(p.ObjectClass)}" id="pick-${esc(pick.replace(/\W/g, '-'))}"><label class="row" title="${esc((held ? `${held} · ` : '') + defineClass(p) + templateLine('defined', p.SwitchField))}"><input type="checkbox" data-world="${esc(p.SwitchField)}" ${w[p.SwitchField] ? 'checked' : ''}${held ? ' disabled' : ''}>` +
      `<span class="glyph">≡</span><span class="rule-main"><b class="rule-name">${esc(className(p))}</b><span class="sentence">${esc(classFormula(p))}</span></span>${p.row.IsClosedWorld === true ? `<small class="town-only" title="${esc(T('town-defined-town-only-hint'))}">${esc(T('town-defined-town-only'))}</small>` : ''}` +
      `<span class="effects"><span class="effect${some ? ' some' : ''}">${esc(className(p))}</span></span></label></li>`;
  }
  const groupsOf = () => V.picks.groups.map((r) => ({ id: String(r.PickGroupId), label: r.Label, about: r.Description, sort: Number(r.SortOrder) || 0 })).sort((a, b) => a.sort - b.sort);
  const groupLabel = (id) => groupsOf().find((x) => x.id === id)?.label ?? T('town-group-other');
  // Ticking or unticking a pick: ticking switches on everything it needs (a friend link brings Symmetric, Big school brings attends and Domain and range), in one change.
  // The changes that switch picks on or off (on: with everything they need), as one change; `also` names what came with them.
  function pickEdits(picks, on) {
    const { ops, also } = Tools.pickOps(V, picks.map(toTool), on);
    return { edits: ops, also };
  }
  function togglePick(pickId, on) {
    const { edits, also } = pickEdits([pickId], on);
    if (!edits.length) return null;
    return edit(edits).then(() => { if (also.length) say(T(on ? 'town-also-on' : 'town-also-off', { rules: also.join(', '), what: pickLabel(pickId) })); });
  }
  const says = (v) => T('town-says', { people: v.data.people.length, facts: v.data.facts, rules: v.rules.on.length, ruleCount: v.rules.count, props: v.rules.properties.length, propCount: v.rules.propertyCount, min: v.rules.bigSchoolMinSize ?? '' });
  async function loadVersions() {
    try { [versionsView, resets] = await Promise.all([api('GET', '/api/versions'), resets ? Promise.resolve({ resets }) : api('GET', '/api/town/resets')]).then(([v, r]) => [v, r.resets]); resetsCache = resets; }
    catch (e) { console.error(e); say(e.message, true); return; }
    renderTownPop();
  }
  const townSection = (id, title, summary, body, extra = '') => `<details class="town-sec" data-sec="${id}"${townOpen.has(id) ? ' open' : ''}><summary><b>${esc(title)}</b> <span class="sum">${summary}</span>${extra}</summary><div class="sec-body">${body}</div></details>`;
  // The town's one big setting as the numbers 1 to 5 (a value the rules read). Drawn in the Town panel and in the graph's relationships pop-up: one markup.
  function settingsHtml() {
    const w = world();
    return kind('setting').map((p) => {
      // A setting is asked for only while something that reads it is on (the rulebook's pick links: Big school reads the size that makes a school big). Owner,
      // 2026-12-17: "the dialog box will get simpler until the big school specifically is enabled. That's the only time we need the setting".
      const readers = pickLinkRows().filter((r) => r.to === p.FactPatternId).map((r) => asPick(r.from)).filter(Boolean);
      if (readers.length && !readers.some(isPickOn)) return '';
      const value = Number(w[p.ObjectField] ?? 0);
      return `<div class="town-setting" data-pick="${esc(p.FactPatternId)}" title="${esc(T('town-setting-hint'))}"><span class="town-setting-label">${esc(T('town-setting-title', { count: value }))}</span>` +
        `<span class="town-setting-choices" role="radiogroup" aria-label="${esc(T('town-setting-title', { count: value }))}">${[1, 2, 3, 4, 5].map((n) => `<button type="button" role="radio" aria-checked="${n === value}" class="town-num${n === value ? ' on' : ''}" data-setting="${esc(p.ObjectField)}" data-value="${n}">${n}</button>`).join('')}</span></div>`;
    }).join('');
  }
  function renderTownPop() {
    let pop = document.getElementById('town-pop');
    if (!pop && TOWN) { pop = document.createElement('div'); pop.id = 'town-pop'; pop.className = 'town-pop panel-page'; document.body.append(pop); }
    if (!pop) return;
    const w = world(), vv = versionsView;
    const number = vv ? vv.current : V.version ?? '';
    const total = vv ? vv.unsaved : 0;
    // The stop's page draws the Town button; this frame tells it what to say (the version, and how many changes are unsaved).
    const label = JSON.stringify([number, total, vv?.name ?? '']);
    if (renderTownPop.told !== label) { renderTownPop.told = label; parent.postMessage({ type: 'erb-town-label', version: number, unsaved: total, name: vv?.name ?? '', text: T('town-button', { number }), title: T('town-open-title', { number, name: vv?.name ? ` · ${vv.name}` : '' }) }, location.origin); }
    // ① the one big setting (a value the rules read; the street's own input is the same cell)
    const settings = settingsHtml();
    // ② versions: the unsaved row, the saved versions (each the button), the templates, and the footer
    let versions = '';
    if (vv) {
      const p = vv.pending, locked = p ? ' aria-disabled="true"' : '';
      const pending = p ? `<div class="vrow pending"><span class="vname"><b>${esc(T('town-unsaved-row', { count: vv.shown, number: p.number }))}</b></span>` +
        `<span class="vsays">${esc(says(p))}</span><span class="vact">${p.twin ? `<span class="off">${esc(H.T('versions-twin-pending', { number: p.twin }))}</span>` : `<input type="text" id="town-save-name" autocomplete="off" placeholder="${esc(H.T('versions-name-placeholder'))}" aria-label="${esc(H.T('versions-col-name'))}" title="${esc(T('town-save-hint', { number: p.number }))}">`}` +
        `<button type="button" class="small primary" id="town-save"${p.twin ? '' : ' disabled'}>${esc(H.T('versions-save-new', { number: p.number }))}</button><button type="button" class="small danger" id="town-discard">${esc(H.T('admin-discard'))}</button></span></div>` : '';
      const rows = [...vv.versions].reverse().map((v) => {
        const here = v.number === vv.current, name = [v.number === 1 ? H.T('versions-original') : '', v.name || ''].filter(Boolean).join(' · ');
        return `<div class="vrow${here ? ' here' : ''}" data-version="${v.number}">` +
          `<button type="button" class="vname" data-switch="${v.number}" title="${esc(T('town-go-version', { number: v.number }))}"${here ? ' disabled' : locked}><b>v${v.number}</b> ${esc(name)}${here ? ` <span class="here-mark">${esc(T('town-current'))}</span>` : ''}</button>` +
          `<span class="vsays" title="${esc(says(v))}">${esc(says(v))}</span>` +
          `<span class="vact">${here ? '' : `<button type="button" class="small" data-pull="${v.number}" title="${esc(H.T('versions-pull-hint'))}"${locked}>${esc(T('town-pull'))}</button>`}</span><div class="pull-slot"></div></div>`;
      }).join('');
      const templates = (resets || []).map((r) => `<div class="vrow template"><button type="button" class="vname" data-reset="${esc(r.id)}" title="${esc(T('town-go-template', { label: r.label }))} ${esc(r.note || '')}"${locked}>${esc(r.label)}</button><span class="vsays off">${esc(r.note || '')}</span></div>`).join('');
      versions = pending + rows + (templates ? `<div class="vhead">${esc(T('town-resets-title'))}</div>${templates}` : '') +
        `<div class="vfoot">${H.copy() ? '<span></span>' : `<a href="/v2/towns.html" target="_top" data-kind="page" id="town-through-time">${esc(H.T('towns-link'))}</a>`}` +
        `<span><button type="button" class="small" id="town-undo" title="${esc(H.T('bar-undo'))}">↶</button><button type="button" class="small" id="town-redo" title="${esc(H.T('bar-redo'))}">↷</button></span></div>`;
    } else versions = `<span class="off">…</span>`;
    const vsum = vv ? (vv.pending ? `<span class="dirty">${esc(T('town-unsaved-row', { count: vv.shown, number: vv.pending.number }))}</span>` : esc(T('town-versions-summary', { number: vv.current, name: vv.name || '' }))) : '';
    // ③ avatars: every portrait; the ones worn are in the town (disabled, ticked); the rest add that person on a click
    const worn = new Map(things().filter((r) => !isBlank(r.portrait)).map((r) => [String(r.portrait), r]));
    const avatars = V.portraits.map((r) => {
      const id = String(r.PortraitId), who = worn.get(id), name = who ? who.label : portraitLabel(r);
      return `<button type="button" class="avatar-cell${who ? ' in' : ''}" data-join="${esc(id)}"${who ? ' disabled' : ''} title="${esc(who ? T('town-avatar-in', { name }) : T('town-avatar-add', { name: r.DisplayName || name }))}">` +
        `${r.Image ? `<img src="${esc(r.Image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '<span class="join-blank"></span>'}<span class="cap">${who ? '✓' : esc(T('town-avatar-add-cap'))}</span><span class="nm">${esc(name)}</span></button>`;
    }).join('');
    const asum = T('town-avatars-summary', { inTown: worn.size, count: V.portraits.length });
    // ④ picks, GROUPED by story (the rulebook's pick groups): each group holds the relationships, the rules and the classes the town works out
    // that belong together (Family: parent, child, spouse, ancestor and what follows; Friends and siblings: friend, sibling and Symmetric; School...), with
    // what each needs (Inverse for a child link, Symmetric for a friend) read from rows, and the templates it is in on hover.
    const definedPatterns = kind('defined').filter((p) => !isBlank(p.SwitchField)), switches = kind('switch');
    const defs = definitions();
    const groups = groupsOf();
    if (defs.some((d) => d.carried)) groups.push({ id: CARRIED, label: T('town-group-carried'), about: T('town-group-carried-about'), sort: 2e9 });
    const known = new Set(groups.map((g) => g.id));
    const inGroup = (g, id) => (g.id === '' ? isBlank(id) || !known.has(id) : id === g.id);
    const needOther = [...defs.map((d) => d.group), ...switches.map((p) => p.PickGroup), ...definedPatterns.map((p) => p.PickGroup)].some((x) => isBlank(x) || !known.has(x));
    if (needOther) groups.push({ id: '', label: T('town-group-other'), about: '', sort: 1e9 });
    // Every rule is ticked in ONE place (its own group); another group whose links it also acts on shows it as a ghost line that jumps to it.
    const picks = groups.map((g) => {
      const links = defs.filter((d) => inGroup(g, d.group)), rules = switches.filter((p) => inGroup(g, p.PickGroup)), classes = definedPatterns.filter((p) => inGroup(g, p.PickGroup));
      const ghosts = switches.filter((p) => !inGroup(g, p.PickGroup) && governedBy(p).some((d) => inGroup(g, d.group))).map((p) => ({ p, links: governedBy(p).filter((d) => inGroup(g, d.group)).map((d) => d.label) }));
      const count = links.length + rules.length + classes.length;
      if (!count) return '';
      const on = links.filter((d) => d.on).length + rules.filter((p) => p.on).length + classes.filter((p) => w[p.SwitchField]).length;
      const band = (name, body) => (body ? `<div class="pick-band"><span class="pick-band-name">${esc(T(name))}</span>${body}</div>` : '');
      return `<section class="pick-group" data-group="${esc(g.id)}"><div class="pick-head"><h4 title="${esc(g.about)}">${esc(g.label)} <span class="sum">${esc(T('town-group-count', { on, count }))}</span></h4>` +
        `<span class="pick-bulk"><button type="button" class="linkish" data-group-all="${esc(g.id)}" title="${esc(T('town-group-all-title', { group: g.label }))}">${esc(T('town-group-all'))}</button><button type="button" class="linkish" data-group-none="${esc(g.id)}" title="${esc(T('town-group-none-title', { group: g.label }))}">${esc(T('town-group-none'))}</button></span></div>` +
        band('pick-band-links', links.length ? `<ul class="rules rows definitions pick-list link-list">${links.map((d) => relationshipChip(d)).join('')}</ul>` : '') +
        band('pick-band-rules', rules.length || ghosts.length ? `<ul class="pick-list rule-list">${rules.map((p) => ruleTab(p)).join('')}${ghosts.map((x) => ruleTab(x.p, x.links)).join('')}</ul>` : '') +
        band('pick-band-classes', classes.length ? `<ul class="pick-list class-list">${classes.map((p) => definedChip(p, w)).join('')}</ul>` : '') +
        `</section>`;
    }).join('');
    const rsum = T('town-rules-summary', { rulesOn: switches.filter((p) => p.on).length, rules: switches.length, propsOn: defs.filter((d) => d.on).length, props: defs.length, definedOn: definedPatterns.filter((p) => w[p.SwitchField]).length, defined: definedPatterns.length });
    const typed = document.getElementById('town-save-name')?.value ?? '', openPull = pop.querySelector('.pull-slot:not(:empty)')?.closest('[data-version]')?.dataset.version;
    pop.innerHTML = `<div class="town-head"><b>${esc(T('town-open', { number }))}</b><button type="button" class="x" id="town-close" aria-label="${esc(T('close'))}">×</button></div>` +
      townSection('rules', T('town-rules-title'), esc(rsum), picks + settings) +
      townSection('avatars', T('town-avatars-title'), esc(asum), `<div class="avatar-grid">${avatars}</div>`, `<a href="#" class="all-leave" id="leave-all" title="${esc(T('leave-all-title'))}">${esc(T('town-all-leave'))}</a>`) +
      townSection('versions', T('town-versions-title'), vsum, versions);
    const name = document.getElementById('town-save-name');
    if (name) { name.value = typed; const ready = () => { document.getElementById('town-save').disabled = !name.value.trim(); }; ready(); name.addEventListener('input', ready); name.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !document.getElementById('town-save').disabled) document.getElementById('town-save').click(); }); }
    if (openPull) openPullChooser(Number(openPull));
    for (const d of pop.querySelectorAll('details.town-sec')) d.addEventListener('toggle', () => { if (d.open) townOpen.add(d.dataset.sec); else townOpen.delete(d.dataset.sec); localStorage.setItem('towns.town.open', JSON.stringify([...townOpen])); });
  }
  function openPullChooser(n) {
    const row = document.querySelector(`#town-pop [data-version="${n}"]`), v = versionsView?.versions.find((x) => x.number === n);
    if (!row || !v) return;
    const slot = row.querySelector('.pull-slot');
    if (slot.childElementCount) { slot.innerHTML = ''; return; }
    window.RulebookAdmin.pullChooser({ mount: slot, version: v, T: H.T, api, onDone: async (r) => { slot.innerHTML = ''; await load(); await loadVersions(); await H.refresh(); say(r.message); } });
  }
  // The panel is the whole page of its frame: the stop's page shows and hides the frame, and tells it which section to scroll to (and who an arrow was drawn from).
  function showSection(section) {
    const pop = document.getElementById('town-pop');
    if (!pop) return;
    loadVersions();
    if (section) { townOpen.add(section); const d = pop.querySelector(`details[data-sec="${section}"]`); if (d) { d.open = true; d.scrollIntoView({ block: 'start' }); } }
  }
  const closePanel = () => { joinFrom = null; parent.postMessage({ type: 'erb-town-close' }, location.origin); };
  // Pointing at (or focusing) a pick keeps it and what it is connected to at full strength and puts the rest of the panel back.
  if (TOWN) {
    const lit = (el) => {
      const pop = document.getElementById('town-pop');
      if (!pop) return;
      const mine = el?.closest('[data-pick]');
      const set = mine ? new Set([mine.dataset.pick, ...(mine.dataset.related || '').split(' ').filter(Boolean)]) : null;
      pop.classList.toggle('lighting', !!set);
      for (const li of pop.querySelectorAll('[data-pick]')) li.classList.toggle('connected', !!set && set.has(li.dataset.pick));
    };
    document.addEventListener('pointerover', (e) => lit(e.target));
    document.addEventListener('pointerout', (e) => { if (!e.relatedTarget) lit(null); });
    document.addEventListener('focusin', (e) => lit(e.target));
    document.addEventListener('focusout', () => lit(null));
    document.addEventListener('click', (e) => {
      const go = e.target.closest?.('[data-goto]');
      if (!go) return;
      const target = document.getElementById(`pick-${go.dataset.goto.replace(/\W/g, '-')}`);
      if (target) { target.scrollIntoView({ block: 'center' }); target.classList.add('flash'); setTimeout(() => target.classList.remove('flash'), 900); }
    });
  }
  if (TOWN) window.addEventListener('message', (e) => {
    if (e.origin !== location.origin) return;
    if (e.data?.type === 'erb-town-open') { joinFrom = e.data.from ?? null; showSection(e.data.section ?? null); }
  });
  // All or None for a group: every relationship, rule and defined class of it, in one change (All also switches on what the relationships need).
  function switchGroup(id, on) {
    const known = new Set(groupsOf().map((g) => g.id));
    const here = (g) => (id === '' ? isBlank(g) || !known.has(g) : g === id);
    const picks = [...definitions().filter((x) => here(x.group)).map((d) => relPick(d.id)), ...kind('switch').filter((x) => here(x.PickGroup)).map((p) => p.FactPatternId),
      ...kind('defined').filter((x) => !isBlank(x.SwitchField) && here(x.PickGroup)).map((p) => p.FactPatternId)];
    const { edits } = pickEdits(picks, on);
    return edits.length ? edit(edits) : null;
  }
  async function townAct(fn) {
    say('');
    try { const r = await fn(); await load(); await loadVersions(); await H.refresh(); if (r?.message) say(r.message); } catch (e) { console.error(e); say(e.message, true); await load(); await loadVersions(); }
  }
  // The gear on the graph's bar: a THUMBNAIL of the town's configuration (owner, 2026-12-13): only the relationships and values that can be used, small, grouped, with the rules
  // they need switched on with them (is parent of needs nothing; is child of brings Inverse; a friend link brings Symmetric). The whole configuration is the Town panel's.
  // (a property with no table of its own counts whether or not it is switched on: the quick list must offer it to be switched on)
  const gearPicks = () => [...definitions().map((d) => relPick(d.id)), ...kind('defined').filter((p) => !isBlank(p.SwitchField)).map((p) => p.FactPatternId)];
  function renderProps() {
    const list = document.getElementById('props-pop'), open = document.getElementById('props-open');
    if (!list || !open) return;
    const all = definitions(), classes = kind('defined').filter((p) => !isBlank(p.SwitchField)), on = all.filter((d) => d.on).length + classes.filter((p) => world()[p.SwitchField]).length, total = all.length + classes.length;
    open.title = open.ariaLabel = `${T('town-relationships-title')} (${on} of ${total})`;
    const groups = groupsOf();
    const known = new Set(groups.map((g) => g.id));
    const sections = [...groups, ...(all.some((d) => isBlank(d.group) || !known.has(d.group)) ? [{ id: '', label: T('town-group-other') }] : [])]
      .map((g) => ({ ...g, items: all.filter((d) => (g.id === '' ? isBlank(d.group) || !known.has(d.group) : d.group === g.id)), works: classes.filter((p) => (g.id === '' ? isBlank(p.PickGroup) || !known.has(p.PickGroup) : p.PickGroup === g.id)) })).filter((g) => g.items.length || g.works.length);
    list.innerHTML = `<h3>${esc(T('town-relationships-title').replace(/\s*\(.*\)\s*$/, ''))} <span class="sum">${on} of ${total}</span>` +
      `<span class="pick-bulk"><button type="button" class="linkish" data-props-all title="${esc(T('props-all-title'))}">${esc(T('town-group-all'))}</button><button type="button" class="linkish" data-props-none title="${esc(T('props-none-title'))}">${esc(T('town-group-none'))}</button></span></h3>` + sections.map((g) =>
      `<div class="props-group"><span class="props-name">${esc(g.label)}</span>${g.items.map((d) => `<label class="props-chip${d.on ? ' on' : ''}" title="${esc(defineProperty(d))}"><input type="checkbox" data-prop="${esc(d.id)}" ${d.on ? 'checked' : ''}>${esc(d.label)}</label>`).join('')}${g.works.map((p) => `<label class="props-chip works${world()[p.SwitchField] ? ' on' : ''}" title="${esc(defineClass(p))}"><input type="checkbox" data-prop-pick="${esc(p.FactPatternId)}" ${world()[p.SwitchField] ? 'checked' : ''}>≡ ${esc(className(p))}</label>`).join('')}</div>`).join('') + settingsHtml();
    // Everyone leaves town from here too (owner, 2026-12-18: "from the settings page as well as the add people pop up"): the same two-step ask as the plus's foot.
    const here = things().length;
    if (!here) gearLeaveArmed = false;
    if (here) list.insertAdjacentHTML('beforeend', gearLeaveArmed
      ? `<div class="join-foot armed"><span>${esc(T('leave-all-confirm', { count: here }))}</span><button type="button" class="small danger" id="props-leave-yes">${esc(T('leave-all-yes'))}</button><button type="button" class="small" id="props-leave-no">${esc(T('leave-all-cancel'))}</button></div>`
      : `<div class="join-foot"><a href="#" class="all-leave" id="props-leave-all" title="${esc(T('leave-all-title'))}">${esc(T('leave-all'))}</a></div>`);
  }
  let gearLeaveArmed = false;
  if (GRAPH) {
    document.addEventListener('click', (e) => {
      const list = document.getElementById('props-pop'), open = document.getElementById('props-open');
      if (!list || !open) return;
      if (e.target.closest('#props-leave-all')) { e.preventDefault(); gearLeaveArmed = true; renderProps(); return; }
      if (e.target.closest('#props-leave-no')) { gearLeaveArmed = false; renderProps(); return; }
      if (e.target.closest('#props-leave-yes')) { gearLeaveArmed = false; renderProps(); everyoneLeaves(); return; }
      if (e.target.closest('#props-open')) {
        list.hidden = !list.hidden; open.setAttribute('aria-expanded', String(!list.hidden));
        if (!list.hidden) placeGear(list, open);
        return;
      }
      if (gearDragged) { gearDragged = false; return; }
      if (!list.hidden && !e.target.closest('#props-pop')) { list.hidden = true; open.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', (e) => { const list = document.getElementById('props-pop'); if (e.key === 'Escape' && list && !list.hidden) { list.hidden = true; document.getElementById('props-open')?.setAttribute('aria-expanded', 'false'); } });
  }
  // The gear's box is dragged by its title anywhere in the frame, and opens where it was left (owner, 2026-12-15: "remember it in local storage on that device",
  // "based on my screen size"). Where a box sits is the person's layout of the screen, never the town's: kept in this browser, one place per window size.
  const gearKey = () => `towns.gear.${innerWidth}x${innerHeight}`;
  let gearDragged = false;
  function placeGear(list, open) {
    let at = null;
    try { at = JSON.parse(localStorage.getItem(gearKey()) || 'null'); } catch { at = null; }
    if (at && Number.isFinite(at.left) && Number.isFinite(at.top)) {
      list.style.right = 'auto';
      list.style.left = `${Math.max(0, Math.min(innerWidth - 60, at.left))}px`;
      list.style.top = `${Math.max(0, Math.min(innerHeight - 40, at.top))}px`;
    } else { list.style.left = ''; list.style.right = ''; list.style.top = `${Math.round(open.closest('.graph-bar').getBoundingClientRect().bottom + 6)}px`; }
  }
  if (GRAPH) document.addEventListener('pointerdown', (e) => {
    const handle = e.target.closest?.('#props-pop h3');
    if (!handle || e.target.closest('button, input, label') || e.button !== 0) return;
    const list = document.getElementById('props-pop'), r = list.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    let moved = false;
    e.preventDefault();
    const move = (m) => {
      if (!moved && Math.hypot(m.clientX - e.clientX, m.clientY - e.clientY) < 3) return;
      moved = true;
      list.style.right = 'auto';
      list.style.left = `${Math.max(0, Math.min(innerWidth - 60, m.clientX - dx))}px`;
      list.style.top = `${Math.max(0, Math.min(innerHeight - 40, m.clientY - dy))}px`;
    };
    const up = () => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up);
      if (!moved) return;
      gearDragged = true; setTimeout(() => { gearDragged = false; }, 0);
      const b = list.getBoundingClientRect();
      localStorage.setItem(gearKey(), JSON.stringify({ left: Math.round(b.left), top: Math.round(b.top) }));
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  });
  // The plus on the graph's bar (owner, 2026-12-13): JUST the list of the portraits nobody wears yet, to add someone to the canvas; one click adds that person and the list goes.
  // Its foot (owner, 2026-12-15): Everyone leaves town, asked twice: the first click asks "are you sure" in place, and only Yes takes everybody out (Undo brings them back).
  let leaveArmed = false;
  function renderPlus() {
    const list = document.getElementById('join-pop'), open = document.getElementById('join-open');
    if (!list || !open) return;
    const waiting = joinable(), here = things().length;
    open.hidden = !waiting.length && !here;
    if (open.hidden) list.hidden = true;
    if (list.hidden || !here) leaveArmed = false;
    open.setAttribute('aria-expanded', String(!list.hidden));
    open.title = open.ariaLabel = `${T('join-title')} (${waiting.length})`;
    const foot = !here ? '' : leaveArmed
      ? `<div class="join-foot armed"><span>${esc(T('leave-all-confirm', { count: here }))}</span><button type="button" class="small danger" id="join-leave-yes">${esc(T('leave-all-yes'))}</button><button type="button" class="small" id="join-leave-no">${esc(T('leave-all-cancel'))}</button></div>`
      : `<div class="join-foot"><a href="#" class="all-leave" id="join-leave-all" title="${esc(T('leave-all-title'))}">${esc(T('leave-all'))}</a></div>`;
    list.innerHTML = `<h3>${esc(T(waiting.length ? 'join-title' : 'join-none'))}</h3>` + (waiting.length ? `<div class="join-grid">` + waiting.map((r) => `<button type="button" class="join-item" data-plus-join="${esc(r.id)}" title="${esc(T('join-add', { name: r.name }))}">` +
      `${r.image ? `<img src="${esc(r.image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '<span class="join-blank"></span>'}<span>${esc(r.label)}</span></button>`).join('') + '</div>' : '') + foot;
  }
  if (GRAPH) {
    document.addEventListener('click', (e) => {
      const list = document.getElementById('join-pop'), open = document.getElementById('join-open');
      if (!list || !open) return;
      if (e.target.closest('#join-leave-all')) { e.preventDefault(); leaveArmed = true; renderPlus(); return; }
      if (e.target.closest('#join-leave-no')) { leaveArmed = false; renderPlus(); return; }
      if (e.target.closest('#join-leave-yes')) { leaveArmed = false; pendingJoin = null; list.hidden = true; open.setAttribute('aria-expanded', 'false'); everyoneLeaves(); return; }
      if (e.target.closest('#join-open')) { pendingJoin = null; leaveArmed = false; renderPlus(); list.style.left = ''; list.style.right = '10px'; list.style.top = `${Math.round(open.closest('.graph-bar').getBoundingClientRect().bottom + 6)}px`; list.hidden = !list.hidden; open.setAttribute('aria-expanded', String(!list.hidden)); return; }
      const item = e.target.closest('[data-plus-join]');
      if (item) { const pj = pendingJoin; pendingJoin = null; list.hidden = true; open.setAttribute('aria-expanded', 'false'); join(item.dataset.plusJoin, pj?.from ?? null, pj?.at ?? null); return; }
      if (!list.hidden && !e.target.closest('#join-pop') && performance.now() - joinOpenedAt > 400) { pendingJoin = null; list.hidden = true; open.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', (e) => { const list = document.getElementById('join-pop'); if (e.key === 'Escape' && list && !list.hidden) { pendingJoin = null; list.hidden = true; document.getElementById('join-open')?.setAttribute('aria-expanded', 'false'); } });
  }
  // An arrow dropped on the empty canvas (owner, 2026-12-13: "it should popup the people list like it does with the plus - not the one with the whole town"): the plus's list opens
  // where the arrow was dropped, and the one picked joins and is asked which link it is from where the arrow was drawn.
  let pendingJoin = null;
  function offerJoin(from, e) {
    if (!joinable().length) return say(T('join-none'));
    const list = document.getElementById('join-pop');
    if (!list) return null;
    pendingJoin = { from, at: e };
    renderPlus();
    list.hidden = false;
    list.style.right = 'auto';
    list.style.left = `${Math.max(8, Math.min(window.innerWidth - list.offsetWidth - 8, e.clientX - 20))}px`;
    list.style.top = `${Math.max(8, Math.min(window.innerHeight * 0.4, e.clientY - 10))}px`;
    document.getElementById('join-open')?.setAttribute('aria-expanded', 'true');
    joinOpenedAt = performance.now();
    return null;
  }
  function everyoneLeaves() {
    if (!things().length) return null;
    return edit(Tools.leaveOps(V)).then(() => say(T('leave-all-done')));
  }
  document.addEventListener('click', (e) => {
    const t = e.target, pop = document.getElementById('town-pop');
    const bigNum = GRAPH && t.closest('#props-pop .town-num');
    // All and None on the gear: everything it lists (All with what each needs), in one change.
    const bulkProps = GRAPH && t.closest('#props-pop [data-props-all], #props-pop [data-props-none]');
    if (bulkProps) { const { edits } = pickEdits(gearPicks(), bulkProps.hasAttribute('data-props-all')); return edits.length ? edit(edits) : null; }
    if (bigNum) return edit([setWorld({ [bigNum.dataset.setting]: Number(bigNum.dataset.value) })]);
    if (!pop || !TOWN) return null;
    if (t.closest('#town-close')) { closePanel(); return null; }
    if (t.closest('#leave-all')) { e.preventDefault(); return everyoneLeaves(); }
    const sw = t.closest('[data-switch]'); if (sw && !sw.disabled) return townAct(() => api('POST', `/api/versions/${sw.dataset.switch}/switch`));
    const rs = t.closest('[data-reset]'); if (rs) return townAct(() => api('POST', `/api/town/reset/${encodeURIComponent(rs.dataset.reset)}`));
    const pl = t.closest('[data-pull]'); if (pl) { openPullChooser(Number(pl.dataset.pull)); return null; }
    if (t.closest('#town-save')) { const name = document.getElementById('town-save-name'); return townAct(() => api('POST', '/api/town-admin/save', { name: name ? name.value : '' })); }
    if (t.closest('#town-discard')) return townAct(() => api('POST', '/api/town-admin/discard'));
    if (t.closest('#town-undo')) return townAct(() => api('POST', '/api/edits/undo'));
    if (t.closest('#town-redo')) return townAct(() => api('POST', '/api/edits/redo'));
    const num = t.closest('.town-num');
    if (num) return edit([setWorld({ [num.dataset.setting]: Number(num.dataset.value) })]);
    const bulk = t.closest('[data-group-all], [data-group-none]');
    if (bulk) { e.preventDefault(); return switchGroup(bulk.dataset.groupAll ?? bulk.dataset.groupNone, bulk.dataset.groupAll !== undefined); }
    const item = t.closest('[data-join]');
    if (item && !item.disabled) { const from = joinFrom; joinFrom = null; return join(item.getAttribute('data-join'), from, e); }
    return null;
  });
  document.addEventListener('keydown', (e) => { if (TOWN && e.key === 'Escape') closePanel(); });
  // A picture by its address, for one individual: the portrait of their own.
  function changePortrait(form) {
    const url = form.querySelector('input[type="text"]').value.trim();
    if (!url) return null;
    if (!/^https?:\/\/\S+$/i.test(url)) throw new Error(T('portrait-bad-address'));
    return [{ op: 'picture', id: form.closest('.person').dataset.id, image: url }];
  }
  // One individual's card: the name, what they are, each fact about them with its x, the values they say, and a form to state one more.
  function card(row) {
    const id = row.id, isA = typeProperty();
    const classes = classesOf(id).map(({ c, state, at, rules }) => (state === 'defined'
      ? `<span class="chip defined" title="${esc(defineClass(c))}" data-defined="${esc(c.ObjectClass)}">${dag(at, at.holds, esc(className(c)))}<small>${esc(T('defined-tag'))}</small>${whyIcon(at, at.holds)}</span>`
      : `<button type="button" class="chip ${state}" data-class="${esc(c.ObjectClass)}" data-on="${state === 'stated' ? '0' : '1'}" title="${esc(state === 'concluded' && rules.length ? T('concluded-by', { rule: ruleNames(rules) }) : T(`class-${state}`))}"${state === 'concluded' ? ruleAttr(rules) : ''}>${state === 'concluded' ? dag(at, at.concluded, esc(c.Label)) : esc(c.Label)}` +
      (state === 'off' ? '' : `<small>${esc(T(state === 'stated' ? 'stated-tag' : 'concluded-tag'))}</small>`) + (state === 'concluded' ? whyIcon(at, at.concluded) : state === 'stated' ? whyIcon(at, at.holds) : '') + '</button>')).join('');

    // The facts about this individual, grouped by the story each kind of fact belongs to (the rulebook's pick groups: Family, Friends and
    // siblings, School...). Every card keeps the same order: the groups, and in each the kinds of fact, as the rulebook lists them.
    const groups = new Map();
    const lineIn = (property, wording) => {
      const g = groupLabel(V.properties.find((p) => p.PropertyId === property)?.PickGroup ?? null);
      if (!groups.has(g)) groups.set(g, new Map());
      if (!groups.get(g).has(wording)) groups.get(g).set(wording, []);
      return groups.get(g).get(wording);
    };
    for (const p of linkKinds()) lineIn(p.Property, p.Wording);
    for (const f of F.facts) {
      if (f.s !== id) continue;
      const bad = f.bad ? ' bad' : '';
      lineIn(f.p.Property, f.p.Wording).push(f.state === 'stated'
        ? `<span class="chip stated${bad}" title="${esc(T('stated-tag'))}">${avatar(person(f.o), 'mini')}${esc(nameOf(f.o))}<button type="button" class="x" data-unstate="${esc(f.id)}" aria-label="${esc(T('remove'))}">×</button></span>`
        : `<span class="chip concluded${bad}" title="${esc(T('concluded-by', { rule: ruleNames(f.rules) }))}" data-light="fact:${esc(f.id)}"${ruleAttr(f.rules)}>${avatar(person(f.o), 'mini')}${dag(f.at, f.at.concluded, esc(nameOf(f.o)))}<small>${esc(T('concluded-tag'))}</small>${whyIcon(f.at, f.at.concluded)}</span>`);
    }
    // A fact read from its object's side (the property's own wording for that): the school lists who attends it, a grandchild
    // its grandparents, so a card says everything that names it.
    for (const f of F.facts) {
      if (f.o !== id || isBlank(f.p.InverseWording)) continue;
      const bad = f.bad ? ' bad' : '';
      lineIn(f.p.Property, f.p.InverseWording).push(f.state === 'stated'
        ? `<span class="chip stated${bad}" title="${esc(T('stated-tag'))}">${avatar(person(f.s), 'mini')}${esc(nameOf(f.s))}</span>`
        : `<span class="chip concluded${bad}" title="${esc(T('concluded-by', { rule: ruleNames(f.rules) }))}" data-light="fact:${esc(f.id)}"${ruleAttr(f.rules)}>${avatar(person(f.s), 'mini')}${dag(f.at, f.at.concluded, esc(nameOf(f.s)))}<small>${esc(T('concluded-tag'))}</small></span>`);
    }
    // What they say of themselves: a box for each kind of value the town has, holding the current one. Typed in, it is stated; emptied, taken back.
    for (const { p, value } of valuesOf(id)) {
      const label = esc(`${row.label} ${p.Wording}`);
      // A yes/no value is a tick box: ticked it is stated true, cleared it is taken back.
      if (p.boolean) { const on = String(value) === 'true'; lineIn(p.Property, p.Wording).push(`<input type="checkbox" data-value="${esc(p.Property)}" data-was="${on ? 'true' : ''}"${on ? ' checked' : ''} aria-label="${label}">`); }
      else lineIn(p.Property, p.Wording).push(`<input type="${p.number ? 'number' : 'text'}" data-value="${esc(p.Property)}" data-was="${esc(value ?? '')}" value="${esc(value ?? '')}" aria-label="${label}">`);
    }
    const facts = [...groups].map(([name, lines]) => [name, [...lines].filter(([, chips]) => chips.length)]).filter(([, lines]) => lines.length)
      .map(([name, lines]) => `<section class="group"><h4>${esc(name)}</h4><ul class="facts">` +
        lines.map(([said, chips]) => `<li><span class="wording">${esc(said)}</span>${chips.join('')}</li>`).join('') + '</ul></section>').join('');

    const clashes = clashesOf(id).map((c) => `<p class="alarm">${esc(T('contradiction', { sentence: c.sentence }))}</p>`).join('');
    const choices = [...linkKinds(), ...kind('value').filter((p) => isDefined(p.Property))].map((p) => `<option value="${esc(p.FactPatternId)}">${esc(p.Wording)}</option>`).join('');
    return `<article class="person card${id === selected ? ' sel' : ''}${clashes ? ' clash' : ''}" data-id="${esc(id)}" data-light="who:${esc(id)}">
      <div class="person-top">
        <button type="button" class="face" data-select="${esc(id)}" aria-pressed="${id === selected}" title="${esc(T('show-in-graph', { name: row.label }))}" aria-label="${esc(T('show-in-graph', { name: row.label }))}">${avatar(row)}</button>
        <div class="who">
          <input type="text" class="name" data-name value="${esc(row.label)}" aria-label="${esc(T('name-label'))}">
          ${isDefined(isA.PropertyId) ? `<div class="classes"><span class="wording">${esc(isA.Label)}</span>${classes}</div>` : ''}
        </div>
      </div>
      ${clashes}
      ${facts}
      <details class="person-more" data-more="${esc(id)}"${openMore.has(id) ? ' open' : ''}>
        <summary>${esc(T('add-fact-title'))}</summary>
        <form class="composer" data-add>
          <select aria-label="${esc(T('add-fact-what'))}">${choices}</select>
          <input type="text" list="names" placeholder="${esc(T('add-fact-placeholder'))}" aria-label="${esc(T('add-fact-placeholder'))}">
          <button type="submit" class="go" title="${esc(T('add-fact-button'))}" aria-label="${esc(T('add-fact-button'))}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></button>
        </form>
        <datalist id="names">${nameOptions([id])}</datalist>
        <div class="chips">
          <details class="chip-pop" data-chip="${esc(id)}|portrait"${openChips.has(`${id}|portrait`) ? ' open' : ''}>
            <summary title="${esc(T('portrait-title'))}">${row.image ? `<img src="${esc(row.image)}" alt="">` : '<span class="chip-blank"></span>'}<span>${esc(T('portrait-title'))}</span></summary>
            <div class="chip-panel">
              <div class="portrait-grid" role="group" aria-label="${esc(T('portrait-title'))}">
                <button type="button" class="pick none${row.portrait ? '' : ' on'}" data-portrait-pick="" title="${esc(T('portrait-none'))}" aria-pressed="${!row.portrait}">&#8709;</button>
                ${V.portraits.map((r) => { const key = String(r.PortraitId); return `<button type="button" class="pick${key === String(row.portrait) ? ' on' : ''}" data-portrait-pick="${esc(key)}" title="${esc(r.DisplayName)}" aria-pressed="${key === String(row.portrait)}"><img src="${esc(r.Image)}" alt="${esc(r.DisplayName)}" loading="lazy"></button>`; }).join('')}
              </div>
              <form class="composer" data-portrait>
                <input type="text" placeholder="${esc(T('portrait-address'))}" aria-label="${esc(T('portrait-address'))}">
                <button type="submit" class="go" title="${esc(T('portrait-button'))}" aria-label="${esc(T('portrait-button'))}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></button>
              </form>
            </div>
          </details>
          <details class="chip-pop" data-chip="${esc(id)}|property"${openChips.has(`${id}|property`) ? ' open' : ''}>
            <summary title="${esc(T('add-property-title'))}"><span class="plus">+</span><span>${esc(T('add-property-title'))}</span></summary>
            <form class="chip-panel composer" data-add-property>
              <input type="text" placeholder="${esc(T('add-property-name'))}" aria-label="${esc(T('add-property-title'))}">
              <span class="seg" role="radiogroup" aria-label="${esc(T('add-property-title'))}">
                ${[['string', 'add-property-text'], ['integer', 'add-property-number'], ['boolean', 'add-property-yesno'], ['link', 'add-property-person']].map(([v, k], i) => `<label><input type="radio" name="ptype-${esc(id)}" value="${v}"${i ? '' : ' checked'}><span>${esc(T(k))}</span></label>`).join('')}
              </span>
              <button type="submit" class="go" title="${esc(T('add-property-button'))}" aria-label="${esc(T('add-property-button'))}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></button>
            </form>
          </details>
          <button type="button" class="small danger leave" data-remove-person>${esc(T('remove-person'))}</button>
        </div>
      </details>
    </article>`;
  }

  // The names a field that takes an individual offers: everybody in town, and the portraits nobody wears yet (a name that is one of
  // theirs is that individual, wearing the portrait: the stored rulebook's own rule for a name somebody types).
  const nameOptions = (skip = []) => [...things().filter((r) => !skip.includes(r.id)).map((r) => r.label), ...joinable().map((w) => w.label)].map((n) => `<option value="${esc(n)}">`).join('');
  // The change that states one link of a kind between two individuals.
  function stateLink(pattern, subject, object, ops) {
    if (object === subject) throw new Error(T('same-person'));
    ops.push(stateOp(subject, pattern.Property, object));
  }
  // The change that states one fact of a kind about a subject, from what a reader typed: a value, or a name (somebody in town, or
  // a newcomer the stored rulebook makes for the name).
  function stating(pattern, subject, text, ops) {
    if (pattern.Kind === 'value') ops.push({ op: 'state', subject, property: pattern.Property, value: text });
    else ops.push({ op: 'state', subject, property: pattern.Property, objectNamed: text });
  }

  function render() {
    F = readFacts();
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
    for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', T(el.dataset.label));
    document.title = T('title');
    H.timing(V.ms);
    renderWorld();
    drawGraph();
    fillPop();
    explain().catch((e) => { console.error(e); say(e.message, true); });
  }

  // The explainer opens every value marked data-er-dag: the rule behind it and the values it came from, computed from the rows of the
  // town's tables as they are now (GET /api/tables/rows) with the tables' own generated TypeScript.
  let explainerReady = false;
  async function explain() {
    const X = window.EffortlessExplainer;
    if (!X) return;                                 // the page was opened without the explainer's script: the marks stay, unopened
    // (a table link in the explainer's card opens its window: its own routing, left alone, leaves THIS page, and the profile with it)
    // The explainer is the one of the town as it is: a kind of fact added since the page loaded (or since the build) has other tables, and
    // the server then serves another explainer, named by its stamp. It is taken in place before a mark opens and before it is handed the
    // town's rows, so what a card says was computed by this town's own rules (owner, 2026-12-19: a card said every value behind "Person,
    // concluded" was blank). A making that failed is said.
    const served = (await api('GET', '/town-tables/explainer/rulebook-explainer-dag/stamp.json')).stamp;
    if (served !== window.__EFFORTLESS_EXPLAINER__?.stamp) await X.refresh();
    if (served !== window.__EFFORTLESS_EXPLAINER__?.stamp) return;        // (not this town's yet: asked again at the next look)
    if (!explainerReady) { X.init({ mode: 'modal', corner: 'bottom-right', routing: { navigateTable: (table) => X.openModal(table || null) } }); explainerReady = true; } else X.enhanceCells(document);
    X.setRows((await api('GET', '/api/tables/rows')).rows);
  }

  // ---- what a reader does
  document.addEventListener('change', (e) => {
    const el = e.target;
    // The thumbnail's relationship: ticking it switches on the rules it needs, in the same change.
    if (GRAPH && el.dataset.prop) return togglePick(relPick(el.dataset.prop), el.checked);
    if (GRAPH && el.dataset.propPick) return togglePick(el.dataset.propPick, el.checked);
    // Ticking a pick of the Town panel (a link, a rule or a class) switches on what it needs, in the same change.
    if (TOWN && (el.dataset.define || el.dataset.rule || el.dataset.world) && el.closest('[data-pick]')) return togglePick(el.closest('[data-pick]').dataset.pick, el.checked);
    if (el.dataset.rule) return edit([{ op: 'rule', rule: el.dataset.rule, on: el.checked }]);
    if (el.dataset.world) return edit([setWorld({ [el.dataset.world]: el.checked })]);
    if (el.dataset.setting) return edit([setWorld({ [el.dataset.setting]: Number(el.value) })]);
    const personCard = el.closest('.person');
    if (personCard && el.dataset.name !== undefined) return el.value.trim() ? edit([{ op: 'rename', id: personCard.dataset.id, label: el.value.trim() }]) : load();
    if (personCard && el.dataset.value) {
      const text = el.type === 'checkbox' ? (el.checked ? 'true' : '') : el.value.trim(), was = el.dataset.was;
      if (text === was) return null;
      return edit(text === '' ? [{ op: 'unstate', subject: personCard.dataset.id, property: el.dataset.value, value: was }] : [{ op: 'state', subject: personCard.dataset.id, property: el.dataset.value, value: text }]);
    }
    return null;
  });
  document.addEventListener('submit', (e) => {
    if (e.target.method === 'dialog') return;
    e.preventDefault();
    try {
      const ops = [];
      if (e.target.dataset.add !== undefined) {
        const [select, input] = e.target.querySelectorAll('select, input[type="text"]');
        const text = input.value.trim();
        if (!text) return;
        stating(patternById(select.value), e.target.closest('.person').dataset.id, text, ops);
      } else if (e.target.dataset.addProperty !== undefined) {
        addProperty(e.target);
        return;
      } else if (e.target.dataset.portrait !== undefined) {
        ops.push(...(changePortrait(e.target) ?? []));
      }
      if (ops.length) edit(ops);
    } catch (err) { say(err.message, true); }
  });
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b || b.closest('#app-header')) return;   // the header's own controls are the header's
    if (e.target.closest('.why-icon')) return;    // the explainer's icon on a chip is the explainer's: it never states or takes back the chip
    const d = b.dataset, personCard = b.closest('.person');
    if (d.select) return select(d.select, 'card');
    // What somebody is: stated with a click on the class, taken back with a click on it stated.
    if (personCard && d.class && d.on !== undefined) return edit([{ op: d.on === '1' ? 'state' : 'unstate', subject: personCard.dataset.id, property: typeProperty().PropertyId, object: d.class }]);
    if (d.unstate) { const f = F.facts.find((x) => x.id === d.unstate && x.state === 'stated'); return f ? edit([unstateOp(f.s, f.p.Property, f.o)]) : null; }
    if (personCard && d.portraitPick !== undefined) return edit([{ op: 'portrait', id: personCard.dataset.id, portrait: d.portraitPick || null }]);
    if (d.removePerson !== undefined) return edit([{ op: 'leave', id: personCard.dataset.id }]);
    return null;
  });

  // ---- the graph under the pointer: tap somebody to pick them, drag to move them (as on her page)
  function svgPoint(e) {
    const m = svg.getScreenCTM();
    return m ? [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d] : [0, 0];
  }
  // Beside a stop: the link about to be stated, an arrow from the edge of the one it starts at to the pointer; at
  // the edge of somebody else it ends on their edge, and they are the one it would name.
  function rubber(to) {
    let line = svg.querySelector('#rubber');
    for (const g of svg.querySelectorAll('.node.target')) g.classList.remove('target');
    if (!to) { if (line) line.remove(); return null; }
    if (!line) { line = document.createElementNS('http://www.w3.org/2000/svg', 'line'); line.id = 'rubber'; line.setAttribute('marker-end', 'url(#arrow-rubber)'); svg.appendChild(line); }
    const onto = Object.keys(G.pos).find((other) => other !== drag.id && !G.classes.has(other) && Math.hypot(G.pos[other][0] - to[0], G.pos[other][1] - to[1]) <= G.radius[other] + 10);
    const end = onto ? edgePoint(G.pos[onto], G.radius[onto] + 3, G.pos[drag.id]) : to;
    const start = edgePoint(G.pos[drag.id], G.radius[drag.id], end);
    for (const [k, v] of Object.entries({ x1: start[0], y1: start[1], x2: end[0], y2: end[1] })) line.setAttribute(k, v);
    if (onto) svg.querySelector(`[data-node="${CSS.escape(onto)}"]`)?.classList.add('target');
    return onto;
  }
  // The pencil pointed at: after a moment, that individual's card opens beside them.
  let hover = null;
  svg.addEventListener('pointerover', (e) => {
    const pencil = e.target.closest('[data-edit-person]');
    if (!pencil || drag) return;
    const id = pencil.getAttribute('data-edit-person'), at = pencil.getBoundingClientRect();
    clearTimeout(hover);
    hover = setTimeout(() => popPerson(id, at), 220);
  });
  svg.addEventListener('pointerout', (e) => { if (e.target.closest('[data-edit-person]')) clearTimeout(hover); });
  svg.addEventListener('pointerdown', (e) => {
    const pencil = e.target.closest('[data-edit-person]');
    if (pencil) { e.preventDefault(); clearTimeout(hover); return popPerson(pencil.getAttribute('data-edit-person'), pencil.getBoundingClientRect()); }
    const g = e.target.closest('[data-node]');
    if (!g) {
      // Beside a stop, a box drawn on the canvas gathers whoever it holds; a click on it lets go.
      if (GRAPH && e.pointerType !== 'touch' && !e.target.closest('[data-edge]')) {
        const at = svgPoint(e);
        box = { x0: at[0], y0: at[1], sx: e.clientX, sy: e.clientY, el: null };
        try { svg.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
        e.preventDefault();
      } else if (selected) select(null, 'graph');
      return;
    }
    const id = g.getAttribute('data-node'), pt = svgPoint(e);
    const ring = !!e.target.closest('[data-link-from]');
    // Shift, Ctrl or Command with a click on somebody adds them to the group, or lets them go.
    if (GRAPH && !ring && (e.shiftKey || e.ctrlKey || e.metaKey) && !G.classes.has(id)) {
      group.has(id) ? group.delete(id) : group.add(id);
      e.preventDefault();
      return drawGraph();
    }
    // From the ring a link is drawn; from the middle the person is moved (or, with no drag, picked); somebody in the group takes the group with them.
    const mates = GRAPH && !ring && group.has(id) ? [...group].filter((m) => m !== id && G.pos[m]).map((m) => [m, G.pos[m][0], G.pos[m][1]]) : [];
    drag = { id, link: ring, dx: G.pos[id][0] - pt[0], dy: G.pos[id][1] - pt[1], ox: G.pos[id][0], oy: G.pos[id][1], mates, sx: e.clientX, sy: e.clientY, moved: false };
    try { svg.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
    e.preventDefault();
  });
  let box = null;                                   // the box being drawn on the canvas: where it began, and its outline
  svg.addEventListener('pointermove', (e) => {
    if (box) {
      if (!box.el && Math.abs(e.clientX - box.sx) + Math.abs(e.clientY - box.sy) < 5) return;
      const at = svgPoint(e);
      if (!box.el) { box.el = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); box.el.setAttribute('class', 'marquee'); svg.appendChild(box.el); }
      for (const [k, v] of Object.entries({ x: Math.min(box.x0, at[0]), y: Math.min(box.y0, at[1]), width: Math.abs(at[0] - box.x0), height: Math.abs(at[1] - box.y0) })) box.el.setAttribute(k, v);
      return;
    }
    if (!drag) return;
    if (!drag.moved && Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) < 5) return;
    drag.moved = true;
    const pt = svgPoint(e);
    if (drag.link) { rubber(pt); return; }
    moved[drag.id] = [Math.round(pt[0] + drag.dx), Math.round(pt[1] + drag.dy)];
    for (const [m, x, y] of drag.mates) moved[m] = [Math.round(x + moved[drag.id][0] - drag.ox), Math.round(y + moved[drag.id][1] - drag.oy)];
    drawGraph();
  });
  svg.addEventListener('pointerup', (e) => {
    if (box) {
      const done = box; box = null;
      done.el?.remove();
      if (!done.el) { group.clear(); if (selected) select(null, 'graph'); else drawGraph(); return; }       // no box was drawn: a click on the canvas lets go
      const at = svgPoint(e), x0 = Math.min(done.x0, at[0]), x1 = Math.max(done.x0, at[0]), y0 = Math.min(done.y0, at[1]), y1 = Math.max(done.y0, at[1]);
      if (!(e.shiftKey || e.ctrlKey || e.metaKey)) group.clear();
      for (const [id, [x, y]] of Object.entries(G.pos)) if (!G.classes.has(id) && x >= x0 && x <= x1 && y >= y0 && y <= y1) group.add(id);
      return drawGraph();
    }
    if (!drag) return;
    const { id, moved: wasMoved, link } = drag;
    if (link && wasMoved) {
      const onto = rubber(svgPoint(e));
      rubber(null);
      drag = null;
      return onto ? linkMenu(id, onto, e) : (GRAPH ? offerJoin(id, e) : null);
    }
    drag = null;
    if (!wasMoved) return select(id, 'graph');
    if (GRAPH) return null;                        // beside a stop a person moved stays where they were put: links are drawn from the ring
    // Dropped onto somebody else: link the two (the person goes back to where they stood).
    const [px, py] = svgPoint(e);
    const onto = Object.keys(G.pos).find((other) => other !== id && Math.hypot(G.pos[other][0] - px, G.pos[other][1] - py) <= G.radius[other] + 6);
    if (!onto) return;
    delete moved[id];
    drawGraph();
    linkMenu(id, onto, e);
  });
  // Beside a stop an edge may be drawn with the right button: the browser asks for its own menu the moment that button goes down, and its menu
  // would take the mouse until it was dismissed (the menu of the link was not seen until the mouse moved). The graph's pointer is the page's.
  if (GRAPH) svg.addEventListener('contextmenu', (e) => e.preventDefault());
  // A link clicked: change what it is, or take it away.
  svg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-edge]');
    if (!g || g.dataset.state !== 'stated') return;
    const fact = F.facts.find((f) => f.id === g.dataset.edge && f.state === 'stated');
    if (fact) linkMenu(fact.s, fact.o, e, fact);
  });

  // ---- the menu a drop or a click opens: every kind of link the town has (a property whose values are individuals), from
  // the first to the second; for a link already stated, the others it can become, and taking it away.
  function linkMenu(s, o, e, fact = null) {
    let menu = document.getElementById('link-menu');
    if (!menu) {
      menu = document.createElement('div');
      menu.id = 'link-menu';
      menu.className = 'link-menu card';
      document.body.appendChild(menu);
    }
    // In the same order every time: by what each says (is ancestor of, is child of, is friend of, ...), whichever link opened the menu.
    const options = linkKinds().filter((p) => !fact || p.FactPatternId !== fact.p.FactPatternId).sort((a, b) => a.Wording.localeCompare(b.Wording, undefined, { sensitivity: 'base' }));
    // Beside a stop it is a small menu: an x to leave it, a bin to take the link away, and for a link already
    // there, the others it could point at.
    menu.classList.toggle('compact', GRAPH);
    const others = !GRAPH || !fact ? '' : `<label class="menu-retarget"><span>${esc(T('link-retarget', { start: `${nameOf(s)} ${fact.p.Wording}` }))}</span><input type="text" data-link-to list="link-names" autocomplete="off" placeholder="${esc(T('add-fact-placeholder'))}">` +
      `<datalist id="link-names">${nameOptions([s, o])}</datalist></label>`;
    const icon = (d) => `<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="${d}"/></svg>`;
    // Add property (owner, 2026-12-18): the links the town does not have yet, to choose one that is then switched on and used for this very link.
    const addBtn = fact || !absentKinds().length ? '' : `<button type="button" class="menu-add" data-link-add="1">+ ${esc(worded('link-add-property', 'Add property'))}</button>`;
    if (GRAPH) menu.innerHTML = `<p class="menu-title"><span>${esc(fact ? `${nameOf(s)} ${fact.p.Wording} ${nameOf(o)}` : T('link-menu-title', { s: nameOf(s), o: nameOf(o) }))}</span>` +
      (fact ? `<button type="button" class="icon danger" data-link-remove="1" title="${esc(T('link-remove'))}" aria-label="${esc(T('link-remove'))}">${icon('M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5M6.8 7v4M9.2 7v4')}</button>` : '') +
      `<button type="button" class="icon" data-link-cancel="1" title="${esc(T('link-cancel'))}" aria-label="${esc(T('link-cancel'))}">${icon('M4 4l8 8M12 4l-8 8')}</button></p>` +
      options.map((p) => `<button type="button" data-link-as="${esc(p.FactPatternId)}">${esc(fact ? p.Wording : `${nameOf(s)} ${p.Wording} ${nameOf(o)}`)}</button>`).join('') + addBtn +
      (fact ? '' : options.flatMap((p) => F.facts.filter((f) => f.state === 'stated' && f.p.Property === p.Property && f.s === s && f.o !== o).sort((x, y) => nameOf(x.o).localeCompare(nameOf(y.o))).map((f) =>
        `<button type="button" data-link-as="${esc(p.FactPatternId)}" data-link-instead="${esc(f.key)}">${esc(T('link-instead', { sentence: `${nameOf(s)} ${p.Wording} ${nameOf(o)}`, old: nameOf(f.o) }))}</button>`)).join('')) + others;
    else menu.innerHTML = `<p class="menu-title">${esc(fact ? T('link-change-title', { sentence: `${nameOf(s)} ${fact.p.Wording} ${nameOf(o)}` }) : T('link-menu-title', { s: nameOf(s), o: nameOf(o) }))}</p>` +
      options.map((p) => `<button type="button" data-link-as="${esc(p.FactPatternId)}">${esc(`${nameOf(s)} ${p.Wording} ${nameOf(o)}`)}</button>`).join('') + addBtn +
      // Moving: the same kind of link, taken from where it points now (Milo attends Bremen High, instead of Bremen Elementary).
      (fact ? '' : options.flatMap((p) => F.facts.filter((f) => f.state === 'stated' && f.p.Property === p.Property && f.s === s && f.o !== o).sort((x, y) => nameOf(x.o).localeCompare(nameOf(y.o))).map((f) =>
        `<button type="button" data-link-as="${esc(p.FactPatternId)}" data-link-instead="${esc(f.key)}">${esc(T('link-instead', { sentence: `${nameOf(s)} ${p.Wording} ${nameOf(o)}`, old: nameOf(f.o) }))}</button>`)).join('')) +
      (fact ? `<button type="button" class="danger" data-link-remove="1">${esc(T('link-remove'))}</button>` : '') +
      `<button type="button" data-link-cancel="1">${esc(T('link-cancel'))}</button>`;
    menu.style.left = `${Math.max(4, Math.min(window.innerWidth - 280, e.clientX + 8)) + window.scrollX}px`;
    menu.style.top = `${e.clientY + 8 + window.scrollY}px`;
    menu.hidden = false;
    // It fades in: a menu that has just appeared in a frame inside a frame is painted at once (it was only seen after the pointer moved).
    menu.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: 120, easing: 'ease-out' });
    // The same link pointed at somebody else: the one there is taken away and the new one stated, in one edit.
    menu.onchange = (ev) => {
      // Typed: a name that is somebody's is them; a name nobody has is a new thing, made here and then linked to, like any other.
      const typed = ev.target.closest('[data-link-to]')?.value.trim();
      if (!typed || !fact) return null;
      menu.hidden = true;
      return edit([unstateOp(fact.s, fact.p.Property, fact.o), { op: 'state', subject: s, property: fact.p.Property, objectNamed: typed }]);
    };
    menu.onclick = (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      // Add property: the same menu, now listing what the town does not have yet; Back is the first list again.
      if (b.dataset.linkAdd) {
        menu.innerHTML = `<p class="menu-title"><span>${esc(worded('link-add-title', 'Add a property to the town, and use it for this link'))}</span></p>` +
          absentKinds().sort((x, y) => x.Wording.localeCompare(y.Wording, undefined, { sensitivity: 'base' })).map((p) => `<button type="button" data-link-enable="${esc(p.FactPatternId)}">${esc(`${nameOf(s)} ${p.Wording} ${nameOf(o)}`)}</button>`).join('') +
          `<button type="button" data-link-back="1">${esc(worded('link-back', 'Back'))}</button>`;
        return null;
      }
      if (b.dataset.linkBack) return linkMenu(s, o, e, fact);
      menu.hidden = true;
      if (b.dataset.linkCancel) return null;
      // A property chosen from the ones the town does not have: switched on (with the rules it needs), and used to complete the link, in one change.
      if (b.dataset.linkEnable) {
        const p = absentKinds().find((x) => x.FactPatternId === b.dataset.linkEnable);
        if (!p) return null;
        const edits = pickEdits([relPick(p.Property)], true).edits;
        try { stateLink(p, s, o, edits); } catch (err) { return say(err.message, true); }
        return edit(edits);
      }
      const edits = [];
      const unstate = (f) => edits.push(unstateOp(f.s, f.p.Property, f.o));
      if (fact) unstate(fact);
      if (b.dataset.linkInstead) unstate(F.facts.find((f) => f.state === 'stated' && String(f.key) === b.dataset.linkInstead));
      if (b.dataset.linkAs) {
        try { stateLink(linkKinds().find((p) => p.FactPatternId === b.dataset.linkAs), s, o, edits); } catch (err) { return say(err.message, true); }
      }
      return edits.length ? edit(edits) : null;
    };
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const m = document.getElementById('link-menu'); if (m) m.hidden = true; if (group.size) { group.clear(); drawGraph(); } } });
  // Beside a stop the menu goes when a click lands anywhere else (the click that opens it is on the graph, and
  // comes before the menu is shown).
  // Beside a stop: one pop-up at a time (the rules, what follows, how to edit), opened from the bar over the graph;
  // a click outside it or Escape closes it. A rule ticked in it stays open, so several can be set.
  if (GRAPH) {
    const pop = (name) => { document.body.dataset.popOpen = name; for (const b of document.querySelectorAll('button[data-pop]')) b.setAttribute('aria-expanded', String(b.dataset.pop === name)); };
    document.addEventListener('click', (e) => {
      const opener = e.target.closest('button[data-pop]');
      const open = document.body.dataset.popOpen || '';
      if (opener) return pop(open === opener.dataset.pop ? '' : opener.dataset.pop);
      if (open && !e.target.closest('.key')) pop('');
      return null;
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.dataset.popOpen) pop(''); });
  }
  // Beside a stop: the bar down the edge of What follows is dragged to give it more or less room; kept in this browser.
  if (GRAPH) {
    const KEPT = 'towns.follows', grid = document.querySelector('.town-grid'), main = document.querySelector('.town-main');
    const put = (px) => { if (px) grid.style.setProperty('--follows', `${Math.round(Math.max(160, Math.min(grid.getBoundingClientRect().width - 260, px)))}px`); };
    try { put(Number(localStorage.getItem(KEPT)) || 0); } catch { /* a private window: not kept */ }
    const bar = document.createElement('div');
    bar.className = 'follows-bar';
    bar.setAttribute('role', 'separator');
    main.prepend(bar);
    const drag = (e) => put(grid.getBoundingClientRect().right - 10 - e.clientX);
    bar.addEventListener('pointerdown', (e) => { e.preventDefault(); try { bar.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ } document.body.classList.add('resizing-follows'); bar.addEventListener('pointermove', drag); });
    bar.addEventListener('pointerup', () => {
      bar.removeEventListener('pointermove', drag);
      document.body.classList.remove('resizing-follows');
      try { localStorage.setItem(KEPT, String(parseInt(getComputedStyle(main).width, 10))); } catch { /* not kept */ }
    });
    bar.addEventListener('dblclick', () => { grid.style.removeProperty('--follows'); try { localStorage.removeItem(KEPT); } catch { /* not kept */ } });
  }
  if (GRAPH) document.addEventListener('pointerdown', (e) => {
    const m = document.getElementById('link-menu');
    if (m && !m.hidden && !m.contains(e.target)) m.hidden = true;
  }, true);

  // ---- beside a stop: one individual's card over the graph (the card of the People tab, with its own controls:
  // the name, what they are, each fact with its x, State a fact, everything known, remove). Escape or a click
  // outside closes it; every edit made in it redraws the graph under it and the card itself.
  function popPerson(id, at = null) {
    let pop = document.getElementById('person-pop');
    if (!pop) {
      pop = document.createElement('dialog');
      pop.id = 'person-pop';
      pop.className = 'person-pop';
      document.body.appendChild(pop);
      pop.addEventListener('close', () => { popped = null; if (CARD) parent.postMessage({ type: 'erb-card-close' }, location.origin); });
    }
    popped = id;
    openMore.add(id);                              // its State a fact form is open: that is what it was opened for
    fillPop();
    if (!pop.open) pop.show();
    // Beside what opened it, wherever there is room for it.
    const w = pop.offsetWidth, h = pop.offsetHeight, a = at || { left: innerWidth / 2, right: innerWidth / 2, top: 40 };
    pop.style.left = `${Math.max(8, a.right + 10 + w <= innerWidth ? a.right + 10 : Math.min(innerWidth - w - 8, a.left - 10 - w))}px`;
    pop.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, a.top - 20))}px`;
  }
  // ?frame=card: this page is only one individual's card, in a frame the page that shows it (the street) puts beside the avatar. It is
  // asked which individual by a message, so the frame stays loaded and the next card is at once.
  window.addEventListener('message', (e) => {
    if (!CARD || e.origin !== location.origin || e.data?.type !== 'erb-card') return;
    if (V && person(e.data.id)) popPerson(e.data.id);
  });
  // It goes with its Close, with Escape, or with a click anywhere outside it.
  document.addEventListener('pointerdown', (e) => {
    const pop = document.getElementById('person-pop');
    if (pop && pop.open && !pop.contains(e.target) && !e.target.closest('[data-edit-person], #link-menu, #detail, .dag-hovercard-shell, #effortless-explainer-modal')) pop.close();   // (the explainer's own card and window are drawn on the page, outside the profile: a press in them is theirs)
  }, true);
  document.addEventListener('keydown', (e) => { const pop = document.getElementById('person-pop'); if (e.key === 'Escape' && pop && pop.open) pop.close(); });
  function fillPop() {
    const pop = document.getElementById('person-pop');
    if (!pop || popped === null) return;
    const row = person(popped);
    if (!row) { pop.close(); return; }
    pop.innerHTML = `<form method="dialog" class="pop-close"><button class="x" title="${esc(T('close'))}" aria-label="${esc(T('close'))}">×</button></form>${card(row)}`;
    if (explainerReady) window.EffortlessExplainer.enhanceCells(pop);      // a card opened between two looks at the town has its marks at once
  }
  svg.addEventListener('pointercancel', () => { if (drag && drag.link) rubber(null); drag = null; });
  svg.addEventListener('keydown', (e) => {
    const g = e.target.closest('[data-node]');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(g.getAttribute('data-node'), 'graph'); }
  });
  // A portrait that fails to load falls back to the name's first letter, in the graph and on a card.
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (el.matches?.('#graph image')) {
      const node = el.closest('[data-node]');
      node.querySelector('.node-picture').style.display = 'none';
      node.querySelector('.initial').style.display = '';
    } else if (el.matches?.('.avatar img')) {
      const holder = el.parentElement;
      holder.classList.add('nopic');
      holder.textContent = holder.dataset.initial;
    }
  }, true);
  // A card's folds are kept open across redraws (toggle does not bubble: it is caught on the way down).
  document.addEventListener('toggle', (e) => {
    const more = e.target.dataset?.more;
    if (more !== undefined) { if (e.target.open) openMore.add(more); else openMore.delete(more); return; }
    const chip = e.target.dataset?.chip;
    if (chip !== undefined) { if (e.target.open) openChips.add(chip); else openChips.delete(chip); return; }
  }, true);
  document.addEventListener('pointerover', (e) => {
    if (GRAPH) { pointedAt = drag ? null : pointerTarget(e.target); tellBeside(); }
    const key = e.target.closest?.('[data-light]')?.dataset.light || '';
    if (key === lightKey) return;
    lightKey = key;
    // The Town panel is over the street's side: what it points at (a rule) is lit on the graph and in its lists, in the graph's frame.
    if (TOWN) parent.postMessage({ type: 'erb-lit', key }, location.origin);
    applyLight();
  });
  // Whoever the street picked (a click on them there): picked here too, or let go, without telling the street again.
  if (GRAPH) window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.source === window || e.data?.type !== 'erb-select') return;
    const want = e.data.id && person(e.data.id) ? String(e.data.id) : null;
    if ((selected || null) !== want) select(want ?? selected, 'street');
  });
  if (GRAPH) window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.data?.type !== 'erb-lit') return;
    lightKey = String(e.data.key || '');
    applyLight();
  });
  // Beside a stop: the page on the other side may draw links between the individuals (the street does), and is told which
  // (erb-links; the stop's page passes it on): while a name is pointed at (in What is stated, What follows or What is defined, or a
  // person or place on the graph), every link of that individual; while the rest of a line (its predicate) or a link on the graph
  // is pointed at, that one link; and always the links of what is picked (picks, and the person picked on the graph), as though
  // it were pointed at. Each as the facts here say it: the page on the other side works none of them out, and draws nothing while
  // nothing is pointed at or picked.
  let pointedAt = null, toldBeside = '';               // { who } or { fact }
  function pointerTarget(el) {
    const name = el.closest?.('[data-who]');
    if (name) return { who: name.dataset.who };
    const line = el.closest?.('.follows li[data-light^="fact:"]');
    if (line) return { fact: line.dataset.light.slice('fact:'.length) };
    const edge = el.closest?.('#graph .edge[data-edge]');
    if (edge) return { fact: edge.getAttribute('data-edge') };
    const node = el.closest?.('#graph [data-node]');
    return node && G && !G.classes.has(node.getAttribute('data-node')) ? { who: node.getAttribute('data-node') } : null;
  }
  function tellBeside() {
    if (!GRAPH || !F || parent === window) return;
    const { who, facts } = picked();
    if (pointedAt?.who) who.add(pointedAt.who);
    if (pointedAt?.fact) facts.add(pointedAt.fact);
    const links = F.facts.filter((f) => facts.has(f.id) || who.has(f.s) || who.has(f.o)).map((f) => ({ id: f.id, s: f.s, o: f.o, words: f.p.Wording, state: f.state, bad: !!f.bad }));
    // What the graph marks (the person picked and who they are linked to; the rest step back) is marked the same way on the other side.
    const focus = selected && !(G && G.classes.has(selected)) ? [...new Set([selected, ...F.facts.filter((f) => f.s === selected || f.o === selected).flatMap((f) => [f.s, f.o])])] : null;
    const said = JSON.stringify([links, focus]);
    if (said === toldBeside) return;
    toldBeside = said;
    parent.postMessage({ type: 'erb-links', links, focus }, location.origin);
  }
  if (GRAPH) document.addEventListener('pointerout', (e) => { if (!e.relatedTarget) { pointedAt = null; tellBeside(); } });       // the pointer left this side
  if (GRAPH) {
    // What a click in the lists picks: a name, or the fact of the line (a link in a line still opens where it goes).
    const pickOf = (e) => {
      if (e.target.closest?.('a')) return null;
      const name = e.target.closest?.('.follows [data-who]');
      if (name) return `who:${name.dataset.who}`;
      return e.target.closest?.('.follows li[data-light^="fact:"]')?.dataset.light ?? null;
    };
    const pick = (key, more) => {
      if (more) { if (picks.has(key)) picks.delete(key); else picks.add(key); }
      else if (picks.size === 1 && picks.has(key)) picks.clear();
      else { picks.clear(); picks.add(key); }
      groupLit();
    };
    // On a Mac, Ctrl-click is the context menu's click: it comes as contextmenu, and a click of the same press after it is not a second one.
    let byMenu = null;
    document.addEventListener('contextmenu', (e) => { const key = e.ctrlKey && pickOf(e); if (key) { e.preventDefault(); pick(key, true); byMenu = { key, at: e.timeStamp }; } });
    document.addEventListener('click', (e) => {
      const key = pickOf(e);
      if (!key) return;
      e.preventDefault();
      if (e.ctrlKey && byMenu && byMenu.key === key && e.timeStamp - byMenu.at < 500) { byMenu = null; return; }
      pick(key, e.ctrlKey || e.metaKey);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && picks.size && !document.body.dataset.popOpen) { picks.clear(); groupLit(); } });
  }
  let wasWide = null;
  window.addEventListener('resize', () => { if (V && isWide() !== wasWide) { wasWide = isWide(); drawGraph(); } });

  (async () => {
    await H.ready;
    await load();
    wasWide = isWide();
    if (CARD) parent.postMessage({ type: 'erb-card-ready' }, location.origin);
  })().catch((e) => { console.error(e); document.getElementById('message').textContent = e.message; });
})();
