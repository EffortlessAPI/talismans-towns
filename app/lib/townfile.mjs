// A town as one file (towns/README.md), in and out.
//
// A town file says who and what is in the town and what is true of them, in a form a person can write by hand. It holds
// no rule: the rules are this build's, and a town says which of them are on. This module is the one mapping between
// such a file and the rows a town is here (lib/laytown.mjs: the rows of the tables version 1 names as a town's):
//
//   townRows(file, hubPath)  the file laid over this build's rulebook, as a whole version's rows: what a new town's
//                            first house holds, and what a copy of the site is handed;
//   townFile(ws)             the rows of a town, as its file again.
//
// THE THREE LAYERS (owner, 2026-12-17: "the rulebook stores all facts even if it does not model them beyond that").
// A town may say more than the platform knows: a class it has no table for (a Teacher, a Courthouse), a kind of link no
// rule reads (teaches). Such a kind is CARRIED: it becomes a row like any other (Things, Properties) marked IsCarried,
// its facts are stated like any others, and a carried kind of fact arrives out of the town's ontology (IsOutOfOntology:
// kept, none in effect, one tick away), so nothing of this app has to know it for the town to be whole. It goes out
// again with the town. Nothing here decides what a fact means; candidates.mjs still makes every candidate row.
import fs from 'node:fs';
import { Workspace } from './workspace.mjs';
import { layTownInto, townTables } from './laytown.mjs';
import { portraitImage, portraitSpec } from './portraits.mjs';

export const FORMAT = 'effortless-town/1';
const ID = /^[A-Za-z][A-Za-z0-9]*$/, TOWN_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const XSD = { string: 'xsd:string', integer: 'xsd:integer', boolean: 'xsd:boolean' };
const fromXsd = Object.fromEntries(Object.entries(XSD).map(([k, v]) => [v, k]));
// The fields of the world row that are the page's own wording, the number of rounds the build was made with, and the
// town's name and file: every other stored field of it is a setting a town may say.
const NOT_SETTINGS = ['Label', 'TownId', 'TownDescription', 'TownSource', 'LiteralQuote', 'LiteralTypeMarker', 'BuiltInSourceText', 'UserSourceText', 'NoConclusionsText', 'Rounds'];
const KNOWN = ['format', 'id', 'name', 'description', 'source', 'classes', 'properties', 'axioms', 'definitions', 'individuals', 'portraits', 'facts', 'rules', 'uses', 'settings', 'questions', 'random'];

const fail = (what) => { throw new Error(`The town file ${what}`); };
const list = (v, name) => { if (v === undefined) return []; if (!Array.isArray(v)) fail(`says "${name}" is something other than a list`); return v; };
const map = (v, name) => { if (v === undefined) return {}; if (!v || typeof v !== 'object' || Array.isArray(v)) fail(`says "${name}" is something other than { name: value }`); return v; };

// The file, read and checked for what can be checked without a rulebook: its shape, its ids, nothing said twice.
export function readTownFile(given) {
  let file = given;
  if (typeof given === 'string') { try { file = JSON.parse(given); } catch (e) { fail(`is not JSON: ${e.message}`); } }
  if (!file || typeof file !== 'object' || Array.isArray(file)) fail('is not a town: a town is one JSON object (towns/README.md)');
  if (file.format !== FORMAT) fail(`says its format is ${JSON.stringify(file.format)}; this build reads ${JSON.stringify(FORMAT)}`);
  const extra = Object.keys(file).filter((k) => !KNOWN.includes(k));
  if (extra.length) fail(`has ${extra.map((k) => JSON.stringify(k)).join(', ')}, which a town file does not have (it has ${KNOWN.join(', ')})`);
  if (!TOWN_ID.test(String(file.id ?? ''))) fail(`needs an "id" of lower case words joined by hyphens, not ${JSON.stringify(file.id)}`);
  if (typeof file.name !== 'string' || !file.name.trim()) fail('needs a "name"');
  const seen = new Set();
  const once = (id, what) => {
    if (!ID.test(String(id ?? ''))) fail(`names ${what} ${JSON.stringify(id)}: an id is letters and digits, starting with a letter`);
    if (seen.has(id)) fail(`names ${JSON.stringify(id)} twice: an individual, a class, a property and a spare portrait each have an id of their own`);
    seen.add(id);
  };
  for (const c of list(file.classes, 'classes')) once(c?.id, 'a class');
  for (const p of list(file.properties, 'properties')) {
    once(p?.id, 'a property');
    if (!['link', 'value'].includes(p.kind)) fail(`says the property ${p.id} is of kind ${JSON.stringify(p.kind)}: a property is a "link" between two individuals or a "value"`);
    if (p.kind === 'value' && !XSD[p.datatype]) fail(`says the value ${p.id} has the datatype ${JSON.stringify(p.datatype)}: it is ${Object.keys(XSD).join(', ')}`);
  }
  for (const i of list(file.individuals, 'individuals')) { once(i?.id, 'an individual'); if (typeof i.label !== 'string' || !i.label.trim()) fail(`has no "label" for ${i.id}`); }
  for (const p of list(file.portraits, 'portraits')) once(p?.id, 'a spare portrait');
  for (const f of list(file.facts, 'facts')) if (!Array.isArray(f) || f.length !== 3) fail(`has a fact that is not [subject, property, object]: ${JSON.stringify(f)}`);
  for (const a of list(file.axioms, 'axioms')) if (!a || typeof a !== 'object' || typeof a.kind !== 'string' || typeof a.property !== 'string' || typeof a.first !== 'string') fail(`has an axiom that is not { kind, property, first }: ${JSON.stringify(a)}`);
  for (const d of list(file.definitions, 'definitions')) if (!d || typeof d !== 'object' || !ID.test(String(d.ClassDefinitionId ?? ''))) fail(`has a definition with no ClassDefinitionId of letters and digits: ${JSON.stringify(d)}`);
  map(file.rules, 'rules'); map(file.uses, 'uses'); map(file.settings, 'settings'); list(file.questions, 'questions');
  return file;
}

// A whole number between two, drawn by chance.
const between = (random, lo, hi) => lo + Math.floor(random() * (hi - lo + 1));
const shuffled = (random, items) => { const a = [...items]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// A town that begins differently each time (its file says "random"): who of its spare portraits is in town, and how
// they are related, is drawn by chance into an ordinary town file. What is drawn is a town like any written by hand: a
// couple and their children, a grandparent, a neighbour with a child, a friendship, a school the children go to. The
// places the file names (its individuals) are always in town.
export function drawTown(file, random = Math.random) {
  if (!file.random) return file;
  const ageOf = (p) => p.portrait?.face?.age ?? 'adult';
  const pool = (age) => shuffled(random, list(file.portraits, 'portraits').filter((p) => ageOf(p) === age));
  const elders = pool('elder'), adults = pool('adult'), children = pool('child');
  if (elders.length < 1 || adults.length < 3 || children.length < 3) fail(`is a town drawn by chance, and its spare portraits need at least 1 elder, 3 adults and 3 children (it has ${elders.length}, ${adults.length} and ${children.length})`);
  const places = list(file.individuals, 'individuals');
  const schools = places.filter((p) => p.portrait?.building === 'school').map((p) => p.id);
  if (!schools.length) fail('is a town drawn by chance, and needs a school among its individuals (a portrait { "building": "school" })');
  const [gran] = elders, [a, b, c] = adults;
  const kids = children.slice(0, between(random, 2, Math.min(3, children.length - 1))), other = children[kids.length];
  const here = [gran, a, b, ...kids, c, other];
  const facts = [[gran.id, 'isParentOf', a.id], [a.id, 'isSpouseOf', b.id]];
  for (const k of kids) facts.push([a.id, 'isParentOf', k.id]);
  facts.push([c.id, 'isParentOf', other.id], [kids[0].id, 'isFriendOf', other.id], [kids[0].id, 'isSiblingOf', kids[1].id]);
  const pupils = shuffled(random, [...kids, other]).slice(0, between(random, 2, kids.length + 1));
  pupils.forEach((k) => facts.push([k.id, 'attends', schools[0]], [k.id, 'hasGradeLevel', between(random, 1, 6)]));
  facts.push([pupils[0].id, 'hasRole', 'Class monitor']);
  for (const s of schools.slice(1)) facts.push([s, 'isA', 'School']);
  facts.push([shuffled(random, [...kids, other])[0].id, 'isJuggler', true]);
  const colors = shuffled(random, ['teal', 'tomato', 'goldenrod', 'orchid', 'seagreen', 'royalblue']);
  [...kids, other].slice(0, 2).forEach((k, i) => facts.push([k.id, 'hasFavoriteColor', colors[i]]));
  const street = shuffled(random, ['Elm St', 'Oak St', 'Mill Rd', 'Park Ave'])[0];
  [[gran], [a, b, ...kids], [c, other]].forEach((house, i) => house.forEach((p) => facts.push([p.id, 'hasAddress', `${11 + i * 2} ${street}`])));
  const rest = list(file.portraits, 'portraits').filter((p) => !here.includes(p));
  const drawn = { ...file, individuals: [...here.map((p) => ({ id: p.id, label: p.label ?? p.name, name: p.name, portrait: p.portrait })), ...places],
    portraits: rest, facts: [...facts, ...list(file.facts, 'facts')] };
  delete drawn.random;
  return drawn;
}

// The file, laid over this build's rulebook file (hubPath): a whole version's rows { Table: rows }.
export function townRows(given, hubPath, { random = Math.random } = {}) {
  const file = drawTown(readTownFile(given), random);
  const ws = new Workspace(hubPath);
  const world = ws.rows('Graphs')[0], graph = world.GraphId;
  const their = { classes: list(file.classes), properties: list(file.properties), individuals: list(file.individuals) };
  if (!their.individuals.length) fail('has nobody and nothing in it: a town has at least one individual');

  // The platform's own classes and kinds of fact are this build's rows that no town brought.
  const platformClasses = ws.rows('Things').filter((t) => t.Kind === 'class' && t.IsCarried !== true);
  const platformProperties = ws.rows('Properties').filter((p) => p.IsCarried !== true);
  for (const c of their.classes) if (platformClasses.some((t) => t.ThingId === c.id)) fail(`brings the class ${c.id}, which the platform has: say only the classes it does not have`);
  for (const p of their.properties) if (platformProperties.some((x) => x.PropertyId === p.id)) fail(`brings the property ${p.id}, which the platform has: say only the kinds of fact it does not have`);
  const classIds = new Set([...platformClasses.map((t) => t.ThingId), ...their.classes.map((c) => c.id)]);
  for (const c of their.classes) if (c.subClassOf != null && !classIds.has(c.subClassOf)) fail(`says ${c.id} is a kind of ${c.subClassOf}, which is no class of the platform's or of the town's`);

  const town = {};
  const people = new Set(their.individuals.map((i) => i.id));
  const pictured = [...their.individuals.filter((i) => i.portrait), ...list(file.portraits)];
  town.Portraits = pictured.map((p, i) => {
    let image;
    try { image = portraitImage(p.portrait, p.id); } catch (e) { fail(`has a portrait for ${p.id} that cannot be drawn: ${e.message}`); }
    return { PortraitId: p.id, DisplayName: p.name ?? p.label ?? p.id, Page: p.portrait.page ?? (p.portrait.url ? p.portrait.url : `town:${file.id}`), Image: image, SortOrder: i + 1 };
  });
  // A name typed where a person is added finds their picture (PortraitAliases): the label and the full name, in lower case.
  const aliases = new Map();
  for (const p of pictured) for (const words of [p.label, p.name, p.id]) if (words && !aliases.has(String(words).toLowerCase())) aliases.set(String(words).toLowerCase(), p.id);
  town.PortraitAliases = [...aliases].map(([alias, portrait]) => ({ PortraitAliasId: alias, Portrait: portrait }));
  const order = Math.max(0, ...platformClasses.map((t) => t.SortOrder ?? 0));
  town.Things = [
    ...their.individuals.map((i, n) => ({ ThingId: i.id, Label: i.label, Kind: 'individual', SortOrder: n + 1, Portrait: i.portrait ? i.id : null, SubClassOf: null, IsCarried: false })),
    ...platformClasses.map((t) => ({ ...t })),
    ...their.classes.map((c, n) => ({ ThingId: c.id, Label: c.label ?? c.id, Kind: 'class', SortOrder: order + their.individuals.length + n + 1, Portrait: null, SubClassOf: c.subClassOf ?? null, IsCarried: true })),
  ];

  // Which kinds of fact are part of the town's ontology: every one of the platform's unless the file says no, and a
  // kind the town brought only when the file says yes (it arrives switched off, its facts kept).
  const uses = map(file.uses, 'uses');
  const known = new Set([...platformProperties.map((p) => p.PropertyId), ...their.properties.map((p) => p.id)]);
  for (const id of Object.keys(uses)) if (!known.has(id)) fail(`says whether it uses ${id}, which is no kind of fact of the platform's or of the town's`);
  const last = Math.max(0, ...platformProperties.map((p) => p.SortOrder ?? 0));
  // (what a kind of fact is said of, and what its other end is: a class of the platform's or of the town's)
  const classOf = (p, end) => { if (p[end] == null) return null; if (!classIds.has(p[end])) fail(`says the ${end} of ${p.id} is ${p[end]}, which is no class of the platform's or of the town's`); return p[end]; };
  const blankRow = Object.fromEntries(ws.table('Properties').stored.map((f) => [f, null]));
  town.Properties = [
    ...platformProperties.map((p) => ({ ...p, IsOutOfOntology: uses[p.PropertyId] === false, IsCarried: false })),
    ...their.properties.map((p, n) => ({ ...blankRow, PropertyId: p.id, Label: p.label ?? p.id, PropertyKind: p.kind === 'link' ? 'object' : 'datatype', Datatype: p.kind === 'link' ? null : XSD[p.datatype],
      IsUserAddable: true, HasOneCurrentValue: p.single === true, IsSymmetric: p.symmetric === true, IsTransitive: p.transitive === true, DomainClass: classOf(p, 'domain'), RangeClass: classOf(p, 'range'),
      IsOutOfOntology: uses[p.id] !== true, IsCarried: true, SortOrder: last + n + 1 })),
  ];
  const property = new Map(town.Properties.map((p) => [p.PropertyId, p]));
  // The axioms: the platform's own (this build's rows no town wrote) between kinds of fact the town has, and the town's own, each a row marked so.
  const axiomKinds = new Set(ws.rows('PropertyAxioms').map((x) => x.Kind));
  const axiomRow = Object.fromEntries(ws.table('PropertyAxioms').stored.map((f) => [f, null]));
  town.PropertyAxioms = [
    ...ws.rows('PropertyAxioms').filter((x) => x.IsCarried !== true && [x.Property, x.First, x.Second].every((id) => id == null || property.has(id))),
    ...list(file.axioms).map((a) => {
      if (!axiomKinds.has(a.kind)) fail(`has an axiom of kind ${JSON.stringify(a.kind)}: an axiom is ${[...axiomKinds].join(', ')}`);
      for (const id of [a.property, a.first, a.second]) if (id != null && !property.has(id)) fail(`has an axiom about ${id}, which is no kind of fact of the platform's or of the town's`);
      return { ...axiomRow, PropertyAxiomId: a.id ?? `${a.kind}:${a.property}~${a.first}${a.second != null ? `~${a.second}` : ''}`, Kind: a.kind, Property: a.property, First: a.first, Second: a.second ?? null, IsCarried: true };
    }),
  ];
  // The classes the town works out for itself (its own definitions, or its own wording of one of the platform's): rows as the rulebook holds them.
  const definitionFields = ws.table('ClassDefinitions').stored;
  town.ClassDefinitions = list(file.definitions).map((d) => {
    const extra = Object.keys(d).filter((k) => !definitionFields.includes(k) || k === 'IsCarried');
    if (extra.length) fail(`has a definition of ${d.ClassDefinitionId} that says ${extra.join(', ')}, which a definition does not have (it has ${definitionFields.filter((f) => f !== 'IsCarried').join(', ')})`);
    return { ...Object.fromEntries(definitionFields.map((f) => [f, d[f] ?? null])), IsCarried: true };
  });
  town.Vocabularies = ws.rows('Vocabularies');
  town.VocabularyLinks = ws.rows('VocabularyLinks').filter((l) => (l.Thing == null || classIds.has(l.Thing)) && (l.Property == null || platformProperties.some((p) => p.PropertyId === l.Property)));

  const rules = map(file.rules, 'rules');
  for (const id of Object.keys(rules)) if (!ws.get('Rules', id)) fail(`switches the rule ${id}, which the platform does not have (it has ${ws.rows('Rules').map((r) => r.RuleId).join(', ')})`);
  town.Rules = ws.rows('Rules').map((r) => ({ ...r, IsEnabled: rules[r.RuleId] === true }));

  const settings = map(file.settings, 'settings'), fields = ws.table('Graphs');
  for (const name of Object.keys(settings)) {
    if (!fields.stored.includes(name) || name === fields.key || NOT_SETTINGS.includes(name)) fail(`sets ${name}, which is no setting of a town (a town's settings are ${fields.stored.filter((f) => f !== fields.key && !NOT_SETTINGS.includes(f)).join(', ')})`);
  }
  town.Graphs = [{ ...world, ...settings, Label: file.name, TownId: file.id, TownDescription: file.description ?? null, TownSource: file.source ?? null }];

  // The facts, each stated in the order the file says them.
  const typeProperty = town.Properties.find((p) => p.PropertyKind === 'type').PropertyId;
  const said = new Map();
  list(file.facts).forEach(([s, p, o], n) => {
    const words = `[${JSON.stringify(s)}, ${JSON.stringify(p)}, ${JSON.stringify(o)}]`;
    if (!people.has(s)) fail(`states ${words}, and ${s} is no individual of the town`);
    const kind = property.get(p);
    if (!kind) fail(`states ${words}, and ${p} is no kind of fact of the platform's or of the town's (a kind the platform lacks is listed under "properties")`);
    const row = { Graph: graph, Subject: s, Property: p, ObjectThing: null, ObjectValue: null, IsListed: true, IsBuiltIn: true, IsDetail: false, IsStated: true, ActivationSeq: n + 1, SortOrder: n + 1 };
    if (p === typeProperty) { if (!classIds.has(o)) fail(`states ${words}, and ${o} is no class of the platform's or of the town's (a class the platform lacks is listed under "classes")`); row.ObjectThing = o; }
    else if (kind.PropertyKind === 'object') { if (!people.has(o)) fail(`states ${words}, and ${o} is no individual of the town`); if (o === s) fail(`states ${words}: a link is between two individuals`); row.ObjectThing = o; }
    else {
      const datatype = fromXsd[kind.Datatype] ?? 'string';
      const fits = datatype === 'integer' ? Number.isInteger(o) : datatype === 'boolean' ? typeof o === 'boolean' : typeof o === 'string' && o.trim() !== '';
      if (!fits) fail(`states ${words}, and ${p} takes ${datatype === 'integer' ? 'a whole number' : datatype === 'boolean' ? 'true or false' : 'text'}`);
      row.ObjectValue = String(o);
    }
    row.StatementId = [s, p, row.ObjectThing ?? row.ObjectValue].join('|');
    said.set(row.StatementId, row);        // said twice: the later saying is the one that counts
  });
  town.Statements = [...said.values()];
  town.CompetencyQuestions = list(file.questions).map((q, n) => ({ CompetencyQuestionId: `cq-${String(n + 1).padStart(2, '0')}`, Question: q.question, Subject: q.subject, Property: q.property, Object: q.object,
    Expected: q.expected ?? 'holds', RulesOn: q.rulesOn ?? null, Source: q.source ?? null, SortOrder: n + 1 }));

  const tables = townTables(ws);
  const missing = tables.filter((name) => !town[name]);
  if (missing.length) throw new Error(`townfile.mjs makes no rows for ${missing.join(', ')}, which this build says are part of a town (__meta__ version-fact-tables, version-rule-tables)`);
  layTownInto(ws, { ...Object.fromEntries(tables.map((name) => [name, { data: town[name] }])), ClassDefinitions: { data: town.ClassDefinitions } });
  return structuredClone(ws.data);
}

// The town a workspace holds, as its file. `as`: an id, name, description or source to say in place of the town's own.
export function townFile(ws, as = {}) {
  const world = ws.rows('Graphs')[0], things = ws.rows('Things'), properties = ws.rows('Properties');
  const bySort = (a, b) => (a.SortOrder ?? 0) - (b.SortOrder ?? 0);
  const name = as.name ?? world.Label;
  const portraits = new Map(ws.rows('Portraits').map((p) => [p.PortraitId, p]));
  const pictureOf = (p) => { const spec = portraitSpec(p.Image); if (spec?.url && p.Page && p.Page !== spec.url && !String(p.Page).startsWith('town:')) spec.page = p.Page; return spec; };
  const individuals = things.filter((t) => t.Kind === 'individual').sort(bySort);
  const worn = new Set(individuals.map((t) => t.Portrait).filter(Boolean));
  const property = new Map(properties.map((p) => [p.PropertyId, p]));
  const valueOf = (row) => {
    if (row.ObjectThing != null) return row.ObjectThing;
    const datatype = fromXsd[property.get(row.Property)?.Datatype];
    return datatype === 'integer' && /^-?\d+$/.test(row.ObjectValue) ? Number(row.ObjectValue) : datatype === 'boolean' && /^(true|false)$/.test(row.ObjectValue) ? row.ObjectValue === 'true' : row.ObjectValue;
  };
  const fields = ws.table('Graphs');
  // A kind of fact is the town's own when a town file brought it (IsCarried) or somebody added it while the town ran (a row the platform's
  // own, marked IsCarried false in every build, is not): both go out in the file, so a property the conversation added is not lost with it.
  // (a town saved before kinds of fact were marked has no mark on the platform's own: those are known by the build's file)
  const platforms = new Set((ws.hub.doc.Properties?.data || []).filter((p) => p.IsCarried === false).map((p) => p.PropertyId));
  const own = (p) => p.IsCarried === true || (p.IsCarried !== false && !platforms.has(p.PropertyId) && p.PropertyKind !== 'type');
  const file = {
    format: FORMAT,
    id: as.id ?? world.TownId ?? (String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'town'),
    name,
    description: as.description ?? world.TownDescription ?? undefined,
    source: as.source ?? world.TownSource ?? undefined,
    classes: things.filter((t) => t.Kind === 'class' && t.IsCarried === true).sort(bySort).map((t) => ({ id: t.ThingId, label: t.Label, ...(t.SubClassOf ? { subClassOf: t.SubClassOf } : {}) })),
    properties: properties.filter(own).sort(bySort).map((p) => ({ ...(p.PropertyKind === 'object'
      ? { id: p.PropertyId, label: p.Label, kind: 'link', ...(p.IsSymmetric ? { symmetric: true } : {}), ...(p.IsTransitive ? { transitive: true } : {}) }
      : { id: p.PropertyId, label: p.Label, kind: 'value', datatype: fromXsd[p.Datatype] ?? 'string', ...(p.HasOneCurrentValue ? { single: true } : {}) }),
      ...(p.DomainClass ? { domain: p.DomainClass } : {}), ...(p.RangeClass ? { range: p.RangeClass } : {}) })),
    axioms: ws.rows('PropertyAxioms').filter((x) => x.IsCarried === true).map((x) => ({ id: x.PropertyAxiomId, kind: x.Kind, property: x.Property, first: x.First, ...(x.Second != null ? { second: x.Second } : {}) })),
    definitions: (ws.tables.ClassDefinitions ? ws.rows('ClassDefinitions') : []).filter((d) => d.IsCarried === true).sort(bySort)
      .map((d) => Object.fromEntries(ws.table('ClassDefinitions').stored.filter((f) => f !== 'IsCarried' && d[f] !== null && d[f] !== undefined).map((f) => [f, d[f]]))),
    individuals: individuals.map((t) => {
      const p = t.Portrait ? portraits.get(t.Portrait) : null;
      return { id: t.ThingId, label: t.Label, ...(p && p.DisplayName !== t.Label ? { name: p.DisplayName } : {}), ...(p ? { portrait: pictureOf(p) } : {}) };
    }),
    portraits: [...portraits.values()].filter((p) => !worn.has(p.PortraitId)).sort(bySort).map((p) => ({ id: p.PortraitId, name: p.DisplayName, portrait: pictureOf(p) })),
    facts: ws.rows('Statements').filter((r) => r.IsStated).sort((a, b) => (a.ActivationSeq - b.ActivationSeq) || bySort(a, b)).map((r) => [r.Subject, r.Property, valueOf(r)]),
    rules: Object.fromEntries(ws.rows('Rules').sort(bySort).map((r) => [r.RuleId, !!r.IsEnabled])),
    uses: Object.fromEntries(properties.sort(bySort).filter((p) => (own(p) ? p.IsOutOfOntology !== true : true)).map((p) => [p.PropertyId, p.IsOutOfOntology !== true])),
    settings: Object.fromEntries(fields.stored.filter((f) => f !== fields.key && !NOT_SETTINGS.includes(f) && world[f] !== null && world[f] !== undefined).map((f) => [f, world[f]])),
    questions: ws.rows('CompetencyQuestions').sort(bySort).map((q) => ({ question: q.Question, subject: q.Subject, property: q.Property, object: q.Object, expected: q.Expected, ...(q.RulesOn ? { rulesOn: q.RulesOn } : {}), ...(q.Source ? { source: q.Source } : {}) })),
  };
  for (const k of ['description', 'source']) if (file[k] === undefined) delete file[k];
  for (const k of ['classes', 'properties', 'axioms', 'definitions', 'portraits', 'questions']) if (!file[k].length) delete file[k];
  return file;
}

// The towns this build ships with: the rulebook's TownTemplates rows, each with the file it names.
export function builtInTowns(ws, townsDir) {
  return ws.rows('TownTemplates').sort((a, b) => a.SortOrder - b.SortOrder).map((t) => {
    const path = `${townsDir}/${t.File}`;
    if (!fs.existsSync(path)) throw new Error(`The rulebook's TownTemplates row ${t.TownTemplateId} names ${t.File}, and there is no ${path}`);
    return { id: t.TownTemplateId, label: t.Label, description: t.Description, isDefault: t.IsDefault === true, isRandom: t.IsRandom === true, path, read: () => readTownFile(fs.readFileSync(path, 'utf8')) };
  });
}
