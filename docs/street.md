# The street: a fixed app over a changing model

[Back to the front page](../README.md)

The street is the first stop. It is an ordinary web page that shows the town living its day: people come out of
their houses, children go to school, friends meet at the park, everybody goes home at night.

It is here to make one point. **The street's code never changes when the ontology does.** It holds no rule and
states no fact. It reads what the model says and draws the answer.

![The street on the left, the town's graph on the right](../assets/the-street-and-the-graph.png)

## It asks; the model answers

A school on the street is drawn big, with a neon BIG sign and a bus, when the town's tables say it is a Big
school (a class the rulebook defines). That is the whole of the street's part. What makes a school big is the model's: a setting (a big school has
at least this many students) and a count of who attends. Move a child to another school by dragging them there,
and it is the model that works out again which schools are big. The street redraws.

The same holds for everything else it draws:

| The street draws | When the model says |
|---|---|
| Friends at the park every afternoon | Two people are friends |
| A juggler in a clown hat beside the park | Somebody `isJuggler` |
| Two siblings fighting at bedtime | They are siblings and live in one house |
| A ring of colour round a picture | Somebody has a favorite color |
| A number plate on a house, and who shares it | People say an address |
| A graduation cap on a picture | Somebody is a Student, stated or concluded |
| Children going to school and back | Somebody attends a school |
| A bigger school with the BIG sign | A school is big |
| The school bus, and a bus badge on its riders | A school is big |
| The EMPTY sign and a bare playground | A school that nobody attends |

These ten are rows of the rulebook's `StreetFeatures` table. A new drawing is a row there, a switch field, and
its way of being drawn. The page is never taught what a sibling or a juggler *is*.

## Three places a fact can be filtered

A fact reaches the street only if it passes all three, and it is never lost at any of them.

1. **The town file says it.** A town file holds everything true of the town, including kinds of fact the platform
   has never modelled ("Ms. Carter teaches Donny"). See [Towns and versions](towns-and-versions.md).
2. **This version of the town uses that kind of fact.** In the Town panel (the version in the header), each kind
   of link, each rule and each defined class is a tick. A kind that is not ticked keeps its facts, and none of them
   is in effect: no rule reads them and nothing is concluded from them. A kind the platform has no rule for at all
   is *carried*: it arrives unticked, and ticking it makes it a plain link on the graph.
3. **The street has a drawing for it, and the drawing is switched on.** The street's gear lists the ten features
   above, each with a switch. Off, the street leaves it out of the day. The fact stays in the model, on the graph
   and in every other stop.

A thing of a class the street has no drawing for (a bandstand, a courthouse) is listed at the side as "In town,
not drawn", as what it is. It is never drawn as a person or a house. Somebody nothing at all is known about is
listed as unknown and given no house.

The switches at 2 and 3 are fields of the town, not of the browser: they are saved with a version, undone by Undo,
and exported with the town.

## Who lives where

The street works out the houses from the facts, in this order:

1. People who say the same address live in one house.
2. Spouses live together.
3. A child who is not a parent themselves lives with a parent. A child of parents in two houses is at one or the other by chance each day.
4. Everybody else has a house of their own.

Every house has a number: the address somebody in it says, or the next free one.

## What you can do on it

A town can be built on the street from nothing, without leaving it:

- **The plus** lists whoever could still join the town; a click adds one. Somebody nothing is known about yet waits
  in the list of unknowns at the side. At its foot, everyone leaves town (asked twice; Undo brings them back).
- **Drop one person on another** and the street asks what the first is to the second, offering the kinds of link
  the town keeps. **Drag anybody onto a school or another building** and they attend it.
- **The gear** has two parts. The first switches what the street draws, and sets how many students make a school
  big. The second is what the town keeps: each kind of fact, each rule and each class the town works out, grouped as
  the town groups them. Ticking a kind of fact brings the rule it cannot do without (a child link brings Inverse),
  and a rule that something ticked needs is held and says by what.
- **Three counts beside the town's name** open what is stated, what follows and what is defined. Point at a line and
  the street draws that link between the two it is about; click it and it stays drawn. A line that follows names the
  rule that concluded it; a stated line has an x that takes the statement back.
- **Open a card** with the pencil on a person or a building, and edit them there.
- **Point at a mark** (a cap, a bus badge, the BIG sign, a house number, the park) and it says why it is there.
- **The clock** shows the time and changes the speed of the day.
- **The version in the header** opens the Town panel, and **the graph beside the street** shows the same town as a
  graph: hover a name or a link there and the street draws those links too.

Every one of these is a change of the town itself, said as the fact it is: an unsaved change like any other, saved
with a version and taken back by Undo.

[`testing/app/street.test.mjs`](../testing/app/street.test.mjs) holds the rules of who lives where and the day
itself in a real browser; [`street-settings.test.mjs`](../testing/app/street-settings.test.mjs) holds the gear, and
[`street-builds-a-town.test.mjs`](../testing/app/street-builds-a-town.test.mjs) a town built on the street from
nothing.
