# 📘 Effortless Towns: the concept form — Documentation

_This ontology in the concept form: a table of individuals, a table per class, a table or a column per property, and ERBTables and ERBFields for what the structure cannot say. orchestration/ontology_form.py wrote it; injecting it over the ontology brings the ontology's things, properties, axioms and facts in line with these tables._

> Règles métier déclaratives générées à partir du livre de règles. Chaque énoncé
> exprime une vérité du domaine métier — ce n'est ni une procédure ni un impératif.
> Les formules du livre de règles sont l'unique source de vérité ; ce document en
> est la lecture en langage clair.

## 1 Vocabulaire métier

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Thing** | Every individual of the ontology (owl:Thing). A class's table lists the individuals that belong to it. | — |
| Label | Un attribut défini. | _The name the page shows._ |
| Sort Order | Un attribut défini. | _Position in the cast._ |
| Portrait | Un attribut défini. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Un attribut défini. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Is Carried | Vrai lorsque une chaîne vide. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Badge | Un attribut défini. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |

<details open>
<summary>Données d'exemple</summary>

| Label | Sort Order | Sub Class of | Is Carried | Badge |
|---|---|---|---|---|
| Otto | 1 | — | false | — |
| Martin | 2 | — | false | — |
| Clara | 3 | — | false | — |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Person** | The class Person: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Un attribut défini. | _The individual's row in Things._ |
| Is Asserted | Vrai lorsque une chaîne vide. | _True when a fact states it is a Person. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |
| has Favorite Color | Un attribut défini. | _has favorite color: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |
| has Address | Un attribut défini. | _has address: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |
| is Juggler | Vrai lorsque une chaîne vide. | _is juggler: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |

<details open>
<summary>Données d'exemple</summary>

| Is Asserted | has Favorite Color | has Address | is Juggler |
|---|---|---|---|
| false | — | 14 Old Mill Rd | — |
| false | — | 12 Old Mill Rd | — |
| false | — | 12 Old Mill Rd | — |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Building** | The class Building: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Un attribut défini. | _The individual's row in Things._ |
| Is Asserted | Vrai lorsque une chaîne vide. | _True when a fact states it is a Building. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **School** | The class School: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Un attribut défini. | _The individual's row in Things._ |
| Is Asserted | Vrai lorsque une chaîne vide. | _True when a fact states it is a School. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

<details open>
<summary>Données d'exemple</summary>

| Is Asserted |
|---|
| false |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Student** | The class Student: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Un attribut défini. | _The individual's row in Things._ |
| Is Asserted | Vrai lorsque une chaîne vide. | _True when a fact states it is a Student. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |
| has Grade Level | Un attribut défini. | _has grade level: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |
| has Role | Un attribut défini. | _has role: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |

<details open>
<summary>Données d'exemple</summary>

| Is Asserted | has Grade Level | has Role |
|---|---|---|
| false | 3 | Band leader |
| false | 3 | — |
| false | 3 | — |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Teacher** | The class Teacher: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Un attribut défini. | _The individual's row in Things._ |
| Is Asserted | Vrai lorsque une chaîne vide. | _True when a fact states it is a Teacher. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

<details open>
<summary>Données d'exemple</summary>

| Is Asserted |
|---|
| true |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Bandstand** | The class Bandstand: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Un attribut défini. | _The individual's row in Things._ |
| Is Asserted | Vrai lorsque une chaîne vide. | _True when a fact states it is a Bandstand. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

<details open>
<summary>Données d'exemple</summary>

| Is Asserted |
|---|
| true |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **is Parent of** | is parent of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **is Child of** | is child of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **is Spouse of** | is spouse of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **is Friend of** | is friend of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **attend** | attends: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **is Grandparent of** | is grandparent of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **is Ancestor of** | is ancestor of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **is Sibling of** | is sibling of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **teach** | teaches: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **is Classmate of** | is classmate of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **plays At** | plays at: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Un attribut défini. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Un attribut défini. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | Un attribut défini. | _The name the portrait goes by._ |
| Page | Un attribut défini. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | Un attribut défini. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | Un attribut défini. | _Position in the credits._ |
| Name | Identique à display name. | _Order 1. The portrait's name._ |

<details open>
<summary>Données d'exemple</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Otto Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Belder%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bbald%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f2c7a5%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%236b7a5a%26quot%3B%2C%26quot%3Bglasses%26quot%3B%3Atrue%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23f6e7db%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%236b7a5a%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Cpath%20d%3D%22M15.5%2029%20Q12.5%2021%2018.5%2019%20L18.5%2031%20Z%20M48.5%2029%20Q51.5%2021%2045.5%2019%20L45.5%2031%20Z%22%20fill%3D%22%23c9c9cf%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M21%2024.5%20h8%20M35%2024.5%20h8%22%20stroke%3D%22%23c9c9cf%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M22%2034.5%20q2%201.4%204%200%20M38%2034.5%20q2%201.4%204%200%22%20stroke%3D%22%2300000033%22%20stroke-width%3D%221%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%232b2b33%22%20stroke-width%3D%221.3%22%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%224.6%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%224.6%22%2F%3E%3Cpath%20d%3D%22M30.1%2030%20h3.8%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E | 1 | Otto Miller |
| Martin Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Badult%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bshort%26quot%3B%2C%26quot%3BhairColor%26quot%3B%3A%26quot%3B%235a3a22%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f2c7a5%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%233b6fb6%26quot%3B%2C%26quot%3Bbeard%26quot%3B%3Atrue%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23e2f1df%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%233b6fb6%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Cpath%20d%3D%22M15.5%2026%20Q15.5%209.5%2032%2010.5%20Q48.5%209.5%2048.5%2026%20Q44.5%2018.5%2032%2018.5%20Q19.5%2018.5%2015.5%2026%20Z%22%20fill%3D%22%235a3a22%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M18.5%2033%20Q32%2054.5%2045.5%2033%20Q32%2043%2018.5%2033%20Z%22%20fill%3D%22%235a3a22%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E | 2 | Martin Miller |
| Clara Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Badult%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bbun%26quot%3B%2C%26quot%3BhairColor%26quot%3B%3A%26quot%3B%238a5a2b%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f6d3b3%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%23b65b8a%26quot%3B%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23e2f1df%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2210.5%22%20r%3D%226%22%20fill%3D%22%238a5a2b%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%23b65b8a%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Cpath%20d%3D%22M15.5%2026%20Q15.5%209.5%2032%2010.5%20Q48.5%209.5%2048.5%2026%20Q44.5%2018.5%2032%2018.5%20Q19.5%2018.5%2015.5%2026%20Z%22%20fill%3D%22%238a5a2b%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E | 3 | Clara Miller |

_ƒ signale une colonne calculée._

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **ERB Table** | One row per table of this rulebook (the platform's Schema module), and on it what the table's structure does not say. A class: its label and its place in the cast. A property that is a table: its label, its wording on the page, whether it is symmetric or transitive, and its inverse, subproperty, chain and disjoint axioms. What a table IS is read from its fields: Thing and IsAsserted make a class; Subject with Object or Value make a property, whose domain and range are the tables they link to. | — |
| Table Name | Un attribut défini. | _The table's name again, as a plain column._ |
| Description | Un attribut défini. | _What the table holds. Follows the table._ |
| Is Meta Table | Vrai lorsque une chaîne vide. | _True for a table that serves the rulebook itself (ERBTables, ERBFields) and not the ontology._ |
| Is Tenant Scoped | Vrai lorsque une chaîne vide. | _The Schema module's: rows belong to one tenant. Not used by the ontology._ |
| Tenant Parent Table | Un attribut défini. | _The Schema module's: the table tenancy is reached through. Not used by the ontology._ |
| Tenant Parent Field | Un attribut défini. | _The Schema module's: the field that points at TenantParentTable. Not used by the ontology._ |
| Sort Order | Un attribut défini. | _Display order. For a class: Position in the cast. For a property: Position in the Add fact form's property list._ |
| Label | Un attribut défini. | _For a class: The name the page shows. For a property: The property's wording on the page._ |
| Portrait | Un attribut défini. | _For a class: The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Un attribut défini. | _For a class: For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Is Carried | Vrai lorsque une chaîne vide. | _For a class: For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals. For a property: A kind of fact a town brought with it that the platform does not model: no rule, no table of the town model and no drawing of the street is about it. It arrives out of the town's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the town when the town is exported. Blank or false for a kind of fact the platform has._ |
| Badge | Un attribut défini. | _For a class: For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Is User Addable | Vrai lorsque une chaîne vide. | _For a property: Offered in the page's Add fact form._ |
| Is Symmetric | Vrai lorsque une chaîne vide. | _For a property: The symmetric rule makes this link true in both directions._ |
| Is Transitive | Vrai lorsque une chaîne vide. | _For a property: The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Vrai lorsque une chaîne vide. | _For a property: The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Pick Group | Un attribut défini. | _For a property: The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Un attribut défini. | _For a property: How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Un attribut défini. | _For a property: For the town's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Value Node Label | Un attribut défini. | _For a property: The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Un attribut défini. | _For a property: How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Un attribut défini. | _For a property: How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Un attribut défini. | _For a property: The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Un attribut défini. | _For a property: Position of this property in the current-record summary._ |
| Inverse of | Un attribut défini. | _The property that reads this one backwards (OWL inverseOf): when A has this link to B, the inverse rule concludes that B has that one to A. Names a property: a property's table, or a column that is a property._ |
| Sub Property of | Un attribut défini. | _The broader properties this one implies (RDFS subPropertyOf): when A has this link to B, the subproperty rule concludes that A has each of those to B. Several are separated by ', '._ |
| Chain First | Un attribut défini. | _With ChainSecond, the property chain that concludes this property (OWL propertyChainAxiom): a ChainFirst link followed by a ChainSecond link._ |
| Chain Second | Un attribut défini. | _The chain's second link. Set together with ChainFirst._ |
| Disjoint With | Un attribut défini. | _Properties that never both hold between the same two things (OWL propertyDisjointWith). Several are separated by ', '._ |

<details open>
<summary>Données d'exemple</summary>

| Table Name | Description | Is Meta Table | Is Tenant Scoped | Tenant Parent Field | Sort Order | Label | Sub Class of | Is Carried | Badge | Is User Addable | Is Symmetric | Is Transitive | Is Out of Ontology | Pick Group | Inverse Wording | Lineage | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Inverse of | Sub Property of | Chain First | Chain Second | Disjoint With |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Things | Every individual of the ontology (owl:Thing). A class's table lists the individuals that belong to it. | false | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Person | The class Person: one row per individual that belongs to it. Its label and place are its ERBTables row. | false | — | — | 8 | Person | — | false | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Building | The class Building: one row per individual that belongs to it. Its label and place are its ERBTables row. | false | — | — | 9 | Building | — | false | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Terme | Description | Commentaire narratif |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table (the platform's Schema module), and on it the same attributes for a property that is a column: a property with one current value, on its domain's class table (on Things when it has no domain class). | — |
| ERB Table | Un attribut défini. | _The table the field is on._ |
| Field Name | Un attribut défini. | _The field's name. For a column that is a property: the property's id._ |
| Field Type | Un attribut défini. | _raw or relationship. Follows the field._ |
| Datatype | Un attribut défini. | _The rulebook datatype. Follows the field._ |
| Is Primary Key | Vrai lorsque une chaîne vide. | _True for the field that identifies a row of its table._ |
| Description | Un attribut défini. | _What the field means. Follows the field._ |
| Label | Un attribut défini. | _For a property: The property's wording on the page._ |
| Is User Addable | Vrai lorsque une chaîne vide. | _For a property: Offered in the page's Add fact form._ |
| Is Symmetric | Vrai lorsque une chaîne vide. | _For a property: The symmetric rule makes this link true in both directions._ |
| Is Transitive | Vrai lorsque une chaîne vide. | _For a property: The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Vrai lorsque une chaîne vide. | _For a property: The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | Vrai lorsque une chaîne vide. | _For a property: A kind of fact a town brought with it that the platform does not model: no rule, no table of the town model and no drawing of the street is about it. It arrives out of the town's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the town when the town is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | Un attribut défini. | _For a property: The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Un attribut défini. | _For a property: How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Un attribut défini. | _For a property: For the town's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Sort Order | Un attribut défini. | _For a property: Position in the Add fact form's property list._ |
| Value Node Label | Un attribut défini. | _For a property: The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Un attribut défini. | _For a property: How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Un attribut défini. | _For a property: How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Un attribut défini. | _For a property: The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Un attribut défini. | _For a property: Position of this property in the current-record summary._ |
| Inverse of | Un attribut défini. | _The property that reads this one backwards (OWL inverseOf): when A has this link to B, the inverse rule concludes that B has that one to A. Names a property: a property's table, or a column that is a property._ |
| Sub Property of | Un attribut défini. | _The broader properties this one implies (RDFS subPropertyOf): when A has this link to B, the subproperty rule concludes that A has each of those to B. Several are separated by ', '._ |
| Chain First | Un attribut défini. | _With ChainSecond, the property chain that concludes this property (OWL propertyChainAxiom): a ChainFirst link followed by a ChainSecond link._ |
| Chain Second | Un attribut défini. | _The chain's second link. Set together with ChainFirst._ |
| Disjoint With | Un attribut défini. | _Properties that never both hold between the same two things (OWL propertyDisjointWith). Several are separated by ', '._ |

<details open>
<summary>Données d'exemple</summary>

| Field Name | Field Type | Datatype | Is Primary Key | Description | Label | Is User Addable | Is Symmetric | Is Transitive | Is Out of Ontology | Is Carried | Pick Group | Inverse Wording | Lineage | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Inverse of | Sub Property of | Chain First | Chain Second | Disjoint With |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ThingId | raw | string | true | Key of the thing; also its local name in the model namespace. | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Label | raw | string | false | The name the page shows. | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| SortOrder | raw | integer | false | Position in the cast. | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

## 2 Types de faits

- un **thing** peut référencer un **portrait**
- un **person** référence exactement un **thing**
- un **building** référence exactement un **thing**
- un **school** référence exactement un **thing**
- un **student** référence exactement un **thing**
- un **teacher** référence exactement un **thing**
- un **bandstand** référence exactement un **thing**
- un **is parent of** référence exactement un **thing**
- un **is child of** référence exactement un **thing**
- un **is spouse of** référence exactement un **thing**
- un **is friend of** référence exactement un **thing**
- un **attend** référence exactement un **student**
- un **attend** référence exactement un **school**
- un **is grandparent of** référence exactement un **thing**
- un **is ancestor of** référence exactement un **thing**
- un **is sibling of** référence exactement un **person**
- un **is sibling of** référence exactement un **thing**
- un **teach** référence exactement un **thing**
- un **is classmate of** référence exactement un **thing**
- un **plays at** référence exactement un **thing**
- un **ERB table** peut référencer un **ERB table**
- un **ERB table** peut référencer un **portrait**
- un **ERB field** peut référencer un **ERB table**

## 3 Règles opératives

_Les règles opératives énoncent ce que le métier **oblige**, **interdit** ou
conseille (**devrait**). Les règles structurelles proviennent des champs obligatoires et
des clés étrangères ; les règles sémantiques proviennent de la table Constraints, chacune
s'appuyant sur un booléen déjà calculé (référencé DR-N dans les règles définitionnelles)._

### Contraintes structurelles (issues du schéma)

- Un thing **doit** avoir un label et un sort order.
- Un person **doit** référencer exactement un thing.
- Un person **doit** consigner si il est asserted.
- Un building **doit** référencer exactement un thing.
- Un building **doit** consigner si il est asserted.
- Un school **doit** référencer exactement un thing.
- Un school **doit** consigner si il est asserted.
- Un student **doit** référencer exactement un thing.
- Un student **doit** consigner si il est asserted.
- Un teacher **doit** référencer exactement un thing.
- Un teacher **doit** consigner si il est asserted.
- Un bandstand **doit** référencer exactement un thing.
- Un bandstand **doit** consigner si il est asserted.
- Un is parent of **doit** référencer exactement un thing comme son subject.
- Un is parent of **doit** référencer exactement un thing comme son object.
- Un is child of **doit** référencer exactement un thing comme son subject.
- Un is child of **doit** référencer exactement un thing comme son object.
- Un is spouse of **doit** référencer exactement un thing comme son subject.
- Un is spouse of **doit** référencer exactement un thing comme son object.
- Un is friend of **doit** référencer exactement un thing comme son subject.
- Un is friend of **doit** référencer exactement un thing comme son object.
- Un attend **doit** référencer exactement un student comme son subject.
- Un attend **doit** référencer exactement un school comme son object.
- Un is grandparent of **doit** référencer exactement un thing comme son subject.
- Un is grandparent of **doit** référencer exactement un thing comme son object.
- Un is ancestor of **doit** référencer exactement un thing comme son subject.
- Un is ancestor of **doit** référencer exactement un thing comme son object.
- Un is sibling of **doit** référencer exactement un person comme son subject.
- Un is sibling of **doit** référencer exactement un thing comme son object.
- Un teach **doit** référencer exactement un thing comme son subject.
- Un teach **doit** référencer exactement un thing comme son object.
- Un is classmate of **doit** référencer exactement un thing comme son subject.
- Un is classmate of **doit** référencer exactement un thing comme son object.
- Un plays at **doit** référencer exactement un thing comme son subject.
- Un plays at **doit** référencer exactement un thing comme son object.
- Un portrait **doit** avoir un display name; un page; un image; et un sort order.

## 4 Règles définitionnelles

_Tous les énoncés expriment des vérités du domaine métier ; ce ne sont ni des procédures
ni des impératifs. « si et seulement si » est évité au profit de « seulement si », afin
qu'une nécessité unidirectionnelle ne soit pas confondue avec une équivalence. Une puce
**⚠︎ mécanique** signale une règle dont la formulation déterministe est fidèle mais
lourde — un signal pour une reformulation optionnelle, pas un défaut._

| ID | Règle déclarative |
|----|------------------|
| **DR-1 Name** | Un portrait : name est identique à display name. |

## 5 Traçabilité vers le schéma

_La colonne expression est la définition de la règle en notation Documentation —
la même logique que stocke le livre de règles, écrite pour un lecteur métier._

| Élément du schéma | Type | Expression |
|----------------|------|------------|
| **Portraits.Name** | formule | `DisplayName` |

---

> **RuleSpeak®** — la notation déclarative de règles métier créée par **Ronald G. Ross**, selon les conventions de **SBVR** — arrive bientôt. D’ici là, cette page présente la documentation habituelle. [www.RonRoss.info](https://www.RonRoss.info)
