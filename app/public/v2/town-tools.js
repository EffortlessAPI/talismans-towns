// What a page that shows the town offers to CHANGE it with, read from the town's own answer (GET /api/town) and said
// back as the changes they are (POST /api/town/edit): who could still join, what is stated, what follows and what is
// defined, and the picks (which kinds of fact the town keeps, which rules are on, which classes it works out) with what
// each one needs. The street is the first page on it (owner, 2026-12-18: "a settings and a plus button here where we
// can fully do everything we want to with the town right from here without leaving ... maybe three pop-ups: one for
// what is stated, one for what is inferred and one for what is defined"); the graph, the panel and the cards follow
// when they ask /api/town too (TOWNS-PLAN.md), and until then say the same things from the hand-written model
// (sdlaf.js: joinable, needsOf, requiredOf, pickEdits), which this file is the town's-answer form of.
//
// Nothing here draws, and nothing here decides a fact: which rule a kind of fact needs is read from the rows (a rule's
// AxiomColumn and IsRequired, the tables' Schema rows, the PickLinks rows), never listed in code. A pick is named as
// the PickLinks rows name it: a property's id, `rule:<RuleId>` or `class:<ClassDefinitionId>`.
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.TownTools = factory(); })(this, function () {
  const blank = (v) => v === null || v === undefined || v === '';
  const list = (v) => String(v ?? '').split(/,\s*/).filter(Boolean);
  const spaced = (id) => String(id).replace(/([a-z0-9])([A-Z])/g, '$1 $2');       // as the cast's own names are (Hash Elementary)
  const need = (view, part) => { if (!Array.isArray(view?.[part])) throw new Error(`The town's answer has no ${part}`); return view[part]; };

  // ---- who could still join: the portraits nobody wears, in their own order
  function waiting(view) {
    const worn = new Set(need(view, 'individuals').map((i) => i.portrait).filter((p) => !blank(p)).map(String));
    return need(view, 'portraits').filter((p) => !worn.has(String(p.PortraitId))).map((p) => ({ id: String(p.PortraitId), label: spaced(p.PortraitId), name: p.DisplayName, image: p.Image || null }));
  }
  // One of them joins: somebody new, named as the portrait is, wearing it.
  const joinOp = (portraitId) => ({ op: 'join', label: spaced(portraitId), portrait: String(portraitId) });
  // Everybody leaves: each one, in one change.
  const leaveOps = (view) => need(view, 'individuals').map((i) => ({ op: 'leave', id: i.id }));

  // ---- what is stated, what follows, what is defined
  // A fact is { key, kind: link | isA | value, subject, property, object | value, words, subjectLabel, objectLabel, rules }: `rules` are the rules that
  // are on and can conclude a fact of its kind (a fact that follows), or the class's own definition (a fact that is defined).
  function facts(view) {
    const world = view.world || {}, rules = new Map((view.rules || []).map((r) => [r.RuleId, r])), definitions = new Map((view.definitions || []).map((d) => [d.ClassDefinitionId, d]));
    const name = new Map([...need(view, 'individuals').map((i) => [i.id, i.label]), ...(view.classes || []).map((c) => [c.id, c.label])]);
    const label = (id) => name.get(id) ?? id;
    const by = (ids) => (ids || []).map((id) => rules.get(id)).filter((r) => r && r.IsEnabled === true).map((r) => ({ id: r.RuleId, label: r.Label, glyph: r.Glyph || '', explanation: r.Explanation || '' }));
    const link = (l) => ({ key: `${l.subject}|${l.property}|${l.object}`, kind: 'link', subject: l.subject, property: l.property, object: l.object, words: l.words, subjectLabel: label(l.subject), objectLabel: label(l.object), rules: by(l.rules) });
    const isA = (m) => ({ key: `${m.individual}|isA|${m.class}`, kind: 'isA', subject: m.individual, property: 'isA', object: m.class, words: 'is a', subjectLabel: label(m.individual), objectLabel: m.words || label(m.class), rules: by(m.rules), definition: definitions.get(m.class) || null });
    const value = (v) => ({ key: `${v.individual}|${v.property}|${v.value}`, kind: 'value', subject: v.individual, property: v.property, value: v.value, words: v.words, subjectLabel: label(v.individual), objectLabel: String(v.value), rules: [] });
    const inOrder = (rows) => rows.sort((a, b) => a.subjectLabel.localeCompare(b.subjectLabel) || a.words.localeCompare(b.words) || a.objectLabel.localeCompare(b.objectLabel));
    const defined = (m) => (m.rules || []).includes('definition');
    // A class the town works out is shown only while its switch (a field of the world row, named by the class's own row) is on: the pages check what is on.
    const shown = (m) => { const d = definitions.get(m.class); return !d || !d.SwitchField || world[d.SwitchField] !== false; };
    return {
      stated: inOrder([...need(view, 'links').filter((l) => l.stated).map(link), ...need(view, 'isA').filter((m) => m.stated).map(isA), ...need(view, 'values').map(value)]),
      follows: inOrder([...view.links.filter((l) => !l.stated && l.concluded).map(link), ...view.isA.filter((m) => !m.stated && m.concluded && !defined(m)).map(isA)]),
      defined: inOrder(view.isA.filter((m) => !m.stated && defined(m) && shown(m)).map(isA)),
    };
  }
  // A stated fact taken back, as the change it is.
  const unstateOp = (f) => (f.kind === 'value' ? { op: 'unstate', subject: f.subject, property: f.property, value: f.value } : { op: 'unstate', subject: f.subject, property: f.property, object: f.object });

  // ---- the picks: the kinds of fact the town keeps (links and values), its rules, and the classes it works out
  const CARRIED = '(carried)';
  function picks(view) {
    const world = view.world || {}, tables = view.schema?.tables || [], fields = view.schema?.fields || [];
    const properties = need(view, 'properties'), rules = need(view, 'rules'), definitions = need(view, 'definitions');
    const propertyIds = new Set(properties.map((p) => p.PropertyId));
    const all = [
      ...properties.map((p) => ({ id: p.PropertyId, kind: p.PropertyKind === 'object' ? 'link' : 'value', label: p.Label, on: p.IsOutOfOntology !== true, group: p.IsCarried === true ? CARRIED : p.PickGroup ?? '', row: p })),
      ...rules.map((r) => ({ id: `rule:${r.RuleId}`, kind: 'rule', label: r.Label, on: r.IsEnabled === true, group: r.PickGroup ?? '', glyph: r.Glyph || '', about: r.Explanation || '', row: r })),
      ...definitions.filter((d) => !blank(d.SwitchField)).map((d) => ({ id: `class:${d.ClassDefinitionId}`, kind: 'class', label: d.Label, on: world[d.SwitchField] !== false, group: d.PickGroup ?? '', about: d.Meaning || '', row: d })),
    ];
    const byId = new Map(all.map((p) => [p.id, p]));
    // What the tables say a property is in the ontology: its own Schema row (a table's, or a column's), or the row of the link it is the other end of.
    const axiomOf = (id) => {
      const own = tables.find((t) => t.OntologyLabel === id) || fields.find((f) => f.OntologyRole === 'property' && f.OntologyLabel === id);
      if (own) return { row: own, primary: true };
      const other = tables.find((t) => t.InverseLabel === id);
      return other ? { row: other, primary: false } : null;
    };
    const isSet = (row, c) => !!row && !blank(row[c]) && row[c] !== false;
    // The rules a kind of fact cannot do without (owner, 2026-12-13: "if we turn on parent of, that does not REQUIRE inverse - but child of does"): a
    // required rule is needed by the link that IS its other end (is child of is the inverse of is parent of), and by one whose axiom cell is simply true
    // (a friend link: Symmetric) or names a class (attends: Domain and range); the link a cell names as its other end is not needed by it.
    const ruleNeeds = (id) => {
      const at = axiomOf(id);
      if (!at) return [];
      return rules.filter((r) => r.IsRequired === true && list(r.AxiomColumn).some((c) => {
        if (!isSet(at.row, c)) return false;
        const v = at.row[c];
        if (!at.primary) return typeof v === 'string' && list(v).includes(id);
        return v === true || !list(v).some((x) => propertyIds.has(x));
      })).map((r) => `rule:${r.RuleId}`);
    };
    const linkNeeds = (id) => (view.picks?.links || []).filter((l) => l.FromPick === id && l.IsRequired === true && byId.has(l.ToPick)).map((l) => l.ToPick);
    const requiredOf = (id, seen = new Set()) => {
      if (seen.has(id)) return [];
      seen.add(id);
      const pick = byId.get(id), direct = [...(pick && pick.kind !== 'rule' && pick.kind !== 'class' ? ruleNeeds(id) : []), ...linkNeeds(id)], out = new Set();
      for (const t of direct) { out.add(t); for (const u of requiredOf(t, seen)) out.add(u); }
      return [...out];
    };
    // Who holds a pick on: the picks that are on and need it. A pick that is held cannot be switched off by itself: it says by whom.
    for (const p of all) p.needs = requiredOf(p.id);
    for (const p of all) p.heldBy = all.filter((x) => x.id !== p.id && x.on && x.needs.includes(p.id)).map((x) => x.label);
    const named = (view.picks?.groups || []).map((g) => ({ id: g.PickGroupId, label: g.Label, about: g.Description || '', sort: Number(g.SortOrder) || 0 })).sort((a, b) => a.sort - b.sort);
    const known = new Set(named.map((g) => g.id));
    const groups = [...named, ...(all.some((p) => p.group === CARRIED) ? [{ id: CARRIED, label: null, about: '' }] : []), ...(all.some((p) => p.group !== CARRIED && !known.has(p.group)) ? [{ id: '', label: null, about: '' }] : [])]
      .map((g) => { const mine = all.filter((p) => (g.id === '' ? p.group !== CARRIED && !known.has(p.group) : p.group === g.id)); return { ...g, facts: mine.filter((p) => p.kind === 'link' || p.kind === 'value'), rules: mine.filter((p) => p.kind === 'rule'), classes: mine.filter((p) => p.kind === 'class') }; })
      .filter((g) => g.facts.length + g.rules.length + g.classes.length);
    return { all, groups, byId, CARRIED };
  }
  // Picks switched on or off, as one change. On: with everything they need (a friend link brings Symmetric; Big school brings attends and Domain and
  // range). Off: a rule they needed follows them off when nothing still on needs it (owner, 2026-12-15: "the rules follow along from their
  // properties, automatically"); a kind of fact or a class stays as the reader left it. `also` names what came with them.
  function pickOps(view, ids, on) {
    const { byId, all } = picks(view), ops = [], values = {}, also = [], done = new Set();
    const apply = (id, value, mainly) => {
      const p = byId.get(id);
      if (!p || done.has(id)) return;
      done.add(id);
      if (p.on === value) return;
      if (!mainly) also.push(p.label);
      if (p.kind === 'rule') ops.push({ op: 'rule', rule: p.row.RuleId, on: value });
      else if (p.kind === 'class') values[p.row.SwitchField] = value;
      else ops.push({ op: 'property', property: p.id, on: value });
    };
    for (const id of ids) if (!byId.has(id)) throw new Error(`The town has no pick ${id}`);
    for (const id of ids) apply(id, on, true);
    if (on) for (const id of ids) for (const r of byId.get(id).needs) apply(r, true, false);
    else {
      const leaving = new Set(ids), still = all.filter((p) => p.on && !leaving.has(p.id));
      for (const id of ids) for (const r of byId.get(id).needs) {
        if (byId.get(r).kind !== 'rule' || leaving.has(r)) continue;
        if (!still.some((p) => p.id !== r && p.needs.includes(r))) apply(r, false, false);
      }
    }
    if (Object.keys(values).length) ops.push({ op: 'set', values });
    return { ops, also };
  }
  // The links one individual can be stated to have to another: the kinds of link the town keeps that a reader may state.
  const linkable = (view) => need(view, 'properties').filter((p) => p.PropertyKind === 'object' && p.IsOutOfOntology !== true && p.IsUserAddable === true).map((p) => ({ id: p.PropertyId, label: p.Label }));

  return { waiting, joinOp, leaveOps, facts, unstateOp, picks, pickOps, linkable, spaced };
});
