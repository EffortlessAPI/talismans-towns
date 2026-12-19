# Effortless Towns

A small town kept as **one model** and shown in **ten forms**: a street where its people live their day, a graph,
OWL, LinkML, three kinds of table, a rulebook editor, an Excel workbook and its documentation. Change anything in
any one of them and the other nine follow.

![The street on the left, the town's graph on the right, and the line of ten stops above them](assets/the-street-and-the-graph.png)

The model is an [Effortless Rulebook](effortless-rulebook/effortless-rulebook.json): tables, rows and
spreadsheet-style formulas in one JSON file. The build compiles it to Postgres views, a TypeScript library and
OWL with SHACL rules. The app can compute the town on any of the three, and they are held to the same answer.

## The one thing to try

The town you start with is Bremen Musician Town, where Donny is in grade 3.

1. **On the street** (stop 1), open Donny's card in the graph and make it grade 4.
2. **OWL and SHACL** (stop 3): the Turtle says 4. Type 5 and press Apply the text.
3. **LinkML** (stop 4): the data says 5. Make it 6.
4. **Concepts** (stop 6): the Student table's `hasGradeLevel` column says 6. Make it 7.
5. Carry on through the database tables, the rulebook editor and the Excel workbook.

The graph stays open on the right of every stop and shows each change as it lands. Nothing is copied from one form
to another: there is one set of rows, and each stop is a view of it.

Then say something the model has never heard of. On a person's card (or in **Discuss**, in plain words) add a
property such as "has graduated" and set it for Donny. The street has no drawing for it, so the street does not
change. The fact is in the graph's list, the Turtle, the LinkML data, the tables and the workbook, and it goes out
again with the town.

[The tour](docs/tour.md) walks every stop and says what can be changed at each.

## Three layers, kept apart

| Layer | What it holds | What happens to the rest |
|---|---|---|
| **The town file** | Everything that is true of the town: who is in it and every fact about them. | Nothing is dropped. |
| **The rulebook** | The kinds of fact a version of the town has switched on (a parent, a friend, a school, a grade), and the rules that draw conclusions from them. | A kind it has no rule for is *carried*: kept as rows, shown, exported again. |
| **The street** | A fixed app that draws what it has a drawing for: a bus when the model says a school is big, friends at the park in the afternoon, siblings who fight at bedtime. | What it cannot draw is listed as "in town, not drawn", never drawn as something else. |

The street never changes when the ontology does. It asks the model one question at a time ("is this school big?")
and draws the answer. [The street](docs/street.md) lists everything it can draw and the switch for each.

## What else is here

| | |
|---|---|
| [The tour](docs/tour.md) | The ten stops and Discuss: what each shows and what can be edited there. |
| [The street](docs/street.md) | The fixed app, the ten things it can draw, and the three places a fact can be filtered. |
| [Towns and versions](docs/towns-and-versions.md) | A town is a file. Every Save is a version. Any version's facts can be laid over any version's rules. A designer for each person who signs in. |
| [The tools and the engines](docs/tools-and-engines.md) | Three engines, Compare, the explainer that traces any value back to stated facts, OWL and LinkML and Excel both ways. |
| [How it is checked](docs/checks.md) | Against HermiT, against the explainer it began as, and across the engines. |
| [For ontologists](docs/ontologists.md) | The OWL mapping, how it reasons, where it differs from OWL, what it does not do. |
| [Editing the model](docs/editing.md) | Every way in, the rulebook editors, the two forms of the rulebook, candidate rows. |
| [How the model works](docs/model.md) | The tables, and the open world: a fact is true or not known, never false. |
| [Building and running](docs/building.md) | What runs from a clone today and what does not yet. |
| [Where it came from](docs/origin.md) | The explainer this began as a rebuild of, the earlier four-tab app, the first session. |

## What it shows, and what it does not

It shows that a small ontology can be held as rows and formulas in one file, compiled to several engines that agree
value for value, checked fact for fact against a reasoner that knows nothing about the project (HermiT), explained
down to the facts somebody stated, and edited from any of its forms.

It does not show that a rulebook replaces an OWL toolchain.

- **This is materialisation.** Forward chaining over a finite set of candidate facts, for a fixed number of rounds,
  with a check that nothing was left to conclude. A triple store with a rule set does the same and scales far better.
- **Code lists the candidates; formulas decide which hold.** A formula can say whether a row holds, never that a row
  exists, so [`app/lib/candidates.mjs`](app/lib/candidates.mjs) writes one row for every fact a rule could conclude.
- **It is small on purpose.** A built-in town is at most ten people and places. The work grows steeply with the size
  of the town.
- **Property axioms only.** No class expressions, no restrictions, chains of exactly two links.
- **Engines that agree show the compilers are faithful, not that the rules are right.** That is what the HermiT
  check is for.

[For ontologists](docs/ontologists.md) says all of this in full.

## Run it

Checked from a fresh clone on 2026-12-17. It needs Node, Python 3 and a local Postgres that lets the user
`postgres` in on `localhost` without a password. No build is needed: what the build generates is committed.

```bash
git clone https://github.com/EffortlessAPI/talismans-towns.git
cd talismans-towns
unset DATABASE_URL    # the reset script below would use it in place of the address it is given

createdb -h localhost -U postgres erb_talismans_towns
bash postgres-bootstrap/reset-rulebook-db.sh postgresql://postgres@localhost:5432/erb_talismans_towns

./start.sh            # http://localhost:43210/  (stays in the foreground; Ctrl-C stops it)
```

Pick who you are at the door, then open the town or design a new one from a template. The first database is named
for the folder (`erb_<folder>`), so clone into another folder name and that name changes with it.

**What a clone cannot do yet:** `effortless build` and a handful of the tests reach into the larger repository
this project was moved out of. [Building and running](docs/building.md) lists them.

## Where it stands

This project was moved out of a larger repository on 2026-12-17 and is being made generic. Its first town was the
cast of a television show; the towns it ships with now are its own or in the public domain, and the earlier names
that remain (in tests, in some labels such as the first stop's, in folder names) are being removed.
[TOWNS-PLAN.md](TOWNS-PLAN.md) is the plan and says what is done; [SAAS-PLAN.md](SAAS-PLAN.md) is the design of a
town designer for each person who signs in.

## Credits

It began as a rebuild of Jessica Talisman's interactive ontology explainer, the companion to her article
[What is an Ontology?](https://jessicatalisman.substack.com/p/what-is-an-ontology). The idea of teaching an ontology
through a town, and the five rules the model starts from, are hers. [Where it came from](docs/origin.md) says what
is hers and what was added.

---

## Local transpiler bus (`127.0.0.1:4242`)

> **All 15 local transpilers are hosted by the effortless CLI itself.** Start
> the bus with `effortless serve -port 4242` from the repo root; it serves every
> tool under `effortless-tools/<name>/` — `oss-postgres-calculated-to-rulebook`,
> `oss-rulebook-to-python`, `oss-rulebook-to-golang`, `oss-rulebook-to-cobol`,
> `oss-rulebook-to-owl`, and more — as a first-class route any `effortless
> build` can call. `GET /` lists them.
>
> **Address it as `127.0.0.1`, never `localhost`.** The host binds the literal
> prefix `http://127.0.0.1:<port>/`, so a request carrying a `localhost` Host
> header gets a bare 404 with no explanation.
>
> **Every repo-local route carries the `oss-` prefix.** The bare names
> (`rulebook-to-python`, `rulebook-to-xlsx`, `rulebook-to-owl`,
> `rulebook-to-airtable`, `airtable-to-rulebook`) belong to the commercial
> catalog as `effortless/effortless/<tool>`; the prefix is the only thing
> keeping a repo-local route from shadowing one.
> `orchestration/local_tool_shim.py` refuses to run if any tool is missing it.
