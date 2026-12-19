// The left side of the stop Postgres database (stop-tables.html): the town's tables, as the platform writes them from the
// stored rulebook's rows (GET /api/tables/view: each table with its fields and every value the request's engine computed).
//
// The page lists them one at a time, the way a database tool shows a database. It decides nothing about the town: what a
// table is, which of its fields says a fact was stated and which column of the individuals is which property are rows of
// the tables' own (ERBTables, ERBFields, ERBFactSources: the platform's Schema rows and its contract), read here. A stored
// cell that says a fact is ticked or typed like any other fact of the town: the change is sent as the fact it is
// (POST /api/town/edit: state or unstate), and the stored rulebook is what changes. Every other cell is read.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const blank = (v) => v === null || v === undefined || v === '';
  let V = null;                       // the view the server last gave
  let shown = window.RulebookAdmin.recall('tables:@table') || null;
  let onlyUsed = true;                // candidate rows that say nothing are left out until asked for
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 0, form: 'tables', engine: new URLSearchParams(location.search).get('backend'),
    onEngine: () => load(), reload: () => load(),
    quiet: () => document.activeElement?.matches?.('#model input[type="text"], #model input[type="number"]') === true,
  });
  const T = (key, values = {}) => {
    if (V.texts[key] == null) throw new Error(`The rulebook has no town text "${key}"`);
    return V.texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]);
  };
  async function api(method, url, body) {
    const res = await fetch(url, { method, headers: { 'content-type': 'application/json', 'X-ERB-Backend': H.engine() }, body: body ? JSON.stringify(body) : undefined });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  const table = (name) => V.tables.find((t) => t.name === name);
  const rowsOf = (name) => table(name)?.rows || [];
  // The tables' own account of themselves: which are the town's (a Schema row each), where each kind of fact is stated,
  // and which stored column of the individuals is a class said of them or a value they say.
  const schemaRows = () => rowsOf('ERBTables');
  const sources = (name) => rowsOf('ERBFactSources').filter((s) => s.TableName === name);
  const columnsOf = (name) => rowsOf('ERBFields').filter((f) => f.ERBTable === name);
  // What a stored cell states, if it states a fact: the change that ticking or typing in it is.
  function saying(name, field, row) {
    const t = table(name);
    for (const s of sources(name)) {
      if (s.StatedField !== field) continue;
      if (s.Kind === 'class') return (on) => ({ op: on ? 'state' : 'unstate', subject: row[s.SubjectField], property: classProperty(), object: s.Term });
      return (on) => ({ op: on ? 'state' : 'unstate', subject: row[s.SubjectField], property: s.Term, object: row[s.ObjectField] });
    }
    const column = columnsOf(name).find((f) => f.FieldName === field && f.OntologyRole === 'property');
    if (column) return (value, was) => (blank(value) ? { op: 'unstate', subject: row[t.key], property: column.OntologyLabel, value: was } : { op: 'state', subject: row[t.key], property: column.OntologyLabel, value });
    return null;
  }
  // The property a class is said with (is a): the one the town's own answer names for its class facts.
  const classProperty = () => V.classProperty;
  // A candidate row is a row of a table of links (every pair a fact could be about): it is in use when a fact of it holds or is stated.
  // The rows of any other table (the individuals above all) are what they are, and are all listed.
  const candidates = (name) => { const said = schemaRows().find((r) => r.TableName === name); return !!said && !blank(said.SubjectField) && !blank(said.ObjectField); };
  const inUse = (name, row) => !candidates(name) || sources(name).some((x) => row[x.HoldsField] === true || (x.StatedField && row[x.StatedField] === true));

  function cell(t, f, row) {
    const v = row[f.name], says = f.stored && f.name !== t.key ? saying(t.name, f.name, row) : null;
    if (says && f.datatype === 'boolean') return `<td><input type="checkbox" data-says="${esc(f.name)}" ${v === true ? 'checked' : ''} aria-label="${esc(f.name)}"></td>`;
    if (says) return `<td><input type="${['integer', 'number'].includes(f.datatype) ? 'number' : 'text'}" data-says="${esc(f.name)}" value="${esc(v ?? '')}" aria-label="${esc(f.name)}"></td>`;
    const text = f.datatype === 'boolean' ? (v === true ? '✓' : v === false ? T('value-no') : '') : (v ?? '');
    return `<td class="${f.stored ? '' : 'computed'}" title="${esc(f.formula || '')}">${f.stored ? esc(text) : `<span data-er-dag="${esc(t.name)}.${esc(f.name)}" data-er-row="${esc(row[t.key])}">${esc(text)}</span>`}</td>`;
  }
  // A row to add, where a row is a fact a reader can state: a link between two of the town's individuals in the table of its
  // property (the table's own Schema row says which property, and which fields are its two ends), or somebody new in the
  // table of the individuals. What is added is the fact, stated; the row is then the platform's to write.
  const people = () => { const home = schemaRows().find((r) => r.OntologyRole === 'individuals'); if (!home) return null; const t = table(home.TableName), label = columnsOf(home.TableName).find((f) => f.OntologyRole === 'label')?.FieldName; return { t, label }; };
  function adder(t) {
    const said = schemaRows().find((r) => r.TableName === t.name), who = people();
    if (!said || !who) return '';
    const add = `<button type="button" class="small" data-add-row>${esc(T('add-row'))}</button>`;
    if (said.OntologyRole === 'individuals') {
      return `<tr class="new">${t.fields.map((f) => (f.name === who.label ? `<td><input type="text" data-new="label" placeholder="${esc(f.name)}" aria-label="${esc(f.name)}"> ${add}</td>` : '<td></td>')).join('')}</tr>`;
    }
    if (blank(said.OntologyLabel) || blank(said.SubjectField) || blank(said.ObjectField) || blank(said.StatedField)) return '';
    const options = who.t.rows.map((r) => `<option value="${esc(r[who.t.key])}">${esc(who.label ? r[who.label] ?? r[who.t.key] : r[who.t.key])}</option>`).join('');
    const pick = (end) => `<select data-new="${end}" aria-label="${esc(end === 'subject' ? said.SubjectField : said.ObjectField)}"><option value=""></option>${options}</select>`;
    return `<tr class="new" data-property="${esc(said.OntologyLabel)}">${t.fields.map((f) => (f.name === said.SubjectField ? `<td>${pick('subject')}</td>` : f.name === said.ObjectField ? `<td>${pick('object')} ${add}</td>` : '<td></td>')).join('')}</tr>`;
  }
  function render() {
    document.title = T('title');
    H.timing(V.ms);
    const names = V.tables.map((t) => t.name);
    const own = schemaRows().map((r) => r.TableName).filter((n) => names.includes(n)), rest = names.filter((n) => !own.includes(n));
    if (!names.includes(shown)) shown = own[0] ?? names[0];
    const item = (n) => `<button type="button" data-show-table="${esc(n)}" aria-pressed="${n === shown}"><span>${esc(n)}</span><small>${rowsOf(n).length}</small></button>`;
    $('model-index').innerHTML = `<label class="only-used"><input type="checkbox" data-only-used ${onlyUsed ? 'checked' : ''}> ${esc(T('tables-filter'))}</label>` +
      `<span class="list-title">${esc(T('tables-own'))}</span>${own.map(item).join('')}<span class="list-title">${esc(T('tables-other'))}</span>${rest.map(item).join('')}`;
    window.RulebookAdmin.remember('tables:@table', shown);
    const t = table(shown), rows = onlyUsed ? t.rows.filter((r) => inUse(shown, r)) : t.rows, left = t.rows.length - rows.length;
    const head = t.fields.map((f) => `<th class="${f.stored ? '' : 'computed'}" title="${esc(f.description || '')}">${esc(f.name)}<span class="kind">${esc(T(`kind-${f.type}`))}</span></th>`).join('');
    const body = rows.map((row) => `<tr data-key="${esc(row[t.key])}">${t.fields.map((f) => cell(t, f, row)).join('')}</tr>`).join('') + adder(t);
    $('model').innerHTML = `<div class="tablehead" id="table-${esc(shown)}"><h3>${esc(shown)}</h3><p>${esc(t.description || '')}</p>` +
      `<p class="table-count">${esc(T('tables-rows', { count: rows.length }))}${left ? ` · ${esc(T('tables-hidden', { count: left }))}` : ''} · ${esc(T('tables-computed-by', { engine: V.computedBy }))}</p></div>` +
      `<div class="gridwrap" data-scroll-key="tables:${esc(shown)}"><table class="rows" data-table="${esc(shown)}"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
    window.RulebookAdmin.restoreScroll($('model'));
  }
  async function load() {
    V = await api('GET', '/api/tables/view');
    render();
  }
  const act = async (fn) => { H.say(''); try { await fn(); } catch (e) { console.error(e); H.say(e.message, true); await load().catch(() => {}); } };
  // A change of the town made here: sent as the fact it is; the tables are then written again from the stored rulebook, and
  // the page beside this one (the town's graph) looks at once.
  async function change(op) {
    await api('POST', '/api/town/edit', { ops: [op] });
    await load();
    await H.refresh();
    if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-show-table]');
    if (b) { shown = b.dataset.showTable; render(); return; }
    const add = e.target.closest('[data-add-row]');
    if (!add) return;
    act(async () => {
      const tr = add.closest('tr'), of = (name) => tr.querySelector(`[data-new="${name}"]`)?.value.trim() ?? '';
      if (tr.dataset.property) { if (of('subject') && of('object')) await change({ op: 'state', subject: of('subject'), property: tr.dataset.property, object: of('object') }); }
      else if (of('label')) await change({ op: 'join', label: of('label') });
    });
  });
  document.addEventListener('change', (e) => act(async () => {
    const t = e.target;
    if (t.matches('[data-only-used]')) { onlyUsed = t.checked; render(); return; }
    if (!t.matches('[data-says]')) return;
    const tr = t.closest('tr'), tbl = table(shown), row = tbl.rows.find((r) => String(r[tbl.key]) === tr.dataset.key);
    const says = saying(shown, t.dataset.says, row);
    await change(t.type === 'checkbox' ? says(t.checked) : says(t.value.trim(), row[t.dataset.says]));
  }));
  window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-look') act(load); });
  (async () => { await H.ready; await load(); })().catch((e) => { console.error(e); H.say(e.message, true); });
})();
