// Who lives where, and who goes to which school, worked out from what the town says (see index.html). This is the
// page's whole "application logic": it asks which facts hold (who is whose parent, who is married to whom, who attends
// which school, whether a school is big) and arranges the town's day from them. It decides nothing about the facts
// themselves, and it holds no rule of the ontology.
//
//   plan(town) -> { toSchool, people, unknowns, households, schools, structures, homeOf, shared, spouseOf, parents, friends, siblings, attends, why }
// where `town` is the town's own answer (GET /api/town): who is in it (individuals), the links that hold between them
// (links: property, subject, object), who is of which class (isA: class, individual), the values each says (values:
// property, individual, value), the classes the town works out (definitions) and its one world row (world). The street
// asks by property and by class; it names no table, and whether a fact was stated or concluded is not its business: a
// link that holds, holds.
//
// The street's rules, in the order of their priority (owner, 2026-12-13: "the house NUMBER overrides everything else. No house numbers then get matched with the same
// housing arrangements that currently drive the town. But it means that we can put anyone in the same house by just explicitly setting their address"):
//   * people who say they live at the same physical address (`has address`: 101 Main St) live in one house, and the house has that address, whoever they are: it comes
//     before a marriage and before a parent's house (two spouses who say two addresses live at two);
//   * spouses live together, before anything below (a spouse who says no address lives at the address of the one who does);
//   * a child (someone with a parent in town) who says no address of their own lives at home with their parents, whether or not they go to a
//     school, unless they are a parent too: then they live with their own family, so a grandparent lives alone;
//   * a child whose parents live in two houses is in one or the other (`shared`: the street picks, at random);
//   * everybody else has a house of their own: someone with no parent, child or spouse in town.
//   Every house has a number: the address somebody in it says, or, for a house where nobody says one, the next number after the numbers stated (101 Main St when none
//   is: the first of them is 101), in the cast's order. A town whose street shows no addresses (the `address` feature off) has no numbers and no plates.
// Friends (`friends`: both ways) go to the park together every afternoon and play there until it is time to go home; a juggler (`juggler`) goes to the
// spot beside it instead, and ignores them. Siblings (`siblings`: `is sibling of` holds, from either end) who live in one house fight each night.
// A person's favorite color (`has favorite color`) is on their `people` row, for the street to colour the outside of their picture with.
//
// What the street can draw (owner, 2026-12-13: "The UI just shows what it is given ... it has no understanding of what gives someone a sibling, or what
// makes someone a juggler, or a bus rider"): every drawing above is a feature of the town's StreetFeatures catalog (StreetFeatureId), and which are off is the
// town's (each row's SwitchField names a field of the one world row; street.js reads it and its gear writes it): `plan(town, { off })` takes the ids of the features switched off. An off
// feature is not drawn and has no effect on this plan (no friends, no juggler, no fights, no colour, no address, no cap, no big school, no bus, no empty
// sign, nobody at school); the fact stays in the town and on the graph, and the street decides nothing about it. With no `off`, everything is drawn.
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.StreetPlan = factory(); })(this, function () {
  // The classes the street has a drawing for: a person, a student (a person with a cap), a school; and the ones the town works out, which it draws as marks
  // on those. Anything stated to be of another class is in town and is listed as what it is, never drawn as a person, a house or a school.
  const DRAWN = ['Person', 'Student', 'School', 'Building'];
  function plan(town, options = {}) {
    for (const part of ['individuals', 'links', 'isA', 'values']) if (!Array.isArray(town[part])) throw new Error(`The town's answer has no ${part}`);
    const switchedOff = new Set(options.off || []);
    const draws = (feature) => !switchedOff.has(feature);
    const world = town.world || {}, definitions = town.definitions || [];
    // A class the town works out (Big school, Empty building) is computed from the facts whatever any switch says (a school with 5 students, 2 being enough, IS a big school);
    // the PAGES show it only while its switch (a field of the world row, named by the class's own row) is on: it is the UI that checks what is on (owner, 2026-12-13).
    const hidden = new Set(definitions.filter((d) => d.SwitchField && world[d.SwitchField] === false).map((d) => d.ClassDefinitionId));
    const shows = (cls) => !hidden.has(cls);
    // Asking the town: the links of a property that hold, who is of a class, and what each says in a property with a value (the last said is the current one).
    const holds = (property) => town.links.filter((l) => l.property === property);
    const is = (cls) => new Set(town.isA.filter((m) => m.class === cls).map((m) => m.individual));
    const valuesOf = (property) => new Map(town.values.filter((v) => v.property === property).map((v) => [v.individual, v.value]));
    const individuals = town.individuals;
    const schoolIds = is('School'), isPerson = is('Person'), isStudent = is('Student');
    // A place somebody attends that nothing says is a school yet (a rule concludes it) is no house and no person: it is said so.
    const attending = holds('attends');
    const attended = new Set(attending.map((l) => l.object));
    // What the street draws is a person, a school or a building; a class it has no drawing for (a Bandstand) is shown by the kind it is: a Building, or unknown.
    const drawn = new Set([...DRAWN, ...definitions.map((d) => d.ClassDefinitionId)]);
    const classLabel = new Map((town.classes || []).map((c) => [c.id, c.label]));
    const typesOf = new Map();
    for (const m of town.isA) if (!drawn.has(m.class)) (typesOf.get(m.individual) || typesOf.set(m.individual, []).get(m.individual)).push(classLabel.get(m.class) || m.class);
    // A building is what the town says holds as `isA Building` (a Library is one because the class Library is a kind of Building and the Subclass rule concludes it:
    // owner, 2026-12-19, "If something isA building - then it should put it at the bottom next to schools"; the street never decides it of a class it does not know).
    // A school is a building too, and is drawn as the school it is.
    const buildingIds = new Set([...is('Building')].filter((id) => !schoolIds.has(id)));
    const unknown = individuals.filter((p) => attended.has(p.id) && !schoolIds.has(p.id) && !buildingIds.has(p.id));
    const places = new Set([...unknown, ...individuals.filter((p) => buildingIds.has(p.id))].map((p) => p.id));
    // Somebody is a person on the street only when the town says `isA Person` or `isA Student` holds (stated, or concluded by a rule: the Domain and range rule, the Subclass rule,
    // so a Teacher, a kind of Person, is one). Whatever else is in town (nothing known, an unfamiliar kind, a link and no class) waits beside the street, in `unknowns`, until
    // something concludes what it is (owner, 2026-12-19: "If it is not any of those things - then it's unknown"). No house for them (owner, 2026-12-17).
    const unknowns = individuals.filter((p) => !schoolIds.has(p.id) && !places.has(p.id) && !isPerson.has(p.id) && !isStudent.has(p.id));
    const unknownIds = new Set(unknowns.map((p) => p.id));
    const people = individuals.filter((p) => !schoolIds.has(p.id) && !places.has(p.id) && !unknownIds.has(p.id));
    const person = new Map(people.map((p) => [p.id, p]));
    const label = (id) => (person.get(id) || individuals.find((p) => p.id === id) || { label: id }).label;
    const both = (l) => l.subject !== l.object && person.has(l.subject) && person.has(l.object);

    // A parent is one whose link holds (stated, or concluded by a rule that is on): the street follows the rules.
    const parentsOf = new Map(people.map((p) => [p.id, []]));
    for (const l of holds('isParentOf')) if (both(l) && !parentsOf.get(l.object).includes(l.subject)) parentsOf.get(l.object).push(l.subject);
    // Married, from whichever end it is said.
    const spouses = new Map(people.map((p) => [p.id, []]));
    const pair = (map, a, b) => { if (!map.get(a).includes(b)) map.get(a).push(b); if (!map.get(b).includes(a)) map.get(b).push(a); };
    for (const l of holds('isSpouseOf')) if (both(l)) pair(spouses, l.subject, l.object);
    // Friends who are friends both ways: the link holds from both ends, stated from each or stated from one and mirrored by the Symmetric rule (when that rule is
    // off a one-sided link is not a friendship: the street follows the rules). They are the ones who go and play together after school.
    const friendOf = new Map(people.map((p) => [p.id, new Set()]));
    const friendly = draws('friendsPlay') ? holds('isFriendOf').filter(both) : [];
    const oneWay = new Set(friendly.map((l) => `${l.subject}>${l.object}`));
    for (const l of friendly) if (oneWay.has(`${l.object}>${l.subject}`)) { friendOf.get(l.subject).add(l.object); friendOf.get(l.object).add(l.subject); }
    // What a person says about themselves in a property with a value.
    const said = (property) => new Map([...valuesOf(property)].filter(([who]) => person.has(who)).map(([who, v]) => [who, String(v).trim().replace(/\s+/g, ' ')]).filter(([, text]) => text));
    const colorOf = draws('favoriteColor') ? said('hasFavoriteColor') : new Map(), addressOf = draws('address') ? said('hasAddress') : new Map();
    // The one who juggles: `is juggler` said true (yes, y or 1 will do). They go to the park every afternoon and ignore their friends there.
    const jugglers = new Set([...(draws('juggler') ? said('isJuggler') : [])].filter(([, v]) => /^(true|yes|y|1)$/i.test(v)).map(([who]) => who));
    // Siblings: two people of whom `is sibling of` holds (from either end: a sibling of mine is one I am a sibling of). A parent in
    // common is not enough (owner, 2026-12-13: "the sibling fight only happens if isSibling is true"). They fight, each night.
    const siblingsOf = new Map(people.map((p) => [p.id, new Set()]));
    for (const l of draws('siblingFights') ? holds('isSiblingOf') : []) if (both(l)) { siblingsOf.get(l.subject).add(l.object); siblingsOf.get(l.object).add(l.subject); }
    const attends = new Map();
    // Going to school is a feature too (goToSchool): off, nobody goes, so nobody walks or rides to a school and no bus runs; the schools and the facts stay.
    for (const l of draws('goToSchool') ? attending : []) if (schoolIds.has(l.object) && person.has(l.subject) && !attends.has(l.subject)) attends.set(l.subject, l.object);

    // Households: the people joined by the rules above, in this order: the same address first; then spouses; then each child without an address of their own
    // to a parent. A join that would put two different addresses in one house is not made. A child who is a parent themselves lives with their own family,
    // so a grandparent lives alone. A child whose parents are in two houses lives in one of them or the other: `shared`.
    const group = new Map(people.map((p) => [p.id, p.id]));
    const find = (id) => { while (group.get(id) !== id) { group.set(id, group.get(group.get(id))); id = group.get(id); } return id; };
    // the address (the same words, whatever their spacing and case) a group of people is at, by its root
    const addressKey = (text) => text.toLowerCase();
    const groupAddress = new Map();
    const join = (a, b) => {
      const ra = find(a), rb = find(b);
      if (ra === rb) return true;
      const ka = groupAddress.get(ra), kb = groupAddress.get(rb);
      if (ka && kb && ka !== kb) return false;                 // two addresses: two houses
      group.set(ra, rb); if (ka || kb) groupAddress.set(rb, ka || kb);
      return true;
    };
    const why = new Map(people.map((p) => [p.id, []]));
    // The same reasons, short and each about the person who has it (a chip in the popup of the house number): `why` is the sentences, `reasons` is what each person is.
    const reasons = new Map(people.map((p) => [p.id, []]));
    const atAddress = new Map();
    for (const p of people) { const a = addressOf.get(p.id); if (a) { const k = addressKey(a); if (!atAddress.has(k)) atAddress.set(k, []); atAddress.get(k).push(p.id); } }
    for (const [k, members] of atAddress) { groupAddress.set(find(members[0]), k); for (const m of members.slice(1)) join(m, members[0]); }
    for (const p of people) {
      const id = p.id;
      for (const s of spouses.get(id)) {
        if (join(id, s)) { why.get(id).push(`spouse of ${label(s)}: they live together`); reasons.get(id).push(`spouse of ${label(s)}`); }
        else { why.get(id).push(`spouse of ${label(s)}, but they say different addresses: each lives at the one they say`); reasons.get(id).push(`spouse of ${label(s)}, at another address`); }
      }
    }
    for (const p of people) { const a = addressOf.get(p.id); if (a) { why.get(p.id).push(`lives at ${a}`); reasons.get(p.id).push(`says ${a}`); } }
    const isParent = new Set([...parentsOf.values()].flat());
    const sharedWith = new Map();                       // child -> the people whose houses they may live in, the first being the default
    for (const p of people) {
      const id = p.id, school = attends.has(id) ? ` and goes to ${label(attends.get(id))}` : '';
      const parents = parentsOf.get(id);
      if (!parents.length) continue;
      if (addressOf.has(id)) {
        why.get(id).push(`child of ${parents.map(label).join(' and ')}, but says they live at ${addressOf.get(id)}${school}`);
        reasons.get(id).push(`child of ${parents.map(label).join(' and ')}`, ...(attends.has(id) ? [`goes to ${label(attends.get(id))}`] : []));
        for (const home of parents) { why.get(home).push(`${label(id)}, a child, says they live at ${addressOf.get(id)}`); reasons.get(home).push(`parent of ${label(id)}`); }   // so a parent is never told they have nobody in town
        continue;
      }
      if (isParent.has(id)) {
        why.get(id).push(`child of ${parents.map(label).join(' and ')}, but a parent too: lives with their own family${school}`);
        reasons.get(id).push(`child of ${parents.map(label).join(' and ')}`, 'a parent too: has a family of their own', ...(attends.has(id) ? [`goes to ${label(attends.get(id))}`] : []));
        for (const home of parents) { why.get(home).push(`${label(id)} has a family of their own: a grandparent lives alone`); reasons.get(home).push(`parent of ${label(id)}`); }
        continue;
      }
      // Every house the child may live in: each parent's (a parent's spouse is in it too, whatever else is true).
      const roots = new Map();
      for (const o of parents) if (!roots.has(find(o))) roots.set(find(o), o);
      const houses = [...roots.values()];
      join(id, houses[0]);
      why.get(id).push(`child of ${label(houses[0])}${school}: lives at home`);
      why.get(houses[0]).push(`${label(id)}, a child${school ? ' who goes to ' + label(attends.get(id)) : ''}, lives here`);
      reasons.get(id).push(`child of ${label(houses[0])}`, ...(attends.has(id) ? [`goes to ${label(attends.get(id))}`] : []), 'lives at home');
      reasons.get(houses[0]).push(`parent of ${label(id)}`);
      if (houses.length > 1) {
        sharedWith.set(id, houses);
        why.get(id).push(`their parents live in two houses: ${label(id)} is at ${houses.map(label).join(' or ')}'s house, by chance`);
        reasons.get(id).push(`parents in two houses: here by chance`);
        for (const h of houses.slice(1)) why.get(h).push(`${label(id)} may be here: their parents live in two houses`);
      }
    }
    const order = new Map(people.map((p, i) => [p.id, i]));
    const byRoot = new Map();
    for (const p of people) { const root = find(p.id); if (!byRoot.has(root)) byRoot.set(root, []); byRoot.get(root).push(p.id); }
    const households = [...byRoot.values()].map((members) => {
      members.sort((a, b) => order.get(a) - order.get(b));
      // The house has the address somebody in it says (they all say the same one: a join of two addresses is never made).
      const says = members.filter((m) => addressOf.has(m)), address = says.length ? addressOf.get(says[0]) : null;
      return { id: members[0], members, address, said: address !== null, label: members.length === 1 ? label(members[0]) : `${members.slice(0, -1).map(label).join(', ')} & ${label(members.at(-1))}` };
    }).sort((a, b) => order.get(a.id) - order.get(b.id));
    // Every house has a number: the next one after those stated, for each house where nobody says an address, in the cast's order (a street with no `address` feature has none).
    if (draws('address')) {
      const stated = households.map((h) => /^(\d+)\b/.exec(h.address || '')).filter(Boolean).map((m) => Number(m[1]));
      let next = Math.max(100, ...stated) + 1;
      for (const h of households) if (h.address === null) h.address = `${next++} Main St`;
    }
    const homeOf = new Map();
    households.forEach((h, i) => h.members.forEach((m) => homeOf.set(m, i)));

    // Why somebody lives alone is said in the street's own words: nobody here is their parent, child or spouse.
    for (const h of households) if (h.members.length === 1 && !why.get(h.members[0]).length) { why.get(h.members[0]).push('no parent, child or spouse in town: a house of their own'); reasons.get(h.members[0]).push('a house of their own'); }

    // The houses a child may be at, as indexes of `households` (the default one first), for each child whose parents live in two houses.
    const shared = {};
    for (const [child, houses] of sharedWith) { const idx = [...new Set(houses.map((h) => homeOf.get(h)))]; if (idx.length > 1) shared[child] = idx; }
    const spouseOf = Object.fromEntries([...spouses].map(([k, v]) => [k, v]));
    const isBig = is('BigSchool'), atBig = is('BigSchoolStudent'), isEmpty = is('EmptyBuilding');
    // How many students make a school big: the setting the big school's own row names (a field of the world row).
    // A teacher goes to the school of the students they teach (owner, 2026-12-19: "Teachers always walk to school"): on foot, whatever the school's bus does.
    const teaches = new Map();
    if (draws('goToSchool')) for (const l of holds('teaches')) if (person.has(l.subject) && !attends.has(l.subject) && !teaches.has(l.subject) && attends.has(l.object)) teaches.set(l.subject, attends.get(l.object));
    // Whoever is linked to a school or a building by any link at all (works at, plays at, ...) goes there by day, on foot, as a teacher goes to school (owner, 2026-12-19:
    // "People linked to any building should walk there during the day"; "Why are you working on the streets before asterisk is walking to work?"). A person with a school
    // of their own (attends, teaches) keeps it; the first link is the one that counts. The street names no property: a link whose other end is a school or a building is enough.
    const works = new Map();
    if (draws('goToSchool')) for (const l of town.links) {
      if (!person.has(l.subject) || attends.has(l.subject) || teaches.has(l.subject) || works.has(l.subject)) continue;
      if (schoolIds.has(l.object)) teaches.set(l.subject, l.object);
      else if (buildingIds.has(l.object)) works.set(l.subject, l.object);
    }
    const sizeField = String(definitions.find((d) => d.ClassDefinitionId === 'BigSchool')?.MinCountFrom || '').split('.').pop();
    const minSize = sizeField && world[sizeField] != null ? world[sizeField] : null;
    const schools = individuals.filter((p) => schoolIds.has(p.id)).map((s) => {
      const students = people.filter((p) => attends.get(p.id) === s.id).map((p) => p.id);
      const teachers = people.filter((p) => teaches.get(p.id) === s.id).map((p) => p.id);
      // big: drawn big (a bigger building, a parking lot, the BIG sign); bus: the big school's bus runs, and its children wear the bus badge. The bus
      // is the big school's, so with no big school there is none, and with nobody going to school none runs. empty: the EMPTY sign and a bare playground.
      const big = isBig.has(s.id) && shows('BigSchool') && draws('bigSchool');
      return { id: s.id, label: s.label, image: s.image ?? null, students, teachers, big, bus: big && draws('schoolBus') && draws('goToSchool'), minSize,
        empty: isEmpty.has(s.id) && shows('EmptyBuilding') && draws('emptySchool') };
    });
    const busOf = new Map(schools.map((s) => [s.id, s.bus]));
    // Every thing that is not a person is a structure on the street, in the cast's order: a school (a place that is known to be one) or,
    // until something says more, a plain building (a place somebody attends that is no school yet). A new kind of structure is a new
    // `kind` here and a way of drawing it in street.js (STRUCTURES).
    // A building is named by its narrower class: a Library, a Courthouse (the classes it is that are not Building itself).
    const kindOf = new Map(individuals.filter((p) => buildingIds.has(p.id)).map((p) => [p.id, town.isA.filter((m) => m.individual === p.id && m.class !== 'Building' && m.class !== 'School').map((m) => classLabel.get(m.class) || m.class)]));
    const structures = individuals.filter((p) => schoolIds.has(p.id) || places.has(p.id)).map((p) => (schoolIds.has(p.id)
      ? { id: p.id, kind: 'school', label: p.label }
      : { id: p.id, kind: 'building', label: p.label, types: kindOf.get(p.id) || [], workers: people.filter((q) => works.get(q.id) === p.id).map((q) => q.id),
        // Empty is the town's to say (`isA EmptyBuilding`: a building nobody attends), as it is for a school.
        empty: isEmpty.has(p.id) && shows('EmptyBuilding') && draws('emptySchool') }));
    const grades = valuesOf('hasGradeLevel');
    const gradeOf = (id) => { const g = grades.get(id); return g !== undefined && g !== null && g !== '' && Number.isFinite(Number(g)) ? Number(g) : null; };
    return { toSchool: draws('goToSchool'),
      structures,
      unknowns: unknowns.map((p) => ({ id: p.id, label: p.label, image: p.image ?? null, types: typesOf.get(p.id) || [] })),
      unknown: unknown.map((p) => ({ id: p.id, label: p.label, students: attending.filter((l) => l.object === p.id).map((l) => l.subject) })),
      people: people.map((p) => ({ id: p.id, label: p.label, image: p.image ?? null, bigSchool: atBig.has(p.id) && busOf.get(attends.get(p.id)) === true, student: isStudent.has(p.id) && draws('studentCap'),
        color: colorOf.get(p.id) ?? null, grade: gradeOf(p.id), juggler: jugglers.has(p.id), address: addressOf.get(p.id) ?? null })),
      households, schools,
      homeOf: Object.fromEntries(homeOf), shared, spouseOf, parents: Object.fromEntries(parentsOf), friends: Object.fromEntries([...friendOf].map(([k, v]) => [k, [...v]])), siblings: Object.fromEntries([...siblingsOf].map(([k, v]) => [k, [...v]])), attends: Object.fromEntries(attends), reasons: Object.fromEntries(reasons), why: Object.fromEntries([...why].map(([k, v]) => [k, v])) };
  }
  return { plan };
});
