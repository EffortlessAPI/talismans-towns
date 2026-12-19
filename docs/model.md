# How the model works

[Back to the front page](../README.md)

The tables of the ontology rulebook, [`effortless-rulebook/effortless-rulebook.json`](../effortless-rulebook/effortless-rulebook.json):

| Table | Rows | What it holds |
|---|---|---|
| `Graphs` | 1 | Wording variables and totals, and the next numbers a write needs |
| `Rules` | 8 | Inverse, Symmetric, Property chain, Domain and range, Disjoint, and the three this rebuild added (`IsAddition`): Subproperty, Transitive, Subclass; `IsEnabled` is the checkbox |
| `FiringKinds` | 9 | How each rule names itself on a conclusion card |
| `Things` | 16 | The individuals and classes; a new name becomes a row here |
| `Portraits`, `PortraitAliases` | 18, 37 | The pictures of the town's people and places, drawn from the town's description of each, and the names each answers to |
| `Properties`, `PropertyAxioms` | 17, 5 | Her nine properties, `isAncestorOf`, and four of this rebuild's for the street (`hasFavoriteColor`: the color the outside of a person's picture is drawn in; `hasAddress`: a physical mailing address, which adds a house with it to the street for whoever says it; `isJuggler`: true for the one who puts on a clown hat and juggles beside the park each afternoon; `isSiblingOf`: siblings who live in one house fight each night), each in the town's ontology or not (`IsDefined`: taken out, its facts are kept and none is in effect), and the axioms between them (inverse, subproperty, chain, disjoint) that the rules read |
| `ClassDefinitions` | 3 | The classes that are defined, never stated: a big school (a school that at least so many students attend, the number being the setting `Graphs.BigSchoolMinSize`), somebody at one, and an empty building (a school nobody attends, counted over the facts in hand). The platform writes each row as a formula of the town's tables |
| `Vocabularies`, `VocabularyLinks` | 3, 9 | The outside vocabularies, and which term is linked to which of theirs |
| `Statements` | 808 | Every fact the page can state or conclude about the cast; `IsStated` is the checkbox |
| `Firings` | 2288 | Every way a rule could conclude a fact, and the round it fires in; the first one in her reasoner's order is the card shown |
| `DisjointChecks` | 90 | Every pair the disjoint rule watches |
| `Scenarios`, `ScenarioFactChanges`, `ScenarioRuleSettings`, `ScenarioPicks`, `ScenarioDepartures` | 11, 6, 24, 13, 1 | Her seven buttons, the header's Start blank, and the town's three templates in the Town pop-up: the full town (everything on), the basic town (her family) and the empty town (nobody, nothing on). A template has a `PicksDefault` (what a relationship, rule or defined class with no row is) and lists in `ScenarioPicks` only what differs from it, so a relationship added later is in the full town and out of the others with no template edited |
| `NodeLayouts`, `LayoutSlots` | 28, 8 | Where the graph draws each node |
| `PageTexts` | about 670 | Every string the pages show |
| `TownTexts` | about 365 | The words of the pages that show the town (the street, the graph beside a stop, the town's panel, the cards) |
| `PickGroups`, `PickLinks` | 4, 14 | The groups of the town's panel, and how its picks are connected where no axiom says it (a defined class counts a relationship, reads a setting, needs a rule) |
| `StreetFeatures`, `StreetFeatureGroups` | 10, 3 | What the street can draw, a row each; its switch is a field of the one `Graphs` row, so which drawings are on is the town's |
| `Engines`, `RulebookTools` | 3, 28 | The engine switcher and each form's tools |
| `RulebookEdits` | 0 | The record of the edits since the rows were last a saved version, kept in the app's database so Undo and Redo go change by change (like `RulebookVersions`, no part of the town) |
| `Stops` | 10 | The line of stops the app opens on: each form the rulebook is shown in, the page its left side shows and the file it has |

The seed data (version 1) is a town of ten: 44 facts stated, with the Inverse, Symmetric, Property chain, Domain and range, Disjoint, Subproperty, Transitive and Subclass rules on. A
value the page keeps one of per person (grade, role) is current when it was switched on
most recently, so switching grade 5 on puts grade 4 out of effect without deleting it.

**Open world, as her page says it** ("Removing a statement alone does not say that its
opposite is true"). A fact about the cast is TRUE when it is stated or an enabled rule
concludes it, and otherwise *not known*: `Statements.Holds`, each round's `HoldsAfterRound1`
to `5` and `IsConclusion` are `IF(..., TRUE())`, TRUE or blank, never FALSE.
Switching a fact off, or Donny leaving school, leaves it not known rather than false, and a
candidate nothing concludes (Dax is parent of Clara) is not known either. The Ontology stop
shows such a value blank. A rule fires only from facts that are known: counts, cards and
alarms read a blank as FALSE in a predicate (the project's `erbBlankLogic=coerce`), so the
page behaves as hers does. What stays TRUE or FALSE is about this record, not about the
town: whether a fact is listed, stated or in effect, a rule switched on, a contradiction
found. [`testing/app/open-world.test.mjs`](../testing/app/open-world.test.mjs) holds it on
every engine.

Every rule is applied to everything known, three times over, the way her reasoner loops, and
`Graphs.IsComplete` counts what a fourth round would add (see [How it reasons](ontologists.md#how-it-reasons)).
The conclusions are ordered the way her reasoner finds them: a conclusion whose premises are all
stated facts first, then those that needed a concluded fact (`Firings.Round`, `OrderKey`). Her five
rules never conclude anything after the second round, so her cards come in her order exactly.
Until 2026-12-01 the rules ran in three fixed strata (inverse and symmetric, then the chain, then
domain and range), and wiring that fed an earlier stratum gave a wrong answer in silence;
[`testing/app/rounds.test.mjs`](../testing/app/rounds.test.mjs) holds three such wirings on every engine.
