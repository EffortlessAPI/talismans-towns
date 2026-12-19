# Town files

A town is one JSON file, `<id>.town.json`. It says who and what is in the town and what is true of them. It holds no
rules of its own: the rules are the platform's, and a town says only which of them are switched on.

The files in this folder are the towns the platform ships with (the rulebook's `TownTemplates` rows name them). Any
other town file can be dropped onto the home page to start a town from it.

## The three layers

1. **The town file** says everything that is true of the town.
2. **The rulebook** understands some kinds of fact (a parent, a school, a grade) and applies its rules to them. A kind
   of fact it does not understand is **carried**: kept with the town, shown switched off, exported again unchanged.
3. **The street** draws some of what the rulebook understands. A thing of a kind it cannot draw is listed as being in
   town, never drawn as something it is not.

So a town may say more than the platform knows. That is not an error, and a good town does it on purpose (a teacher,
a courthouse, who teaches whom).

## The format

```json
{
  "format": "effortless-town/1",
  "id": "bremen-musician-town",
  "name": "Bremen Musician Town",
  "description": "One or two sentences a person reads before picking this town.",
  "source": "Where the story is from and why it is free to use (e.g. Brothers Grimm, 1819, public domain).",

  "classes":    [{ "id": "Teacher", "label": "Teacher", "subClassOf": "Person" }, { "id": "Library", "label": "Library", "subClassOf": "Building" }],
  "properties": [{ "id": "teaches", "label": "teaches", "kind": "link" }],

  "individuals": [
    { "id": "Donny", "label": "Donny", "name": "Donny Miller", "portrait": { "face": { "age": "child" } } }
  ],
  "portraits": [{ "id": "Extra", "name": "Somebody who can move in", "portrait": { "emoji": "🙂" } }],

  "facts": [
    ["Martin", "isParentOf", "Donny"],
    ["Donny", "attends", "BremenElementary"],
    ["Donny", "hasGradeLevel", 3],
    ["MsCarter", "isA", "Teacher"],
    ["MsCarter", "teaches", "Donny"]
  ],

  "rules":    { "inverse": true, "symmetric": true, "chain": true, "domain": true, "disjoint": true, "subproperty": true, "transitive": true, "subclass": true },
  "uses":     { "isSiblingOf": true, "hasAddress": true },
  "settings": { "BigSchoolMinSize": 3 }
}
```

- **`id`**: lower case words joined by hyphens. **`individuals[].id`**, class ids and property ids: letters and digits
  only, starting with a letter (`BremenElementary`, `MsCarter`). Ids are what facts name; labels are what people read.
- **`individuals`**: every person, school and other thing, in the order they are shown. `label` is the short name
  under a picture; `name` is the full name.
- **`facts`**: `[subject, property, object]`, in the order they were said. The object is an individual's id for a
  link, a class's id for `isA`, and a number, `true`/`false` or text for a value.
- **`classes`** and **`properties`**: ONLY the ones the platform does not have (see below). They are the carried
  kinds. A property is `"kind": "link"` (between two individuals; `"symmetric": true` says it holds both ways, which
  is kept as a statement about the kind: no rule concludes anything for a kind the platform does not model) or
  `"kind": "value"` with `"datatype": "string" | "integer" | "boolean"`.
- **`rules`**: which of the platform's rules are on. Leave one out and it is off.
- **`uses`**: which kinds of fact are part of this town's ontology. Every kind the platform has is in unless the town
  says `false`; a kind the town brought (`properties`) is out unless the town says `true`, so it arrives switched
  off. A kind that is out keeps its facts; none of them is in effect, and one tick in the town's panel brings it in.
- **`settings`**: fields of the town's one world row, by name. `BigSchoolMinSize` (a school with at least this many
  students is big), `StreetSpeed` (1, 2, 4 or 10) and the street's switches (`StreetJugglerIsOn`, ...).
- **`portraits`**: optional. More faces than there are people: each can be added to the town later with one click.

### What the platform understands

Classes: `Person`, `Student` (a kind of Person), `Building`, `School` (a kind of Building). Nobody has to be stated a
Student or a School: whoever `attends` something is concluded a Student, and what is attended a School (the Domain
and range rule); a Student is concluded a Person and a School a Building (the Subclass rule).

**A person, a school, a building, or not known yet.** The street draws three things, and each only once the town can
conclude it (stated, or concluded by a rule that is on): a `Person` lives in a house, a `School` is a school, and any
other `Building` stands beside the schools as a building, named for what it is. Whatever is none of the three waits in
the list of unknowns beside the street, whatever else is said of it, until one of them can be concluded: the street
never guesses. So a class a town brings says what it is a kind of (`subClassOf`): a class of people is a kind of
`Person` (`Teacher`, `Judge`), a class of places a kind of `Building` (`Library`, `Bandstand`, `Courthouse`), and
then `["MsCarter", "isA", "Teacher"]` is enough for her to be a person and `["TownBandstand", "isA", "Bandstand"]`
for the bandstand to be a building, with the Subclass rule on. Most people need nothing stated at all: a property
that is said of a Person (`hasAddress`, `hasFavoriteColor`, `isJuggler`, `isSiblingOf`) or of a Student concludes it
with the Domain and range rule on. A building nobody attends is an Empty building (a school is a building).

| Property | Object | What it does |
| --- | --- | --- |
| `isParentOf`, `isChildOf` | individual | Inverse of each other. A child lives with their parents. |
| `isSpouseOf` | individual | Symmetric. Spouses live together. Disjoint with parent. |
| `isFriendOf` | individual | Symmetric. Friends play at the park each afternoon. |
| `isSiblingOf` | individual | Symmetric. Siblings in one house fight at night. |
| `attends` | individual | The subject is concluded a Student, the object a School. One school each. |
| `hasGradeLevel` | whole number | One current value. Its subject is concluded a Student. |
| `hasRole` | text | One current value. Its subject is concluded a Student, so give roles to pupils. |
| `hasAge` | whole number | |
| `hasFavoriteColor` | text (a CSS color) | One current value. Colours the edge of a picture. |
| `hasAddress` | text (`101 Main St`) | One current value. People who say one address live in one house. |
| `isJuggler` | `true` | One current value. A juggler juggles beside the park. |
| `isA` | class | States a class. |
| `isGrandparentOf`, `isAncestorOf` | individual | Never stated: concluded by the Property chain and Transitive rules. |

Rules: `inverse`, `symmetric`, `chain` (a parent of a parent is a grandparent), `domain` (domain and range),
`disjoint`, `subproperty` (a parent is an ancestor), `transitive` (an ancestor of an ancestor), `subclass`.

### Portraits

One of:

- `{ "emoji": "🐱" }` one emoji.
- `{ "ascii": ["(\\_/)", "(o.o)"] }` up to 5 lines of up to 9 characters, drawn in a fixed-width font. Optional `"color"` (the ink) and `"background"`: `#rgb`, `#rrggbb` or a colour name, so that characters are told apart by colour (the default is terminal green on dark).
- `{ "face": { ... } }` a drawn face. Every part is optional:
  `age` `"child" | "adult" | "elder"`, `skin` and `hairColor` and `shirt` and `background` (CSS colors),
  `hair` `"short" | "long" | "bun" | "curly" | "braids" | "spiky" | "bald" | "cap"`,
  `glasses` `true`, `beard` `true`, `ears` `"donkey" | "dog" | "cat" | "rooster"` (a costume hood).
- `{ "building": "school" | "hall" | "plain", "color": "#b5651d" }` for a place.
- `{ "svg": "<svg viewBox=\"0 0 64 64\">...</svg>" }` your own drawing.
- `{ "url": "https://..." }` a picture somewhere else. Never in a town of this folder.

## Using a town

- **Start one**: on the home page, "Design a new town from a template" offers the towns of this folder. Any other
  town file is dropped anywhere on that page, or picked there.
- **Take one out**: each house on the home page downloads as a town file. It says what the house says, with whatever
  the town carried.
- **Make one the build's own**: `node tools/lay-town.mjs [<id> | <file>]` makes a town version 1 of the rulebook
  files (with no argument, the default town), then build.
- **Add a built-in town**: its file here and a row of the rulebook's `TownTemplates`. `testing/app/town-files.test.mjs`
  holds every built-in town to this page.

## What makes a good town

A town is a teaching tool: each rule should have something to show, and nothing should be there by accident.

- **Small.** At most 10 individuals in all, people and places together. Every pair of individuals is a row for each
  kind of link the platform has, and every three of them a row for each two-step rule, so a town half as big again
  is several times the work (at 15 the build's own tools give up). A kind of link the town brings costs only its
  facts, so carry as many as the story wants.
- **A family of three generations**: a grandparent, a parent, a child (grandparent and ancestor are concluded).
- **A married couple**, **two friends**, **two siblings in one house**.
- **A school** that is big (at least `BigSchoolMinSize` students, so it gets the bus). A second one that nobody
  attends (state it `isA School`: the empty building) only where ten individuals leave room for it.
- **A few values**: grades, a role, a favorite color or two, a juggler, addresses for at least two houses.
- **Something carried**: one class the platform does not have, with an individual of it, and one kind of link it does
  not have, with two or three facts.
- **Nothing that is somebody else's**: no names, places or pictures from a work still under copyright or trademark.
