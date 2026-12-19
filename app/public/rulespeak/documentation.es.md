# 📘 Effortless Towns — Documentación

_Jessica Talisman's ontology explainer, as a rulebook: the page's ten facts, five rule switches, property wiring, provenance wording and current-value policy are rows, and every conclusion is a formula. Every rule is applied to everything known, six times over, the way her page's own reasoner loops; the rulebook then counts what a seventh round would add (Graphs.IsComplete), so a conclusion it did not reach is reported and never passed over. This rebuild added two rules (Subproperty, Transitive), the ancestor property and the links to outside vocabularies. Every fact that could hold over the cast is a candidate row; app/lib/candidates.mjs writes the candidates when a thing, value or property is added._

> Reglas de negocio declarativas generadas a partir del libro de reglas. Cada
> enunciado expresa una verdad del dominio de negocio — no es un procedimiento
> ni un imperativo. Las fórmulas del libro de reglas son la única fuente de la
> verdad; este documento es su lectura en lenguaje claro.

## 1 Vocabulario de negocio

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Graph** | The explainer page as one graph: its wording variables and its totals. | — |
| Label | Un atributo definido. | _Display name of the graph._ |
| Town ID | Un atributo definido. | _The id of the town file this town began as (bremen-musician-town), kept so the town can be exported as a file again. Blank for a town made here from nothing._ |
| Town Description | Un atributo definido. | _What the town is, in a sentence or two, as its town file says it._ |
| Town Source | Un atributo definido. | _Where the town's story is from and why it is free to use, as its town file says it._ |
| Literal Quote | Un atributo definido. | _The quote mark written around a literal value in a fact's wording._ |
| Literal Type Marker | Un atributo definido. | _The marker written between a literal value and its datatype, as in Turtle._ |
| Built in Source Text | Un atributo definido. | _Source line shown for a fact the page states as a teaching example._ |
| User Source Text | Un atributo definido. | _Source line shown for a fact the reader stated._ |
| No Conclusions Text | Un atributo definido. | _Message shown when the selected facts and rules add no conclusion._ |
| Rounds | Un atributo definido. | _How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)._ |
| Big School Min Size | Un atributo definido. | _How many students a school needs to be a big school (the town reads it: a big school has at least this many). A setting of the world, never a line of code; the town model holds the same number in its Reasoning table._ |
| Big School is on | Verdadero cuando una cadena vacía. | _The town's switch of the defined class Big school; carried to the town's Reasoning.BigSchoolIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Big School Student is on | Verdadero cuando una cadena vacía. | _The town's switch of the defined class At a big school; carried to the town's Reasoning.BigSchoolStudentIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Empty Building is on | Verdadero cuando una cadena vacía. | _The town's switch of the defined class Empty building; carried to the town's Reasoning.EmptyBuildingIsOn as BigSchoolMinSize is, so it is part of a version._ |
| Street Friends Play is on | Verdadero cuando una cadena vacía. | _Whether the street draws "Friends play at the park" (the StreetFeatures row friendsPlay names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Juggler is on | Verdadero cuando una cadena vacía. | _Whether the street draws "A juggler juggles" (the StreetFeatures row juggler names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Sibling Fights is on | Verdadero cuando una cadena vacía. | _Whether the street draws "Siblings fight at night" (the StreetFeatures row siblingFights names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Favorite Color is on | Verdadero cuando una cadena vacía. | _Whether the street draws "A favorite color rings a picture" (the StreetFeatures row favoriteColor names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Address is on | Verdadero cuando una cadena vacía. | _Whether the street draws "A physical address is a house plate" (the StreetFeatures row address names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Student Cap is on | Verdadero cuando una cadena vacía. | _Whether the street draws "A student wears a graduation cap" (the StreetFeatures row studentCap names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Go to School is on | Verdadero cuando una cadena vacía. | _Whether the street draws "Children go to school" (the StreetFeatures row goToSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Big School is on | Verdadero cuando una cadena vacía. | _Whether the street draws "A big school is drawn big, with the BIG sign" (the StreetFeatures row bigSchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street School Bus is on | Verdadero cuando una cadena vacía. | _Whether the street draws "The big school's bus" (the StreetFeatures row schoolBus names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Empty School is on | Verdadero cuando una cadena vacía. | _Whether the street draws "The EMPTY sign" (the StreetFeatures row emptySchool names this field as its SwitchField). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version and a change to it is an unsaved change. No rule reads it: the fact stays in the town whatever it says._ |
| Street Speed | Un atributo definido. | _How fast the street's day goes by: 1, 2, 4 or 10 times its own pace (a press of the street's clock). A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Street Note is Closed | Verdadero cuando una cadena vacía. | _Whether the street's yellow note (the stop's own words) is closed to its question mark. A stored value of the one world row, carried to and from the town's Reasoning row field of the same name, so it is part of a version._ |
| Name | Igual a label. | _Order 1. Display name of the graph._ |
| Count of Stated Facts | El total de in effect unit entre los statements relacionados con el graph. | _Order 5. Facts that are switched on and in effect._ |
| Count of Conclusions | El total de conclusion unit entre los statements relacionados con el graph. | _Order 18. Facts that hold only because an enabled rule concluded them._ |
| Count of Violations | El total de violation unit entre los disjoint checks relacionados con el graph. | _Order 18. Disjointness checks that found both links between the same pair._ |
| Is Consistent | Verdadero cuando el count of violations es 0. | _Order 19. True when no enabled disjointness rule is violated._ |
| Count of Pending Conclusions | El total de pending unit entre los statements relacionados con el graph. | _Order 20. Facts the rules that are on conclude and three rounds did not reach._ |
| Is Complete | Verdadero cuando el count of pending conclusions es 0. | _Order 21. True when nothing is left to conclude: no rule that is on has premises that hold and a conclusion that does not. The facts that hold are then exactly what the stated facts and those rules entail._ |
| Conclusions Message | Determinado por prioridad: el no conclusions text si el count of conclusions es 0; en todos los demás casos, una cadena vacía. | _Order 19. The empty-state message for the conclusions panel, blank when there are conclusions._ |
| Count of Facts to Add | El total de listed off unit entre los statements relacionados con el graph. | _Order 5. Listed facts that are not in effect; the Add next fact button is enabled while this is above zero._ |
| Has Facts to Add | Verdadero cuando el count of facts to add es mayor que 0. | _Order 6. True while some listed fact can still be added._ |
| Next Fact Sort Order | El menor valor de sort order entre los statements del graph que son listed off unit. | _Order 5. List position of the first listed fact that is not in effect._ |
| Max Activation Seq | El mayor valor de activation seq entre los statements relacionados con el graph. | _Order 1. Highest activation number used so far._ |
| Next Activation Seq | Calculado como el max activation seq más 1. | _Order 2. The activation number the next switched-on fact takes._ |
| Max Listed Sort Order | El mayor valor de sort order entre los statements del graph que son listed unit. | _Order 2. Highest list position among listed facts._ |
| Next Listed Sort Order | Calculado como el max listed sort order más 1. | _Order 3. The list position a newly added fact takes._ |
| Max Sort Order | El mayor valor de sort order entre los statements relacionados con el graph. | _Order 1. Highest sort order of any fact, listed or candidate._ |
| Next Candidate Sort Order | Calculado como el max sort order más 1. | _Order 2. The sort order a new candidate fact, or a fact removed from the list, takes._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Town ID | Town Description | Town Source | Literal Quote | Literal Type Marker | Built in Source Text | User Source Text | No Conclusions Text | Rounds | Big School Min Size | Big School is on | Big School Student is on | Empty Building is on | Street Friends Play is on | Street Juggler is on | Street Sibling Fights is on | Street Favorite Color is on | Street Address is on | Street Student Cap is on | Street Go to School is on | Street Big School is on | Street School Bus is on | Street Empty School is on | Street Speed | Street Note is Closed | Name ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Pending Conclusions ƒ | Is Complete ƒ | Conclusions Message ƒ | Count of Facts to Add ƒ | Has Facts to Add ƒ | Next Fact Sort Order ƒ | Max Activation Seq ƒ | Next Activation Seq ƒ | Max Listed Sort Order ƒ | Next Listed Sort Order ƒ | Max Sort Order ƒ | Next Candidate Sort Order ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Musician Town | bremen-musician-town | Four friends in third grade at Bremen Elementary, nicknamed for the donkey, the dog, the cat and the rooster of the old tale, with a family of three generations, their teacher and the bandstand on the square. | After "The Town Musicians of Bremen" (Brothers Grimm, 1819), which is in the public domain. Only the four nicknames come from the tale; every person and place is invented for this project. | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | These facts and selected rules add no further conclusions. Try another fact or rule. | 3 | 3 | true | true | true | true | true | true | true | true | true | true | true | true | true | 2 | true | Bremen Musician Town | 34 | 28 | 0 | true | 0 | true | — | 10 | true | 35 | 44 | 45 | 44 | 45 | 808 | 809 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Rule** | The rule switches: the five of her page, and the two this rebuild added (IsAddition). | — |
| Label | Un atributo definido. | _The rule's name on the page._ |
| Explanation | Un atributo definido. | _The rule's one-line explanation on the page._ |
| Is Enabled | Verdadero cuando una cadena vacía. | _The rule's checkbox._ |
| Sort Order | Un atributo definido. | _Position in the rule list._ |
| Is Addition | Verdadero cuando una cadena vacía. | _TRUE for a rule this rebuild added. Her page has the five where it is FALSE, and shows no other._ |
| Glyph | Un atributo definido. | _The rule's mark in the town's panel and on the links it acts on (⇄ for Inverse)._ |
| Pick Group | Un atributo definido. | _The group of the town's panel the rule is ticked in (PickGroups)._ |
| Axiom Column | Un atributo definido. | _Which axiom of a property or class the rule acts on, as the platform's Schema rows name it (ERBTables and ERBFields of the town's tables: InverseLabel, IsSymmetric, ChainOf...; several are comma-separated). The panel reads from it which links a rule touches._ |
| Is Required | Verdadero cuando una cadena vacía. | _TRUE when a link this rule gives its other end to cannot exist without it (is child of needs Inverse, a friend link needs Symmetric): ticking the link switches the rule on. FALSE for a rule that only adds conclusions._ |
| Name | Igual a label. | _Order 1. The rule's name._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Explanation | Is Enabled | Sort Order | Is Addition | Glyph | Pick Group | Axiom Column | Is Required | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Inverse | A parent link also gives a child link between the same two people. | true | 1 | false | ⇄ | family | InverseLabel | true | Inverse |
| Symmetric | A friend link or a spouse link is true for both people. | true | 2 | false | ↔ | friends | IsSymmetric | true | Symmetric |
| Property chain | A parent of a parent is a grandparent. | true | 4 | false | ∘ | family | ChainOf | false | Property chain |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Firing Kind** | The ways a rule can apply. Domain and range belong to one rule but are worded apart; 'disjoint' names the rule the disjointness checks answer to; 'subproperty' and 'transitive' are the two kinds this rebuild added. | — |
| Rule | Un atributo definido. | _The rule switch this kind belongs to._ |
| Wording | Un atributo definido. | _How a conclusion card names the rule, as in 'Worked out by the inverse rule'._ |
| Sort Order | Un atributo definido. | _Order in which the page's reasoner tries the kinds for one fact._ |
| Name | Igual a wording. | _Order 1. The kind's wording._ |
| Rule Enabled | Verdadero cuando el rule vinculado es enabled. | _Order 1. Whether the owning rule is switched on._ |

<details open>
<summary>Datos de ejemplo</summary>

| Wording | Sort Order | Name ƒ | Rule Enabled ƒ |
|---|---|---|---|
| inverse rule | 1 | inverse rule | true |
| symmetric rule | 2 | symmetric rule | true |
| property chain rule | 3 | property chain rule | true |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Thing** | Every individual and class the page can draw. | — |
| Label | Un atributo definido. | _The name the page shows._ |
| Kind | Un atributo definido. | _'individual' or 'class'._ |
| Sort Order | Un atributo definido. | _Position in the cast._ |
| Portrait | Un atributo definido. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Un atributo definido. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Is Carried | Verdadero cuando una cadena vacía. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Badge | Un atributo definido. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Portrait Name | El display name del portrait vinculado del thing. | _Order 1. The name the portrait goes by._ |
| Portrait Page | Tomado del portrait vinculado. | _Order 1. Where the portrait comes from._ |
| Portrait Image | Tomado del portrait vinculado. | _Order 1. The picture itself._ |
| Name | Igual a label. | _Order 1. The thing's name._ |
| Node Key | Igual a thing ID. | _Order 1. The key the graph draws this thing under._ |
| Count of Children | El total de parent unit entre los statements relacionados con el thing. | _Order 17. People this thing is a parent of, stated or concluded._ |
| Count of Grandchildren | El total de grandparent unit entre los statements relacionados con el thing. | _Order 17. People this thing is a grandparent of._ |
| Count of Descendants | El total de ancestor unit entre los statements relacionados con el thing. | _Order 17. People this thing is an ancestor of._ |
| Count As Place | El total de place unit entre los statements relacionados con el thing. | _Order 17. Holding attends facts whose object is this thing._ |
| Count As Subject | El total de holds unit entre los statements relacionados con el thing. | _Order 17. Holding facts about this thing._ |
| Count As Object | El total de holds unit entre los statements relacionados con el thing. | _Order 17. Holding facts that point at this thing._ |
| Is in Graph | Verdadero cuando se cumple al menos una de las siguientes: el count as subject es mayor que 0 o el count as object es mayor que 0. | _Order 18. True when the graph draws this thing._ |
| Node Kind | Determinado por prioridad: una cadena vacía si el kind está vacío; «class» si el kind es «class»; «place» si el count as place es mayor que 0; en todos los demás casos, «person». | _Order 18. How the graph draws the thing: a class, a place someone attends, or a person._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Kind | Sort Order | Sub Class of | Is Carried | Badge | Portrait Name ƒ | Portrait Page ƒ | Portrait Image ƒ | Name ƒ | Node Key ƒ | Count of Children ƒ | Count of Grandchildren ƒ | Count of Descendants ƒ | Count As Place ƒ | Count As Subject ƒ | Count As Object ƒ | Is in Graph ƒ | Node Kind ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto | individual | 1 | — | false | — | Otto Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Belder%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bbald%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f2c7a5%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%236b7a5a%26quot%3B%2C%26quot%3Bglasses%26quot%3B%3Atrue%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23f6e7db%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%236b7a5a%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Cpath%20d%3D%22M15.5%2029%20Q12.5%2021%2018.5%2019%20L18.5%2031%20Z%20M48.5%2029%20Q51.5%2021%2045.5%2019%20L45.5%2031%20Z%22%20fill%3D%22%23c9c9cf%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M21%2024.5%20h8%20M35%2024.5%20h8%22%20stroke%3D%22%23c9c9cf%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M22%2034.5%20q2%201.4%204%200%20M38%2034.5%20q2%201.4%204%200%22%20stroke%3D%22%2300000033%22%20stroke-width%3D%221%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%232b2b33%22%20stroke-width%3D%221.3%22%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%224.6%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%224.6%22%2F%3E%3Cpath%20d%3D%22M30.1%2030%20h3.8%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E | Otto | Otto | 1 | 1 | 2 | 0 | 6 | 1 | true | person |
| Martin | individual | 2 | — | false | — | Martin Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Badult%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bshort%26quot%3B%2C%26quot%3BhairColor%26quot%3B%3A%26quot%3B%235a3a22%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f2c7a5%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%233b6fb6%26quot%3B%2C%26quot%3Bbeard%26quot%3B%3Atrue%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23e2f1df%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%233b6fb6%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Cpath%20d%3D%22M15.5%2026%20Q15.5%209.5%2032%2010.5%20Q48.5%209.5%2048.5%2026%20Q44.5%2018.5%2032%2018.5%20Q19.5%2018.5%2015.5%2026%20Z%22%20fill%3D%22%235a3a22%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M18.5%2033%20Q32%2054.5%2045.5%2033%20Q32%2043%2018.5%2033%20Z%22%20fill%3D%22%235a3a22%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E | Martin | Martin | 1 | 0 | 1 | 0 | 6 | 4 | true | person |
| Clara | individual | 3 | — | false | — | Clara Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Badult%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bbun%26quot%3B%2C%26quot%3BhairColor%26quot%3B%3A%26quot%3B%238a5a2b%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f6d3b3%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%23b65b8a%26quot%3B%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23e2f1df%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2210.5%22%20r%3D%226%22%20fill%3D%22%238a5a2b%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%23b65b8a%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Cpath%20d%3D%22M15.5%2026%20Q15.5%209.5%2032%2010.5%20Q48.5%209.5%2048.5%2026%20Q44.5%2018.5%2032%2018.5%20Q19.5%2018.5%2015.5%2026%20Z%22%20fill%3D%22%238a5a2b%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E | Clara | Clara | 0 | 0 | 0 | 0 | 3 | 1 | true | person |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | Un atributo definido. | _The name the portrait goes by._ |
| Page | Un atributo definido. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | Un atributo definido. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | Un atributo definido. | _Position in the credits._ |
| Name | Igual a display name. | _Order 1. The portrait's name._ |

<details open>
<summary>Datos de ejemplo</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Otto Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Belder%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bbald%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f2c7a5%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%236b7a5a%26quot%3B%2C%26quot%3Bglasses%26quot%3B%3Atrue%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23f6e7db%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%236b7a5a%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Cpath%20d%3D%22M15.5%2029%20Q12.5%2021%2018.5%2019%20L18.5%2031%20Z%20M48.5%2029%20Q51.5%2021%2045.5%2019%20L45.5%2031%20Z%22%20fill%3D%22%23c9c9cf%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M21%2024.5%20h8%20M35%2024.5%20h8%22%20stroke%3D%22%23c9c9cf%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M22%2034.5%20q2%201.4%204%200%20M38%2034.5%20q2%201.4%204%200%22%20stroke%3D%22%2300000033%22%20stroke-width%3D%221%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%232b2b33%22%20stroke-width%3D%221.3%22%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%224.6%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%224.6%22%2F%3E%3Cpath%20d%3D%22M30.1%2030%20h3.8%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E | 1 | Otto Miller |
| Martin Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Badult%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bshort%26quot%3B%2C%26quot%3BhairColor%26quot%3B%3A%26quot%3B%235a3a22%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f2c7a5%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%233b6fb6%26quot%3B%2C%26quot%3Bbeard%26quot%3B%3Atrue%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23e2f1df%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%233b6fb6%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Cpath%20d%3D%22M15.5%2026%20Q15.5%209.5%2032%2010.5%20Q48.5%209.5%2048.5%2026%20Q44.5%2018.5%2032%2018.5%20Q19.5%2018.5%2015.5%2026%20Z%22%20fill%3D%22%235a3a22%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M18.5%2033%20Q32%2054.5%2045.5%2033%20Q32%2043%2018.5%2033%20Z%22%20fill%3D%22%235a3a22%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E | 2 | Martin Miller |
| Clara Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Badult%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bbun%26quot%3B%2C%26quot%3BhairColor%26quot%3B%3A%26quot%3B%238a5a2b%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f6d3b3%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%23b65b8a%26quot%3B%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23e2f1df%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2210.5%22%20r%3D%226%22%20fill%3D%22%238a5a2b%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%23b65b8a%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Cpath%20d%3D%22M15.5%2026%20Q15.5%209.5%2032%2010.5%20Q48.5%209.5%2048.5%2026%20Q44.5%2018.5%2032%2018.5%20Q19.5%2018.5%2015.5%2026%20Z%22%20fill%3D%22%238a5a2b%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E | 3 | Clara Miller |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Portrait Aliase** | The names a portrait answers to. A new thing whose name matches an alias gets that portrait. | — |
| Portrait | Un atributo definido. | _The portrait this name selects._ |
| Name | Igual a portrait alias ID. | _Order 1. The alias._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ |
|---|
| otto |
| otto miller |
| martin |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Property** | The properties, with what the symmetric, transitive, domain and range rules read. Axioms that relate one property to another (inverse, subproperty, chain, disjoint) are rows of PropertyAxioms. Ten are her page's; isAncestorOf was added by this rebuild. | — |
| Label | Un atributo definido. | _The property's wording on the page._ |
| Property Kind | Un atributo definido. | _'object' links two things, 'datatype' links a thing to a value, 'type' states class membership._ |
| Datatype | Un atributo definido. | _The value's XML Schema datatype for a datatype property; blank otherwise._ |
| Is User Addable | Verdadero cuando una cadena vacía. | _Offered in the page's Add fact form._ |
| Has One Current Value | Verdadero cuando una cadena vacía. | _The page keeps one current value per person: switching a value on replaces the earlier one._ |
| Is Symmetric | Verdadero cuando una cadena vacía. | _The symmetric rule makes this link true in both directions._ |
| Is Transitive | Verdadero cuando una cadena vacía. | _The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Verdadero cuando una cadena vacía. | _The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | Verdadero cuando una cadena vacía. | _A kind of fact a town brought with it that the platform does not model: no rule, no table of the town model and no drawing of the street is about it. It arrives out of the town's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the town when the town is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | Un atributo definido. | _The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Un atributo definido. | _How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Un atributo definido. | _For the town's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Domain Class | Un atributo definido. | _The class the domain rule gives this property's subject._ |
| Range Class | Un atributo definido. | _The class the range rule gives this property's object._ |
| Sort Order | Un atributo definido. | _Position in the Add fact form's property list._ |
| Value Node Label | Un atributo definido. | _The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Un atributo definido. | _How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Un atributo definido. | _How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Un atributo definido. | _The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Un atributo definido. | _Position of this property in the current-record summary._ |
| Name | Igual a label. | _Order 1. The property's wording._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Property Kind | Datatype | Is User Addable | Has One Current Value | Is Symmetric | Is Transitive | Is Out of Ontology | Is Carried | Pick Group | Inverse Wording | Lineage | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| is parent of | object | — | true | false | false | false | false | false | family | — | above | 1 | — | — | — | — | — | is parent of |
| is child of | object | — | true | false | false | false | false | false | family | — | below | 2 | — | — | — | — | — | is child of |
| is spouse of | object | — | true | false | true | false | false | false | family | — | — | 3 | — | — | — | — | — | is spouse of |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Property Axiom** | Axioms that relate one property to others, as OWL states them: an inverse (owl:inverseOf), a subproperty (rdfs:subPropertyOf), a two-link chain (owl:propertyChainAxiom) or a disjoint pair (owl:propertyDisjointWith). Property is the axiom's subject, as OWL writes it. The candidate generator reads these rows. | — |
| Kind | Un atributo definido. | _inverse, subproperty, chain or disjoint._ |
| Property | Un atributo definido. | _The property the axiom is about: the one inverted, the narrower one of a subproperty, the one a chain derives, or the first of a disjoint pair._ |
| First | Un atributo definido. | _The inverse property, the broader property a subproperty implies, the chain's first link, or the other property of a disjoint pair._ |
| Second | Un atributo definido. | _The chain's second link._ |
| Is Carried | Verdadero cuando una cadena vacía. | _TRUE for an axiom the town wrote itself (through the conversation, a page or its town file): it is written into the town's file. Blank for the platform's own axioms._ |
| Name | Igual a property axiom ID. | _Order 1. The axiom's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Is Carried | Name ƒ |
|---|---|
| — | inverse:isParentOf |
| — | disjoint:isParentOf~isSpouseOf |
| — | inverse:isChildOf |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Class Definition** | Classes that are defined, never stated: who is one follows from other facts (a big school is a school with at least so many students who attend it). A row has what OWL's owl:equivalentClass has, the classes it is the intersection of and at most one restriction of one property (a value, some value of a class, a least number), and two things OWL cannot say: MinCountFrom names the setting that holds the number, and MaxCount with IsClosedWorld counts over the facts in hand (a school nobody attends). The platform writes each row as a formula of the town's tables (the build step towntables: ontology-to-rulebook with reasoning). A town may write a definition of its own or change one of these (IsCarried): the conversation and a page do it as a row, and the platform computes the town with it before it is kept. No page and no engine holds a definition anywhere else. | — |
| Label | Un atributo definido. | _The class in words._ |
| Meaning | Un atributo definido. | _What makes somebody or something one, in a sentence._ |
| Intersection of | Un atributo definido. | _The classes a member must be of, comma-separated; with the restriction below, if the row has one._ |
| On Property | Un atributo definido. | _The property the restriction is about._ |
| On Inverse | Verdadero cuando una cadena vacía. | _TRUE when the property is read backwards: the facts that link TO the member (who attends it), not the member's own._ |
| Has Value | Un atributo definido. | _The restriction is a value: the member has this individual, or this literal, as the property's value._ |
| Some Values From | Un atributo definido. | _The restriction is some value of a class: the member has the property to at least one member of this class (which may be a defined class)._ |
| Min Count | Un atributo definido. | _The restriction is a least number: the member has the property to at least this many._ |
| Min Count From | Un atributo definido. | _The least number as a setting: Table.Field, the field of a one-row table that holds it (Graphs.BigSchoolMinSize). The town's tables get a setting of the same name, so the number is a row and changing it changes no formula._ |
| On Class | Un atributo definido. | _With a least or a most number: only the property's values that are of this class are counted._ |
| Max Count | Un atributo definido. | _A most number, counted over the facts in hand (0: nobody). In an open world a low count concludes nothing, so a row that says this says IsClosedWorld too, and is never written as OWL._ |
| Is Closed World | Verdadero cuando una cadena vacía. | _TRUE when the definition counts over the facts in hand, as a database does: absence is taken to mean there is none._ |
| Switch Field | Un atributo definido. | _The field of the one Graphs row that says whether the pages show this class (BigSchoolIsOn). The class is computed from the facts whatever the switch says; only the pages read the switch. Blank: always shown._ |
| Badge | Un atributo definido. | _The marker somebody or something of this class wears on the graph and on the street (big, bus, empty); blank for none._ |
| Pick Group | Un atributo definido. | _The group of the town's panel this class is listed under (PickGroups); blank is listed under Other._ |
| Is Carried | Verdadero cuando una cadena vacía. | _TRUE for a definition the town wrote or changed itself (through the conversation, a page or its town file): it is the town's own, kept in its versions and written into its town file, and it wins over the platform's definition of the same name. Blank for the platform's own definitions, which every town is laid with as the build has them._ |
| Sort Order | Un atributo definido. | _The order the definitions are listed in._ |
| Name | Igual a class definition ID. | _Order 1. The definition's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Meaning | Intersection of | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Switch Field | Badge | Pick Group | Is Carried | Sort Order | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | A school that at least so many students attend; how many is the town's setting. | School | true | — | — | — | Graphs.BigSchoolMinSize | Student | — | — | BigSchoolIsOn | big | school | — | 1 | BigSchool |
| At a big school | Somebody who attends a big school. | — | — | — | BigSchool | — | — | — | — | — | BigSchoolStudentIsOn | bus | school | — | 2 | BigSchoolStudent |
| Empty building | A building nobody attends, as far as the town's facts say. A school is a building. | Building | true | — | — | — | — | — | 0 | true | EmptyBuildingIsOn | empty | school | — | 3 | EmptyBuilding |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Pick Group** | The groups of the town's panel: the stories its picks (links, rules, classes the town works out) are listed under. A property, a rule and a defined class each name their group (PickGroup). | — |
| Label | Un atributo definido. | _How the panel words the group._ |
| Description | Un atributo definido. | _What the group is about, in plain words: the hover over its heading._ |
| Sort Order | Un atributo definido. | _Position of the group in the panel._ |
| Name | Igual a label. | _Order 1. The group, as the panel words it._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Description | Sort Order | Name ƒ |
|---|---|---|---|
| Family | Who is whose: parents, children, spouses, and what follows down the generations. | 1 | Family |
| Friends and siblings | Links that hold both ways: who plays with whom, who fights whom. | 2 | Friends and siblings |
| School | Who attends where, what that makes somebody (a Student) and somewhere (a School), and what a school is that the town works out. | 3 | School |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Pick Link** | How the picks of the town's panel are connected where no axiom says it: a rule produces a class, a defined class counts a relationship, reads another class or a setting, or needs a rule. Ticking a pick switches on what it needs. | — |
| From Pick | Un atributo definido. | _A rule (rule:<RuleId>), a defined class (class:<ClassDefinitionId>), a property (its PropertyId) or a class name._ |
| Relation | Un atributo definido. | _produces (a rule makes a class), reads (a class reads another class or a setting), counts (a class counts the facts of a relationship), needs (it cannot work without the other)._ |
| To Pick | Un atributo definido. | _The other end, named the same way; a setting is setting:<the field of the Graphs row>._ |
| Is Required | Verdadero cuando una cadena vacía. | _TRUE when the first cannot work without the second: ticking the first switches the second on, and the second is locked while the first is ticked._ |
| Name | Igual a pick link ID. | _Order 1. The connection's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| From Pick | Relation | To Pick | Is Required | Name ƒ |
|---|---|---|---|---|
| rule:domain | produces | Student | false | rule:domain\|produces\|Student |
| rule:domain | produces | School | false | rule:domain\|produces\|School |
| class:EmptyBuilding | counts | attends | true | class:EmptyBuilding\|counts\|attends |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Statement** | Every fact the page can state or conclude about the cast. A listed fact appears in the page's fact list; the rest are candidates that only a rule can make hold. | — |
| Graph | Un atributo definido. | _The graph the fact belongs to._ |
| Subject | Un atributo definido. | _What the fact describes._ |
| Property | Un atributo definido. | _How the subject connects to the object._ |
| Object Thing | Un atributo definido. | _The related thing, for an object or type property._ |
| Object Value | Un atributo definido. | _The literal value, for a datatype property._ |
| Is Listed | Verdadero cuando una cadena vacía. | _Shown in the page's fact list._ |
| Is Built in | Verdadero cuando una cadena vacía. | _One of the page's teaching facts; the reader cannot remove it._ |
| Is Detail | Verdadero cuando una cadena vacía. | _One of Donny's detail facts that Show Donny's details switches on._ |
| Is Stated | Verdadero cuando una cadena vacía. | _The fact's checkbox._ |
| Activation Seq | Un atributo definido. | _When the fact was last switched on, as a running number; decides which value is current._ |
| Sort Order | Un atributo definido. | _Position in the fact list; candidates follow the listed facts._ |
| Subject Label | Tomado del subject vinculado. | _Order 1. The subject's name._ |
| Property Label | Tomado del property vinculado. | _Order 1. The property's wording._ |
| Object Label | Tomado del object thing vinculado. | _Order 1. The object's name, for an object or type property._ |
| Property Datatype | Tomado del property vinculado. | _Order 1. The value's datatype, for a datatype property._ |
| Property Has One Current Value | Verdadero cuando el property vinculado tiene un one current value. | _Order 1. Whether the property keeps one current value per person._ |
| Property is Out of Ontology | Verdadero cuando el property vinculado es out of ontology. | _Order 1. Whether the property has been taken out of this town's ontology (Properties.IsOutOfOntology)._ |
| Property Domain Class | Tomado del property vinculado. | _Order 1. The property's domain class._ |
| Property Range Class | Tomado del property vinculado. | _Order 1. The property's range class._ |
| Literal Quote | Tomado del graph vinculado. | _Order 1. The graph's literal quote mark._ |
| Literal Type Marker | Tomado del graph vinculado. | _Order 1. The graph's datatype marker._ |
| Built in Source Text | Tomado del graph vinculado. | _Order 1. The graph's source line for a teaching fact._ |
| User Source Text | Tomado del graph vinculado. | _Order 1. The graph's source line for a reader's fact._ |
| Next Fact Sort Order | Tomado del graph vinculado. | _Order 6. List position of the next fact to add._ |
| Is Literal | Verdadero cuando el object thing está vacío. | _Order 1. True when the object is a value rather than a thing._ |
| Object Text | Determinado por prioridad: el object value si el object thing está vacío; en todos los demás casos, el object label. | _Order 2. The object's name or the value._ |
| Name | Calculado como el subject label, seguido de un espacio, seguido de el property label, seguido de un espacio, seguido de el object text. | _Order 3. The fact in words._ |
| Words | Calculado como el subject label, seguido de un espacio, seguido de el property label, seguido de un espacio, seguido de el literal quote, seguido de el object value, seguido de el literal quote, seguido de el literal type marker, seguido de el property datatype si el object thing está vacío, en todos los demás casos el object label. ⚠︎ mecánica <!-- rulespeak:reword --> | _Order 2. The fact as a conclusion card quotes it, with a literal written in Turtle form._ |
| Source | Determinado por prioridad: el built in source text si el indicador «built in» está activado; en todos los demás casos, el user source text. | _Order 2. Where a listed fact came from._ |
| Subject Property Key | Calculado como el subject, seguido de «|», seguido de el property. | _Order 1. Groups the values one subject has for one property._ |
| Latest Sibling Activation Seq | El mayor valor de activation seq entre los statements relacionados con el statement. | _Order 2. The most recent activation among this subject's values for this property._ |
| Is in Effect When Stated | Verdadero cuando se cumple todo lo siguiente: el activation seq es mayor que 0 y se cumple al menos una de las siguientes: el indicador «property has one current value» no está activado o el activation seq es el latest sibling activation seq. | _Order 3. Switched on at some time, and switching it on again puts it in effect with the number it has: its property keeps every value, or it is the most recently switched on of this subject's values for this property. So a fact switched off and back on is the same statement as before (and the rulebook the same version)._ |
| Is in Effect | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «property is out of ontology» no está activado; y se cumple al menos una de las siguientes: el indicador «property has one current value» no está activado o el activation seq es el latest sibling activation seq. | _Order 3. Switched on, its property part of the town's ontology and, for a one-value property, the most recently switched-on value. Drawn as a solid line._ |
| Listed Unit | Determinado por prioridad: 1 si el indicador «listed» está activado; en todos los demás casos, 0. | _Order 1. 1 when the fact is in the fact list._ |
| In Effect Unit | Determinado por prioridad: 1 si el indicador «in effect» está activado; en todos los demás casos, 0. | _Order 4. 1 when the fact is in effect._ |
| Listed Off Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «listed» está activado y el indicador «in effect» no está activado; en todos los demás casos, 0. | _Order 4. 1 when the fact is listed but not in effect._ |
| Is Next to Add | Verdadero cuando se cumple todo lo siguiente: el listed off unit es 1 y el sort order es el next fact sort order. | _Order 7. The fact the Add next fact button switches on._ |
| Count of Firings in Round1 | El total de fired in round1 unit entre los firings relacionados con el statement. | _Order 6. Rule applications that conclude this fact by the first round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round1 | Verdadero cuando se cumple al menos una de las siguientes: el indicador «in effect» está activado o el count of firings in round1 es mayor que 0. | _Order 7. TRUE when the fact is in effect or a rule has concluded it by the end of the first round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round2 | El total de fired in round2 unit entre los firings relacionados con el statement. | _Order 10. Rule applications that conclude this fact by the second round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds After Round2 | Verdadero cuando se cumple al menos una de las siguientes: el indicador «in effect» está activado o el count of firings in round2 es mayor que 0. | _Order 11. TRUE when the fact is in effect or a rule has concluded it by the end of the second round. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Count of Firings in Round3 | El total de fired in round3 unit entre los firings relacionados con el statement. | _Order 14. Rule applications that conclude this fact by the third round: those whose premises hold after the round before. One that fires in a round fires in every later round._ |
| Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «in effect» está activado o el count of firings in round3 es mayor que 0. | _Order 15. TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, three times over, as her page's own reasoner loops (CountOfFiringsInRound1 to 3); Graphs.IsComplete says whether one more round would add anything. Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement does not say that its opposite is true)._ |
| Is Conclusion | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «in effect» no está activado. | _Order 16. TRUE when the fact holds only because a rule concluded it; drawn dashed. Blank otherwise: a stated fact is not a conclusion, and a fact nothing concludes is not known (never FALSE)._ |
| Holds Unit | Determinado por prioridad: 1 si el indicador «holds» está activado; en todos los demás casos, 0. | _Order 16. 1 when the fact holds._ |
| Conclusion Unit | Determinado por prioridad: 1 si el indicador «conclusion» está activado; en todos los demás casos, 0. | _Order 17. 1 when the fact is a conclusion._ |
| Concluded Round | Determinado por prioridad: 0 si el indicador «in effect» está activado; 1 si el indicador «holds after round1» está activado; 2 si el indicador «holds after round2» está activado; 3 si el indicador «holds» está activado; en todos los demás casos, 0. | _Order 16. The round in which a rule first concluded this fact; 0 for a fact that is in effect, or not known._ |
| Ancestor Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «holds» está activado y el property es «isAncestorOf»; en todos los demás casos, 0. | _Order 16. 1 for a holding ancestor link._ |
| Parent Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «holds» está activado y el property es «isParentOf»; en todos los demás casos, 0. | _Order 16. 1 for a holding parent link._ |
| Grandparent Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «holds» está activado y el property es «isGrandparentOf»; en todos los demás casos, 0. | _Order 16. 1 for a holding grandparent link._ |
| Place Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «holds» está activado y el property es «attends»; en todos los demás casos, 0. | _Order 16. 1 for a holding attends link._ |
| First Round One Order Key | El menor valor de round one order key entre los firings del statement que son round one single fired unit. | _Order 7. Order key of the first one-premise rule application that concludes this fact from a stated fact, in the first round._ |
| Snap Position | Determinado por prioridad: el sort order si el indicador «in effect» está activado; 100000 más el first round one order key si el first round one order key es mayor que 0; el concluded round por 1000000 más el sort order si el indicador «holds» está activado; en todos los demás casos, 0. | _Order 17. Where the page's reasoner meets this fact as a premise: a stated fact at its list position; a fact a one-premise rule concluded from a stated fact after every stated fact, in the order it was concluded (her page's order); any other conclusion after those, by its round._ |
| First Fired Order Key | El menor valor de order key entre los firings del statement que son fired unit. | _Order 20. Order key of the first rule application that concludes this fact, in the page reasoner's order._ |
| Subject Node Key | Igual a subject. | _Order 1. The graph node this fact starts from._ |
| Object Node Key | Determinado por prioridad: «literal|», seguido de el object value, seguido de «|», seguido de el property datatype si el object thing está vacío; en todos los demás casos, el object thing. | _Order 2. The graph node this fact points at: the thing, or one node per value and datatype._ |
| Object Thing Node Kind | Tomado del object thing vinculado. | _Order 19. How the graph draws the object thing._ |
| Object Node Kind | Determinado por prioridad: «value» si el object thing está vacío; en todos los demás casos, el object thing node kind. | _Order 20. How the graph draws the object: a value, a class, a place or a person._ |
| Object Value Node Label | Tomado del property vinculado. | _Order 1. The small label under a value node._ |
| Count of Violations As First | El total de violation unit entre los disjoint checks relacionados con el statement. | _Order 18. Violated disjointness checks naming this fact first._ |
| Count of Violations As Second | El total de violation unit entre los disjoint checks relacionados con el statement. | _Order 18. Violated disjointness checks naming this fact second._ |
| Is in Contradiction | Verdadero cuando se cumple al menos una de las siguientes: el count of violations as first es mayor que 0 o el count of violations as second es mayor que 0. | _Order 19. Part of a contradiction the disjoint rule found; drawn in the alarm colour._ |
| Count of Pending Firings | El total de pending unit entre los firings relacionados con el statement. | _Order 18. Rule applications whose premises hold while this fact does not: what a further round would conclude._ |
| Pending Unit | Determinado por prioridad: 1 si el count of pending firings es mayor que 0; en todos los demás casos, 0. | _Order 19. 1 when the rules that are on conclude this fact, and three rounds did not reach it._ |

<details open>
<summary>Datos de ejemplo</summary>

| Object Value | Is Listed | Is Built in | Is Detail | Is Stated | Activation Seq | Sort Order | Subject Label ƒ | Property Label ƒ | Object Label ƒ | Property Datatype ƒ | Property Has One Current Value ƒ | Property is Out of Ontology ƒ | Property Domain Class ƒ | Property Range Class ƒ | Literal Quote ƒ | Literal Type Marker ƒ | Built in Source Text ƒ | User Source Text ƒ | Next Fact Sort Order ƒ | Is Literal ƒ | Object Text ƒ | Name ƒ | Words ƒ | Source ƒ | Subject Property Key ƒ | Latest Sibling Activation Seq ƒ | Is in Effect When Stated ƒ | Is in Effect ƒ | Listed Unit ƒ | In Effect Unit ƒ | Listed Off Unit ƒ | Is Next to Add ƒ | Count of Firings in Round1 ƒ | Holds After Round1 ƒ | Count of Firings in Round2 ƒ | Holds After Round2 ƒ | Count of Firings in Round3 ƒ | Holds ƒ | Is Conclusion ƒ | Holds Unit ƒ | Conclusion Unit ƒ | Concluded Round ƒ | Ancestor Unit ƒ | Parent Unit ƒ | Grandparent Unit ƒ | Place Unit ƒ | First Round One Order Key ƒ | Snap Position ƒ | First Fired Order Key ƒ | Subject Node Key ƒ | Object Node Key ƒ | Object Thing Node Kind ƒ | Object Node Kind ƒ | Object Value Node Label ƒ | Count of Violations As First ƒ | Count of Violations As Second ƒ | Is in Contradiction ƒ | Count of Pending Firings ƒ | Pending Unit ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| — | true | true | false | true | 1 | 1 | Otto | is parent of | Martin | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 35 | false | Martin | Otto is parent of Martin | Otto is parent of Martin | Stated as a teaching example on this page. | Otto\|isParentOf | 1 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 1.0 | 2010001110000000.0 | Otto | Martin | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 2 | 2 | Martin | is parent of | Donny | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 35 | false | Donny | Martin is parent of Donny | Martin is parent of Donny | Stated as a teaching example on this page. | Martin\|isParentOf | 2 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 0.0 | 2.0 | 2010002110000000.0 | Martin | Donny | person | person | — | 0 | 0 | false | 0 | 0 |
| — | true | true | false | true | 3 | 3 | Martin | is spouse of | Clara | — | false | false | — | — | " | ^^ | Stated as a teaching example on this page. | Stated by you on this page. | 35 | false | Clara | Martin is spouse of Clara | Martin is spouse of Clara | Stated as a teaching example on this page. | Martin\|isSpouseOf | 3 | true | true | 1 | 1 | 0 | false | 0 | true | 1 | true | 1 | true | — | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0.0 | 3.0 | 2010003220000000.0 | Martin | Clara | person | person | — | 0 | 0 | false | 0 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Firing** | Every way a rule could conclude a candidate fact from the facts that hold: one row per rule application, with the round it fires in. | — |
| Kind | Un atributo definido. | _How the rule applies._ |
| Rule | Un atributo definido. | _The rule switch._ |
| Target | Un atributo definido. | _The fact this application concludes._ |
| First | Un atributo definido. | _The premise._ |
| Second | Un atributo definido. | _The second premise, for the property chain._ |
| Rule Enabled | Verdadero cuando el rule vinculado es enabled. | _Order 1. Whether the rule is switched on._ |
| Kind Wording | Tomado del kind vinculado. | _Order 1. How the card names the rule._ |
| Kind Sort Order | Tomado del kind vinculado. | _Order 1. The kind's place in the reasoner's order._ |
| Target Subject Label | Tomado del target vinculado. | _Order 2. The concluded fact's subject._ |
| Target Property Label | Tomado del target vinculado. | _Order 2. The concluded fact's property._ |
| Target Object Text | Tomado del target vinculado. | _Order 3. The concluded fact's object._ |
| Target is Conclusion | Verdadero cuando el target vinculado es un conclusion. | _Order 17. Whether the concluded fact is new._ |
| Target Subject Node Key | Tomado del target vinculado. | _Order 2. The concluded fact's subject node._ |
| Target Object Node Key | Tomado del target vinculado. | _Order 3. The concluded fact's object node._ |
| Target First Fired Order Key | Tomado del target vinculado. | _Order 21. The order key of the concluded fact's first application._ |
| First Words | Tomado del first vinculado. | _Order 3. The premise as the card quotes it._ |
| Second Words | Tomado del second vinculado. | _Order 3. The second premise as the card quotes it._ |
| First is in Effect | Verdadero cuando el first vinculado es in effect. | _Order 4. Whether the premise is in effect._ |
| First Property | Tomado del first vinculado. | _Order 1. The premise's property key, as the card's axiom names it._ |
| First Property Domain Class | Tomado del first vinculado. | _Order 2. The premise property's domain class._ |
| First Property Range Class | Tomado del first vinculado. | _Order 2. The premise property's range class._ |
| First Sort Order | Tomado del first vinculado. | _Order 1. The premise's list position._ |
| Second is in Effect | Verdadero cuando el second vinculado es in effect. | _Order 4. Whether the second premise is in effect._ |
| First Holds After Round1 | Verdadero cuando el first vinculado es holds after round1. | _Order 8. Whether the premise holds after the first round._ |
| Second Holds After Round1 | Verdadero cuando el second vinculado es holds after round1. | _Order 8. Whether the second premise holds after the first round._ |
| First Holds After Round2 | Verdadero cuando el first vinculado es holds after round2. | _Order 12. Whether the premise holds after the second round._ |
| Second Holds After Round2 | Verdadero cuando el second vinculado es holds after round2. | _Order 12. Whether the second premise holds after the second round._ |
| First Holds | Verdadero cuando el first vinculado es holds. | _Order 16. Whether the premise holds._ |
| Second Holds | Verdadero cuando el second vinculado es holds. | _Order 16. Whether the second premise holds._ |
| Target Holds | Verdadero cuando el target vinculado es holds. | _Order 16. Whether the concluded fact holds._ |
| Target Property | Tomado del target vinculado. | _Order 1. The concluded fact's property key, as the card's axiom names it._ |
| Target Property is Out of Ontology | Verdadero cuando el target vinculado es out of ontology. | _Order 2. Whether the concluded fact's property is taken out of the town's ontology._ |
| Applies | Verdadero cuando se cumple todo lo siguiente: el indicador «rule enabled» está activado y el indicador «target property is out of ontology» no está activado. | _Order 3. The rule is on and what it concludes is a property of the ontology: a property taken out of it concludes nothing, as it states nothing (2026-12-15, so grandparent and ancestor, which nobody states, can be switched off)._ |
| First Snap Position | Tomado del first vinculado. | _Order 18. Where the reasoner meets the premise._ |
| Second Snap Position | Tomado del second vinculado. | _Order 18. Where the reasoner meets the second premise._ |
| Fired in Round1 Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «applies» está activado; el indicador «first is in effect» está activado; y se cumple al menos una de las siguientes: el second está vacío o el indicador «second is in effect» está activado; en todos los demás casos, 0. | _Order 5. 1 when the rule is on and this application's premises are among facts that are in effect: it fires in the first round._ |
| Fired in Round2 Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «applies» está activado; el indicador «first holds after round1» está activado; y se cumple al menos una de las siguientes: el second está vacío o el indicador «second holds after round1» está activado; en todos los demás casos, 0. | _Order 9. 1 when the rule is on and this application's premises are among what holds after the first round: it fires in the second round._ |
| Fired in Round3 Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «applies» está activado; el indicador «first holds after round2» está activado; y se cumple al menos una de las siguientes: el second está vacío o el indicador «second holds after round2» está activado; en todos los demás casos, 0. | _Order 13. 1 when the rule is on and this application's premises are among what holds after the second round: it fires in the third round._ |
| Round One Single Fired Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el fired in round1 unit es 1 y el second está vacío; en todos los demás casos, 0. | _Order 6. 1 when this is a one-premise application that fires from a stated fact, in the first round._ |
| Round One Order Key | Calculado como el first sort order por 10 más el kind sort order. | _Order 2. For a one-premise application: its place in the reasoner's first round._ |
| Pending Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «applies» está activado; el indicador «first holds» está activado; se cumple al menos una de las siguientes: el second está vacío o el indicador «second holds» está activado; y el indicador «target holds» no está activado; en todos los demás casos, 0. | _Order 17. 1 when the rule is on and the premises hold, and the conclusion does not: three rounds were not enough to reach it._ |
| Fired Unit | Igual a fired in round3 unit. | _Order 14. 1 when this application fires in one of the three rounds._ |
| Round | Determinado por prioridad: 1 si el fired in round1 unit es 1; 2 si el fired in round2 unit es 1; 3 si el fired in round3 unit es 1; en todos los demás casos, 0. | _Order 14. The round in which this application first fires: 1 when every premise is a stated fact, 2 when a premise was concluded in the first round, and so on; 0 when it does not fire._ |
| Order Key | Calculado como el round por 1000000000000000 más el first snap position por 100000000 más el kind sort order por 10000000 más 0 si el second está vacío, en todos los demás casos el second snap position. | _Order 19. The page reasoner's order: by round, then premise, then rule kind, then second premise._ |
| Is Chosen | Verdadero cuando se cumple todo lo siguiente: el fired unit es 1; el indicador «target is conclusion» está activado; y el order key es el target first fired order key. | _Order 22. The application the conclusions panel shows for its fact: the first one in the reasoner's order._ |
| Card Text | Determinado por prioridad: «Worked out by the », seguido de el kind wording, seguido de « from “», seguido de el first words, seguido de «”», seguido de « and “», seguido de el second words, seguido de «”» si se cumple al menos una de las siguientes: el kind es «chain» o el kind es «transitive», en todos los demás casos « and “», seguido de el first property, seguido de « has domain », seguido de el first property domain class, seguido de «”» si el kind es «domain», en todos los demás casos « and “», seguido de el first property, seguido de « has range », seguido de el first property range class, seguido de «”» si el kind es «range», en todos los demás casos « and “», seguido de el first property, seguido de « is a subproperty of », seguido de el target property, seguido de «”», seguido de un punto si el indicador «chosen» está activado; en todos los demás casos, una cadena vacía. ⚠︎ mecánica <!-- rulespeak:reword --> | _Order 23. The conclusion card's provenance line, in the page's wording._ |
| Name | Igual a firing ID. | _Order 1. The application's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Rule Enabled ƒ | Kind Wording ƒ | Kind Sort Order ƒ | Target Subject Label ƒ | Target Property Label ƒ | Target Object Text ƒ | Target is Conclusion ƒ | Target Subject Node Key ƒ | Target Object Node Key ƒ | Target First Fired Order Key ƒ | First Words ƒ | Second Words ƒ | First is in Effect ƒ | First Property ƒ | First Property Domain Class ƒ | First Property Range Class ƒ | First Sort Order ƒ | Second is in Effect ƒ | First Holds After Round1 ƒ | Second Holds After Round1 ƒ | First Holds After Round2 ƒ | Second Holds After Round2 ƒ | First Holds ƒ | Second Holds ƒ | Target Holds ƒ | Target Property ƒ | Target Property is Out of Ontology ƒ | Applies ƒ | First Snap Position ƒ | Second Snap Position ƒ | Fired in Round1 Unit ƒ | Fired in Round2 Unit ƒ | Fired in Round3 Unit ƒ | Round One Single Fired Unit ƒ | Round One Order Key ƒ | Pending Unit ƒ | Fired Unit ƒ | Round ƒ | Order Key ƒ | Is Chosen ƒ | Card Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | inverse rule | 1 | Martin | is child of | Otto | true | Martin | Otto | 1000000110000000.0 | Otto is parent of Martin | — | true | isParentOf | — | — | 1 | — | true | — | true | — | true | — | true | isChildOf | false | true | 1.0 | — | 1 | 1 | 1 | 1 | 11.0 | 0 | 1 | 1 | 1000000110000000.0 | true | Worked out by the inverse rule from “Otto is parent of Martin”. | inverse:Otto\|isParentOf\|Martin>Martin\|isChildOf\|Otto |
| true | subproperty rule | 7 | Otto | is ancestor of | Martin | true | Otto | Martin | 1000000170000000.0 | Otto is parent of Martin | — | true | isParentOf | — | — | 1 | — | true | — | true | — | true | — | true | isAncestorOf | false | true | 1.0 | — | 1 | 1 | 1 | 1 | 17.0 | 0 | 1 | 1 | 1000000170000000.0 | true | Worked out by the subproperty rule from “Otto is parent of Martin” and “isParentOf is a subproperty of isAncestorOf”. | subproperty:Otto\|isParentOf\|Martin>Otto\|isAncestorOf\|Martin |
| true | inverse rule | 1 | Clara | is child of | Otto | — | Clara | Otto | 0.0 | Otto is parent of Clara | — | false | isParentOf | — | — | 45 | — | — | — | — | — | — | — | — | isChildOf | false | true | 0.0 | — | 0 | 0 | 0 | 0 | 451.0 | 0 | 0 | 0 | 10000000.0 | false | — | inverse:Otto\|isParentOf\|Clara>Clara\|isChildOf\|Otto |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Disjoint Check** | Every pair the disjointness rule watches: the same two people linked by two disjoint properties. | — |
| Graph | Un atributo definido. | _The graph._ |
| Rule | Un atributo definido. | _The rule switch._ |
| First | Un atributo definido. | _The first link._ |
| Second | Un atributo definido. | _The disjoint link between the same pair, in the same direction._ |
| Rule Enabled | Verdadero cuando el rule vinculado es enabled. | _Order 1. Whether the disjointness rule is on._ |
| First Holds | Verdadero cuando el first vinculado es holds. | _Order 16. Whether the first link holds._ |
| Second Holds | Verdadero cuando el second vinculado es holds. | _Order 16. Whether the second link holds._ |
| Subject Label | Tomado del first vinculado. | _Order 2. The person recorded with both links._ |
| Object Label | Tomado del first vinculado. | _Order 2. The other person._ |
| Violation Unit | Determinado por prioridad: 1 si se cumple todo lo siguiente: el indicador «rule enabled» está activado; el indicador «first holds» está activado; y el indicador «second holds» está activado; en todos los demás casos, 0. | _Order 17. 1 when both links hold._ |
| Alarm Text | Determinado por prioridad: «Contradiction found. », seguido de el subject label, seguido de « is recorded as both parent and spouse of », seguido de el object label, seguido de «. Check those facts and the selected disjoint rule.» si el violation unit es 1; en todos los demás casos, una cadena vacía. | _Order 18. The page's contradiction alert, blank when there is none._ |
| Name | Igual a disjoint check ID. | _Order 1. The check's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Rule Enabled ƒ | First Holds ƒ | Second Holds ƒ | Subject Label ƒ | Object Label ƒ | Violation Unit ƒ | Alarm Text ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|
| true | true | — | Otto | Martin | 0 | — | Otto\|isParentOf\|Martin~isSpouseOf |
| true | — | — | Otto | Clara | 0 | — | Otto\|isParentOf\|Clara~isSpouseOf |
| true | — | — | Otto | Donny | 0 | — | Otto\|isParentOf\|Donny~isSpouseOf |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Vocabulary** | The vocabularies outside this ontology that its terms are written in or linked to. This rebuild added the table; her page links to none. | — |
| Label | Un atributo definido. | _The vocabulary's name._ |
| Namespace | Un atributo definido. | _The IRI every term of the vocabulary starts with._ |
| Homepage | Un atributo definido. | _Where the vocabulary is described._ |
| Sort Order | Un atributo definido. | _Position in the list._ |
| Name | Igual a label. | _Order 1. The vocabulary's name._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Namespace | Homepage | Sort Order | Name ƒ |
|---|---|---|---|---|
| Schema.org | https://schema.org/ | https://schema.org/ | 2 | Schema.org |
| FOAF (Friend of a Friend) | http://xmlns.com/foaf/0.1/ | http://xmlns.com/foaf/spec/ | 3 | FOAF (Friend of a Friend) |
| RELATIONSHIP | http://purl.org/vocab/relationship/ | http://purl.org/vocab/relationship/ | 4 | RELATIONSHIP |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | How this ontology's terms relate to terms defined elsewhere. A term her own Turtle model defines is written with her IRI (Relation 'is'); every other term is written in this ontology's own namespace (__meta__ model_namespace) and may be linked to a wider vocabulary's term. This rebuild added the table. No rule here concludes a fact in an outside vocabulary: the links are for whoever reads the exported OWL. | — |
| Thing | Un atributo definido. | _The class or individual of this ontology the link is about; blank when it is about a property._ |
| Property | Un atributo definido. | _The property of this ontology the link is about; blank when it is about a thing._ |
| Relation | Un atributo definido. | _'is' when the term IS the outside term: it is written with that IRI and no other. Otherwise the predicate that links it to the outside term: rdfs:subClassOf, owl:equivalentClass, rdfs:subPropertyOf or owl:equivalentProperty._ |
| Vocabulary | Un atributo definido. | _The outside vocabulary._ |
| Local Name | Un atributo definido. | _The outside term's name within its vocabulary._ |
| Sort Order | Un atributo definido. | _Position in the list._ |
| Namespace | Tomado del vocabulary vinculado. | _Order 1. The vocabulary's namespace._ |
| Thing Label | Tomado del thing vinculado. | _Order 1. The thing's name._ |
| Property Label | Tomado del property vinculado. | _Order 1. The property's wording._ |
| Curie | Calculado como el vocabulary, seguido de «:», seguido de el local name. | _Order 1. The outside term as prefix:name._ |
| Term Label | Determinado por prioridad: el property label si el thing está vacío; en todos los demás casos, el thing label. | _Order 2. The name of the thing or property the link is about._ |
| Name | Calculado como el term label, seguido de un espacio, seguido de el relation, seguido de un espacio, seguido de la curie. | _Order 3. The link in words._ |

<details open>
<summary>Datos de ejemplo</summary>

| Relation | Local Name | Sort Order | Namespace ƒ | Thing Label ƒ | Property Label ƒ | Curie ƒ | Term Label ƒ | Name ƒ |
|---|---|---|---|---|---|---|---|---|
| rdfs:subClassOf | Person | 8 | https://schema.org/ | Person | — | schema:Person | Person | Person rdfs:subClassOf schema:Person |
| rdfs:subClassOf | Person | 9 | http://xmlns.com/foaf/0.1/ | Person | — | foaf:Person | Person | Person rdfs:subClassOf foaf:Person |
| rdfs:subClassOf | School | 10 | https://schema.org/ | School | — | schema:School | School | School rdfs:subClassOf schema:School |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Competency Question** | Questions an ontologist would ask of this ontology, written from Talisman's explainer (not from the axioms), each with the answer it expects and the rules it is asked with. orchestration/owl_reasoner.py ask answers them by the engine's values, by HermiT and by SHACL's closed world. | — |
| Question | Un atributo definido. | _The question in words._ |
| Subject | Un atributo definido. | _What the question asks about._ |
| Property | Un atributo definido. | _The link or kind asked about (isA for "is a")._ |
| Object | Un atributo definido. | _The thing or class asked about._ |
| Expected | Un atributo definido. | _The answer an ontologist expects: holds, does-not-hold or not-known (open world: nothing says either way)._ |
| Rules on | Un atributo definido. | _The rules the question is asked with, comma separated (Rules ids): it is asked only when every one is on._ |
| Source | Un atributo definido. | _What in Talisman's explainer the question comes from._ |
| Sort Order | Un atributo definido. | _Position in the list._ |

<details open>
<summary>Datos de ejemplo</summary>

| Question | Expected | Rules on | Source | Sort Order |
|---|---|---|---|---|
| Is Donny a child of Martin? | holds | inverse | The inverse rule: a parent link read the other way. | 1 |
| Is Clara Martin's spouse? | holds | symmetric | The symmetric rule: a marriage holds both ways. | 2 |
| Is Dax Donny's friend? | holds | symmetric | The symmetric rule: a friendship holds both ways. | 3 |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Scenario** | The page's buttons. Each one is a fact baseline, explicit fact changes and rule settings, applied in that order. | — |
| Graph | Un atributo definido. | _The graph._ |
| Label | Un atributo definido. | _The button's text._ |
| Note | Un atributo definido. | _The note shown under the buttons after this one is pressed; blank clears it._ |
| Sort Order | Un atributo definido. | _Position among the buttons._ |
| Button Group | Un atributo definido. | _'subject' for the two imagined changes, 'facts' for the buttons under the fact list._ |
| Is Primary | Verdadero cuando una cadena vacía. | _Drawn as the filled button._ |
| Fact Baseline | Un atributo definido. | _What happens to every listed fact first: keep, built-in (teaching facts on, others off), built-in-detail, all-off, activate-all (each switched on in list order), or next (the next fact on)._ |
| Layout | Un atributo definido. | _The node layout the graph returns to; blank keeps the current positions._ |
| Clears Selection | Verdadero cuando una cadena vacía. | _Clears the selected node or line._ |
| Clears Form Message | Verdadero cuando una cadena vacía. | _Clears the Add fact form's message._ |
| Everyone Leaves | Verdadero cuando una cadena vacía. | _Every individual leaves the town when this scenario runs (the whole cast, as Leave town did); their facts go with them. Undo brings them back._ |
| Picks Default | Verdadero cuando una cadena vacía. | _For a template (ButtonGroup reset): whether a pick (a relationship, a rule or a defined class) with no ScenarioPicks row is on or off in it. Blank: the template does not touch the picks. A template lists only what differs from its default, so a relationship added later is in the full town and out of the others without anybody editing the others._ |
| Name | Igual a label. | _Order 1. The button's text._ |
| Graph Has Facts to Add | Verdadero cuando el graph vinculado tiene un facts to add. | _Order 7. Whether a listed fact can still be added._ |
| Is Available | Verdadero cuando se cumple al menos una de las siguientes: el fact baseline no es «next» o el indicador «graph has facts to add» está activado. | _Order 8. False only for Add next fact once every listed fact is in effect._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Note | Sort Order | Button Group | Is Primary | Fact Baseline | Layout | Clears Selection | Clears Form Message | Everyone Leaves | Picks Default | Name ƒ | Graph Has Facts to Add ƒ | Is Available ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Move Donny to grade 5 | This imagined change updates Donny’s grade to 5. His identifier, Person statement and family links stay the same. His other selected details are unchanged. | 1 | subject | false | keep | — | true | true | false | — | Move Donny to grade 5 | true | true |
| Donny leaves school | This imagined change clears Donny’s current school details. His identifier, Person statement and family links remain. Removing a current fact does not say that its opposite is true; school history needs dates. | 2 | subject | false | keep | — | true | true | false | — | Donny leaves school | true | true |
| Add next fact | — | 3 | facts | true | next | — | false | false | false | — | Add next fact | true | true |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Scenario Fact Change** | Fact changes a button makes after its baseline. A blank object key matches every listed value of the property. | — |
| Scenario | Un atributo definido. | _The button._ |
| Subject | Un atributo definido. | _The subject whose facts change._ |
| Property | Un atributo definido. | _The property whose facts change._ |
| Object Key | Un atributo definido. | _The object thing's key or the literal value; blank for every listed value._ |
| Action | Un atributo definido. | _'on' switches the fact on as the newest value; 'off' switches it off._ |
| Adds to List | Verdadero cuando una cadena vacía. | _Adds the fact to the fact list first when it is not listed._ |
| Sort Order | Un atributo definido. | _Order of the change within the button._ |
| Name | Igual a scenario fact change ID. | _Order 1. The change's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Object Key | Action | Adds to List | Sort Order | Name ƒ |
|---|---|---|---|---|
| Person | on | true | 1 | subject-grade-five:Donny\|isA\|Person |
| 5 | on | true | 2 | subject-grade-five:Donny\|hasGradeLevel\|5 |
| Person | on | true | 3 | subject-leaves-school:Donny\|isA\|Person |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Scenario Rule Setting** | Rule switches a button sets. | — |
| Scenario | Un atributo definido. | _The button._ |
| Rule | Un atributo definido. | _The rule switch._ |
| Is Enabled | Verdadero cuando una cadena vacía. | _The state the button puts the switch in._ |
| Name | Igual a scenario rule setting ID. | _Order 1. The setting's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Is Enabled | Name ƒ |
|---|---|
| false | reset-original:inverse |
| false | reset-original:symmetric |
| false | reset-original:chain |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Scenario Pick** | What each template of the town's pop-up has on: a relationship, a rule or a defined class per row, beside the template's PicksDefault. Updating a template as a set is editing its rows here. | — |
| Scenario | Un atributo definido. | _The template (a Scenarios row of ButtonGroup reset)._ |
| Pick Kind | Un atributo definido. | _relationship (Pick is a Properties key), rule (a Rules key) or defined (a switch field of the Graphs row: BigSchoolIsOn...)._ |
| Pick | Un atributo definido. | _The key of the pick, by its kind._ |
| Is on | Verdadero cuando una cadena vacía. | _Whether the template has the pick on. A pick with no row here follows the template's PicksDefault._ |
| Name | Igual a scenario pick ID. | _Order 1. The row's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Pick Kind | Pick | Is on | Name ƒ |
|---|---|---|---|
| relationship | isParentOf | true | basic-town:isParentOf |
| relationship | isChildOf | true | basic-town:isChildOf |
| relationship | isSpouseOf | true | basic-town:isSpouseOf |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Scenario Departure** | An individual who leaves the town when a scenario runs. | — |
| Scenario | Un atributo definido. | _The scenario._ |
| Thing | Un atributo definido. | _The individual who leaves the town when the scenario runs (a name, not a link: the row stays when they have gone)._ |
| Name | Igual a scenario departure ID. | _Order 1. The row's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Thing | Name ƒ |
|---|---|
| BremenHigh | basic-town:BremenHigh |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Node Layout** | Node positions in the graph's 380 by 480 drawing, one set per layout. | — |
| Layout | Un atributo definido. | _The layout: 'default' or 'subject-details'._ |
| Node Key | Un atributo definido. | _The node: a thing's key, or literal\|value\|datatype._ |
| X | Un atributo definido. | _Horizontal position._ |
| Y | Un atributo definido. | _Vertical position._ |
| Name | Igual a node layout ID. | _Order 1. The position's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Layout | Node Key | X | Y | Name ƒ |
|---|---|---|---|---|
| default | Otto | 70 | 45 | default:Otto |
| default | Martin | 195 | 125 | default:Martin |
| default | Clara | 318 | 55 | default:Clara |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Layout Slot** | Places for nodes no layout positions, used in turn. | — |
| Sort Order | Un atributo definido. | _Order in which slots are used._ |
| X | Un atributo definido. | _Horizontal position._ |
| Y | Un atributo definido. | _Vertical position._ |
| Name | Igual a layout slot ID. | _Order 1. The slot's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Sort Order | X | Y | Name ƒ |
|---|---|---|---|
| 1 | 330 | 135 | slot-1 |
| 2 | 45 | 120 | slot-2 |
| 3 | 330 | 400 | slot-3 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Page Text** | The page's wording, one row per string. {name}-style placeholders are filled by the page. | — |
| Text | Un atributo definido. | _The string._ |
| Name | Igual a page text ID. | _Order 1. The string's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Text | Name ƒ |
|---|---|
| Effortless Towns: an ontology explainer, on one rulebook | page-title |
| A rulebook rebuild of the explainer by | byline-prefix |
| Jessica Talisman | byline-author |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Town Text** | The words of the pages that show the town (the street, the graph beside a stop, the town's panel, the cards): a key and its string. They are apart from PageTexts, the words of her page and of the header, because the two name different things with the same keys. | — |
| Text | Un atributo definido. | _The string._ |
| Name | Igual a town text ID. | _Order 1. The string's key._ |

<details open>
<summary>Datos de ejemplo</summary>

| Text | Name ƒ |
|---|---|
| The town, from the other side of the coin | title |
| The same town as Talisman's explainer, said only as what it is: people, parenthoods, marriages, friendships and enrollments, as a rulebook. Each of her rules is a field, and everything that follows about each person is computed. Change anything here and her explainer, on the other side of the coin, changes with it. | lede |
| Computed by | engine-label |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Engine** | The execution engines the page can be computed by. Each is a build output of this rulebook. | — |
| Label | Un atributo definido. | _The engine's name in the switcher._ |
| Substrate | Un atributo definido. | _The conformance harness's name for this substrate._ |
| Is Default | Verdadero cuando una cadena vacía. | _The engine a first visit starts on, on every tab; the header then computes every page with the engine picked there._ |
| Description | Un atributo definido. | _What computes the page on this engine._ |
| Sort Order | Un atributo definido. | _Position in the switcher._ |
| Name | Igual a label. | _Order 1. The engine's name._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Substrate | Is Default | Description | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Postgres views | effortless-postgres | false | Every value is a column of a generated view; the database computes it when the page reads it. | 1 | Postgres views |
| TypeScript | effortless-typescript | true | The generated TypeScript computes every field from the same rows, with no database. | 2 | TypeScript |
| OWL and SHACL rules | effortless-owl | false | The generated ontology and SHACL rules, run over the same rows by a SPARQL engine. | 3 | OWL and SHACL rules |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Rulebook Tool** | What each rulebook tool adds, for each form of the rulebook. The explainer page and the ontology form's editor list the ontology form's tools; the concept form's editor lists the concept form's. The two forms are the same facts, so they list the same tools. | — |
| Label | Un atributo definido. | _The tool's name._ |
| Adds | Un atributo definido. | _What it adds, for this form of the rulebook._ |
| Href | Un atributo definido. | _Where its link goes; 'editor' means this form's running rulebook editor._ |
| Link Text | Un atributo definido. | _The link's text._ |
| Sort Order | Un atributo definido. | _Position in the panel._ |
| Form | Un atributo definido. | _Which form of the rulebook the tool is about: ontology (things, properties, statements) or concept (tables)._ |
| Name | Igual a label. | _Order 1. The tool's name._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Adds | Href | Link Text | Sort Order | Form | Name ƒ |
|---|---|---|---|---|---|---|
| Interchangeable engines | The same page, computed by Postgres views, generated TypeScript or the generated OWL and SHACL rules. Switch with the control above; nothing else changes. | — | — | 1 | ontology | Interchangeable engines |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | — | — | 2 | ontology | Conformance |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | /rulebook-explainer-dag/pages/index.html | Open the explainer | 3 | ontology | Explainer |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Stop** | The line of stops, where the app opens: the forms one rulebook is shown in, in walking order. Every stop is the same page: its own editor on the left, the town's graph on the right. | — |
| Number | Un atributo definido. | _The stop's place in the line, from 1. The line returns to its first stop after its last._ |
| Label | Un atributo definido. | _The stop's name._ |
| Chip Label | Un atributo definido. | _The stop's name in the line of stops in the header, where there is little room._ |
| Shows | Un atributo definido. | _What a reader sees at this stop: the form the rulebook is shown in._ |
| Adds | Un atributo definido. | _What a reader can add at this stop._ |
| Editor Path | Un atributo definido. | _The page of this app the stop shows on its left side: the stop's own editor. The town's graph is on the right of every stop._ |
| Form | Un atributo definido. | _Which form of the rulebook the stop acts on (ontology, concept or sdlaf): the header's engines, tools and files are that form's._ |
| File Kind | Un atributo definido. | _The kind of file the stop sends out and takes back (owl, linkml or excel); blank for a stop that is edited in place or only read._ |
| Opens Alone | Un atributo definido. | _Which side of the stop opens with the whole page, until a reader shares it out in this browser (left or right; blank for both sides). The Graph stop opens on its own left side, her page, because the town's graph on the right is a graph of the same town._ |
| Name | Igual a label. | _Order 1. The stop's name._ |

<details open>
<summary>Datos de ejemplo</summary>

| Number | Label | Chip Label | Shows | Adds | Editor Path | Form | File Kind | Opens Alone | Name ƒ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Street | Street | A page made for a town, on the same model: the street, where who lives where and who goes to school, on foot or by bus, is worked out in the page from the town's facts. | A person, a marriage, a parent or a school place, on the graph beside it: the street rearranges itself. | /v2/street/ | tables | — | — | Street |
| 2 | Graph | Graph | Talisman's explainer: the cast, the links between them and what follows. | A fact, by the form or by dragging one person onto another; a rule, by its switch. | /v1/index.html?frame=editor | ontology | — | left | Graph |
| 3 | OWL and SHACL | OWL and SHACL | The Turtle an ontologist opens, edited on the page, and the SHACL checks beside it, which are only read. | An axiom or a fact, typed into the text, or into the file in a tool such as Protégé. | /v2/stop-owl.html?frame=editor | ontology | owl | — | OWL and SHACL |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Street Feature Group** | The groups the street's settings list its drawings under. | — |
| Label | Un atributo definido. | _The group's heading in the street's settings._ |
| Description | Un atributo definido. | _What the group's features have in common: the hover of its heading._ |
| Sort Order | Un atributo definido. | _Order of the groups in the street's settings._ |
| Name | Igual a label. | _Order 1. The group's name._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Description | Sort Order | Name ƒ |
|---|---|---|---|
| Out and about | What people do on the street: play, juggle, fight. | 1 | Out and about |
| Who they are | What a person's picture and house say about them: a color, an address, a cap. | 2 | Who they are |
| Schools | Whether children go to school, and how schools are drawn: big, with a bus, or empty. | 3 | Schools |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Street Feature** | What the street can draw, a row each: its switch is a field of the one Graphs row (SwitchField), so which drawings are on is the town's, in every version. A feature is off only when its field says false. The street decides nothing about the facts it draws. | — |
| Label | Un atributo definido. | _How the page words the drawing._ |
| Description | Un atributo definido. | _What the street draws, in plain words, and which fact of the town it reads: the hover over the drawing's switch._ |
| Street Feature Group | Un atributo definido. | _The group of the street's settings it is listed under._ |
| Switch Field | Un atributo definido. | _The field of the Graphs row that switches the drawing on and off._ |
| Requires Property | Un atributo definido. | _The property the drawing reads (a PropertyId of Properties). The street offers the switch only while that property is in the town's ontology in the version that is open: a drawing nothing can feed is not an option. Blank: always offered._ |
| Sort Order | Un atributo definido. | _Position in the street's settings._ |
| Name | Igual a label. | _Order 1. The drawing, as the page words it._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Description | Switch Field | Requires Property | Sort Order | Name ƒ |
|---|---|---|---|---|---|
| Friends play at the park | Friends (is friend of, both ways) go to the park every afternoon, school or not, and play there together until it is time to go home. Reads is friend of. | StreetFriendsPlayIsOn | isFriendOf | 1 | Friends play at the park |
| A juggler juggles | Whoever is a juggler (is juggler: true) goes to the spot beside the park in a clown hat and juggles three balls, and ignores their friends. Off, they are a person like any other and play with their friends. | StreetJugglerIsOn | isJuggler | 2 | A juggler juggles |
| Siblings fight at night | Two people of whom is sibling of is said (from either end) who live in one house fight each night: they shake in a cloud of dust and stars. Reads is sibling of. | StreetSiblingFightsIsOn | isSiblingOf | 3 | Siblings fight at night |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Town Template** | The towns this platform ships with: each is a town file of the towns folder (towns/README.md says what a town file is), offered at home when a town is added. A town is data, never part of the rules: these rows say only that the files exist, which one a new person starts with, and in what order they are offered. Any other town file can be dropped onto the home page. | — |
| Label | Un atributo definido. | _The town's name, as home offers it._ |
| Description | Un atributo definido. | _What the town is, in a sentence a person reads before picking it._ |
| File | Un atributo definido. | _The town file, relative to the project's towns folder._ |
| Is Default | Verdadero cuando una cadena vacía. | _The town a new person starts with, and the one the rulebook files hold as their version 1. Exactly one row says so._ |
| Is Random | Verdadero cuando una cadena vacía. | _The town begins differently each time it is started: its file names a pool of people, and who is in town and how they are related is drawn by chance._ |
| Sort Order | Un atributo definido. | _Position among the towns offered._ |
| Name | Igual a label. | _Order 1. The town's name._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Description | File | Is Default | Is Random | Sort Order | Name ƒ |
|---|---|---|---|---|---|---|
| Bremen Musician Town | Four friends in third grade, nicknamed for the donkey, the dog, the cat and the rooster of the old tale, with their families, two schools, a teacher and the bandstand on the square. | bremen-musician-town.town.json | true | false | 1 | Bremen Musician Town |
| St. Petersburg | Tom Sawyer's village on the Mississippi: an aunt who is a guardian and not a parent, a judge and his daughter, a schoolmaster and a boy with no school at all. | st-petersburg.town.json | false | false | 2 | St. Petersburg |
| Plainville | A plain town of ordinary people that begins differently every time: who lives here and how they are related is drawn by chance. | plainville.town.json | false | true | 3 | Plainville |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Rulebook Version** | The versions of the rulebook after version 1, one row per version. Version 1 is this rulebook file, what the platform builds; every later version is a Save in the app, kept here, in the app's own database, and never in this file. A database the build loads again from this file has none (Dev's versions go with it); a published stage's database keeps its own. The app reads them from the view and writes the base table, and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. Make v1 writes a version into the rulebook file as the new version 1. | — |
| Number | Un atributo definido. | _The version's number, 2 or more (version 1 is the rulebook file). A Save whose rows say what a kept version says is that version again and adds no row._ |
| Version Name | Un atributo definido. | _The name the version was saved under; blank when it was given none._ |
| Hash | Un atributo definido. | _SHA-256 of what the version says: every table's fields and stored rows, without the __meta__ rows that only name the version (rulebook-version, version-name). Two versions that say the same have the same hash._ |
| Saved At | Un atributo definido. | _When the version was saved._ |
| Base Number | Un atributo definido. | _The version the rows were changed from when this one was saved._ |
| Engine | Un atributo definido. | _The engine the town was computed by when this version was saved (an Engines row): the engine it runs on when it is opened again, unless another is picked. Blank on a version saved before this was kept: it then runs on the default engine._ |
| Town | Un atributo definido. | _The town this is a version of (a Towns row), when the site keeps towns for the people who sign in: Number then counts within that town. Blank: a version of the site's own one town._ |
| Is Template | Verdadero cuando una cadena vacía. | _Whether this version is offered to everybody as a template to start a new town from. Only an admin marks one._ |
| Set Aside At | Un atributo definido. | _Blank while the row is a version. Set when Make v1 made a version the new version 1: the versions kept until then are set aside, not deleted, and the Versions page no longer lists them._ |
| Rows JSON | Un atributo definido. | _The version's stored rows as JSON text: each table's name and its rows, stored fields only._ |
| Name | Calculado como «v», seguido de el number. | _Order 1. The version as the Versions page names it._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Rulebook Edit** | The edits made to the rows since they were last a saved version, one row per changed row, so that Undo and Redo can take them back and forward change by change. The rows themselves are in the running app (they are the unsaved changes); this is their record, kept in the app's own database beside the versions, and never in this file. A Save, a Discard, a Switch, a file taken in and a database loaded again start the record over. The app reads and writes it with plain SQL and keeps the table out of the town: its rows are no change to save, no engine mirrors them, and Excel and the concept form leave it out. | — |
| Baseline | Un atributo definido. | _The state of the rows this edit was made on (an id the app makes each time the rows become a saved version, are discarded or are loaded again). An edit of another baseline is of no use: its rows are gone._ |
| Change Number | Un atributo definido. | _The number of the change this row is part of. One change by the reader (a row removed, a triple stated, a file taken in) may touch many rows, and Undo and Redo take it back or forward as one._ |
| Step in Change | Un atributo definido. | _The order of this row inside its change._ |
| Table Name | Un atributo definido. | _The table whose row was changed._ |
| Row Key | Un atributo definido. | _The key of the row that was changed._ |
| Before JSON | Un atributo definido. | _The row as it was, as JSON text; blank when the change added it._ |
| After JSON | Un atributo definido. | _The row as it became, as JSON text; blank when the change removed it._ |
| Row Index | Un atributo definido. | _Where the row stands among its table's rows, so that a row taken away comes back in its place._ |
| Is Undone | Verdadero cuando una cadena vacía. | _True while the change is taken back (it is what Redo does again). A new change drops the ones that are taken back._ |
| Edited At | Un atributo definido. | _When the change was made._ |
| Name | Calculado como el table name, seguido de un espacio, seguido de el row key. | _Order 1. The row as the list of edits names it._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | Un atributo definido. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | Un atributo definido. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | Verdadero cuando una cadena vacía. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | Verdadero cuando una cadena vacía. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | Un atributo definido. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | Un atributo definido. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | Un atributo definido. | _Display order in lists and reports._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | Un atributo definido. | _The table this field belongs to._ |
| Field Name | Un atributo definido. | _The field name as it appears in the rulebook schema._ |
| Field Type | Un atributo definido. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | Un atributo definido. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | Verdadero cuando una cadena vacía. | _True for the field that identifies a row of its table._ |
| Description | Un atributo definido. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | Un atributo definido. | _Human-readable name shown in the editor._ |
| Description | Un atributo definido. | _What this role is for and who typically holds it._ |
| Default CRUD | Un atributo definido. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | Un atributo definido. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | Verdadero cuando una cadena vacía. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | Verdadero cuando una cadena vacía. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | Un atributo definido. | _Display order._ |

<details open>
<summary>Datos de ejemplo</summary>

| Title | Description | Default CRUD | Default Row Filter | Is Admin Equivalent | Is Tenant Exempt | Sort Order |
|---|---|---|---|---|---|---|
| Administrator | Sees and changes everything. The project owner holds it. | CRUD | — | true | true | 1 |
| Reader | A visitor who explores the ontology, adds facts and switches rules to see what follows. | CRUD | — | false | false | 2 |
| Ontology editor | The person who keeps the cast, facts and rules up to date. | CRUD | — | false | false | 3 |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | Un atributo definido. | _The email address the user signs in with. Unique._ |
| Display Name | Un atributo definido. | _Name shown in the application._ |
| ERB Role | Un atributo definido. | _The role this user holds._ |
| External User ID | Un atributo definido. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | Verdadero cuando una cadena vacía. | _False disables the account without deleting its history._ |

<details open>
<summary>Datos de ejemplo</summary>

| Email Address | Display Name | External User ID | Is Active |
|---|---|---|---|
| ej@effortlessapi.com | Ej effortless | — | true |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | Un atributo definido. | _The role this override belongs to._ |
| ERB Table | Un atributo definido. | _The table being overridden._ |
| CRUD | Un atributo definido. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | Un atributo definido. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | Un atributo definido. | _The role this override belongs to._ |
| ERB Field | Un atributo definido. | _The field being overridden._ |
| CRUD | Un atributo definido. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | Un atributo definido. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | Un atributo definido. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | Un atributo definido. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | Un atributo definido. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | Un atributo definido. | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>Datos de ejemplo</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Package** | The commercial packages work is sold in. Every epic and feature routes to one package. | — |
| Title | Un atributo definido. | _Package name shown in the report._ |
| Description | Un atributo definido. | _One or two sentences on what the package gives, shown under its title on the proposal._ |
| Primary Phase | Un atributo definido. | _The build phase this package is mainly delivered in._ |
| Sort Order | Un atributo definido. | _Display order._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | Un atributo definido. | _Epic name shown in the report._ |
| Description | Un atributo definido. | _One line on what the epic covers, shown under its title on the proposal._ |
| Price Adjustment | Un atributo definido. | _The amount the epic itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. An epic priced as a whole carries its price here and its stories 0. Blank is none._ |
| Single Package | Verdadero cuando una cadena vacía. | _True sells the epic as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. The stories keep their prices as internal bookkeeping; the epic price is their sum plus its PriceAdjustment._ |
| Image URL | Un atributo definido. | _A picture shown with the epic on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Package | Un atributo definido. | _The package this epic is sold as part of._ |
| Sort Order | Un atributo definido. | _Display order within the package._ |

<details open>
<summary>Datos de ejemplo</summary>

| Title | Description | Price Adjustment | Single Package | Image URL | Sort Order |
|---|---|---|---|---|---|
| Her explainer page | Tab one: the page as it was introduced. Readers see the town as a graph, state a fact, switch rules and are told why a conclusion holds. | — | — | — | 1 |
| The ontology as structured data | Tab two: the same facts, rules and properties as statements and grids an editor can change, instead of text. | — | — | — | 2 |
| The concept view | Tab three: the same ontology shaped conceptually, as tables of people, places and classes with a column for each property. | — | — | — | 3 |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Feature** | A concrete capability within an epic. Stories point at a feature, and the feature routes them to a package. | — |
| Title | Un atributo definido. | _Feature name._ |
| ERB Epic | Un atributo definido. | _The epic this feature belongs to._ |
| ERB Package | Un atributo definido. | _The package this feature is delivered in; blank inherits the epic package._ |
| Sort Order | Un atributo definido. | _Display order within the epic._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | Un atributo definido. | _Band name such as Routine or Demanding._ |
| Complexity Weight | Un atributo definido. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | Un atributo definido. | _Display order from easiest to hardest._ |

<details open>
<summary>Datos de ejemplo</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | Un atributo definido. | _Discipline name._ |
| Share Percent | Un atributo definido. | _Percentage of every price attributed to this discipline._ |
| Description | Un atributo definido. | _What this discipline covers._ |
| Client Visible | Verdadero cuando una cadena vacía. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | Un atributo definido. | _Display order._ |

<details open>
<summary>Datos de ejemplo</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Build | 70 | Modelling and generation. | true | 1 |
| Assurance | 30 | Testing and acceptance. | true | 2 |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | Un atributo definido. | _Ordinal of this phase in the plan._ |
| Title | Un atributo definido. | _Phase name shown in the report._ |
| Description | Un atributo definido. | _One or two sentences on what the phase delivers, shown under its title on the proposal._ |
| Price Adjustment | Un atributo definido. | _The amount the phase itself carries, plus or minus, on top of the prices of its stories: counted once whenever any of its stories is picked. A phase priced as a whole carries its price here and its stories 0. Blank is none. Not QuotedPrice, which only suggests story prices._ |
| Single Package | Verdadero cuando una cadena vacía. | _True sells the phase as one package: one on/off switch on the proposal, all of its stories in or none, and only its total shown. Its stories and epics keep their prices as internal bookkeeping._ |
| Image URL | Un atributo definido. | _A picture shown with the phase on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| Quoted Price | Un atributo definido. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | Un atributo definido. | _Planned duration in months._ |
| Phase Kind | Un atributo definido. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | Verdadero cuando una cadena vacía. | _True for the single phase this document is asking for._ |

<details open>
<summary>Datos de ejemplo</summary>

| Phase Number | Title | Description | Price Adjustment | Single Package | Image URL | Quoted Price | Duration Months | Phase Kind | Is Current Bid |
|---|---|---|---|---|---|---|---|---|---|
| 1 | The first release | One town’s ontology you can look at and change from four sides. It starts on the original explainer page, then the same facts become editable statements, concept tables and one cohesive model, and the same town goes out to Excel and back and is edited in the rulebook editor. A change made anywhere shows up on every other tab, and the home tab always keeps the original layout. | — | — | — | — | — | fixed-price | true |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | Un atributo definido. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | Un atributo definido. | _The story in the form: as a role I can do something so that outcome._ |
| Short Title | Un atributo definido. | _What the person gets, in a few words, the line the proposal leads with (for example "My wallet"). Blank shows the story text._ |
| Description | Un atributo definido. | _What the story gives, as the proposal tells it: a sentence or a short paragraph in plain words (Markdown). The story text stays the formal statement._ |
| Image URL | Un atributo definido. | _A picture shown with the story on the proposal: a web address, or image:<id> for one uploaded on the proposal page._ |
| ERB Build Phase | Un atributo definido. | _The phase this story is delivered in._ |
| ERB Epic | Un atributo definido. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | Un atributo definido. | _The feature this story implements._ |
| ERB Effort Class | Un atributo definido. | _The complexity band, chosen by what the work is._ |
| Depends on Story | Un atributo definido. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | Verdadero cuando una cadena vacía. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | Un atributo definido. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | Un atributo definido. | _The note shown when the story needs new modelling._ |
| Roadblock | Un atributo definido. | _When set, the story is waiting on someone outside the build._ |
| Is in Scope | Verdadero cuando una cadena vacía. | _False when the customer left this story out of the scope they picked (the feature menu, the report scope selector). Blank counts as in scope. Deselecting a story must deselect everything that depends on it._ |
| ERB Role | Un atributo definido. | _The ERBRoles id of the persona this story serves. The proposal menu groups stories Role, then Epic. A plain id rather than a relationship, so Delivery works with Security off._ |
| Price | Un atributo definido. | _The final price of this story, in the currency of the proposal. A stored number, never derived: an estimate may suggest it, and once it is written here it is the price._ |
| Priority | Un atributo definido. | _Order of importance, 1 first. The proposal menu lists stories in this order within an epic._ |
| Is Offered | Verdadero cuando una cadena vacía. | _False keeps the story off the proposal menu. Blank counts as offered._ |
| Is Included by Default | Verdadero cuando una cadena vacía. | _True ticks the story when a prospect first opens the proposal (its prerequisites come with it)._ |
| Is Required | Verdadero cuando una cadena vacía. | _True makes the story part of the base every pick must include: the prospect cannot untick it, and its prerequisites are required with it. Blank counts as optional._ |

<details open>
<summary>Datos de ejemplo</summary>

| Req ID | Story Text | Short Title | Description | Image URL | Needs New Rulebook Modelling | Spike Coverage Percent | Rulebook Gap Note | Roadblock | Is in Scope | ERB Role | Price | Priority | Is Offered | Is Included by Default | Is Required |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | As a Reader, I can see the people, places and classes as a graph with their links, so that I understand who is related to whom. | See the town as a graph | The first thing a reader sees: every person and place with a portrait, and the stated facts drawn as links between them. | — | — | — | — | — | false | customer | 200 | 1 | true | true | true |
| US-002 | As a Reader, I can state a new fact, so that I see what follows from it. | Add a fact and watch it ripple | A small form to say something new about the cast; the graph updates and anything newly concluded is marked as concluded. | — | — | — | — | — | false | customer | 200 | 2 | true | true | false |
| US-003 | As a Reader, I can switch each rule on or off, so that I see what each rule contributes. | Switch the rules on and off | One switch per rule. Turning one off removes what only it concluded; turning it on brings it back. | — | — | — | — | — | false | customer | 200 | 3 | true | true | true |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | Un atributo definido. | _The story this criterion belongs to._ |
| Criterion | Un atributo definido. | _The testable statement._ |
| Sort Order | Un atributo definido. | _The order criteria are read in._ |
| Depends on Criterion | Un atributo definido. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | Verdadero cuando una cadena vacía. | _True once the client has accepted this criterion as met._ |
| Accepted At | Un atributo definido. | _When IsAccepted was last set true. Cleared when the acceptance is withdrawn._ |
| Accepted by | Un atributo definido. | _Who accepted it: an email address or a name. Blank when the editor does not know._ |

<details open>
<summary>Datos de ejemplo</summary>

| Criterion | Sort Order | Is Accepted | Accepted At | Accepted by |
|---|---|---|---|---|
| Every person and place in the cast appears as a node with a portrait or a label. | 1 | false | — | — |
| Each stated fact is drawn as a labelled link between its two nodes. | 2 | false | — | — |
| The graph fits and is readable on a phone screen 360px wide. | 3 | false | — | — |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the proposal, keyed by section. A meta table that drives the document only. | — |
| Section Key | Un atributo definido. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | Un atributo definido. | _Heading override; blank keeps the shipped heading._ |
| Body | Un atributo definido. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | Un atributo definido. | _replace, append or prepend; default append._ |
| Sort Order | Un atributo definido. | _Order within a section key._ |
| Client Visible | Verdadero cuando una cadena vacía. | _False hides this row from the client-facing document._ |

<details open>
<summary>Datos de ejemplo</summary>

| Section Key | Title | Body | Mode | Sort Order | Client Visible |
|---|---|---|---|---|---|
| masthead | Effortless Towns | — | — | 1 | true |
| thesis | One town, four tabs, one set of facts | Start on the original explainer page, then edit the same ontology as statements, as concepts and as one cohesive model, through Excel or in the rulebook editor, and watch every change show up everywhere else. You pick from {{stories}} stories; your pick comes to {{total}}. | — | 2 | true |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Status Snapshot** | The delivery status at one moment, appended whenever acceptance or scope changes, so progress over time is a list of rows (a burn-up), not git archaeology. Counts cover the in-scope stories only. | — |
| Taken At | Un atributo definido. | _When this status was recorded._ |
| ERB Build Phase | Un atributo definido. | _The phase that was the current bid when the snapshot was taken._ |
| Stories in Scope | Un atributo definido. | _How many stories were in scope._ |
| Criteria Total | Un atributo definido. | _Acceptance criteria across the in-scope stories._ |
| Criteria Accepted | Un atributo definido. | _Of those, how many were accepted._ |
| Units Total | Un atributo definido. | _Units of work in scope: criteria times their story effort weight._ |
| Units Accepted | Un atributo definido. | _Units of work accepted._ |
| Accepted Percent | Un atributo definido. | _UnitsAccepted as a percentage of UnitsTotal, 0 to 100._ |
| Note | Un atributo definido. | _What changed, for example criterion acc-01-a accepted._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Story Dependency** | One row per prerequisite: the story cannot be delivered without the one it depends on. A story may need several. Together with ERBUserStories.DependsOnStory these edges must stay acyclic; picking a story brings every prerequisite, dropping one takes every dependent. | — |
| ERB User Story | Un atributo definido. | _The story that has the prerequisite._ |
| Depends on Story | Un atributo definido. | _The story it needs first._ |
| Note | Un atributo definido. | _Why the dependency exists, when it is not obvious._ |

<details open>
<summary>Datos de ejemplo</summary>

| Note |
|---|
| The concept tables are one of the forms that must show a change. |
| The model is one of the forms that must show a change. |
| The concepts it returns are the concept tables. |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Proposal Line** | Proposal lines beyond the stories: a deliverable we build, a service, a licence, maintenance, or a third party cost passed through at cost. Every amount is a stored number. The build total of a pick is its stories plus its one-time build lines; a percent line is a percent of that build total, worked out at pick time. | — |
| Title | Un atributo definido. | _The line as the customer reads it._ |
| Description | Un atributo definido. | _What it covers._ |
| Kind | Un atributo definido. | _build (a deliverable we build: counts toward the build total), service (time-based work such as lab or field-trial support), license, maintenance, pass-through (a third party cost charged at cost: never discounted, shown apart from our price) or other._ |
| Basis | Un atributo definido. | _fixed (Amount), percent (Percent of the picked build total: stories plus one-time build lines) or hourly (Hours times HourlyRate)._ |
| Amount | Un atributo definido. | _The amount of a fixed line._ |
| Percent | Un atributo definido. | _The percent of a percent line, 0 to 100._ |
| Hours | Un atributo definido. | _The hours of an hourly line._ |
| Hourly Rate | Un atributo definido. | _The rate of an hourly line._ |
| Recurrence | Un atributo definido. | _one-time, monthly or yearly._ |
| Yearly Amount | Un atributo definido. | _For a monthly line: what it costs paid a year at a time (500 for a 50 a month line). Set, the customer chooses to pay monthly or yearly; blank, monthly only._ |
| Is Optional | Verdadero cuando una cadena vacía. | _True lets the customer leave the line out._ |
| Is Included by Default | Verdadero cuando una cadena vacía. | _For an optional line: true ticks it when the proposal first opens._ |
| Is Estimate | Verdadero cuando una cadena vacía. | _True when Amount is our estimate of a price someone else sets (a licence, lab fees): shown as an estimate until their quote replaces it._ |
| Line Group | Un atributo definido. | _The heading the line is listed under on the menu, such as Getting to the field or Third-party costs. Blank lists it under its kind._ |
| Sort Order | Un atributo definido. | _Display order._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Discount Tier** | Volume discount tiers. When the discountable total of a pick (every one-time line and story that is not pass-through) reaches MinimumAmount, Percent comes off it; the highest tier reached applies. Recurring and pass-through amounts are never discounted. | — |
| Title | Un atributo definido. | _The tier as the customer reads it._ |
| Minimum Amount | Un atributo definido. | _The discountable total at which the tier starts._ |
| Percent | Un atributo definido. | _The discount, 0 to 100._ |
| Sort Order | Un atributo definido. | _Display order._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **App User** | The people who may sign in. There is no sign-up: a proven email address only gets someone in when it is a row here and IsActive. Roles come from this table, never from a token. Added by the effortless-magic-links seed because the project had no table of people of its own. | — |
| Email Address | Un atributo definido. | _The address the person signs in with. Matched case-blind against the email they prove._ |
| Display Name | Un atributo definido. | _How the app shows this person._ |
| App Role | Un atributo definido. | _What the person may do: a row of AppRoles (admin, member, ...)._ |
| Is Active | Verdadero cuando una cadena vacía. | _False keeps the row but lets the person in no more, open sessions included._ |
| Name | Igual a display name. | _Order 1. Display label for this person._ |

<details open>
<summary>Datos de ejemplo</summary>

| Email Address | Display Name | Is Active | Name ƒ |
|---|---|---|---|
| admin@towns.test | Town Admin | true | Town Admin |
| donny@towns.test | Donny | true | Donny |
| ej@effortlessapi.com | EJ | true | EJ |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **App Role** | What a signed-in person may be. A person's AppRole points here; policies ask app.has_role('<AppRoleId>'). Added by the effortless-magic-links seed because the project had no roles of its own. | — |
| Title | Un atributo definido. | _How the app shows the role._ |
| Description | Un atributo definido. | _What someone holding it does._ |
| Name | Igual a title. | _Order 1. Display label for this role._ |

<details open>
<summary>Datos de ejemplo</summary>

| Title | Description | Name ƒ |
|---|---|---|
| Admin | Sees and changes everything, manages who may sign in. | Admin |
| Member | Uses the app. | Member |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Customization** | SQL the rulebook's field model cannot express, carried with the rulebook to Dev and to every published stage (update-effortless-schema.sql). A row named for a lettered file is that file's SQL. | — |
| Name | Un atributo definido. | _The file it becomes (02b-customize-functions.sql, 04b-customize-policies.sql, ...) or the object an override replaces._ |
| Customization Type | Un atributo definido. | _FunctionOverride or SchemaOverride for an override; anything for a named file._ |
| SQL Code | Un atributo definido. | _The SQL._ |
| SQL Target | Un atributo definido. | _Empty or Postgres._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name | Customization Type | SQL Code | SQL Target |
|---|---|---|---|
| 02b-customize-functions.sql | Custom | -- >>> effortless-magic-links (02b-customize-functions.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database half of sign-in (effortless-magic-links). Becomes the seed's block in the<br>-- project's ERBCustomizations row "02b-customize-functions.sql", so it reaches Dev (the build<br>-- seeds postgres/02b-customize-functions.sql from it) and every published stage (the release<br>-- runs it inside update-effortless-schema.sql, as the database owner). Idempotent.<br>--<br>-- The chain: a person proves an email (magic-links, checked by the project's server), the<br>-- server asks auth.issue_session(email) for this app's own session, and every request runs<br>-- inside auth.sign_in(session), which checks it and keeps the claims for that transaction.<br>-- The policies (the 04b block) read app.session().<br>--<br>-- Sessions are HS256 tokens signed with a key that belongs to THIS database: made here on<br>-- first install, kept in auth.ml_key, which no request role can read. A Dev session is worth<br>-- nothing on Production, and there is no key to copy around.<br>--<br>-- Placeholders {{...}} are filled from magic-links.config.json by server/sql.js.<br><br>CREATE SCHEMA IF NOT EXISTS auth;<br>CREATE SCHEMA IF NOT EXISTS app;<br>GRANT USAGE ON SCHEMA auth TO PUBLIC;<br>GRANT USAGE ON SCHEMA app TO PUBLIC;<br><br>CREATE TABLE IF NOT EXISTS auth.ml_key (<br>  id         integer     PRIMARY KEY DEFAULT 1 CHECK (id = 1),<br>  k_ipad     bytea       NOT NULL,<br>  k_opad     bytea       NOT NULL,<br>  created_at timestamptz NOT NULL DEFAULT now()<br>);<br>-- stage = 'live' once a published stage has started against this database. Never undone.<br>CREATE TABLE IF NOT EXISTS auth.ml_settings (<br>  key   text PRIMARY KEY,<br>  value text NOT NULL<br>);<br>REVOKE ALL ON auth.ml_key, auth.ml_settings FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- bytes<br><br>CREATE OR REPLACE FUNCTION auth.ml_xor(b bytea, pad integer) RETURNS bytea<br>LANGUAGE plpgsql IMMUTABLE AS $f$<br>DECLARE out bytea := b; i integer;<br>BEGIN<br>  FOR i IN 0 .. length(b) - 1 LOOP<br>    out := set_byte(out, i, get_byte(b, i) # pad);<br>  END LOOP;<br>  RETURN out;<br>END $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url(b bytea) RETURNS text<br>LANGUAGE sql IMMUTABLE AS $f$ SELECT translate(encode(b, 'base64'), E'+/=\n', '-_') $f$;<br><br>CREATE OR REPLACE FUNCTION auth.ml_b64url_decode(p text) RETURNS bytea<br>LANGUAGE sql IMMUTABLE AS $f$<br>  SELECT decode(translate(p, '-_', '+/') \|\| repeat('=', (4 - length(p) % 4) % 4), 'base64')<br>$f$;<br><br>-- The key: 64 random bytes (the SHA-256 block size), stored as the two padded halves HMAC uses.<br>-- gen_random_uuid() is core since Postgres 13 and draws from the strong random source.<br>INSERT INTO auth.ml_key (id, k_ipad, k_opad)<br>SELECT 1, auth.ml_xor(k, 54), auth.ml_xor(k, 92)<br>  FROM (SELECT sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8'))<br>            \|\| sha256(convert_to(gen_random_uuid()::text \|\| gen_random_uuid()::text, 'UTF8')) AS k) s<br>ON CONFLICT (id) DO NOTHING;<br><br>-- HMAC-SHA256(key, msg) = H(k_opad \|\| H(k_ipad \|\| msg)). Only the owner's own functions call it.<br>CREATE OR REPLACE FUNCTION auth.ml_hmac(msg text) RETURNS bytea<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT sha256(k.k_opad \|\| sha256(k.k_ipad \|\| convert_to(msg, 'UTF8'))) FROM auth.ml_key k WHERE k.id = 1<br>$f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_hmac(text) FROM PUBLIC;<br><br>-- ---------------------------------------------------------------- live or simulated<br><br>CREATE OR REPLACE FUNCTION auth.is_live() RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT s.value = 'live' FROM auth.ml_settings s WHERE s.key = 'stage'), false)<br>$f$;<br><br>-- One way. The project's server calls it when it starts on a published stage.<br>CREATE OR REPLACE FUNCTION auth.go_live() RETURNS void<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  INSERT INTO auth.ml_settings (key, value) VALUES ('stage', 'live')<br>  ON CONFLICT (key) DO UPDATE SET value = 'live'<br>$f$;<br><br>-- ---------------------------------------------------------------- the people (the mapping)<br><br>-- One approved person, read through the users view as the owner (row security off, so it<br>-- works before anyone is signed in). Late-bound: a project whose users table has not been<br>-- built yet still installs, and finds nobody.<br>CREATE OR REPLACE FUNCTION auth.ml_user(p_email text, p_key text)<br>RETURNS TABLE (user_key text, email text, name text, active boolean, roles text[], extra jsonb)<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text,<br>         (coalesce(u."is_active", true)), (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')), ('{}'::jsonb)<br>    FROM public."vw_app_users" u<br>   WHERE CASE WHEN p_key IS NOT NULL THEN (u."app_user_id")::text = p_key<br>              ELSE lower((u."email_address")::text) = lower(p_email) END<br>   ORDER BY (coalesce(u."is_active", true)) DESC<br>   LIMIT 1;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_user(text, text) FROM PUBLIC;<br><br>-- Before any code is sent: is this an approved, active person? Says nothing else.<br>CREATE OR REPLACE FUNCTION auth.email_is_approved(p_email text) RETURNS boolean<br>LANGUAGE sql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>  SELECT coalesce((SELECT u.active FROM auth.ml_user(p_email, NULL) u), false)<br>$f$;<br><br>-- ---------------------------------------------------------------- sessions<br><br>CREATE OR REPLACE FUNCTION auth.ml_sign(claims jsonb) RETURNS text<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE input text;<br>BEGIN<br>  input := auth.ml_b64url(convert_to('{"alg":"HS256","typ":"JWT"}', 'UTF8'))<br>        \|\| '.' \|\| auth.ml_b64url(convert_to(claims::text, 'UTF8'));<br>  RETURN input \|\| '.' \|\| auth.ml_b64url(auth.ml_hmac(input));<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_sign(jsonb) FROM PUBLIC;<br><br>CREATE OR REPLACE FUNCTION auth.ml_issue(p_email text, p_simulated boolean) RETURNS text<br>LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE u record; now_s bigint := floor(extract(epoch FROM clock_timestamp()));<br>BEGIN<br>  IF p_simulated AND auth.is_live() THEN<br>    RAISE EXCEPTION 'magic_links: this database has run real sign-in; simulated users are refused for good';<br>  END IF;<br>  SELECT * INTO u FROM auth.ml_user(p_email, NULL);<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN auth.ml_sign(<br>    u.extra<br>    \|\| jsonb_build_object('iss', 'effortless-magic-links', 'sub', u.user_key, 'email', u.email,<br>                          'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1],<br>                          'iat', now_s, 'exp', now_s + 28800)<br>    \|\| CASE WHEN p_simulated THEN '{"simulated": true}'::jsonb ELSE '{}'::jsonb END);<br>END $f$;<br>REVOKE EXECUTE ON FUNCTION auth.ml_issue(text, boolean) FROM PUBLIC;<br><br>-- After the email is proven (the project's server checks the magic-links token). NULL when the<br>-- address is not an approved, active person.<br>CREATE OR REPLACE FUNCTION auth.issue_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, false) $f$;<br><br>-- Dev's "pick your user": the same session, marked simulated. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.issue_simulated_session(p_email text) RETURNS text<br>LANGUAGE sql VOLATILE SECURITY DEFINER SET search_path = pg_catalog AS $f$ SELECT auth.ml_issue(p_email, true) $f$;<br><br>-- The claims of a good session, refreshed from the person's row (roles, name, extra claims), or<br>-- NULL: a bad signature, expired, simulated on a live database, or the person is gone or inactive.<br>CREATE OR REPLACE FUNCTION auth.read_session(token text) RETURNS jsonb<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog AS $f$<br>DECLARE parts text[]; claims jsonb; u record;<br>BEGIN<br>  IF token IS NULL OR token !~ '^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$' THEN RETURN NULL; END IF;<br>  parts := string_to_array(token, '.');<br>  IF auth.ml_b64url(auth.ml_hmac(parts[1] \|\| '.' \|\| parts[2])) <> parts[3] THEN RETURN NULL; END IF;<br>  claims := convert_from(auth.ml_b64url_decode(parts[2]), 'UTF8')::jsonb;<br>  IF coalesce((claims ->> 'exp')::numeric, 0) <= extract(epoch FROM clock_timestamp()) THEN RETURN NULL; END IF;<br>  IF coalesce((claims ->> 'simulated')::boolean, false) AND auth.is_live() THEN RETURN NULL; END IF;<br>  SELECT * INTO u FROM auth.ml_user(NULL, claims ->> 'sub');<br>  IF NOT FOUND OR NOT u.active THEN RETURN NULL; END IF;<br>  RETURN claims \|\| u.extra<br>      \|\| jsonb_build_object('email', u.email, 'name', u.name, 'roles', to_jsonb(u.roles), 'role', u.roles[1]);<br>END $f$;<br><br>-- Every request: BEGIN; SELECT auth.sign_in($session); <the query>; COMMIT.<br>-- Keeps the claims for this transaction (app.jwt, which the editor's generated RBAC helpers read<br>-- too) and, on a connection that row-level security does not hold (a superuser, as in Dev, or the<br>-- tables' owner), switches to ml_app so it does. No SET clause on purpose: one would scope the<br>-- role change to the function.<br>CREATE OR REPLACE FUNCTION auth.sign_in(token text) RETURNS text<br>LANGUAGE plpgsql VOLATILE AS $f$<br>DECLARE c jsonb; unheld boolean;<br>BEGIN<br>  c := auth.read_session(token);<br>  IF c IS NULL THEN<br>    RAISE EXCEPTION 'invalid_session: sign in again' USING ERRCODE = '28000';<br>  END IF;<br>  PERFORM pg_catalog.set_config('app.jwt', c::text, true);<br>  SELECT r.rolsuper OR r.rolbypassrls INTO unheld FROM pg_catalog.pg_roles r WHERE r.rolname = current_user;<br>  IF NOT unheld THEN<br>    unheld := EXISTS (SELECT 1 FROM pg_catalog.pg_class t JOIN pg_catalog.pg_namespace n ON n.oid = t.relnamespace<br>                       WHERE n.nspname = 'public' AND t.relkind IN ('r', 'p') AND t.relowner = (SELECT oid FROM pg_catalog.pg_roles WHERE rolname = current_user));<br>  END IF;<br>  IF unheld THEN<br>    IF NOT EXISTS (SELECT 1 FROM pg_catalog.pg_roles WHERE rolname = 'ml_app')<br>       OR NOT pg_catalog.pg_has_role(current_user, 'ml_app', 'MEMBER') THEN<br>      RAISE EXCEPTION 'magic_links: % is not held to row-level security, and there is no ml_app role it may run as', current_user;<br>    END IF;<br>    PERFORM pg_catalog.set_config('role', 'ml_app', true);<br>  END IF;<br>  RETURN c ->> 'email';<br>END $f$;<br><br>-- Code that must act for nobody in particular (a webhook, bookkeeping) on a published stage,<br>-- where the app's connection is held to row-level security: BEGIN; SELECT auth.as_system(); ...<br>CREATE OR REPLACE FUNCTION auth.as_system() RETURNS void<br>LANGUAGE sql VOLATILE AS $f$ SELECT pg_catalog.set_config('app.ml_system', 'on', true) $f$;<br><br>-- Dev's pick-your-user list. Refused on a live database.<br>CREATE OR REPLACE FUNCTION auth.simulated_users()<br>RETURNS TABLE (user_key text, email text, name text, roles text[])<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>BEGIN<br>  IF auth.is_live() THEN RAISE EXCEPTION 'magic_links: simulated users are refused on a live database'; END IF;<br>  RETURN QUERY<br>  SELECT (u."app_user_id")::text, lower((u."email_address")::text), (u."display_name")::text, (array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), ''))<br>    FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND (u."email_address") IS NOT NULL<br>   ORDER BY 4, 3, 2;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN;<br>END $f$;<br><br>-- How many active people hold the admin role (the setup screen's "ready to publish").<br>CREATE OR REPLACE FUNCTION auth.admin_count() RETURNS integer<br>LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = pg_catalog, public SET row_security = off AS $f$<br>DECLARE n integer;<br>BEGIN<br>  SELECT count(*) INTO n FROM public."vw_app_users" u<br>   WHERE (coalesce(u."is_active", true)) AND EXISTS (SELECT 1 FROM unnest(array_remove(string_to_array(replace(coalesce(u."app_role"::text, ''), ' ', ''), ','), '')) r WHERE lower(r) = lower('admin'));<br>  RETURN n;<br>EXCEPTION WHEN undefined_table OR undefined_column THEN<br>  RETURN 0;<br>END $f$;<br><br>-- ---------------------------------------------------------------- what policies read<br><br>CREATE OR REPLACE FUNCTION app.session() RETURNS jsonb<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(nullif(current_setting('app.jwt', true), '')::jsonb, '{}'::jsonb) $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_signed_in() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ? 'sub' $f$;<br><br>CREATE OR REPLACE FUNCTION app.user_key() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'sub', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.jwt_email() RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT nullif(app.session() ->> 'email', '') $f$;<br><br>CREATE OR REPLACE FUNCTION app.claim(p_name text) RETURNS text<br>LANGUAGE sql STABLE AS $f$ SELECT app.session() ->> p_name $f$;<br><br>-- The parameter keeps bases' name (required_role): bases' core defines app.has_role too, and CREATE OR REPLACE<br>-- cannot rename a parameter, so on a published stage a different name stops the release.<br>CREATE OR REPLACE FUNCTION app.has_role(required_role text) RETURNS boolean<br>LANGUAGE sql STABLE AS $f$<br>  SELECT EXISTS (SELECT 1 FROM jsonb_array_elements_text(coalesce(app.session() -> 'roles', '[]'::jsonb)) r<br>                  WHERE lower(r) = lower(required_role))<br>$f$;<br><br>CREATE OR REPLACE FUNCTION app.is_admin() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT app.has_role('admin') $f$;<br><br>CREATE OR REPLACE FUNCTION app.is_system() RETURNS boolean<br>LANGUAGE sql STABLE AS $f$ SELECT coalesce(current_setting('app.ml_system', true), '') = 'on' $f$;<br>-- <<< effortless-magic-links<br> | Postgres |
| 04b-customize-policies.sql | Custom | -- >>> effortless-magic-links (04b-customize-policies.sql; written by server/magic-links/scripts/install.mjs from magic-links.config.json: change the config and re-run it, never edit here)<br>-- The database enforces (effortless-magic-links). Becomes the seed's block in the project's<br>-- ERBCustomizations row "04b-customize-policies.sql": Dev runs it after every rebuild (the build<br>-- seeds postgres/04b-customize-policies.sql from the row) and every published stage runs it on<br>-- every publish (update-effortless-schema.sql, section 9, as the database owner), so policies a<br>-- rebuild drops come straight back. Idempotent.<br>--<br>--   * Policies apply to every role that is not the tables' owner or a superuser: on a published<br>--     stage that is the app's own connection (<database>_app); in Dev, where the API connects as a<br>--     superuser, auth.sign_in switches to ml_app, made here when this connection may make roles.<br>--   * every table gets ml_require_signed_in, RESTRICTIVE: whatever else a policy says, nobody who<br>--     is not signed in (or system code, auth.as_system) reads or writes a row.<br>--   * a table with no policy of the project's own also gets ml_allow_all, so out of the box any<br>--     signed-in person can do anything. The moment the project writes a policy for a table (any<br>--     name not starting ml_), that default steps aside and never ORs the stricter rule away.<br>--     (effortless_app_all, the platform's own default for the app role, is not the project's.)<br>--   * the people: you read your own row, an admin reads and changes everyone. The roles: anyone<br>--     signed in reads them, an admin changes them.<br>--   * every vw_* view runs as the caller (security_invoker), or it would walk past all of this.<br><br>DO $ml$<br>DECLARE r record; is_super boolean;<br>BEGIN<br>  IF current_setting('server_version_num')::int < 150000 THEN<br>    RAISE EXCEPTION 'effortless-magic-links needs Postgres 15+ (security_invoker views); found %', current_setting('server_version');<br>  END IF;<br><br>  SELECT rolsuper INTO is_super FROM pg_roles WHERE rolname = current_user;<br>  IF is_super AND NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') THEN<br>    CREATE ROLE ml_app NOLOGIN;<br>  END IF;<br>  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'ml_app') AND is_super THEN<br>    GRANT USAGE ON SCHEMA public, app, auth TO ml_app;<br>    GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ml_app;<br>    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ml_app;<br>    GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO ml_app;<br>    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO ml_app;<br>  END IF;<br><br>  FOR r IN SELECT c.relname, c.relkind<br>             FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace<br>            WHERE n.nspname = 'public' AND c.relkind IN ('r', 'p', 'v') LOOP<br>    IF r.relkind = 'v' THEN<br>      EXECUTE format('ALTER VIEW public.%I SET (security_invoker = true)', r.relname);<br>      CONTINUE;<br>    END IF;<br><br>    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_require_signed_in ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_allow_all ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_people_write ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_read ON public.%I', r.relname);<br>    EXECUTE format('DROP POLICY IF EXISTS ml_roles_write ON public.%I', r.relname);<br><br>    EXECUTE format($p$CREATE POLICY ml_require_signed_in ON public.%I AS RESTRICTIVE FOR ALL<br>      USING ((SELECT app.is_system() OR app.is_signed_in()))<br>      WITH CHECK ((SELECT app.is_system() OR app.is_signed_in()))$p$, r.relname);<br><br>    IF r.relname = 'app_users' THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR ("app_user_id"::text = app.user_key()))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = NULL THEN<br>      EXECUTE format($p$CREATE POLICY ml_people_read ON public.%I FOR SELECT<br>        USING ((SELECT app.is_system() OR app.is_admin()) OR (false))$p$, r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_people_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF r.relname = 'app_roles' THEN<br>      EXECUTE format('CREATE POLICY ml_roles_read ON public.%I FOR SELECT USING (true)', r.relname);<br>      EXECUTE format($p$CREATE POLICY ml_roles_write ON public.%I FOR ALL<br>        USING ((SELECT app.is_system() OR app.is_admin()))<br>        WITH CHECK ((SELECT app.is_system() OR app.is_admin()))$p$, r.relname);<br>    ELSIF NOT EXISTS (SELECT 1 FROM pg_policies<br>                       WHERE schemaname = 'public' AND tablename = r.relname<br>                         AND policyname NOT LIKE 'ml\_%' AND policyname <> 'effortless_app_all') THEN<br>      EXECUTE format('CREATE POLICY ml_allow_all ON public.%I FOR ALL USING (true) WITH CHECK (true)', r.relname);<br>    END IF;<br>  END LOOP;<br>END $ml$;<br>-- <<< effortless-magic-links<br> | Postgres |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Town** | A person's towns (SAAS-PLAN.md). A town is a list of versions (RulebookVersions rows whose Town is this row): each a snapshot of the whole town at a moment, shown at home as a house. The rows are kept in the site's own database, like RulebookVersions; the rulebook file holds none. | — |
| Name | Igual a label. | _Order 1. The town as it is named._ |
| Label | Un atributo definido. | _The town's name, as its owner sees it at home._ |
| App User | Un atributo definido. | _The person whose town it is (an AppUsers row). Only that person sees it and opens its versions._ |
| Created At | Un atributo definido. | _When the town was made._ |
| Started From | Un atributo definido. | _What the town was started from: the name of the template its first version was copied from._ |

## 2 Tipos de hechos

- un **firing kind** referencia exactamente un **rule**
- un **thing** puede referenciar un **portrait**
- un **portrait aliase** referencia exactamente un **portrait**
- un **property** puede referenciar un **thing**
- un **property axiom** referencia exactamente un **firing kind**
- un **property axiom** referencia exactamente un **property**
- un **class definition** puede referenciar un **property**
- un **statement** referencia exactamente un **graph**
- un **statement** referencia exactamente un **thing**
- un **statement** referencia exactamente un **property**
- un **firing** referencia exactamente un **firing kind**
- un **firing** referencia exactamente un **rule**
- un **firing** referencia exactamente un **statement**
- un **disjoint check** referencia exactamente un **graph**
- un **disjoint check** referencia exactamente un **rule**
- un **disjoint check** referencia exactamente un **statement**
- un **vocabulary link** puede referenciar un **thing**
- un **vocabulary link** puede referenciar un **property**
- un **vocabulary link** referencia exactamente un **vocabulary**
- un **competency question** referencia exactamente un **thing**
- un **competency question** referencia exactamente un **property**
- un **scenario** referencia exactamente un **graph**
- un **scenario fact change** referencia exactamente un **scenario**
- un **scenario fact change** referencia exactamente un **thing**
- un **scenario fact change** referencia exactamente un **property**
- un **scenario rule setting** referencia exactamente un **scenario**
- un **scenario rule setting** referencia exactamente un **rule**
- un **scenario pick** referencia exactamente un **scenario**
- un **scenario departure** referencia exactamente un **scenario**
- un **street feature** puede referenciar un **street feature group**
- un **rulebook version** puede referenciar un **engine**
- un **rulebook version** puede referenciar un **town**
- un **ERB table** puede referenciar un **ERB table**
- un **ERB field** puede referenciar un **ERB table**
- un **ERB user** puede referenciar un **ERB role**
- un **ERB role table permission** puede referenciar un **ERB role**
- un **ERB role table permission** puede referenciar un **ERB table**
- un **ERB role field permission** puede referenciar un **ERB role**
- un **ERB role field permission** puede referenciar un **ERB field**
- un **ERB package** puede referenciar un **ERB build phase**
- un **ERB epic** puede referenciar un **ERB package**
- un **ERB feature** puede referenciar un **ERB epic**
- un **ERB feature** puede referenciar un **ERB package**
- un **ERB user story** puede referenciar un **ERB build phase**
- un **ERB user story** puede referenciar un **ERB epic**
- un **ERB user story** puede referenciar un **ERB feature**
- un **ERB user story** puede referenciar un **ERB effort class**
- un **ERB user story** puede referenciar un **ERB user story**
- un **ERB acceptance criterion** puede referenciar un **ERB user story**
- un **ERB acceptance criterion** puede referenciar un **ERB acceptance criterion**
- un **ERB status snapshot** puede referenciar un **ERB build phase**
- un **ERB story dependency** puede referenciar un **ERB user story**
- un **app user** puede referenciar un **app role**
- un **town** referencia exactamente un **app user**

## 3 Reglas operativas

_Las reglas operativas enuncian lo que el negocio **obliga**, **prohíbe** o
aconseja (**debería**). Las reglas estructurales provienen de campos obligatorios y claves
foráneas; las semánticas provienen de la tabla Constraints, cada una apoyada en un booleano
que el libro de reglas ya calcula (referenciado como DR-N en las reglas definitorias)._

### Restricciones estructurales (del esquema)

- Un graph **debe** tener un label; un literal quote; un literal type marker; un built in source text; un user source text; un no conclusions text; un rounds; un big school min size; y un street speed, y registrar si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; si es on; y si es closed.
- Un rule **debe** tener un label; un explanation; y un sort order, y registrar si es enabled y si es un addition.
- Un firing kind **debe** referenciar exactamente un rule.
- Un firing kind **debe** tener un wording y un sort order.
- Un thing **debe** tener un label; un kind; y un sort order.
- Un portrait **debe** tener un display name; un page; un image; y un sort order.
- Un portrait aliase **debe** referenciar exactamente un portrait.
- Un property **debe** tener un label; un property kind; y un sort order, y registrar si es user addable; si tiene un one current value; si es symmetric; y si es transitive.
- Un property axiom **debe** referenciar exactamente un firing kind como su kind.
- Un property axiom **debe** referenciar exactamente un property.
- Un property axiom **debe** referenciar exactamente un property como su first.
- Un class definition **debe** tener un label.
- Un pick group **debe** tener un label; un description; y un sort order.
- Un pick link **debe** tener un from pick; un relation; y un to pick, y registrar si es required.
- Un statement **debe** referenciar exactamente un graph.
- Un statement **debe** referenciar exactamente un thing como su subject.
- Un statement **debe** referenciar exactamente un property.
- Un statement **debe** tener un activation seq y un sort order, y registrar si es listed; si es un built in; si es un detail; y si es stated.
- Un firing **debe** referenciar exactamente un firing kind como su kind.
- Un firing **debe** referenciar exactamente un rule.
- Un firing **debe** referenciar exactamente un statement como su target.
- Un firing **debe** referenciar exactamente un statement como su first.
- Un disjoint check **debe** referenciar exactamente un graph.
- Un disjoint check **debe** referenciar exactamente un rule.
- Un disjoint check **debe** referenciar exactamente un statement como su first.
- Un disjoint check **debe** referenciar exactamente un statement como su second.
- Un vocabulary **debe** tener un label; un namespace; y un sort order.
- Un vocabulary link **debe** referenciar exactamente un vocabulary.
- Un vocabulary link **debe** tener un relation; un local name; y un sort order.
- Un competency question **debe** referenciar exactamente un thing como su subject.
- Un competency question **debe** referenciar exactamente un property.
- Un competency question **debe** referenciar exactamente un thing como su object.
- Un competency question **debe** tener un question; un expected; un rules on; un source; y un sort order.
- Un scenario **debe** referenciar exactamente un graph.
- Un scenario **debe** tener un label; un sort order; un button group; y un fact baseline, y registrar si es primary; si es clears selection; si es clears form message; y si es everyone leaves.
- Un scenario fact change **debe** referenciar exactamente un scenario.
- Un scenario fact change **debe** referenciar exactamente un thing como su subject.
- Un scenario fact change **debe** referenciar exactamente un property.
- Un scenario fact change **debe** tener un action y un sort order, y registrar si es adds to list.
- Un scenario rule setting **debe** referenciar exactamente un scenario.
- Un scenario rule setting **debe** referenciar exactamente un rule.
- Un scenario rule setting **debe** registrar si es enabled.
- Un scenario pick **debe** referenciar exactamente un scenario.
- Un scenario pick **debe** tener un pick kind y un pick, y registrar si es on.
- Un scenario departure **debe** referenciar exactamente un scenario.
- Un scenario departure **debe** tener un thing.
- Un node layout **debe** tener un layout; un node key; un x; y un y.
- Un layout slot **debe** tener un sort order; un x; y un y.
- Un page text **debe** tener un text.
- Un town text **debe** tener un text.
- Un engine **debe** tener un label; un substrate; un description; y un sort order, y registrar si es un default.
- Un rulebook tool **debe** tener un label; un adds; un sort order; y un form.
- Un stop **debe** tener un number; un label; un chip label; un shows; un adds; un editor path; y un form.
- Un street feature group **debe** tener un label; un description; y un sort order.
- Un street feature **debe** tener un label; un description; un switch field; y un sort order.
- Un town template **debe** tener un label; un description; un file; y un sort order, y registrar si es un default y si es un random.
- Un app user **debe** tener un email address, y registrar si es active.
- Un ERB customization **debe** tener un name.
- Un town **debe** referenciar exactamente un app user.
- Un town **debe** tener un label y un created at.

## 4 Reglas definitorias

_Todos los enunciados expresan verdades del dominio de negocio; no son procedimientos
ni imperativos. Se evita «si y solo si» en favor de «solo si» para que una necesidad
unidireccional no se confunda con una equivalencia. Una marca
**⚠︎ mecánica** señala una regla cuya redacción determinista es fiel pero
tosca — una señal para una reescritura opcional, no un defecto._

| ID | Regla declarativa |
|----|------------------|
| **DR-1 Name** | Un graph: name es igual a label. |
| **DR-2 Count of Stated Facts** | Un graph: count of stated facts es el total de in effect unit entre los statements relacionados con el graph. |
| **DR-3 Count of Conclusions** | Un graph: count of conclusions es el total de conclusion unit entre los statements relacionados con el graph. |
| **DR-4 Count of Violations** | Un graph: count of violations es el total de violation unit entre los disjoint checks relacionados con el graph. |
| **DR-5 Is Consistent** | Un graph se considera consistent si el count of violations es 0. |
| **DR-6 Count of Pending Conclusions** | Un graph: count of pending conclusions es el total de pending unit entre los statements relacionados con el graph. |
| **DR-7 Is Complete** | Un graph se considera un complete si el count of pending conclusions es 0. |
| **DR-8 Conclusions Message** | El campo «conclusions message» del graph se determina según la siguiente prioridad:<br>1. el no conclusions text, si el count of conclusions es 0;<br>2. en todos los demás casos, una cadena vacía. |
| **DR-9 Count of Facts to Add** | Un graph: count of facts to add es el total de listed off unit entre los statements relacionados con el graph. |
| **DR-10 Has Facts to Add** | Un graph se considera que tiene un facts to add si el count of facts to add es mayor que 0. |
| **DR-11 Next Fact Sort Order** | Un graph: next fact sort order es el menor valor de sort order entre los statements del graph que son listed off unit. |
| **DR-12 Max Activation Seq** | Un graph: max activation seq es el mayor valor de activation seq entre los statements relacionados con el graph. |
| **DR-13 Next Activation Seq** | Un graph: next activation seq se calcula como el max activation seq más 1. |
| **DR-14 Max Listed Sort Order** | Un graph: max listed sort order es el mayor valor de sort order entre los statements del graph que son listed unit. |
| **DR-15 Next Listed Sort Order** | Un graph: next listed sort order se calcula como el max listed sort order más 1. |
| **DR-16 Max Sort Order** | Un graph: max sort order es el mayor valor de sort order entre los statements relacionados con el graph. |
| **DR-17 Next Candidate Sort Order** | Un graph: next candidate sort order se calcula como el max sort order más 1. |
| **DR-18 Name** | Un rule: name es igual a label. |
| **DR-19 Name** | Un firing kind: name es igual a wording. |
| **DR-20 Rule Enabled** | Un firing kind: rule enabled es verdadero cuando el rule vinculado es enabled. |
| **DR-21 Portrait Name** | Un thing: portrait name es el display name del portrait vinculado. |
| **DR-22 Portrait Page** | Un thing: portrait page — tomado del portrait vinculado. |
| **DR-23 Portrait Image** | Un thing: portrait image — tomado del portrait vinculado. |
| **DR-24 Name** | Un thing: name es igual a label. |
| **DR-25 Node Key** | Un thing: node key es igual a thing ID. |
| **DR-26 Count of Children** | Un thing: count of children es el total de parent unit entre los statements relacionados con el thing. |
| **DR-27 Count of Grandchildren** | Un thing: count of grandchildren es el total de grandparent unit entre los statements relacionados con el thing. |
| **DR-28 Count of Descendants** | Un thing: count of descendants es el total de ancestor unit entre los statements relacionados con el thing. |
| **DR-29 Count As Place** | Un thing: count as place es el total de place unit entre los statements relacionados con el thing. |
| **DR-30 Count As Subject** | Un thing: count as subject es el total de holds unit entre los statements relacionados con el thing. |
| **DR-31 Count As Object** | Un thing: count as object es el total de holds unit entre los statements relacionados con el thing. |
| **DR-32 Is in Graph** | Un thing se considera in graph si se cumple al menos una de las siguientes: el count as subject es mayor que 0 o el count as object es mayor que 0. |
| **DR-33 Node Kind** | El campo «node kind» del thing se determina según la siguiente prioridad:<br>1. una cadena vacía, si el kind está vacío;<br>2. «class», si el kind es «class»;<br>3. «place», si el count as place es mayor que 0;<br>4. en todos los demás casos, «person». |
| **DR-34 Name** | Un portrait: name es igual a display name. |
| **DR-35 Name** | Un portrait aliase: name es igual a portrait alias ID. |
| **DR-36 Name** | Un property: name es igual a label. |
| **DR-37 Name** | Un property axiom: name es igual a property axiom ID. |
| **DR-38 Name** | Un class definition: name es igual a class definition ID. |
| **DR-39 Name** | Un pick group: name es igual a label. |
| **DR-40 Name** | Un pick link: name es igual a pick link ID. |
| **DR-41 Subject Label** | Un statement: subject label — tomado del subject vinculado. |
| **DR-42 Property Label** | Un statement: property label — tomado del property vinculado. |
| **DR-43 Object Label** | Un statement: object label — tomado del object thing vinculado. |
| **DR-44 Property Datatype** | Un statement: property datatype — tomado del property vinculado. |
| **DR-45 Property Has One Current Value** | Un statement: property has one current value es verdadero cuando el property vinculado tiene un one current value. |
| **DR-46 Property is Out of Ontology** | Un statement: property is out of ontology es verdadero cuando el property vinculado es out of ontology. |
| **DR-47 Property Domain Class** | Un statement: property domain class — tomado del property vinculado. |
| **DR-48 Property Range Class** | Un statement: property range class — tomado del property vinculado. |
| **DR-49 Literal Quote** | Un statement: literal quote — tomado del graph vinculado. |
| **DR-50 Literal Type Marker** | Un statement: literal type marker — tomado del graph vinculado. |
| **DR-51 Built in Source Text** | Un statement: built in source text — tomado del graph vinculado. |
| **DR-52 User Source Text** | Un statement: user source text — tomado del graph vinculado. |
| **DR-53 Next Fact Sort Order** | Un statement: next fact sort order — tomado del graph vinculado. |
| **DR-54 Is Literal** | Un statement se considera literal si el object thing está vacío. |
| **DR-55 Object Text** | El campo «object text» del statement se determina según la siguiente prioridad:<br>1. el object value, si el object thing está vacío;<br>2. en todos los demás casos, el object label. |
| **DR-56 Name** | Un statement: name se calcula como el subject label, seguido de un espacio, seguido de el property label, seguido de un espacio, seguido de el object text. |
| **DR-57 Words** | Un statement: words se calcula como el subject label, seguido de un espacio, seguido de el property label, seguido de un espacio, seguido de el literal quote, seguido de el object value, seguido de el literal quote, seguido de el literal type marker, seguido de el property datatype si el object thing está vacío, en todos los demás casos el object label. ⚠︎ mecánica <!-- rulespeak:reword --> |
| **DR-58 Source** | El campo «source» del statement se determina según la siguiente prioridad:<br>1. el built in source text, si el indicador «built in» está activado;<br>2. en todos los demás casos, el user source text. |
| **DR-59 Subject Property Key** | Un statement: subject property key se calcula como el subject, seguido de «|», seguido de el property. |
| **DR-60 Latest Sibling Activation Seq** | Un statement: latest sibling activation seq es el mayor valor de activation seq entre los statements relacionados con el statement. |
| **DR-61 Is in Effect When Stated** | Un statement se considera in effect when stated si se cumple todo lo siguiente: el activation seq es mayor que 0 y se cumple al menos una de las siguientes: el indicador «property has one current value» no está activado o el activation seq es el latest sibling activation seq. |
| **DR-62 Is in Effect** | Un statement se considera in effect si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «property is out of ontology» no está activado; y se cumple al menos una de las siguientes: el indicador «property has one current value» no está activado o el activation seq es el latest sibling activation seq. |
| **DR-63 Listed Unit** | El campo «listed unit» del statement se determina según la siguiente prioridad:<br>1. 1, si el indicador «listed» está activado;<br>2. en todos los demás casos, 0. |
| **DR-64 In Effect Unit** | El campo «in effect unit» del statement se determina según la siguiente prioridad:<br>1. 1, si el indicador «in effect» está activado;<br>2. en todos los demás casos, 0. |
| **DR-65 Listed Off Unit** | El campo «listed off unit» del statement se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «listed» está activado y el indicador «in effect» no está activado;<br>2. en todos los demás casos, 0. |
| **DR-66 Is Next to Add** | Un statement se considera un next to add si se cumple todo lo siguiente: el listed off unit es 1 y el sort order es el next fact sort order. |
| **DR-67 Count of Firings in Round1** | Un statement: count of firings in round1 es el total de fired in round1 unit entre los firings relacionados con el statement. |
| **DR-68 Holds After Round1** | Un statement se considera que cumple: after round1 si se cumple al menos una de las siguientes: el indicador «in effect» está activado o el count of firings in round1 es mayor que 0. |
| **DR-69 Count of Firings in Round2** | Un statement: count of firings in round2 es el total de fired in round2 unit entre los firings relacionados con el statement. |
| **DR-70 Holds After Round2** | Un statement se considera que cumple: after round2 si se cumple al menos una de las siguientes: el indicador «in effect» está activado o el count of firings in round2 es mayor que 0. |
| **DR-71 Count of Firings in Round3** | Un statement: count of firings in round3 es el total de fired in round3 unit entre los firings relacionados con el statement. |
| **DR-72 Holds** | Un statement se considera que cumple: si se cumple al menos una de las siguientes: el indicador «in effect» está activado o el count of firings in round3 es mayor que 0. |
| **DR-73 Is Conclusion** | Un statement se considera un conclusion si se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «in effect» no está activado. |
| **DR-74 Holds Unit** | El campo «holds unit» del statement se determina según la siguiente prioridad:<br>1. 1, si el indicador «holds» está activado;<br>2. en todos los demás casos, 0. |
| **DR-75 Conclusion Unit** | El campo «conclusion unit» del statement se determina según la siguiente prioridad:<br>1. 1, si el indicador «conclusion» está activado;<br>2. en todos los demás casos, 0. |
| **DR-76 Concluded Round** | El campo «concluded round» del statement se determina según la siguiente prioridad:<br>1. 0, si el indicador «in effect» está activado;<br>2. 1, si el indicador «holds after round1» está activado;<br>3. 2, si el indicador «holds after round2» está activado;<br>4. 3, si el indicador «holds» está activado;<br>5. en todos los demás casos, 0. |
| **DR-77 Ancestor Unit** | El campo «ancestor unit» del statement se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «holds» está activado y el property es «isAncestorOf»;<br>2. en todos los demás casos, 0. |
| **DR-78 Parent Unit** | El campo «parent unit» del statement se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «holds» está activado y el property es «isParentOf»;<br>2. en todos los demás casos, 0. |
| **DR-79 Grandparent Unit** | El campo «grandparent unit» del statement se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «holds» está activado y el property es «isGrandparentOf»;<br>2. en todos los demás casos, 0. |
| **DR-80 Place Unit** | El campo «place unit» del statement se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «holds» está activado y el property es «attends»;<br>2. en todos los demás casos, 0. |
| **DR-81 First Round One Order Key** | Un statement: first round one order key es el menor valor de round one order key entre los firings del statement que son round one single fired unit. |
| **DR-82 Snap Position** | El campo «snap position» del statement se determina según la siguiente prioridad:<br>1. el sort order, si el indicador «in effect» está activado;<br>2. 100000 más el first round one order key, si el first round one order key es mayor que 0;<br>3. el concluded round por 1000000 más el sort order, si el indicador «holds» está activado;<br>4. en todos los demás casos, 0. |
| **DR-83 First Fired Order Key** | Un statement: first fired order key es el menor valor de order key entre los firings del statement que son fired unit. |
| **DR-84 Subject Node Key** | Un statement: subject node key es igual a subject. |
| **DR-85 Object Node Key** | El campo «object node key» del statement se determina según la siguiente prioridad:<br>1. «literal|», seguido de el object value, seguido de «|», seguido de el property datatype, si el object thing está vacío;<br>2. en todos los demás casos, el object thing. |
| **DR-86 Object Thing Node Kind** | Un statement: object thing node kind — tomado del object thing vinculado. |
| **DR-87 Object Node Kind** | El campo «object node kind» del statement se determina según la siguiente prioridad:<br>1. «value», si el object thing está vacío;<br>2. en todos los demás casos, el object thing node kind. |
| **DR-88 Object Value Node Label** | Un statement: object value node label — tomado del property vinculado. |
| **DR-89 Count of Violations As First** | Un statement: count of violations as first es el total de violation unit entre los disjoint checks relacionados con el statement. |
| **DR-90 Count of Violations As Second** | Un statement: count of violations as second es el total de violation unit entre los disjoint checks relacionados con el statement. |
| **DR-91 Is in Contradiction** | Un statement se considera in contradiction si se cumple al menos una de las siguientes: el count of violations as first es mayor que 0 o el count of violations as second es mayor que 0. |
| **DR-92 Count of Pending Firings** | Un statement: count of pending firings es el total de pending unit entre los firings relacionados con el statement. |
| **DR-93 Pending Unit** | El campo «pending unit» del statement se determina según la siguiente prioridad:<br>1. 1, si el count of pending firings es mayor que 0;<br>2. en todos los demás casos, 0. |
| **DR-94 Rule Enabled** | Un firing: rule enabled es verdadero cuando el rule vinculado es enabled. |
| **DR-95 Kind Wording** | Un firing: kind wording — tomado del kind vinculado. |
| **DR-96 Kind Sort Order** | Un firing: kind sort order — tomado del kind vinculado. |
| **DR-97 Target Subject Label** | Un firing: target subject label — tomado del target vinculado. |
| **DR-98 Target Property Label** | Un firing: target property label — tomado del target vinculado. |
| **DR-99 Target Object Text** | Un firing: target object text — tomado del target vinculado. |
| **DR-100 Target is Conclusion** | Un firing: target is conclusion es verdadero cuando el target vinculado es un conclusion. |
| **DR-101 Target Subject Node Key** | Un firing: target subject node key — tomado del target vinculado. |
| **DR-102 Target Object Node Key** | Un firing: target object node key — tomado del target vinculado. |
| **DR-103 Target First Fired Order Key** | Un firing: target first fired order key — tomado del target vinculado. |
| **DR-104 First Words** | Un firing: first words — tomado del first vinculado. |
| **DR-105 Second Words** | Un firing: second words — tomado del second vinculado. |
| **DR-106 First is in Effect** | Un firing: first is in effect es verdadero cuando el first vinculado es in effect. |
| **DR-107 First Property** | Un firing: first property — tomado del first vinculado. |
| **DR-108 First Property Domain Class** | Un firing: first property domain class — tomado del first vinculado. |
| **DR-109 First Property Range Class** | Un firing: first property range class — tomado del first vinculado. |
| **DR-110 First Sort Order** | Un firing: first sort order — tomado del first vinculado. |
| **DR-111 Second is in Effect** | Un firing: second is in effect es verdadero cuando el second vinculado es in effect. |
| **DR-112 First Holds After Round1** | Un firing: first holds after round1 es verdadero cuando el first vinculado es holds after round1. |
| **DR-113 Second Holds After Round1** | Un firing: second holds after round1 es verdadero cuando el second vinculado es holds after round1. |
| **DR-114 First Holds After Round2** | Un firing: first holds after round2 es verdadero cuando el first vinculado es holds after round2. |
| **DR-115 Second Holds After Round2** | Un firing: second holds after round2 es verdadero cuando el second vinculado es holds after round2. |
| **DR-116 First Holds** | Un firing: first holds es verdadero cuando el first vinculado es holds. |
| **DR-117 Second Holds** | Un firing: second holds es verdadero cuando el second vinculado es holds. |
| **DR-118 Target Holds** | Un firing: target holds es verdadero cuando el target vinculado es holds. |
| **DR-119 Target Property** | Un firing: target property — tomado del target vinculado. |
| **DR-120 Target Property is Out of Ontology** | Un firing: target property is out of ontology es verdadero cuando el target vinculado es out of ontology. |
| **DR-121 Applies** | Un firing se considera que cumple: si se cumple todo lo siguiente: el indicador «rule enabled» está activado y el indicador «target property is out of ontology» no está activado. |
| **DR-122 First Snap Position** | Un firing: first snap position — tomado del first vinculado. |
| **DR-123 Second Snap Position** | Un firing: second snap position — tomado del second vinculado. |
| **DR-124 Fired in Round1 Unit** | El campo «fired in round1 unit» del firing se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «applies» está activado; el indicador «first is in effect» está activado; y se cumple al menos una de las siguientes: el second está vacío o el indicador «second is in effect» está activado;<br>2. en todos los demás casos, 0. |
| **DR-125 Fired in Round2 Unit** | El campo «fired in round2 unit» del firing se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «applies» está activado; el indicador «first holds after round1» está activado; y se cumple al menos una de las siguientes: el second está vacío o el indicador «second holds after round1» está activado;<br>2. en todos los demás casos, 0. |
| **DR-126 Fired in Round3 Unit** | El campo «fired in round3 unit» del firing se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «applies» está activado; el indicador «first holds after round2» está activado; y se cumple al menos una de las siguientes: el second está vacío o el indicador «second holds after round2» está activado;<br>2. en todos los demás casos, 0. |
| **DR-127 Round One Single Fired Unit** | El campo «round one single fired unit» del firing se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el fired in round1 unit es 1 y el second está vacío;<br>2. en todos los demás casos, 0. |
| **DR-128 Round One Order Key** | Un firing: round one order key se calcula como el first sort order por 10 más el kind sort order. |
| **DR-129 Pending Unit** | El campo «pending unit» del firing se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «applies» está activado; el indicador «first holds» está activado; se cumple al menos una de las siguientes: el second está vacío o el indicador «second holds» está activado; y el indicador «target holds» no está activado;<br>2. en todos los demás casos, 0. |
| **DR-130 Fired Unit** | Un firing: fired unit es igual a fired in round3 unit. |
| **DR-131 Round** | El campo «round» del firing se determina según la siguiente prioridad:<br>1. 1, si el fired in round1 unit es 1;<br>2. 2, si el fired in round2 unit es 1;<br>3. 3, si el fired in round3 unit es 1;<br>4. en todos los demás casos, 0. |
| **DR-132 Order Key** | Un firing: order key se calcula como el round por 1000000000000000 más el first snap position por 100000000 más el kind sort order por 10000000 más 0 si el second está vacío, en todos los demás casos el second snap position. |
| **DR-133 Is Chosen** | Un firing se considera un chosen si se cumple todo lo siguiente: el fired unit es 1; el indicador «target is conclusion» está activado; y el order key es el target first fired order key. |
| **DR-134 Card Text** | El campo «card text» del firing se determina según la siguiente prioridad:<br>1. «Worked out by the », seguido de el kind wording, seguido de « from “», seguido de el first words, seguido de «”», seguido de « and “», seguido de el second words, seguido de «”» si se cumple al menos una de las siguientes: el kind es «chain» o el kind es «transitive», en todos los demás casos « and “», seguido de el first property, seguido de « has domain », seguido de el first property domain class, seguido de «”» si el kind es «domain», en todos los demás casos « and “», seguido de el first property, seguido de « has range », seguido de el first property range class, seguido de «”» si el kind es «range», en todos los demás casos « and “», seguido de el first property, seguido de « is a subproperty of », seguido de el target property, seguido de «”», seguido de un punto, si el indicador «chosen» está activado;<br>2. en todos los demás casos, una cadena vacía. ⚠︎ mecánica <!-- rulespeak:reword --> |
| **DR-135 Name** | Un firing: name es igual a firing ID. |
| **DR-136 Rule Enabled** | Un disjoint check: rule enabled es verdadero cuando el rule vinculado es enabled. |
| **DR-137 First Holds** | Un disjoint check: first holds es verdadero cuando el first vinculado es holds. |
| **DR-138 Second Holds** | Un disjoint check: second holds es verdadero cuando el second vinculado es holds. |
| **DR-139 Subject Label** | Un disjoint check: subject label — tomado del first vinculado. |
| **DR-140 Object Label** | Un disjoint check: object label — tomado del first vinculado. |
| **DR-141 Violation Unit** | El campo «violation unit» del disjoint check se determina según la siguiente prioridad:<br>1. 1, si se cumple todo lo siguiente: el indicador «rule enabled» está activado; el indicador «first holds» está activado; y el indicador «second holds» está activado;<br>2. en todos los demás casos, 0. |
| **DR-142 Alarm Text** | El campo «alarm text» del disjoint check se determina según la siguiente prioridad:<br>1. «Contradiction found. », seguido de el subject label, seguido de « is recorded as both parent and spouse of », seguido de el object label, seguido de «. Check those facts and the selected disjoint rule.», si el violation unit es 1;<br>2. en todos los demás casos, una cadena vacía. |
| **DR-143 Name** | Un disjoint check: name es igual a disjoint check ID. |
| **DR-144 Name** | Un vocabulary: name es igual a label. |
| **DR-145 Namespace** | Un vocabulary link: namespace — tomado del vocabulary vinculado. |
| **DR-146 Thing Label** | Un vocabulary link: thing label — tomado del thing vinculado. |
| **DR-147 Property Label** | Un vocabulary link: property label — tomado del property vinculado. |
| **DR-148 Curie** | Un vocabulary link: curie se calcula como el vocabulary, seguido de «:», seguido de el local name. |
| **DR-149 Term Label** | El campo «term label» del vocabulary link se determina según la siguiente prioridad:<br>1. el property label, si el thing está vacío;<br>2. en todos los demás casos, el thing label. |
| **DR-150 Name** | Un vocabulary link: name se calcula como el term label, seguido de un espacio, seguido de el relation, seguido de un espacio, seguido de la curie. |
| **DR-151 Name** | Un scenario: name es igual a label. |
| **DR-152 Graph Has Facts to Add** | Un scenario: graph has facts to add es verdadero cuando el graph vinculado tiene un facts to add. |
| **DR-153 Is Available** | Un scenario se considera available si se cumple al menos una de las siguientes: el fact baseline no es «next» o el indicador «graph has facts to add» está activado. |
| **DR-154 Name** | Un scenario fact change: name es igual a scenario fact change ID. |
| **DR-155 Name** | Un scenario rule setting: name es igual a scenario rule setting ID. |
| **DR-156 Name** | Un scenario pick: name es igual a scenario pick ID. |
| **DR-157 Name** | Un scenario departure: name es igual a scenario departure ID. |
| **DR-158 Name** | Un node layout: name es igual a node layout ID. |
| **DR-159 Name** | Un layout slot: name es igual a layout slot ID. |
| **DR-160 Name** | Un page text: name es igual a page text ID. |
| **DR-161 Name** | Un town text: name es igual a town text ID. |
| **DR-162 Name** | Un engine: name es igual a label. |
| **DR-163 Name** | Un rulebook tool: name es igual a label. |
| **DR-164 Name** | Un stop: name es igual a label. |
| **DR-165 Name** | Un street feature group: name es igual a label. |
| **DR-166 Name** | Un street feature: name es igual a label. |
| **DR-167 Name** | Un town template: name es igual a label. |
| **DR-168 Name** | Un rulebook version: name se calcula como «v», seguido de el number. |
| **DR-169 Name** | Un rulebook edit: name se calcula como el table name, seguido de un espacio, seguido de el row key. |
| **DR-170 Name** | Un app user: name es igual a display name. |
| **DR-171 Name** | Un app role: name es igual a title. |
| **DR-172 Name** | Un town: name es igual a label. |

## 5 Trazabilidad al esquema

_La columna de expresión es la definición de la regla en notación Documentación —
la misma lógica que almacena el libro de reglas, escrita para un lector de negocio._

| Elemento del esquema | Tipo | Expresión |
|----------------|------|------------|
| **Graphs.Name** | fórmula | `Label` |
| **Graphs.CountOfStatedFacts** | agregado | `Sum(Statements.InEffectUnit via Graph)` |
| **Graphs.CountOfConclusions** | agregado | `Sum(Statements.ConclusionUnit via Graph)` |
| **Graphs.CountOfViolations** | agregado | `Sum(DisjointChecks.ViolationUnit via Graph)` |
| **Graphs.IsConsistent** | fórmula | `CountOfViolations = 0` |
| **Graphs.CountOfPendingConclusions** | agregado | `Sum(Statements.PendingUnit via Graph)` |
| **Graphs.IsComplete** | fórmula | `CountOfPendingConclusions = 0` |
| **Graphs.ConclusionsMessage** | fórmula | `If(CountOfConclusions = 0, NoConclusionsText, "")` |
| **Graphs.CountOfFactsToAdd** | agregado | `Sum(Statements.ListedOffUnit via Graph)` |
| **Graphs.HasFactsToAdd** | fórmula | `CountOfFactsToAdd > 0` |
| **Graphs.NextFactSortOrder** | agregado | `Min(Statements.SortOrder via Graph)` |
| **Graphs.MaxActivationSeq** | agregado | `Max(Statements.ActivationSeq via Graph)` |
| **Graphs.NextActivationSeq** | fórmula | `MaxActivationSeq + 1` |
| **Graphs.MaxListedSortOrder** | agregado | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextListedSortOrder** | fórmula | `MaxListedSortOrder + 1` |
| **Graphs.MaxSortOrder** | agregado | `Max(Statements.SortOrder via Graph)` |
| **Graphs.NextCandidateSortOrder** | fórmula | `MaxSortOrder + 1` |
| **Rules.Name** | fórmula | `Label` |
| **FiringKinds.Name** | fórmula | `Wording` |
| **FiringKinds.RuleEnabled** | búsqueda | `Lookup(Rules.IsEnabled via Rule)` |
| **Things.PortraitName** | búsqueda | `Lookup(Portraits.DisplayName via Portrait)` |
| **Things.PortraitPage** | búsqueda | `Lookup(Portraits.Page via Portrait)` |
| **Things.PortraitImage** | búsqueda | `Lookup(Portraits.Image via Portrait)` |
| **Things.Name** | fórmula | `Label` |
| **Things.NodeKey** | fórmula | `ThingId` |
| **Things.CountOfChildren** | agregado | `Sum(Statements.ParentUnit via Subject)` |
| **Things.CountOfGrandchildren** | agregado | `Sum(Statements.GrandparentUnit via Subject)` |
| **Things.CountOfDescendants** | agregado | `Sum(Statements.AncestorUnit via Subject)` |
| **Things.CountAsPlace** | agregado | `Sum(Statements.PlaceUnit via ObjectThing)` |
| **Things.CountAsSubject** | agregado | `Sum(Statements.HoldsUnit via Subject)` |
| **Things.CountAsObject** | agregado | `Sum(Statements.HoldsUnit via ObjectThing)` |
| **Things.IsInGraph** | fórmula | `Or(CountAsSubject > 0, CountAsObject > 0)` |
| **Things.NodeKind** | fórmula | `If(Kind = "", "", If(Kind = "class", "class", If(CountAsPlace > 0, "place", "person")))` |
| **Portraits.Name** | fórmula | `DisplayName` |
| **PortraitAliases.Name** | fórmula | `PortraitAliasId` |
| **Properties.Name** | fórmula | `Label` |
| **PropertyAxioms.Name** | fórmula | `PropertyAxiomId` |
| **ClassDefinitions.Name** | fórmula | `ClassDefinitionId` |
| **PickGroups.Name** | fórmula | `Label` |
| **PickLinks.Name** | fórmula | `PickLinkId` |
| **Statements.SubjectLabel** | búsqueda | `Lookup(Things.Label via Subject)` |
| **Statements.PropertyLabel** | búsqueda | `Lookup(Properties.Label via Property)` |
| **Statements.ObjectLabel** | búsqueda | `Lookup(Things.Label via ObjectThing)` |
| **Statements.PropertyDatatype** | búsqueda | `Lookup(Properties.Datatype via Property)` |
| **Statements.PropertyHasOneCurrentValue** | búsqueda | `Lookup(Properties.HasOneCurrentValue via Property)` |
| **Statements.PropertyIsOutOfOntology** | búsqueda | `Lookup(Properties.IsOutOfOntology via Property)` |
| **Statements.PropertyDomainClass** | búsqueda | `Lookup(Properties.DomainClass via Property)` |
| **Statements.PropertyRangeClass** | búsqueda | `Lookup(Properties.RangeClass via Property)` |
| **Statements.LiteralQuote** | búsqueda | `Lookup(Graphs.LiteralQuote via Graph)` |
| **Statements.LiteralTypeMarker** | búsqueda | `Lookup(Graphs.LiteralTypeMarker via Graph)` |
| **Statements.BuiltInSourceText** | búsqueda | `Lookup(Graphs.BuiltInSourceText via Graph)` |
| **Statements.UserSourceText** | búsqueda | `Lookup(Graphs.UserSourceText via Graph)` |
| **Statements.NextFactSortOrder** | búsqueda | `Lookup(Graphs.NextFactSortOrder via Graph)` |
| **Statements.IsLiteral** | fórmula | `ObjectThing = ""` |
| **Statements.ObjectText** | fórmula | `If(ObjectThing = "", ObjectValue, ObjectLabel)` |
| **Statements.Name** | fórmula | `Concat(SubjectLabel, " ", PropertyLabel, " ", ObjectText)` |
| **Statements.Words** | fórmula | `Concat(SubjectLabel, " ", PropertyLabel, " ", If(ObjectThing = "", Concat(LiteralQuote, ObjectValue, LiteralQuote, LiteralTypeMarker, PropertyDatatype), ObjectLabel))` |
| **Statements.Source** | fórmula | `If(IsBuiltIn, BuiltInSourceText, UserSourceText)` |
| **Statements.SubjectPropertyKey** | fórmula | `Concat(Subject, "\|", Property)` |
| **Statements.LatestSiblingActivationSeq** | agregado | `Max(Statements.ActivationSeq via SubjectPropertyKey)` |
| **Statements.IsInEffectWhenStated** | fórmula | `And(ActivationSeq > 0, Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.IsInEffect** | fórmula | `And(IsStated, Not(PropertyIsOutOfOntology), Or(Not(PropertyHasOneCurrentValue), ActivationSeq = LatestSiblingActivationSeq))` |
| **Statements.ListedUnit** | fórmula | `If(IsListed, 1, 0)` |
| **Statements.InEffectUnit** | fórmula | `If(IsInEffect, 1, 0)` |
| **Statements.ListedOffUnit** | fórmula | `If(And(IsListed, Not(IsInEffect)), 1, 0)` |
| **Statements.IsNextToAdd** | fórmula | `And(ListedOffUnit = 1, SortOrder = NextFactSortOrder)` |
| **Statements.CountOfFiringsInRound1** | agregado | `Sum(Firings.FiredInRound1Unit via Target)` |
| **Statements.HoldsAfterRound1** | fórmula | `If(Or(IsInEffect, CountOfFiringsInRound1 > 0), True())` |
| **Statements.CountOfFiringsInRound2** | agregado | `Sum(Firings.FiredInRound2Unit via Target)` |
| **Statements.HoldsAfterRound2** | fórmula | `If(Or(IsInEffect, CountOfFiringsInRound2 > 0), True())` |
| **Statements.CountOfFiringsInRound3** | agregado | `Sum(Firings.FiredInRound3Unit via Target)` |
| **Statements.Holds** | fórmula | `If(Or(IsInEffect, CountOfFiringsInRound3 > 0), True())` |
| **Statements.IsConclusion** | fórmula | `If(And(Holds, Not(IsInEffect)), True())` |
| **Statements.HoldsUnit** | fórmula | `If(Holds, 1, 0)` |
| **Statements.ConclusionUnit** | fórmula | `If(IsConclusion, 1, 0)` |
| **Statements.ConcludedRound** | fórmula | `If(IsInEffect, 0, If(HoldsAfterRound1, 1, If(HoldsAfterRound2, 2, If(Holds, 3, 0))))` |
| **Statements.AncestorUnit** | fórmula | `If(And(Holds, Property = "isAncestorOf"), 1, 0)` |
| **Statements.ParentUnit** | fórmula | `If(And(Holds, Property = "isParentOf"), 1, 0)` |
| **Statements.GrandparentUnit** | fórmula | `If(And(Holds, Property = "isGrandparentOf"), 1, 0)` |
| **Statements.PlaceUnit** | fórmula | `If(And(Holds, Property = "attends"), 1, 0)` |
| **Statements.FirstRoundOneOrderKey** | agregado | `Min(Firings.RoundOneOrderKey via Target)` |
| **Statements.SnapPosition** | fórmula | `If(IsInEffect, SortOrder, If(FirstRoundOneOrderKey > 0, 100000 + FirstRoundOneOrderKey, If(Holds, ConcludedRound * 1000000 + SortOrder, 0)))` |
| **Statements.FirstFiredOrderKey** | agregado | `Min(Firings.OrderKey via Target)` |
| **Statements.SubjectNodeKey** | fórmula | `Subject` |
| **Statements.ObjectNodeKey** | fórmula | `If(ObjectThing = "", Concat("literal\|", ObjectValue, "\|", PropertyDatatype), ObjectThing)` |
| **Statements.ObjectThingNodeKind** | búsqueda | `Lookup(Things.NodeKind via ObjectThing)` |
| **Statements.ObjectNodeKind** | fórmula | `If(ObjectThing = "", "value", ObjectThingNodeKind)` |
| **Statements.ObjectValueNodeLabel** | búsqueda | `Lookup(Properties.ValueNodeLabel via Property)` |
| **Statements.CountOfViolationsAsFirst** | agregado | `Sum(DisjointChecks.ViolationUnit via First)` |
| **Statements.CountOfViolationsAsSecond** | agregado | `Sum(DisjointChecks.ViolationUnit via Second)` |
| **Statements.IsInContradiction** | fórmula | `Or(CountOfViolationsAsFirst > 0, CountOfViolationsAsSecond > 0)` |
| **Statements.CountOfPendingFirings** | agregado | `Sum(Firings.PendingUnit via Target)` |
| **Statements.PendingUnit** | fórmula | `If(CountOfPendingFirings > 0, 1, 0)` |
| **Firings.RuleEnabled** | búsqueda | `Lookup(Rules.IsEnabled via Rule)` |
| **Firings.KindWording** | búsqueda | `Lookup(FiringKinds.Wording via Kind)` |
| **Firings.KindSortOrder** | búsqueda | `Lookup(FiringKinds.SortOrder via Kind)` |
| **Firings.TargetSubjectLabel** | búsqueda | `Lookup(Statements.SubjectLabel via Target)` |
| **Firings.TargetPropertyLabel** | búsqueda | `Lookup(Statements.PropertyLabel via Target)` |
| **Firings.TargetObjectText** | búsqueda | `Lookup(Statements.ObjectText via Target)` |
| **Firings.TargetIsConclusion** | búsqueda | `Lookup(Statements.IsConclusion via Target)` |
| **Firings.TargetSubjectNodeKey** | búsqueda | `Lookup(Statements.SubjectNodeKey via Target)` |
| **Firings.TargetObjectNodeKey** | búsqueda | `Lookup(Statements.ObjectNodeKey via Target)` |
| **Firings.TargetFirstFiredOrderKey** | búsqueda | `Lookup(Statements.FirstFiredOrderKey via Target)` |
| **Firings.FirstWords** | búsqueda | `Lookup(Statements.Words via First)` |
| **Firings.SecondWords** | búsqueda | `Lookup(Statements.Words via Second)` |
| **Firings.FirstIsInEffect** | búsqueda | `Lookup(Statements.IsInEffect via First)` |
| **Firings.FirstProperty** | búsqueda | `Lookup(Statements.Property via First)` |
| **Firings.FirstPropertyDomainClass** | búsqueda | `Lookup(Statements.PropertyDomainClass via First)` |
| **Firings.FirstPropertyRangeClass** | búsqueda | `Lookup(Statements.PropertyRangeClass via First)` |
| **Firings.FirstSortOrder** | búsqueda | `Lookup(Statements.SortOrder via First)` |
| **Firings.SecondIsInEffect** | búsqueda | `Lookup(Statements.IsInEffect via Second)` |
| **Firings.FirstHoldsAfterRound1** | búsqueda | `Lookup(Statements.HoldsAfterRound1 via First)` |
| **Firings.SecondHoldsAfterRound1** | búsqueda | `Lookup(Statements.HoldsAfterRound1 via Second)` |
| **Firings.FirstHoldsAfterRound2** | búsqueda | `Lookup(Statements.HoldsAfterRound2 via First)` |
| **Firings.SecondHoldsAfterRound2** | búsqueda | `Lookup(Statements.HoldsAfterRound2 via Second)` |
| **Firings.FirstHolds** | búsqueda | `Lookup(Statements.Holds via First)` |
| **Firings.SecondHolds** | búsqueda | `Lookup(Statements.Holds via Second)` |
| **Firings.TargetHolds** | búsqueda | `Lookup(Statements.Holds via Target)` |
| **Firings.TargetProperty** | búsqueda | `Lookup(Statements.Property via Target)` |
| **Firings.TargetPropertyIsOutOfOntology** | búsqueda | `Lookup(Statements.PropertyIsOutOfOntology via Target)` |
| **Firings.Applies** | fórmula | `And(RuleEnabled, Not(TargetPropertyIsOutOfOntology))` |
| **Firings.FirstSnapPosition** | búsqueda | `Lookup(Statements.SnapPosition via First)` |
| **Firings.SecondSnapPosition** | búsqueda | `Lookup(Statements.SnapPosition via Second)` |
| **Firings.FiredInRound1Unit** | fórmula | `If(And(Applies, FirstIsInEffect, Or(Second = "", SecondIsInEffect)), 1, 0)` |
| **Firings.FiredInRound2Unit** | fórmula | `If(And(Applies, FirstHoldsAfterRound1, Or(Second = "", SecondHoldsAfterRound1)), 1, 0)` |
| **Firings.FiredInRound3Unit** | fórmula | `If(And(Applies, FirstHoldsAfterRound2, Or(Second = "", SecondHoldsAfterRound2)), 1, 0)` |
| **Firings.RoundOneSingleFiredUnit** | fórmula | `If(And(FiredInRound1Unit = 1, Second = ""), 1, 0)` |
| **Firings.RoundOneOrderKey** | fórmula | `FirstSortOrder * 10 + KindSortOrder` |
| **Firings.PendingUnit** | fórmula | `If(And(Applies, FirstHolds, Or(Second = "", SecondHolds), Not(TargetHolds)), 1, 0)` |
| **Firings.FiredUnit** | fórmula | `FiredInRound3Unit` |
| **Firings.Round** | fórmula | `If(FiredInRound1Unit = 1, 1, If(FiredInRound2Unit = 1, 2, If(FiredInRound3Unit = 1, 3, 0)))` |
| **Firings.OrderKey** | fórmula | `Round * 1000000000000000 + FirstSnapPosition * 100000000 + KindSortOrder * 10000000 + If(Second = "", 0, SecondSnapPosition)` |
| **Firings.IsChosen** | fórmula | `And(FiredUnit = 1, TargetIsConclusion, OrderKey = TargetFirstFiredOrderKey)` |
| **Firings.CardText** | fórmula | `If(IsChosen, Concat("Worked out by the ", KindWording, " from “", FirstWords, "”", If(Or(Kind = "chain", Kind = "transitive"), Concat(" and “", SecondWords, "”"), If(Kind = "domain", Concat(" and “", FirstProperty, " has domain ", FirstPropertyDomainClass, "”"), If(Kind = "range", Concat(" and “", FirstProperty, " has range ", FirstPropertyRangeClass, "”"), If(Kind = "subproperty", Concat(" and “", FirstProperty, " is a subproperty of ", TargetProperty, "”"), "")))), "."), "")` |
| **Firings.Name** | fórmula | `FiringId` |
| **DisjointChecks.RuleEnabled** | búsqueda | `Lookup(Rules.IsEnabled via Rule)` |
| **DisjointChecks.FirstHolds** | búsqueda | `Lookup(Statements.Holds via First)` |
| **DisjointChecks.SecondHolds** | búsqueda | `Lookup(Statements.Holds via Second)` |
| **DisjointChecks.SubjectLabel** | búsqueda | `Lookup(Statements.SubjectLabel via First)` |
| **DisjointChecks.ObjectLabel** | búsqueda | `Lookup(Statements.ObjectLabel via First)` |
| **DisjointChecks.ViolationUnit** | fórmula | `If(And(RuleEnabled, FirstHolds, SecondHolds), 1, 0)` |
| **DisjointChecks.AlarmText** | fórmula | `If(ViolationUnit = 1, Concat("Contradiction found. ", SubjectLabel, " is recorded as both parent and spouse of ", ObjectLabel, ". Check those facts and the selected disjoint rule."), "")` |
| **DisjointChecks.Name** | fórmula | `DisjointCheckId` |
| **Vocabularies.Name** | fórmula | `Label` |
| **VocabularyLinks.Namespace** | búsqueda | `Lookup(Vocabularies.Namespace via Vocabulary)` |
| **VocabularyLinks.ThingLabel** | búsqueda | `Lookup(Things.Label via Thing)` |
| **VocabularyLinks.PropertyLabel** | búsqueda | `Lookup(Properties.Label via Property)` |
| **VocabularyLinks.Curie** | fórmula | `Concat(Vocabulary, ":", LocalName)` |
| **VocabularyLinks.TermLabel** | fórmula | `If(Thing = "", PropertyLabel, ThingLabel)` |
| **VocabularyLinks.Name** | fórmula | `Concat(TermLabel, " ", Relation, " ", Curie)` |
| **Scenarios.Name** | fórmula | `Label` |
| **Scenarios.GraphHasFactsToAdd** | búsqueda | `Lookup(Graphs.HasFactsToAdd via Graph)` |
| **Scenarios.IsAvailable** | fórmula | `Or(FactBaseline <> "next", GraphHasFactsToAdd)` |
| **ScenarioFactChanges.Name** | fórmula | `ScenarioFactChangeId` |
| **ScenarioRuleSettings.Name** | fórmula | `ScenarioRuleSettingId` |
| **ScenarioPicks.Name** | fórmula | `ScenarioPickId` |
| **ScenarioDepartures.Name** | fórmula | `ScenarioDepartureId` |
| **NodeLayouts.Name** | fórmula | `NodeLayoutId` |
| **LayoutSlots.Name** | fórmula | `LayoutSlotId` |
| **PageTexts.Name** | fórmula | `PageTextId` |
| **TownTexts.Name** | fórmula | `TownTextId` |
| **Engines.Name** | fórmula | `Label` |
| **RulebookTools.Name** | fórmula | `Label` |
| **Stops.Name** | fórmula | `Label` |
| **StreetFeatureGroups.Name** | fórmula | `Label` |
| **StreetFeatures.Name** | fórmula | `Label` |
| **TownTemplates.Name** | fórmula | `Label` |
| **RulebookVersions.Name** | fórmula | `Concat("v", Number)` |
| **RulebookEdits.Name** | fórmula | `Concat(TableName, " ", RowKey)` |
| **AppUsers.Name** | fórmula | `DisplayName` |
| **AppRoles.Name** | fórmula | `Title` |
| **Towns.Name** | fórmula | `Label` |

---

> **RuleSpeak®** — la notación declarativa de reglas de negocio creada por **Ronald G. Ross**, conforme a las convenciones de **SBVR** — llegará pronto. Mientras tanto, esta página muestra la documentación habitual. [www.RonRoss.info](https://www.RonRoss.info)
