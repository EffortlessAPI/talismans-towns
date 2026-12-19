# 📘 Effortless Towns: the concept form — Dokumentasi

_This ontology in the concept form: a table of individuals, a table per class, a table or a column per property, and ERBTables and ERBFields for what the structure cannot say. orchestration/ontology_form.py wrote it; injecting it over the ontology brings the ontology's things, properties, axioms and facts in line with these tables._

> Aturan bisnis deklaratif yang disusun dari buku aturan. Setiap pernyataan
> di bawah ini mengungkapkan kebenaran dalam domain bisnis — bukan prosedur
> dan bukan pula perintah. Rumus dalam buku aturan merupakan satu-satunya sumber kebenaran;
> dokumen ini adalah pembacaannya dalam bahasa sehari-hari.

## 1 Kosakata Bisnis

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Thing** | Every individual of the ontology (owl:Thing). A class's table lists the individuals that belong to it. | — |
| Label | Atribut terdefinisi. | _The name the page shows._ |
| Sort Order | Atribut terdefinisi. | _Position in the cast._ |
| Portrait | Atribut terdefinisi. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Atribut terdefinisi. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Is Carried | Bernilai benar jika teks kosong. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Badge | Atribut terdefinisi. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |

<details open>
<summary>Contoh data</summary>

| Label | Sort Order | Sub Class of | Is Carried | Badge |
|---|---|---|---|---|
| Otto | 1 | — | false | — |
| Martin | 2 | — | false | — |
| Clara | 3 | — | false | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Person** | The class Person: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Atribut terdefinisi. | _The individual's row in Things._ |
| Is Asserted | Bernilai benar jika teks kosong. | _True when a fact states it is a Person. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |
| has Favorite Color | Atribut terdefinisi. | _has favorite color: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |
| has Address | Atribut terdefinisi. | _has address: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |
| is Juggler | Bernilai benar jika teks kosong. | _is juggler: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |

<details open>
<summary>Contoh data</summary>

| Is Asserted | has Favorite Color | has Address | is Juggler |
|---|---|---|---|
| false | — | 14 Old Mill Rd | — |
| false | — | 12 Old Mill Rd | — |
| false | — | 12 Old Mill Rd | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Building** | The class Building: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Atribut terdefinisi. | _The individual's row in Things._ |
| Is Asserted | Bernilai benar jika teks kosong. | _True when a fact states it is a Building. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **School** | The class School: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Atribut terdefinisi. | _The individual's row in Things._ |
| Is Asserted | Bernilai benar jika teks kosong. | _True when a fact states it is a School. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

<details open>
<summary>Contoh data</summary>

| Is Asserted |
|---|
| false |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Student** | The class Student: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Atribut terdefinisi. | _The individual's row in Things._ |
| Is Asserted | Bernilai benar jika teks kosong. | _True when a fact states it is a Student. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |
| has Grade Level | Atribut terdefinisi. | _has grade level: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |
| has Role | Atribut terdefinisi. | _has role: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |

<details open>
<summary>Contoh data</summary>

| Is Asserted | has Grade Level | has Role |
|---|---|---|
| false | 3 | Band leader |
| false | 3 | — |
| false | 3 | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Teacher** | The class Teacher: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Atribut terdefinisi. | _The individual's row in Things._ |
| Is Asserted | Bernilai benar jika teks kosong. | _True when a fact states it is a Teacher. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

<details open>
<summary>Contoh data</summary>

| Is Asserted |
|---|
| true |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Bandstand** | The class Bandstand: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Atribut terdefinisi. | _The individual's row in Things._ |
| Is Asserted | Bernilai benar jika teks kosong. | _True when a fact states it is a Bandstand. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

<details open>
<summary>Contoh data</summary>

| Is Asserted |
|---|
| true |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **is Parent of** | is parent of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **is Child of** | is child of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **is Spouse of** | is spouse of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **is Friend of** | is friend of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **attend** | attends: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **is Grandparent of** | is grandparent of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **is Ancestor of** | is ancestor of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **is Sibling of** | is sibling of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **teach** | teaches: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **is Classmate of** | is classmate of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **plays At** | plays at: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Atribut terdefinisi. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Atribut terdefinisi. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | Atribut terdefinisi. | _The name the portrait goes by._ |
| Page | Atribut terdefinisi. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | Atribut terdefinisi. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | Atribut terdefinisi. | _Position in the credits._ |
| Name | Sama dengan display name. | _Order 1. The portrait's name._ |

<details open>
<summary>Contoh data</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Otto Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Belder%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bbald%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f2c7a5%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%236b7a5a%26quot%3B%2C%26quot%3Bglasses%26quot%3B%3Atrue%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23f6e7db%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%236b7a5a%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Cpath%20d%3D%22M15.5%2029%20Q12.5%2021%2018.5%2019%20L18.5%2031%20Z%20M48.5%2029%20Q51.5%2021%2045.5%2019%20L45.5%2031%20Z%22%20fill%3D%22%23c9c9cf%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M21%2024.5%20h8%20M35%2024.5%20h8%22%20stroke%3D%22%23c9c9cf%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M22%2034.5%20q2%201.4%204%200%20M38%2034.5%20q2%201.4%204%200%22%20stroke%3D%22%2300000033%22%20stroke-width%3D%221%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%232b2b33%22%20stroke-width%3D%221.3%22%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%224.6%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%224.6%22%2F%3E%3Cpath%20d%3D%22M30.1%2030%20h3.8%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E | 1 | Otto Miller |
| Martin Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Badult%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bshort%26quot%3B%2C%26quot%3BhairColor%26quot%3B%3A%26quot%3B%235a3a22%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f2c7a5%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%233b6fb6%26quot%3B%2C%26quot%3Bbeard%26quot%3B%3Atrue%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23e2f1df%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%233b6fb6%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Cpath%20d%3D%22M15.5%2026%20Q15.5%209.5%2032%2010.5%20Q48.5%209.5%2048.5%2026%20Q44.5%2018.5%2032%2018.5%20Q19.5%2018.5%2015.5%2026%20Z%22%20fill%3D%22%235a3a22%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M18.5%2033%20Q32%2054.5%2045.5%2033%20Q32%2043%2018.5%2033%20Z%22%20fill%3D%22%235a3a22%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E | 2 | Martin Miller |
| Clara Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Badult%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bbun%26quot%3B%2C%26quot%3BhairColor%26quot%3B%3A%26quot%3B%238a5a2b%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f6d3b3%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%23b65b8a%26quot%3B%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23e2f1df%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2210.5%22%20r%3D%226%22%20fill%3D%22%238a5a2b%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%23b65b8a%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Cpath%20d%3D%22M15.5%2026%20Q15.5%209.5%2032%2010.5%20Q48.5%209.5%2048.5%2026%20Q44.5%2018.5%2032%2018.5%20Q19.5%2018.5%2015.5%2026%20Z%22%20fill%3D%22%238a5a2b%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E | 3 | Clara Miller |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Table** | One row per table of this rulebook (the platform's Schema module), and on it what the table's structure does not say. A class: its label and its place in the cast. A property that is a table: its label, its wording on the page, whether it is symmetric or transitive, and its inverse, subproperty, chain and disjoint axioms. What a table IS is read from its fields: Thing and IsAsserted make a class; Subject with Object or Value make a property, whose domain and range are the tables they link to. | — |
| Table Name | Atribut terdefinisi. | _The table's name again, as a plain column._ |
| Description | Atribut terdefinisi. | _What the table holds. Follows the table._ |
| Is Meta Table | Bernilai benar jika teks kosong. | _True for a table that serves the rulebook itself (ERBTables, ERBFields) and not the ontology._ |
| Is Tenant Scoped | Bernilai benar jika teks kosong. | _The Schema module's: rows belong to one tenant. Not used by the ontology._ |
| Tenant Parent Table | Atribut terdefinisi. | _The Schema module's: the table tenancy is reached through. Not used by the ontology._ |
| Tenant Parent Field | Atribut terdefinisi. | _The Schema module's: the field that points at TenantParentTable. Not used by the ontology._ |
| Sort Order | Atribut terdefinisi. | _Display order. For a class: Position in the cast. For a property: Position in the Add fact form's property list._ |
| Label | Atribut terdefinisi. | _For a class: The name the page shows. For a property: The property's wording on the page._ |
| Portrait | Atribut terdefinisi. | _For a class: The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Atribut terdefinisi. | _For a class: For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Is Carried | Bernilai benar jika teks kosong. | _For a class: For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals. For a property: A kind of fact a town brought with it that the platform does not model: no rule, no table of the town model and no drawing of the street is about it. It arrives out of the town's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the town when the town is exported. Blank or false for a kind of fact the platform has._ |
| Badge | Atribut terdefinisi. | _For a class: For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Is User Addable | Bernilai benar jika teks kosong. | _For a property: Offered in the page's Add fact form._ |
| Is Symmetric | Bernilai benar jika teks kosong. | _For a property: The symmetric rule makes this link true in both directions._ |
| Is Transitive | Bernilai benar jika teks kosong. | _For a property: The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Bernilai benar jika teks kosong. | _For a property: The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Pick Group | Atribut terdefinisi. | _For a property: The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Atribut terdefinisi. | _For a property: How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Atribut terdefinisi. | _For a property: For the town's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Value Node Label | Atribut terdefinisi. | _For a property: The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Atribut terdefinisi. | _For a property: How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Atribut terdefinisi. | _For a property: How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Atribut terdefinisi. | _For a property: The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Atribut terdefinisi. | _For a property: Position of this property in the current-record summary._ |
| Inverse of | Atribut terdefinisi. | _The property that reads this one backwards (OWL inverseOf): when A has this link to B, the inverse rule concludes that B has that one to A. Names a property: a property's table, or a column that is a property._ |
| Sub Property of | Atribut terdefinisi. | _The broader properties this one implies (RDFS subPropertyOf): when A has this link to B, the subproperty rule concludes that A has each of those to B. Several are separated by ', '._ |
| Chain First | Atribut terdefinisi. | _With ChainSecond, the property chain that concludes this property (OWL propertyChainAxiom): a ChainFirst link followed by a ChainSecond link._ |
| Chain Second | Atribut terdefinisi. | _The chain's second link. Set together with ChainFirst._ |
| Disjoint With | Atribut terdefinisi. | _Properties that never both hold between the same two things (OWL propertyDisjointWith). Several are separated by ', '._ |

<details open>
<summary>Contoh data</summary>

| Table Name | Description | Is Meta Table | Is Tenant Scoped | Tenant Parent Field | Sort Order | Label | Sub Class of | Is Carried | Badge | Is User Addable | Is Symmetric | Is Transitive | Is Out of Ontology | Pick Group | Inverse Wording | Lineage | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Inverse of | Sub Property of | Chain First | Chain Second | Disjoint With |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Things | Every individual of the ontology (owl:Thing). A class's table lists the individuals that belong to it. | false | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Person | The class Person: one row per individual that belongs to it. Its label and place are its ERBTables row. | false | — | — | 8 | Person | — | false | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Building | The class Building: one row per individual that belongs to it. Its label and place are its ERBTables row. | false | — | — | 9 | Building | — | false | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table (the platform's Schema module), and on it the same attributes for a property that is a column: a property with one current value, on its domain's class table (on Things when it has no domain class). | — |
| ERB Table | Atribut terdefinisi. | _The table the field is on._ |
| Field Name | Atribut terdefinisi. | _The field's name. For a column that is a property: the property's id._ |
| Field Type | Atribut terdefinisi. | _raw or relationship. Follows the field._ |
| Datatype | Atribut terdefinisi. | _The rulebook datatype. Follows the field._ |
| Is Primary Key | Bernilai benar jika teks kosong. | _True for the field that identifies a row of its table._ |
| Description | Atribut terdefinisi. | _What the field means. Follows the field._ |
| Label | Atribut terdefinisi. | _For a property: The property's wording on the page._ |
| Is User Addable | Bernilai benar jika teks kosong. | _For a property: Offered in the page's Add fact form._ |
| Is Symmetric | Bernilai benar jika teks kosong. | _For a property: The symmetric rule makes this link true in both directions._ |
| Is Transitive | Bernilai benar jika teks kosong. | _For a property: The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Bernilai benar jika teks kosong. | _For a property: The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | Bernilai benar jika teks kosong. | _For a property: A kind of fact a town brought with it that the platform does not model: no rule, no table of the town model and no drawing of the street is about it. It arrives out of the town's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the town when the town is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | Atribut terdefinisi. | _For a property: The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Atribut terdefinisi. | _For a property: How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Atribut terdefinisi. | _For a property: For the town's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Sort Order | Atribut terdefinisi. | _For a property: Position in the Add fact form's property list._ |
| Value Node Label | Atribut terdefinisi. | _For a property: The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Atribut terdefinisi. | _For a property: How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Atribut terdefinisi. | _For a property: How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Atribut terdefinisi. | _For a property: The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Atribut terdefinisi. | _For a property: Position of this property in the current-record summary._ |
| Inverse of | Atribut terdefinisi. | _The property that reads this one backwards (OWL inverseOf): when A has this link to B, the inverse rule concludes that B has that one to A. Names a property: a property's table, or a column that is a property._ |
| Sub Property of | Atribut terdefinisi. | _The broader properties this one implies (RDFS subPropertyOf): when A has this link to B, the subproperty rule concludes that A has each of those to B. Several are separated by ', '._ |
| Chain First | Atribut terdefinisi. | _With ChainSecond, the property chain that concludes this property (OWL propertyChainAxiom): a ChainFirst link followed by a ChainSecond link._ |
| Chain Second | Atribut terdefinisi. | _The chain's second link. Set together with ChainFirst._ |
| Disjoint With | Atribut terdefinisi. | _Properties that never both hold between the same two things (OWL propertyDisjointWith). Several are separated by ', '._ |

<details open>
<summary>Contoh data</summary>

| Field Name | Field Type | Datatype | Is Primary Key | Description | Label | Is User Addable | Is Symmetric | Is Transitive | Is Out of Ontology | Is Carried | Pick Group | Inverse Wording | Lineage | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Inverse of | Sub Property of | Chain First | Chain Second | Disjoint With |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ThingId | raw | string | true | Key of the thing; also its local name in the model namespace. | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Label | raw | string | false | The name the page shows. | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| SortOrder | raw | integer | false | Position in the cast. | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

## 2 Jenis Fakta

- Setiap **thing** dapat merujuk pada satu **portrait**
- Setiap **person** merujuk pada tepat satu **thing**
- Setiap **building** merujuk pada tepat satu **thing**
- Setiap **school** merujuk pada tepat satu **thing**
- Setiap **student** merujuk pada tepat satu **thing**
- Setiap **teacher** merujuk pada tepat satu **thing**
- Setiap **bandstand** merujuk pada tepat satu **thing**
- Setiap **is parent of** merujuk pada tepat satu **thing**
- Setiap **is child of** merujuk pada tepat satu **thing**
- Setiap **is spouse of** merujuk pada tepat satu **thing**
- Setiap **is friend of** merujuk pada tepat satu **thing**
- Setiap **attend** merujuk pada tepat satu **student**
- Setiap **attend** merujuk pada tepat satu **school**
- Setiap **is grandparent of** merujuk pada tepat satu **thing**
- Setiap **is ancestor of** merujuk pada tepat satu **thing**
- Setiap **is sibling of** merujuk pada tepat satu **person**
- Setiap **is sibling of** merujuk pada tepat satu **thing**
- Setiap **teach** merujuk pada tepat satu **thing**
- Setiap **is classmate of** merujuk pada tepat satu **thing**
- Setiap **plays at** merujuk pada tepat satu **thing**
- Setiap **ERB table** dapat merujuk pada satu **ERB table**
- Setiap **ERB table** dapat merujuk pada satu **portrait**
- Setiap **ERB field** dapat merujuk pada satu **ERB table**

## 3 Aturan Operatif

_Aturan operatif menyatakan apa yang **diwajibkan**, **dilarang**, atau
dianjurkan (**sebaiknya**) oleh bisnis. Aturan struktural berasal dari kolom wajib dan kunci asing;
aturan semantik berasal dari tabel Constraints, masing-masing didasarkan pada nilai boolean yang sudah
dihitung oleh buku aturan (dirujuk silang sebagai DR-N dalam Aturan Definisional di bawah)._

### Batasan Struktural (dari skema)

- Setiap thing **harus** memiliki label dan sort order.
- Setiap person **harus** merujuk pada tepat satu thing.
- Setiap person **harus** menyatakan apakah tergolong “asserted”.
- Setiap building **harus** merujuk pada tepat satu thing.
- Setiap building **harus** menyatakan apakah tergolong “asserted”.
- Setiap school **harus** merujuk pada tepat satu thing.
- Setiap school **harus** menyatakan apakah tergolong “asserted”.
- Setiap student **harus** merujuk pada tepat satu thing.
- Setiap student **harus** menyatakan apakah tergolong “asserted”.
- Setiap teacher **harus** merujuk pada tepat satu thing.
- Setiap teacher **harus** menyatakan apakah tergolong “asserted”.
- Setiap bandstand **harus** merujuk pada tepat satu thing.
- Setiap bandstand **harus** menyatakan apakah tergolong “asserted”.
- Setiap is parent of **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap is parent of **harus** merujuk pada tepat satu thing sebagai object.
- Setiap is child of **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap is child of **harus** merujuk pada tepat satu thing sebagai object.
- Setiap is spouse of **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap is spouse of **harus** merujuk pada tepat satu thing sebagai object.
- Setiap is friend of **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap is friend of **harus** merujuk pada tepat satu thing sebagai object.
- Setiap attend **harus** merujuk pada tepat satu student sebagai subject.
- Setiap attend **harus** merujuk pada tepat satu school sebagai object.
- Setiap is grandparent of **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap is grandparent of **harus** merujuk pada tepat satu thing sebagai object.
- Setiap is ancestor of **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap is ancestor of **harus** merujuk pada tepat satu thing sebagai object.
- Setiap is sibling of **harus** merujuk pada tepat satu person sebagai subject.
- Setiap is sibling of **harus** merujuk pada tepat satu thing sebagai object.
- Setiap teach **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap teach **harus** merujuk pada tepat satu thing sebagai object.
- Setiap is classmate of **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap is classmate of **harus** merujuk pada tepat satu thing sebagai object.
- Setiap plays at **harus** merujuk pada tepat satu thing sebagai subject.
- Setiap plays at **harus** merujuk pada tepat satu thing sebagai object.
- Setiap portrait **harus** memiliki display name, page, image, dan sort order.

## 4 Aturan Definisional

_Semua pernyataan mengungkapkan kebenaran dalam domain bisnis; bukan prosedur
dan bukan pula perintah. “Jika dan hanya jika” dihindari dan diganti dengan “hanya jika” agar
syarat perlu yang searah tidak disalahartikan sebagai kesetaraan. Tanda
**⚠︎ mekanis** menandai aturan yang rumusan deterministiknya setia pada rumus
tetapi kaku — isyarat untuk penyuntingan ulang yang opsional, bukan suatu cacat._

| ID | Aturan deklaratif |
|----|------------------|
| **DR-1 Name** | Untuk setiap portrait, name sama dengan display name. |

## 5 Ketertelusuran ke Skema

_Kolom ekspresi memuat definisi aturan dalam notasi Dokumentasi —
logika yang sama dengan yang disimpan dalam buku aturan, ditulis untuk pembaca bisnis._

| Elemen skema | Jenis | Ekspresi |
|----------------|------|------------|
| **Portraits.Name** | rumus | `DisplayName` |

---

> **RuleSpeak®** — notasi aturan bisnis deklaratif ciptaan **Ronald G. Ross** yang mengikuti konvensi **SBVR** — segera hadir. Sampai saat itu, halaman ini menampilkan dokumentasi biasa. [www.RonRoss.info](https://www.RonRoss.info)
