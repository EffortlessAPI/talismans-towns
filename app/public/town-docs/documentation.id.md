# 📘 Effortless Towns, with a rulebook underneath — Dokumentasi

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Aturan bisnis deklaratif yang disusun dari buku aturan. Setiap pernyataan
> di bawah ini mengungkapkan kebenaran dalam domain bisnis — bukan prosedur
> dan bukan pula perintah. Rumus dalam buku aturan merupakan satu-satunya sumber kebenaran;
> dokumen ini adalah pembacaannya dalam bahasa sehari-hari.

## 1 Kosakata Bisnis

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Ditentukan menurut prioritas: individual ID jika label kosong; dalam semua kasus lainnya, label. | _The individual's label, or its id when it has none._ |
| Label | Atribut terdefinisi. | _Its rdfs:label._ |
| Is Stated Bandstand | Bernilai benar jika teks kosong. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Bernilai benar jika teks kosong. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Bernilai benar jika teks kosong. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Bernilai benar jika teks kosong. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Bernilai benar jika teks kosong. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Bernilai benar jika teks kosong. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Atribut terdefinisi. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Atribut terdefinisi. | _hasAddress._ |
| Has Favorite Color | Atribut terdefinisi. | _hasFavoriteColor._ |
| Has Grade Level | Atribut terdefinisi. | _hasGradeLevel._ |
| Has Role | Atribut terdefinisi. | _hasRole._ |
| Is Juggler | Bernilai benar jika teks kosong. | _isJuggler._ |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | Bernilai benar jika penanda “stated bandstand” aktif. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan attends as object count lebih dari 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated school” aktif atau penanda “school by domain” aktif. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: attends as subject count lebih dari 0, has grade level memiliki nilai, atau has role memiliki nilai. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated student” aktif atau penanda “student by domain” aktif. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Diambil dari reasoning yang tertaut. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds” dan tergolong “subject is student”. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “school” aktif dan big school count tidak kurang dari big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds” dan tergolong “object is big school”. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | Bernilai benar jika big school student count lebih dari 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “school” aktif. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated building” aktif atau penanda “building by subclass” aktif. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | Jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “building” aktif dan empty building count adalah 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | Jumlah is sibling of links dari individual tersebut yang tergolong “sibling of holds”. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: is sibling of as subject count lebih dari 0; has address memiliki nilai; has favorite color memiliki nilai; atau is juggler, diikuti teks kosong memiliki nilai. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “student” aktif. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated person” aktif, penanda “person by domain” aktif, atau penanda “person by subclass” aktif. | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | Bernilai benar jika penanda “stated teacher” aktif. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “bandstand” aktif dan penanda “stated bandstand” tidak aktif. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “building” aktif dan penanda “stated building” tidak aktif. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “person” aktif dan penanda “stated person” tidak aktif. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “school” aktif dan penanda “stated school” tidak aktif. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “student” aktif dan penanda “stated student” tidak aktif. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “teacher” aktif dan penanda “stated teacher” tidak aktif. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “bandstand concluded” aktif, penanda “big school” aktif, penanda “big school student” aktif, penanda “building concluded” aktif, penanda “empty building” aktif, penanda “person concluded” aktif, penanda “school concluded” aktif, penanda “student concluded” aktif, dan penanda “teacher concluded” aktif. | _How many conclusions are counted on this row._ |
| Stated Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “stated bandstand” aktif; penanda “stated building” aktif; penanda “stated person” aktif; penanda “stated school” aktif; penanda “stated student” aktif; penanda “stated teacher” aktif; has address memiliki nilai; has favorite color memiliki nilai; has grade level memiliki nilai; has role memiliki nilai; dan is juggler, diikuti teks kosong memiliki nilai. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is parent of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Is Stated As Inverse | Bernilai benar jika teks kosong. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “child of is in”. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “parent of is in”. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, dan subject bukan object atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif dan penanda “child of is in” aktif. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “parent of is in” aktif atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, dan subject bukan object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “ancestor of is in”. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “ancestor of is in” aktif, penanda “parent of is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif, penanda “ancestor of is in” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, penanda “subproperty is on” aktif, dan subject bukan object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | Dihitung sebagai subject, diikuti “|”, diikuti object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Dihitung sebagai object, diikuti “|”, diikuti subject. | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “child of holds reversed” aktif dan penanda “stated as inverse” tidak aktif. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Jumlah is spouse of links dari is parent of links tersebut yang tergolong “spouse of holds”. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “disjoint is on” aktif, penanda “parent of holds” aktif, dan is parent of meets is spouse of count lebih dari 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | Nilai name dari subject yang tertaut pada is parent of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is parent of links tersebut. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif dan penanda “child of is in” aktif. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “parent of is in” aktif. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “child of is concluded reversed” aktif dan penanda “parent of is concluded” aktif. | _How many conclusions are counted on this row._ |
| Contradiction Count | Ditentukan menurut prioritas: 1 jika penanda “parent of clashes is spouse of” aktif; dalam semua kasus lainnya, 0. | _How many contradictions this row shows._ |
| Stated Count | Dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “child of is stated and in” aktif dan penanda “parent of is stated and in” aktif. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ attends ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Bernilai benar jika reasoning yang tertaut pada attends link tersebut tergolong “in”. | _Whether attends is part of the ontology._ |
| Attends Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “attends is in” aktif. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Bernilai benar jika subject yang tertaut pada attends link tersebut tergolong “student”. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Bernilai benar jika object yang tertaut pada attends link tersebut tergolong “big school”. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “attends holds” aktif dan penanda “stated” tidak aktif. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada attends link tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada attends link tersebut. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “attends is in” aktif. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “attends is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “attends is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is friend of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Bernilai benar jika reasoning yang tertaut pada is friend of links tersebut tergolong “friend of is in”. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “friend of is in” aktif. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada is friend of links tersebut tergolong “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “friend of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Dihitung sebagai subject, diikuti “|”, diikuti object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Dihitung sebagai object, diikuti “|”, diikuti subject. | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | Jumlah is friend of links dari is friend of links tersebut yang tergolong “friend of holds reversed”. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “friend of stated here” aktif atau is friend of from is friend of links reversed count lebih dari 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “friend of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is friend of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is friend of links tersebut. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “friend of is in” aktif. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “friend of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “friend of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is spouse of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Bernilai benar jika reasoning yang tertaut pada is spouse of links tersebut tergolong “spouse of is in”. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse of is in” aktif. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada is spouse of links tersebut tergolong “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “spouse of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Dihitung sebagai subject, diikuti “|”, diikuti object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Dihitung sebagai object, diikuti “|”, diikuti subject. | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | Jumlah is spouse of links dari is spouse of links tersebut yang tergolong “spouse of holds reversed”. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “spouse of stated here” aktif atau is spouse of from is spouse of links reversed count lebih dari 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “spouse of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is spouse of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is spouse of links tersebut. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse of is in” aktif. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “spouse of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “spouse of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is grandparent of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Bernilai benar jika reasoning yang tertaut pada is grandparent of links tersebut tergolong “grandparent of is in”. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “grandparent of is in” aktif. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | Dihitung sebagai subject, diikuti “|”, diikuti object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Dihitung sebagai object, diikuti “|”, diikuti subject. | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | Jumlah is grandparent of paths dari is grandparent of links tersebut yang tergolong “grandparent of holds”. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “grandparent of stated here” aktif atau is grandparent of from is grandparent of paths count lebih dari 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “grandparent of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is grandparent of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is grandparent of links tersebut. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “grandparent of is in” aktif. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “grandparent of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “grandparent of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is sibling of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Bernilai benar jika reasoning yang tertaut pada is sibling of links tersebut tergolong “sibling of is in”. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “sibling of is in” aktif. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada is sibling of links tersebut tergolong “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “sibling of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Dihitung sebagai subject, diikuti “|”, diikuti object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Dihitung sebagai object, diikuti “|”, diikuti subject. | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | Jumlah is sibling of links dari is sibling of links tersebut yang tergolong “sibling of holds reversed”. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “sibling of stated here” aktif atau is sibling of from is sibling of links reversed count lebih dari 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “sibling of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is sibling of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is sibling of links tersebut. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “sibling of is in” aktif. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “sibling of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “sibling of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is ancestor of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Bernilai benar jika reasoning yang tertaut pada is ancestor of links tersebut tergolong “ancestor of is in”. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “ancestor of is in” aktif. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | Dihitung sebagai subject, diikuti “|”, diikuti object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Dihitung sebagai object, diikuti “|”, diikuti subject. | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | Jumlah is parent of links dari is ancestor of links tersebut yang tergolong “ancestor of holds”. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “ancestor of stated here” aktif atau is ancestor of from is parent of links count lebih dari 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Atribut terdefinisi. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Jumlah vw is ancestor of links closure where holds directly yang terkait dengan is ancestor of links tersebut. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Bernilai benar jika reasoning yang tertaut pada is ancestor of links tersebut tergolong “on”. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds directly” aktif atau semua kondisi berikut terpenuhi: penanda “transitive is on” aktif dan is ancestor of reach count lebih dari 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “ancestor of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is ancestor of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is ancestor of links tersebut. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “ancestor of is in” aktif. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “ancestor of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “ancestor of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ is classmate of ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Bernilai benar jika reasoning yang tertaut pada is classmate of links tersebut tergolong “classmate of is in”. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “classmate of is in” aktif. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Bernilai benar jika reasoning yang tertaut pada is classmate of links tersebut tergolong “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “classmate of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Dihitung sebagai subject, diikuti “|”, diikuti object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Dihitung sebagai object, diikuti “|”, diikuti subject. | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | Jumlah is classmate of links dari is classmate of links tersebut yang tergolong “classmate of holds reversed”. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Bernilai benar jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “classmate of stated here” aktif atau is classmate of from is classmate of links reversed count lebih dari 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “classmate of holds” aktif dan penanda “stated” tidak aktif. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada is classmate of links tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada is classmate of links tersebut. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “classmate of is in” aktif. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “classmate of is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “classmate of is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ plays at ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Bernilai benar jika reasoning yang tertaut pada plays at link tersebut tergolong “in”. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “plays at is in” aktif. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “plays at holds” aktif dan penanda “stated” tidak aktif. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada plays at link tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada plays at link tersebut. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “plays at is in” aktif. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “plays at is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “plays at is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Dihitung sebagai subject label, diikuti “ teaches ”, diikuti object label. | _The row in words._ |
| Subject | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Is Stated | Bernilai benar jika teks kosong. | — |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Bernilai benar jika reasoning yang tertaut pada teaches link tersebut tergolong “in”. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches is in” aktif. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “teaches holds” aktif dan penanda “stated” tidak aktif. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Nilai name dari subject yang tertaut pada teaches link tersebut. | _The name of the individual the row begins at._ |
| Object Label | Nilai name dari object yang tertaut pada teaches link tersebut. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches is in” aktif. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Ditentukan menurut prioritas: 1 jika penanda “teaches is concluded” aktif; dalam semua kasus lainnya, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Ditentukan menurut prioritas: 1 jika penanda “teaches is stated and in” aktif; dalam semua kasus lainnya, 0. | _How many facts this row states._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Table** | ERB table diidentifikasi melalui table name. | — |
| Table Name | Atribut terdefinisi. | — |
| Ontology Role | Atribut terdefinisi. | — |
| Ontology Label | Atribut terdefinisi. | — |
| Rdfs Label | Atribut terdefinisi. | — |
| Subject Field | Atribut terdefinisi. | — |
| Object Field | Atribut terdefinisi. | — |
| Value Field | Atribut terdefinisi. | — |
| Stated Field | Atribut terdefinisi. | — |
| Inverse Label | Atribut terdefinisi. | — |
| Inverse Rdfs Label | Atribut terdefinisi. | — |
| Inverse Stated Field | Atribut terdefinisi. | — |
| Is Symmetric | Bernilai benar jika teks kosong. | — |
| Is Transitive | Bernilai benar jika teks kosong. | — |
| Is Functional | Bernilai benar jika teks kosong. | — |
| Is Irreflexive | Bernilai benar jika teks kosong. | — |
| Is Asymmetric | Bernilai benar jika teks kosong. | — |
| Sub Property of | Atribut terdefinisi. | — |
| Disjoint With | Atribut terdefinisi. | — |
| Chain of | Atribut terdefinisi. | — |
| Domain Class | Atribut terdefinisi. | — |
| Range Class | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Field** | ERB field diidentifikasi melalui ERB table. | — |
| ERB Table | Atribut terdefinisi. | — |
| Field Name | Atribut terdefinisi. | — |
| Ontology Role | Atribut terdefinisi. | — |
| Ontology Label | Atribut terdefinisi. | — |
| Type of | Atribut terdefinisi. | — |
| Rdfs Label | Atribut terdefinisi. | — |
| Disjoint Classes | Atribut terdefinisi. | — |
| Rows are Distinct | Bernilai benar jika teks kosong. | — |
| Is Functional | Bernilai benar jika teks kosong. | — |
| Is Symmetric | Bernilai benar jika teks kosong. | — |
| Is Transitive | Bernilai benar jika teks kosong. | — |
| Is Irreflexive | Bernilai benar jika teks kosong. | — |
| Is Asymmetric | Bernilai benar jika teks kosong. | — |
| Sub Property of | Atribut terdefinisi. | — |
| Disjoint With | Atribut terdefinisi. | — |
| Domain Class | Atribut terdefinisi. | — |
| Range Class | Atribut terdefinisi. | — |
| Intersection of | Atribut terdefinisi. | — |
| On Property | Atribut terdefinisi. | — |
| On Inverse | Bernilai benar jika teks kosong. | — |
| Has Value | Atribut terdefinisi. | — |
| Some Values From | Atribut terdefinisi. | — |
| Min Count | Atribut terdefinisi. | — |
| On Class | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Atribut terdefinisi. | — |
| Predicate | Atribut terdefinisi. | — |
| Object | Atribut terdefinisi. | — |
| Object is Literal | Bernilai benar jika teks kosong. | — |
| Datatype | Atribut terdefinisi. | — |
| Turtle | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary diidentifikasi melalui label. | — |
| Label | Atribut terdefinisi. | — |
| Namespace | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link diidentifikasi melalui thing. | — |
| Thing | Atribut terdefinisi. | — |
| Property | Atribut terdefinisi. | — |
| Relation | Atribut terdefinisi. | — |
| Vocabulary | Atribut terdefinisi. | — |
| Local Name | Atribut terdefinisi. | — |
| Outside Label | Atribut terdefinisi. | — |

<details open>
<summary>Contoh data</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Bernilai benar jika teks kosong. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Bernilai benar jika teks kosong. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Bernilai benar jika teks kosong. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Bernilai benar jika teks kosong. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Bernilai benar jika teks kosong. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Bernilai benar jika teks kosong. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Bernilai benar jika teks kosong. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Bernilai benar jika teks kosong. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Bernilai benar jika teks kosong. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Bernilai benar jika teks kosong. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Bernilai benar jika teks kosong. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Bernilai benar jika teks kosong. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Bernilai benar jika teks kosong. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Bernilai benar jika teks kosong. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Bernilai benar jika teks kosong. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Bernilai benar jika teks kosong. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Bernilai benar jika teks kosong. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Bernilai benar jika teks kosong. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Bernilai benar jika teks kosong. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | Atribut terdefinisi. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Nilai total conclusion count pada seluruh attends links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Nilai total stated count pada seluruh attends links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | Nilai total conclusion count pada seluruh individuals yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | Nilai total stated count pada seluruh individuals yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Nilai total conclusion count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Nilai total stated count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Nilai total conclusion count pada seluruh is classmate of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Nilai total stated count pada seluruh is classmate of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Nilai total conclusion count pada seluruh is friend of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Nilai total stated count pada seluruh is friend of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Nilai total conclusion count pada seluruh is grandparent of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Nilai total stated count pada seluruh is grandparent of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Nilai total conclusion count pada seluruh is parent of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Nilai total contradiction count pada seluruh is parent of links yang terkait dengan reasoning tersebut. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Nilai total stated count pada seluruh is parent of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Nilai total conclusion count pada seluruh is sibling of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Nilai total stated count pada seluruh is sibling of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Nilai total conclusion count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Nilai total stated count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | Nilai total conclusion count pada seluruh plays at links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Nilai total stated count pada seluruh plays at links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | Nilai total conclusion count pada seluruh teaches links yang terkait dengan reasoning tersebut. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Nilai total stated count pada seluruh teaches links yang terkait dengan reasoning tersebut. | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | Dihitung sebagai attends links stated count ditambah individuals stated count ditambah is ancestor of links stated count ditambah is classmate of links stated count ditambah is friend of links stated count ditambah is grandparent of links stated count ditambah is parent of links stated count ditambah is sibling of links stated count ditambah is spouse of links stated count ditambah plays at links stated count ditambah teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Dihitung sebagai attends links conclusion count ditambah individuals conclusion count ditambah is ancestor of links conclusion count ditambah is classmate of links conclusion count ditambah is friend of links conclusion count ditambah is grandparent of links conclusion count ditambah is parent of links conclusion count ditambah is sibling of links conclusion count ditambah is spouse of links conclusion count ditambah plays at links conclusion count ditambah teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Sama dengan is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Dihitung sebagai 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Bernilai benar jika semua kondisi berikut terpenuhi: count of contradictions adalah 0 dan count of violations adalah 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Contoh data</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Dihitung sebagai path start label, diikuti “ is grandparent of ”, diikuti path end label, diikuti “ through ”, diikuti middle label. | _The row in words._ |
| Upper | Atribut terdefinisi. | _The row that makes isParentOf true._ |
| Lower | Atribut terdefinisi. | _The row that makes isParentOf true._ |
| Path Start | Nilai subject dari upper yang tertaut pada is grandparent of paths tersebut. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | Nilai object dari upper yang tertaut pada is grandparent of paths tersebut. | _Where the isParentOf fact ends._ |
| Lower Start | Nilai subject dari lower yang tertaut pada is grandparent of paths tersebut. | _Where the isParentOf fact begins._ |
| Path End | Nilai object dari lower yang tertaut pada is grandparent of paths tersebut. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Bernilai benar jika upper yang tertaut pada is grandparent of paths tersebut tergolong “parent of holds”. | _Whether the isParentOf fact holds._ |
| Lower Holds | Bernilai benar jika lower yang tertaut pada is grandparent of paths tersebut tergolong “parent of holds”. | _Whether the isParentOf fact holds._ |
| Reasoning | Atribut terdefinisi. | _The row of Reasoning this row reads its switches from._ |
| Meets | Bernilai benar jika semua kondisi berikut terpenuhi: middle adalah lower start dan path start bukan path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Bernilai benar jika reasoning yang tertaut pada is grandparent of paths tersebut tergolong “on”. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Bernilai benar jika reasoning yang tertaut pada is grandparent of paths tersebut tergolong “grandparent of is in”. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Bernilai benar jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “grandparent of is in” aktif. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | Dihitung sebagai path start, diikuti “|”, diikuti path end. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Dihitung sebagai path end, diikuti “|”, diikuti path start. | _The row's two ends the other way round._ |
| Path Start Label | Nilai subject label dari upper yang tertaut pada is grandparent of paths tersebut. | _The name of the individual the path begins at._ |
| Middle Label | Nilai object label dari upper yang tertaut pada is grandparent of paths tersebut. | _The name of the individual the path passes through._ |
| Path End Label | Nilai object label dari lower yang tertaut pada is grandparent of paths tersebut. | _The name of the individual the path ends at._ |

<details open>
<summary>Contoh data</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ menandai kolom terhitung._

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Atribut terdefinisi. | _link (a property's fact) or class (a membership)._ |
| Term | Atribut terdefinisi. | _The property or the class._ |
| Words | Atribut terdefinisi. | _The term in words: its label where the ontology gives one._ |
| Table Name | Atribut terdefinisi. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Atribut terdefinisi. | _The field holding who the fact is said of._ |
| Object Field | Atribut terdefinisi. | _The field holding what it links to; none for a class._ |
| Holds Field | Atribut terdefinisi. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Atribut terdefinisi. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Atribut terdefinisi. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Atribut terdefinisi. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Contoh data</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Atribut terdefinisi. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Atribut terdefinisi. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Atribut terdefinisi. | _The table whose rows can fail it._ |
| Subject Field | Atribut terdefinisi. | _The field holding the first individual._ |
| Object Field | Atribut terdefinisi. | _The field holding the second; none for classes._ |
| Flag Field | Atribut terdefinisi. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Contoh data</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Atribut terdefinisi. | _What it says._ |
| Why | Atribut terdefinisi. | _Why no formula reads it._ |

| Istilah | Deskripsi | Catatan Naratif |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Atribut terdefinisi. | _The class in words._ |
| Intersection of | Atribut terdefinisi. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Atribut terdefinisi. | _The property the definition asks about._ |
| On Inverse | Bernilai benar jika teks kosong. | _TRUE when the property is read backwards._ |
| Has Value | Atribut terdefinisi. | _The value, or the individual, the property must have._ |
| Some Values From | Atribut terdefinisi. | _The class at least one of the property's values must be of._ |
| Min Count | Atribut terdefinisi. | _The least number of the property's values._ |
| Min Count From | Atribut terdefinisi. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Atribut terdefinisi. | _The class the counted values must be of._ |
| Max Count | Atribut terdefinisi. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Bernilai benar jika teks kosong. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>Contoh data</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 Jenis Fakta

- Setiap **is parent of links** dapat merujuk pada satu **individual**
- Setiap **attends link** dapat merujuk pada satu **individual**
- Setiap **is friend of links** dapat merujuk pada satu **individual**
- Setiap **is spouse of links** dapat merujuk pada satu **individual**
- Setiap **is grandparent of links** dapat merujuk pada satu **individual**
- Setiap **is sibling of links** dapat merujuk pada satu **individual**
- Setiap **is ancestor of links** dapat merujuk pada satu **individual**
- Setiap **is classmate of links** dapat merujuk pada satu **individual**
- Setiap **plays at link** dapat merujuk pada satu **individual**
- Setiap **teaches link** dapat merujuk pada satu **individual**
- Setiap **is grandparent of paths** dapat merujuk pada satu **is parent of links**

## 2b Aturan Keterjangkauan

_Aturan keterjangkauan adalah tutupan transitif: relasi yang berlaku tidak hanya
secara langsung, tetapi juga melalui rantai apa pun dari relasi yang sama. Sisi yang dinyatakan
merupakan satu-satunya sumber kebenaran; sisi yang disimpulkan adalah konsekuensi logisnya._

- **Is Ancestor of Closure** — suatu is ancestor of links dapat dijangkau dari is ancestor of links lain melalui relasi **is ancestor of**
  jika yang kedua dapat dicapai dari yang pertama dengan mengikuti satu atau lebih sisi **is ancestor of**
  (dari subject ke object), baik dinyatakan secara langsung maupun dicapai secara transitif.
  - Suatu sisi bersifat **dinyatakan** jika terdapat langsung dalam is ancestor of links; sisi bersifat **disimpulkan**
    jika tidak ada sisi langsung yang menyatakannya, tetapi sisi itu mengikuti dari rantai sisi yang dinyatakan.
  - **Jarak lompatan** suatu pasangan yang terjangkau adalah panjang rantai terpendek semacam itu
    (1 untuk sisi yang dinyatakan secara langsung).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Aturan Operatif

_Belum ada aturan operatif. Kolom wajib dan kunci asing dengan sendirinya menyiratkan aturan struktural
`harus`; untuk menyatakan kewajiban semantik (`harus` / `tidak boleh` / `sebaiknya`), tambahkan tabel **Constraints** yang baris-barisnya menunjuk ke
kolom terhitung bertipe boolean. Lihat README alat ini untuk ketentuan kolomnya._

## 4 Aturan Definisional

_Semua pernyataan mengungkapkan kebenaran dalam domain bisnis; bukan prosedur
dan bukan pula perintah. “Jika dan hanya jika” dihindari dan diganti dengan “hanya jika” agar
syarat perlu yang searah tidak disalahartikan sebagai kesetaraan. Tanda
**⚠︎ mekanis** menandai aturan yang rumusan deterministiknya setia pada rumus
tetapi kaku — isyarat untuk penyuntingan ulang yang opsional, bukan suatu cacat._

| ID | Aturan deklaratif |
|----|------------------|
| **DR-1 Name** | Untuk setiap individual, name ditentukan menurut urutan prioritas berikut:<br>1. individual ID, jika label kosong;<br>2. dalam semua kasus lainnya, label. |
| **DR-2 Is Bandstand** | Setiap individual dianggap “bandstand” hanya jika individual tersebut dianggap “stated bandstand”. |
| **DR-3 Attends As Object Count** | Untuk setiap individual, attends as object count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. |
| **DR-4 Domain Range is on** | Untuk setiap individual, domain range is on bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. |
| **DR-5 Is School by Domain** | Setiap individual dianggap “school by domain” jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan attends as object count lebih dari 0. |
| **DR-6 Is School** | Setiap individual dianggap “school” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated school” aktif atau penanda “school by domain” aktif. |
| **DR-7 Attends As Subject Count** | Untuk setiap individual, attends as subject count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. |
| **DR-8 Is Student by Domain** | Setiap individual dianggap “student by domain” jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: attends as subject count lebih dari 0, has grade level memiliki nilai, atau has role memiliki nilai. |
| **DR-9 Is Student** | Setiap individual dianggap “student” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated student” aktif atau penanda “student by domain” aktif. |
| **DR-10 Big School Min Size** | Untuk setiap individual, big school min size diambil dari reasoning yang tertaut. |
| **DR-11 Big School Count** | Untuk setiap individual, big school count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds” dan tergolong “subject is student”. |
| **DR-12 Is Big School** | Setiap individual dianggap “big school” jika semua kondisi berikut terpenuhi: penanda “school” aktif dan big school count tidak kurang dari big school min size. |
| **DR-13 Big School Student Count** | Untuk setiap individual, big school student count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds” dan tergolong “object is big school”. |
| **DR-14 Is Big School Student** | Setiap individual dianggap “big school student” jika big school student count lebih dari 0. |
| **DR-15 Subclass is on** | Untuk setiap individual, subclass is on bernilai benar jika reasoning yang tertaut pada individual tersebut tergolong “on”. |
| **DR-16 Is Building by Subclass** | Setiap individual dianggap “building by subclass” jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “school” aktif. |
| **DR-17 Is Building** | Setiap individual dianggap “building” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated building” aktif atau penanda “building by subclass” aktif. |
| **DR-18 Empty Building Count** | Untuk setiap individual, empty building count adalah jumlah attends links dari individual tersebut yang memenuhi kondisi “attends holds”. |
| **DR-19 Is Empty Building** | Setiap individual dianggap “empty building” jika semua kondisi berikut terpenuhi: penanda “building” aktif dan empty building count adalah 0. |
| **DR-20 Is Sibling of As Subject Count** | Untuk setiap individual, is sibling of as subject count adalah jumlah is sibling of links dari individual tersebut yang tergolong “sibling of holds”. |
| **DR-21 Is Person by Domain** | Setiap individual dianggap “person by domain” jika semua kondisi berikut terpenuhi: penanda “domain range is on” aktif dan paling sedikit satu dari kondisi berikut terpenuhi: is sibling of as subject count lebih dari 0; has address memiliki nilai; has favorite color memiliki nilai; atau is juggler, diikuti teks kosong memiliki nilai. |
| **DR-22 Is Person by Subclass** | Setiap individual dianggap “person by subclass” jika semua kondisi berikut terpenuhi: penanda “subclass is on” aktif dan penanda “student” aktif. |
| **DR-23 Is Person** | Setiap individual dianggap “person” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “stated person” aktif, penanda “person by domain” aktif, atau penanda “person by subclass” aktif. |
| **DR-24 Is Teacher** | Setiap individual dianggap “teacher” hanya jika individual tersebut dianggap “stated teacher”. |
| **DR-25 Is Bandstand Concluded** | Setiap individual dianggap “bandstand concluded” jika semua kondisi berikut terpenuhi: penanda “bandstand” aktif dan penanda “stated bandstand” tidak aktif. |
| **DR-26 Is Building Concluded** | Setiap individual dianggap “building concluded” jika semua kondisi berikut terpenuhi: penanda “building” aktif dan penanda “stated building” tidak aktif. |
| **DR-27 Is Person Concluded** | Setiap individual dianggap “person concluded” jika semua kondisi berikut terpenuhi: penanda “person” aktif dan penanda “stated person” tidak aktif. |
| **DR-28 Is School Concluded** | Setiap individual dianggap “school concluded” jika semua kondisi berikut terpenuhi: penanda “school” aktif dan penanda “stated school” tidak aktif. |
| **DR-29 Is Student Concluded** | Setiap individual dianggap “student concluded” jika semua kondisi berikut terpenuhi: penanda “student” aktif dan penanda “stated student” tidak aktif. |
| **DR-30 Is Teacher Concluded** | Setiap individual dianggap “teacher concluded” jika semua kondisi berikut terpenuhi: penanda “teacher” aktif dan penanda “stated teacher” tidak aktif. |
| **DR-31 Conclusion Count** | Untuk setiap individual, conclusion count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “bandstand concluded” aktif, penanda “big school” aktif, penanda “big school student” aktif, penanda “building concluded” aktif, penanda “empty building” aktif, penanda “person concluded” aktif, penanda “school concluded” aktif, penanda “student concluded” aktif, dan penanda “teacher concluded” aktif. |
| **DR-32 Stated Count** | Untuk setiap individual, stated count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “stated bandstand” aktif; penanda “stated building” aktif; penanda “stated person” aktif; penanda “stated school” aktif; penanda “stated student” aktif; penanda “stated teacher” aktif; has address memiliki nilai; has favorite color memiliki nilai; has grade level memiliki nilai; has role memiliki nilai; dan is juggler, diikuti teks kosong memiliki nilai. |
| **DR-33 Name** | Untuk setiap is parent of links, name dihitung sebagai subject label, diikuti “ is parent of ”, diikuti object label. |
| **DR-34 Is Child of is in** | Untuk setiap is parent of links, is child of is in bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “child of is in”. |
| **DR-35 Is Parent of is in** | Untuk setiap is parent of links, is parent of is in bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “parent of is in”. |
| **DR-36 Inverse is on** | Untuk setiap is parent of links, inverse is on bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. |
| **DR-37 Is Child of Holds Reversed** | Setiap is parent of links dianggap “child of holds reversed” jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, dan subject bukan object atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif dan penanda “child of is in” aktif. |
| **DR-38 Is Parent of Holds** | Setiap is parent of links dianggap “parent of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “parent of is in” aktif atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, dan subject bukan object. |
| **DR-39 Is Ancestor of is in** | Untuk setiap is parent of links, is ancestor of is in bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “ancestor of is in”. |
| **DR-40 Subproperty is on** | Untuk setiap is parent of links, subproperty is on bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. |
| **DR-41 Is Ancestor of Holds** | Setiap is parent of links dianggap “ancestor of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “ancestor of is in” aktif, penanda “parent of is in” aktif, penanda “subproperty is on” aktif, dan subject bukan object atau semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif, penanda “ancestor of is in” aktif, penanda “child of is in” aktif, penanda “parent of is in” aktif, penanda “inverse is on” aktif, penanda “subproperty is on” aktif, dan subject bukan object. |
| **DR-42 Pair Key** | Untuk setiap is parent of links, pair key dihitung sebagai subject, diikuti “|”, diikuti object. |
| **DR-43 Reverse Pair Key** | Untuk setiap is parent of links, reverse pair key dihitung sebagai object, diikuti “|”, diikuti subject. |
| **DR-44 Is Child of is Concluded Reversed** | Setiap is parent of links dianggap “child of is concluded reversed” jika semua kondisi berikut terpenuhi: penanda “child of holds reversed” aktif dan penanda “stated as inverse” tidak aktif. |
| **DR-45 Is Parent of is Concluded** | Setiap is parent of links dianggap “parent of is concluded” jika semua kondisi berikut terpenuhi: penanda “parent of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-46 Is Parent of Meets is Spouse of Count** | Untuk setiap is parent of links, is parent of meets is spouse of count adalah jumlah is spouse of links dari is parent of links tersebut yang tergolong “spouse of holds”. |
| **DR-47 Disjoint is on** | Untuk setiap is parent of links, disjoint is on bernilai benar jika reasoning yang tertaut pada is parent of links tersebut tergolong “on”. |
| **DR-48 Is Parent of Clashes is Spouse of** | Setiap is parent of links dianggap “parent of clashes is spouse of” jika semua kondisi berikut terpenuhi: penanda “disjoint is on” aktif, penanda “parent of holds” aktif, dan is parent of meets is spouse of count lebih dari 0. |
| **DR-49 Subject Label** | Untuk setiap is parent of links, subject label adalah name dari subject yang tertaut pada is parent of links tersebut. |
| **DR-50 Object Label** | Untuk setiap is parent of links, object label adalah name dari object yang tertaut pada is parent of links tersebut. |
| **DR-51 Is Child of is Stated and in** | Setiap is parent of links dianggap “child of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated as inverse” aktif dan penanda “child of is in” aktif. |
| **DR-52 Is Parent of is Stated and in** | Setiap is parent of links dianggap “parent of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “parent of is in” aktif. |
| **DR-53 Conclusion Count** | Untuk setiap is parent of links, conclusion count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “child of is concluded reversed” aktif dan penanda “parent of is concluded” aktif. |
| **DR-54 Contradiction Count** | Untuk setiap is parent of links, contradiction count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “parent of clashes is spouse of” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-55 Stated Count** | Untuk setiap is parent of links, stated count dihitung sebagai jumlah kondisi berikut yang terpenuhi: penanda “child of is stated and in” aktif dan penanda “parent of is stated and in” aktif. |
| **DR-56 Name** | Untuk setiap attends link, name dihitung sebagai subject label, diikuti “ attends ”, diikuti object label. |
| **DR-57 Attends is in** | Untuk setiap attends link, attends is in bernilai benar jika reasoning yang tertaut pada attends link tersebut tergolong “in”. |
| **DR-58 Attends Holds** | Setiap attends link dianggap memenuhi kondisi “attends holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “attends is in” aktif. |
| **DR-59 Subject is Student** | Untuk setiap attends link, subject is student bernilai benar jika subject yang tertaut pada attends link tersebut tergolong “student”. |
| **DR-60 Object is Big School** | Untuk setiap attends link, object is big school bernilai benar jika object yang tertaut pada attends link tersebut tergolong “big school”. |
| **DR-61 Attends is Concluded** | Setiap attends link dianggap memenuhi kondisi “attends is concluded” jika semua kondisi berikut terpenuhi: penanda “attends holds” aktif dan penanda “stated” tidak aktif. |
| **DR-62 Subject Label** | Untuk setiap attends link, subject label adalah name dari subject yang tertaut pada attends link tersebut. |
| **DR-63 Object Label** | Untuk setiap attends link, object label adalah name dari object yang tertaut pada attends link tersebut. |
| **DR-64 Attends is Stated and in** | Setiap attends link dianggap memenuhi kondisi “attends is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “attends is in” aktif. |
| **DR-65 Conclusion Count** | Untuk setiap attends link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “attends is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-66 Stated Count** | Untuk setiap attends link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “attends is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-67 Name** | Untuk setiap is friend of links, name dihitung sebagai subject label, diikuti “ is friend of ”, diikuti object label. |
| **DR-68 Is Friend of is in** | Untuk setiap is friend of links, is friend of is in bernilai benar jika reasoning yang tertaut pada is friend of links tersebut tergolong “friend of is in”. |
| **DR-69 Is Friend of Stated Here** | Setiap is friend of links dianggap “friend of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “friend of is in” aktif. |
| **DR-70 Symmetric is on** | Untuk setiap is friend of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is friend of links tersebut tergolong “on”. |
| **DR-71 Is Friend of Holds Reversed** | Setiap is friend of links dianggap “friend of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “friend of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-72 Pair Key** | Untuk setiap is friend of links, pair key dihitung sebagai subject, diikuti “|”, diikuti object. |
| **DR-73 Reverse Pair Key** | Untuk setiap is friend of links, reverse pair key dihitung sebagai object, diikuti “|”, diikuti subject. |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | Untuk setiap is friend of links, is friend of from is friend of links reversed count adalah jumlah is friend of links dari is friend of links tersebut yang tergolong “friend of holds reversed”. |
| **DR-75 Is Friend of Holds** | Setiap is friend of links dianggap “friend of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “friend of stated here” aktif atau is friend of from is friend of links reversed count lebih dari 0. |
| **DR-76 Is Friend of is Concluded** | Setiap is friend of links dianggap “friend of is concluded” jika semua kondisi berikut terpenuhi: penanda “friend of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-77 Subject Label** | Untuk setiap is friend of links, subject label adalah name dari subject yang tertaut pada is friend of links tersebut. |
| **DR-78 Object Label** | Untuk setiap is friend of links, object label adalah name dari object yang tertaut pada is friend of links tersebut. |
| **DR-79 Is Friend of is Stated and in** | Setiap is friend of links dianggap “friend of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “friend of is in” aktif. |
| **DR-80 Conclusion Count** | Untuk setiap is friend of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “friend of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-81 Stated Count** | Untuk setiap is friend of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “friend of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-82 Name** | Untuk setiap is spouse of links, name dihitung sebagai subject label, diikuti “ is spouse of ”, diikuti object label. |
| **DR-83 Is Spouse of is in** | Untuk setiap is spouse of links, is spouse of is in bernilai benar jika reasoning yang tertaut pada is spouse of links tersebut tergolong “spouse of is in”. |
| **DR-84 Is Spouse of Stated Here** | Setiap is spouse of links dianggap “spouse of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse of is in” aktif. |
| **DR-85 Symmetric is on** | Untuk setiap is spouse of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is spouse of links tersebut tergolong “on”. |
| **DR-86 Is Spouse of Holds Reversed** | Setiap is spouse of links dianggap “spouse of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “spouse of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-87 Pair Key** | Untuk setiap is spouse of links, pair key dihitung sebagai subject, diikuti “|”, diikuti object. |
| **DR-88 Reverse Pair Key** | Untuk setiap is spouse of links, reverse pair key dihitung sebagai object, diikuti “|”, diikuti subject. |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | Untuk setiap is spouse of links, is spouse of from is spouse of links reversed count adalah jumlah is spouse of links dari is spouse of links tersebut yang tergolong “spouse of holds reversed”. |
| **DR-90 Is Spouse of Holds** | Setiap is spouse of links dianggap “spouse of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “spouse of stated here” aktif atau is spouse of from is spouse of links reversed count lebih dari 0. |
| **DR-91 Is Spouse of is Concluded** | Setiap is spouse of links dianggap “spouse of is concluded” jika semua kondisi berikut terpenuhi: penanda “spouse of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-92 Subject Label** | Untuk setiap is spouse of links, subject label adalah name dari subject yang tertaut pada is spouse of links tersebut. |
| **DR-93 Object Label** | Untuk setiap is spouse of links, object label adalah name dari object yang tertaut pada is spouse of links tersebut. |
| **DR-94 Is Spouse of is Stated and in** | Setiap is spouse of links dianggap “spouse of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “spouse of is in” aktif. |
| **DR-95 Conclusion Count** | Untuk setiap is spouse of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “spouse of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-96 Stated Count** | Untuk setiap is spouse of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “spouse of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-97 Name** | Untuk setiap is grandparent of links, name dihitung sebagai subject label, diikuti “ is grandparent of ”, diikuti object label. |
| **DR-98 Is Grandparent of is in** | Untuk setiap is grandparent of links, is grandparent of is in bernilai benar jika reasoning yang tertaut pada is grandparent of links tersebut tergolong “grandparent of is in”. |
| **DR-99 Is Grandparent of Stated Here** | Setiap is grandparent of links dianggap “grandparent of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “grandparent of is in” aktif. |
| **DR-100 Pair Key** | Untuk setiap is grandparent of links, pair key dihitung sebagai subject, diikuti “|”, diikuti object. |
| **DR-101 Reverse Pair Key** | Untuk setiap is grandparent of links, reverse pair key dihitung sebagai object, diikuti “|”, diikuti subject. |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | Untuk setiap is grandparent of links, is grandparent of from is grandparent of paths count adalah jumlah is grandparent of paths dari is grandparent of links tersebut yang tergolong “grandparent of holds”. |
| **DR-103 Is Grandparent of Holds** | Setiap is grandparent of links dianggap “grandparent of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “grandparent of stated here” aktif atau is grandparent of from is grandparent of paths count lebih dari 0. |
| **DR-104 Is Grandparent of is Concluded** | Setiap is grandparent of links dianggap “grandparent of is concluded” jika semua kondisi berikut terpenuhi: penanda “grandparent of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-105 Subject Label** | Untuk setiap is grandparent of links, subject label adalah name dari subject yang tertaut pada is grandparent of links tersebut. |
| **DR-106 Object Label** | Untuk setiap is grandparent of links, object label adalah name dari object yang tertaut pada is grandparent of links tersebut. |
| **DR-107 Is Grandparent of is Stated and in** | Setiap is grandparent of links dianggap “grandparent of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “grandparent of is in” aktif. |
| **DR-108 Conclusion Count** | Untuk setiap is grandparent of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “grandparent of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-109 Stated Count** | Untuk setiap is grandparent of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “grandparent of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-110 Name** | Untuk setiap is sibling of links, name dihitung sebagai subject label, diikuti “ is sibling of ”, diikuti object label. |
| **DR-111 Is Sibling of is in** | Untuk setiap is sibling of links, is sibling of is in bernilai benar jika reasoning yang tertaut pada is sibling of links tersebut tergolong “sibling of is in”. |
| **DR-112 Is Sibling of Stated Here** | Setiap is sibling of links dianggap “sibling of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “sibling of is in” aktif. |
| **DR-113 Symmetric is on** | Untuk setiap is sibling of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is sibling of links tersebut tergolong “on”. |
| **DR-114 Is Sibling of Holds Reversed** | Setiap is sibling of links dianggap “sibling of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “sibling of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-115 Pair Key** | Untuk setiap is sibling of links, pair key dihitung sebagai subject, diikuti “|”, diikuti object. |
| **DR-116 Reverse Pair Key** | Untuk setiap is sibling of links, reverse pair key dihitung sebagai object, diikuti “|”, diikuti subject. |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | Untuk setiap is sibling of links, is sibling of from is sibling of links reversed count adalah jumlah is sibling of links dari is sibling of links tersebut yang tergolong “sibling of holds reversed”. |
| **DR-118 Is Sibling of Holds** | Setiap is sibling of links dianggap “sibling of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “sibling of stated here” aktif atau is sibling of from is sibling of links reversed count lebih dari 0. |
| **DR-119 Is Sibling of is Concluded** | Setiap is sibling of links dianggap “sibling of is concluded” jika semua kondisi berikut terpenuhi: penanda “sibling of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-120 Subject Label** | Untuk setiap is sibling of links, subject label adalah name dari subject yang tertaut pada is sibling of links tersebut. |
| **DR-121 Object Label** | Untuk setiap is sibling of links, object label adalah name dari object yang tertaut pada is sibling of links tersebut. |
| **DR-122 Is Sibling of is Stated and in** | Setiap is sibling of links dianggap “sibling of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “sibling of is in” aktif. |
| **DR-123 Conclusion Count** | Untuk setiap is sibling of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “sibling of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-124 Stated Count** | Untuk setiap is sibling of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “sibling of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-125 Name** | Untuk setiap is ancestor of links, name dihitung sebagai subject label, diikuti “ is ancestor of ”, diikuti object label. |
| **DR-126 Is Ancestor of is in** | Untuk setiap is ancestor of links, is ancestor of is in bernilai benar jika reasoning yang tertaut pada is ancestor of links tersebut tergolong “ancestor of is in”. |
| **DR-127 Is Ancestor of Stated Here** | Setiap is ancestor of links dianggap “ancestor of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “ancestor of is in” aktif. |
| **DR-128 Pair Key** | Untuk setiap is ancestor of links, pair key dihitung sebagai subject, diikuti “|”, diikuti object. |
| **DR-129 Reverse Pair Key** | Untuk setiap is ancestor of links, reverse pair key dihitung sebagai object, diikuti “|”, diikuti subject. |
| **DR-130 Is Ancestor of From is Parent of Links Count** | Untuk setiap is ancestor of links, is ancestor of from is parent of links count adalah jumlah is parent of links dari is ancestor of links tersebut yang tergolong “ancestor of holds”. |
| **DR-131 Holds Directly** | Setiap is ancestor of links dianggap memenuhi kondisi “holds directly” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “ancestor of stated here” aktif atau is ancestor of from is parent of links count lebih dari 0. |
| **DR-132 Is Ancestor of Reach Count** | Untuk setiap is ancestor of links, is ancestor of reach count adalah jumlah vw is ancestor of links closure where holds directly yang terkait dengan is ancestor of links tersebut. |
| **DR-133 Transitive is on** | Untuk setiap is ancestor of links, transitive is on bernilai benar jika reasoning yang tertaut pada is ancestor of links tersebut tergolong “on”. |
| **DR-134 Is Ancestor of Holds** | Setiap is ancestor of links dianggap “ancestor of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “holds directly” aktif atau semua kondisi berikut terpenuhi: penanda “transitive is on” aktif dan is ancestor of reach count lebih dari 0. |
| **DR-135 Is Ancestor of is Concluded** | Setiap is ancestor of links dianggap “ancestor of is concluded” jika semua kondisi berikut terpenuhi: penanda “ancestor of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-136 Subject Label** | Untuk setiap is ancestor of links, subject label adalah name dari subject yang tertaut pada is ancestor of links tersebut. |
| **DR-137 Object Label** | Untuk setiap is ancestor of links, object label adalah name dari object yang tertaut pada is ancestor of links tersebut. |
| **DR-138 Is Ancestor of is Stated and in** | Setiap is ancestor of links dianggap “ancestor of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “ancestor of is in” aktif. |
| **DR-139 Conclusion Count** | Untuk setiap is ancestor of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “ancestor of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-140 Stated Count** | Untuk setiap is ancestor of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “ancestor of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-141 Name** | Untuk setiap is classmate of links, name dihitung sebagai subject label, diikuti “ is classmate of ”, diikuti object label. |
| **DR-142 Is Classmate of is in** | Untuk setiap is classmate of links, is classmate of is in bernilai benar jika reasoning yang tertaut pada is classmate of links tersebut tergolong “classmate of is in”. |
| **DR-143 Is Classmate of Stated Here** | Setiap is classmate of links dianggap “classmate of stated here” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “classmate of is in” aktif. |
| **DR-144 Symmetric is on** | Untuk setiap is classmate of links, symmetric is on bernilai benar jika reasoning yang tertaut pada is classmate of links tersebut tergolong “on”. |
| **DR-145 Is Classmate of Holds Reversed** | Setiap is classmate of links dianggap “classmate of holds reversed” jika semua kondisi berikut terpenuhi: penanda “stated” aktif, penanda “classmate of is in” aktif, penanda “symmetric is on” aktif, dan subject bukan object. |
| **DR-146 Pair Key** | Untuk setiap is classmate of links, pair key dihitung sebagai subject, diikuti “|”, diikuti object. |
| **DR-147 Reverse Pair Key** | Untuk setiap is classmate of links, reverse pair key dihitung sebagai object, diikuti “|”, diikuti subject. |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | Untuk setiap is classmate of links, is classmate of from is classmate of links reversed count adalah jumlah is classmate of links dari is classmate of links tersebut yang tergolong “classmate of holds reversed”. |
| **DR-149 Is Classmate of Holds** | Setiap is classmate of links dianggap “classmate of holds” jika paling sedikit satu dari kondisi berikut terpenuhi: penanda “classmate of stated here” aktif atau is classmate of from is classmate of links reversed count lebih dari 0. |
| **DR-150 Is Classmate of is Concluded** | Setiap is classmate of links dianggap “classmate of is concluded” jika semua kondisi berikut terpenuhi: penanda “classmate of holds” aktif dan penanda “stated” tidak aktif. |
| **DR-151 Subject Label** | Untuk setiap is classmate of links, subject label adalah name dari subject yang tertaut pada is classmate of links tersebut. |
| **DR-152 Object Label** | Untuk setiap is classmate of links, object label adalah name dari object yang tertaut pada is classmate of links tersebut. |
| **DR-153 Is Classmate of is Stated and in** | Setiap is classmate of links dianggap “classmate of is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “classmate of is in” aktif. |
| **DR-154 Conclusion Count** | Untuk setiap is classmate of links, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “classmate of is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-155 Stated Count** | Untuk setiap is classmate of links, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “classmate of is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-156 Name** | Untuk setiap plays at link, name dihitung sebagai subject label, diikuti “ plays at ”, diikuti object label. |
| **DR-157 Plays At is in** | Untuk setiap plays at link, plays at is in bernilai benar jika reasoning yang tertaut pada plays at link tersebut tergolong “in”. |
| **DR-158 Plays At Holds** | Setiap plays at link dianggap memenuhi kondisi “plays at holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “plays at is in” aktif. |
| **DR-159 Plays At is Concluded** | Setiap plays at link dianggap memenuhi kondisi “plays at is concluded” jika semua kondisi berikut terpenuhi: penanda “plays at holds” aktif dan penanda “stated” tidak aktif. |
| **DR-160 Subject Label** | Untuk setiap plays at link, subject label adalah name dari subject yang tertaut pada plays at link tersebut. |
| **DR-161 Object Label** | Untuk setiap plays at link, object label adalah name dari object yang tertaut pada plays at link tersebut. |
| **DR-162 Plays At is Stated and in** | Setiap plays at link dianggap memenuhi kondisi “plays at is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “plays at is in” aktif. |
| **DR-163 Conclusion Count** | Untuk setiap plays at link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “plays at is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-164 Stated Count** | Untuk setiap plays at link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “plays at is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-165 Name** | Untuk setiap teaches link, name dihitung sebagai subject label, diikuti “ teaches ”, diikuti object label. |
| **DR-166 Teaches is in** | Untuk setiap teaches link, teaches is in bernilai benar jika reasoning yang tertaut pada teaches link tersebut tergolong “in”. |
| **DR-167 Teaches Holds** | Setiap teaches link dianggap memenuhi kondisi “teaches holds” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches is in” aktif. |
| **DR-168 Teaches is Concluded** | Setiap teaches link dianggap memenuhi kondisi “teaches is concluded” jika semua kondisi berikut terpenuhi: penanda “teaches holds” aktif dan penanda “stated” tidak aktif. |
| **DR-169 Subject Label** | Untuk setiap teaches link, subject label adalah name dari subject yang tertaut pada teaches link tersebut. |
| **DR-170 Object Label** | Untuk setiap teaches link, object label adalah name dari object yang tertaut pada teaches link tersebut. |
| **DR-171 Teaches is Stated and in** | Setiap teaches link dianggap memenuhi kondisi “teaches is stated and in” jika semua kondisi berikut terpenuhi: penanda “stated” aktif dan penanda “teaches is in” aktif. |
| **DR-172 Conclusion Count** | Untuk setiap teaches link, conclusion count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “teaches is concluded” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-173 Stated Count** | Untuk setiap teaches link, stated count ditentukan menurut urutan prioritas berikut:<br>1. 1, jika penanda “teaches is stated and in” aktif;<br>2. dalam semua kasus lainnya, 0. |
| **DR-174 Attends Links Conclusion Count** | Untuk setiap reasoning, attends links conclusion count adalah nilai total conclusion count pada seluruh attends links yang terkait dengan reasoning tersebut. |
| **DR-175 Attends Links Stated Count** | Untuk setiap reasoning, attends links stated count adalah nilai total stated count pada seluruh attends links yang terkait dengan reasoning tersebut. |
| **DR-176 Individuals Conclusion Count** | Untuk setiap reasoning, individuals conclusion count adalah nilai total conclusion count pada seluruh individuals yang terkait dengan reasoning tersebut. |
| **DR-177 Individuals Stated Count** | Untuk setiap reasoning, individuals stated count adalah nilai total stated count pada seluruh individuals yang terkait dengan reasoning tersebut. |
| **DR-178 Is Ancestor of Links Conclusion Count** | Untuk setiap reasoning, is ancestor of links conclusion count adalah nilai total conclusion count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. |
| **DR-179 Is Ancestor of Links Stated Count** | Untuk setiap reasoning, is ancestor of links stated count adalah nilai total stated count pada seluruh is ancestor of links yang terkait dengan reasoning tersebut. |
| **DR-180 Is Classmate of Links Conclusion Count** | Untuk setiap reasoning, is classmate of links conclusion count adalah nilai total conclusion count pada seluruh is classmate of links yang terkait dengan reasoning tersebut. |
| **DR-181 Is Classmate of Links Stated Count** | Untuk setiap reasoning, is classmate of links stated count adalah nilai total stated count pada seluruh is classmate of links yang terkait dengan reasoning tersebut. |
| **DR-182 Is Friend of Links Conclusion Count** | Untuk setiap reasoning, is friend of links conclusion count adalah nilai total conclusion count pada seluruh is friend of links yang terkait dengan reasoning tersebut. |
| **DR-183 Is Friend of Links Stated Count** | Untuk setiap reasoning, is friend of links stated count adalah nilai total stated count pada seluruh is friend of links yang terkait dengan reasoning tersebut. |
| **DR-184 Is Grandparent of Links Conclusion Count** | Untuk setiap reasoning, is grandparent of links conclusion count adalah nilai total conclusion count pada seluruh is grandparent of links yang terkait dengan reasoning tersebut. |
| **DR-185 Is Grandparent of Links Stated Count** | Untuk setiap reasoning, is grandparent of links stated count adalah nilai total stated count pada seluruh is grandparent of links yang terkait dengan reasoning tersebut. |
| **DR-186 Is Parent of Links Conclusion Count** | Untuk setiap reasoning, is parent of links conclusion count adalah nilai total conclusion count pada seluruh is parent of links yang terkait dengan reasoning tersebut. |
| **DR-187 Is Parent of Links Contradiction Count** | Untuk setiap reasoning, is parent of links contradiction count adalah nilai total contradiction count pada seluruh is parent of links yang terkait dengan reasoning tersebut. |
| **DR-188 Is Parent of Links Stated Count** | Untuk setiap reasoning, is parent of links stated count adalah nilai total stated count pada seluruh is parent of links yang terkait dengan reasoning tersebut. |
| **DR-189 Is Sibling of Links Conclusion Count** | Untuk setiap reasoning, is sibling of links conclusion count adalah nilai total conclusion count pada seluruh is sibling of links yang terkait dengan reasoning tersebut. |
| **DR-190 Is Sibling of Links Stated Count** | Untuk setiap reasoning, is sibling of links stated count adalah nilai total stated count pada seluruh is sibling of links yang terkait dengan reasoning tersebut. |
| **DR-191 Is Spouse of Links Conclusion Count** | Untuk setiap reasoning, is spouse of links conclusion count adalah nilai total conclusion count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. |
| **DR-192 Is Spouse of Links Stated Count** | Untuk setiap reasoning, is spouse of links stated count adalah nilai total stated count pada seluruh is spouse of links yang terkait dengan reasoning tersebut. |
| **DR-193 Plays At Links Conclusion Count** | Untuk setiap reasoning, plays at links conclusion count adalah nilai total conclusion count pada seluruh plays at links yang terkait dengan reasoning tersebut. |
| **DR-194 Plays At Links Stated Count** | Untuk setiap reasoning, plays at links stated count adalah nilai total stated count pada seluruh plays at links yang terkait dengan reasoning tersebut. |
| **DR-195 Teaches Links Conclusion Count** | Untuk setiap reasoning, teaches links conclusion count adalah nilai total conclusion count pada seluruh teaches links yang terkait dengan reasoning tersebut. |
| **DR-196 Teaches Links Stated Count** | Untuk setiap reasoning, teaches links stated count adalah nilai total stated count pada seluruh teaches links yang terkait dengan reasoning tersebut. |
| **DR-197 Count of Stated Facts** | Untuk setiap reasoning, count of stated facts dihitung sebagai attends links stated count ditambah individuals stated count ditambah is ancestor of links stated count ditambah is classmate of links stated count ditambah is friend of links stated count ditambah is grandparent of links stated count ditambah is parent of links stated count ditambah is sibling of links stated count ditambah is spouse of links stated count ditambah plays at links stated count ditambah teaches links stated count. |
| **DR-198 Count of Conclusions** | Untuk setiap reasoning, count of conclusions dihitung sebagai attends links conclusion count ditambah individuals conclusion count ditambah is ancestor of links conclusion count ditambah is classmate of links conclusion count ditambah is friend of links conclusion count ditambah is grandparent of links conclusion count ditambah is parent of links conclusion count ditambah is sibling of links conclusion count ditambah is spouse of links conclusion count ditambah plays at links conclusion count ditambah teaches links conclusion count. |
| **DR-199 Count of Contradictions** | Untuk setiap reasoning, count of contradictions sama dengan is parent of links contradiction count. |
| **DR-200 Count of Violations** | Untuk setiap reasoning, count of violations dihitung sebagai 0. |
| **DR-201 Is Consistent** | Setiap reasoning dianggap “consistent” jika semua kondisi berikut terpenuhi: count of contradictions adalah 0 dan count of violations adalah 0. |
| **DR-202 Name** | Untuk setiap is grandparent of paths, name dihitung sebagai path start label, diikuti “ is grandparent of ”, diikuti path end label, diikuti “ through ”, diikuti middle label. |
| **DR-203 Path Start** | Untuk setiap is grandparent of paths, path start adalah subject dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-204 Middle** | Untuk setiap is grandparent of paths, middle adalah object dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-205 Lower Start** | Untuk setiap is grandparent of paths, lower start adalah subject dari lower yang tertaut pada is grandparent of paths tersebut. |
| **DR-206 Path End** | Untuk setiap is grandparent of paths, path end adalah object dari lower yang tertaut pada is grandparent of paths tersebut. |
| **DR-207 Upper Holds** | Untuk setiap is grandparent of paths, upper holds bernilai benar jika upper yang tertaut pada is grandparent of paths tersebut tergolong “parent of holds”. |
| **DR-208 Lower Holds** | Untuk setiap is grandparent of paths, lower holds bernilai benar jika lower yang tertaut pada is grandparent of paths tersebut tergolong “parent of holds”. |
| **DR-209 Meets** | Setiap is grandparent of paths dianggap memenuhi kondisi “meets” jika semua kondisi berikut terpenuhi: middle adalah lower start dan path start bukan path end. |
| **DR-210 Chain is on** | Untuk setiap is grandparent of paths, chain is on bernilai benar jika reasoning yang tertaut pada is grandparent of paths tersebut tergolong “on”. |
| **DR-211 Holds** | Setiap is grandparent of paths dianggap memenuhi kondisi “holds” jika semua kondisi berikut terpenuhi: penanda “meets” aktif, penanda “chain is on” aktif, penanda “upper holds” aktif, dan penanda “lower holds” aktif. |
| **DR-212 Is Grandparent of is in** | Untuk setiap is grandparent of paths, is grandparent of is in bernilai benar jika reasoning yang tertaut pada is grandparent of paths tersebut tergolong “grandparent of is in”. |
| **DR-213 Is Grandparent of Holds** | Setiap is grandparent of paths dianggap “grandparent of holds” jika semua kondisi berikut terpenuhi: penanda “holds” aktif dan penanda “grandparent of is in” aktif. |
| **DR-214 Pair Key** | Untuk setiap is grandparent of paths, pair key dihitung sebagai path start, diikuti “|”, diikuti path end. |
| **DR-215 Reverse Pair Key** | Untuk setiap is grandparent of paths, reverse pair key dihitung sebagai path end, diikuti “|”, diikuti path start. |
| **DR-216 Path Start Label** | Untuk setiap is grandparent of paths, path start label adalah subject label dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-217 Middle Label** | Untuk setiap is grandparent of paths, middle label adalah object label dari upper yang tertaut pada is grandparent of paths tersebut. |
| **DR-218 Path End Label** | Untuk setiap is grandparent of paths, path end label adalah object label dari lower yang tertaut pada is grandparent of paths tersebut. |

## 5 Ketertelusuran ke Skema

_Kolom ekspresi memuat definisi aturan dalam notasi Dokumentasi —
logika yang sama dengan yang disimpan dalam buku aturan, ditulis untuk pembaca bisnis._

| Elemen skema | Jenis | Ekspresi |
|----------------|------|------------|
| **Individuals.Name** | rumus | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | rumus | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | agregasi | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | pencarian | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | rumus | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | rumus | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | agregasi | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | rumus | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | rumus | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | pencarian | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | agregasi | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | rumus | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | agregasi | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | rumus | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | pencarian | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | rumus | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | rumus | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | agregasi | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | rumus | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | agregasi | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | rumus | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | rumus | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | rumus | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | rumus | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | rumus | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | rumus | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | rumus | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | rumus | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | rumus | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | rumus | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | rumus | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | rumus | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | rumus | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | pencarian | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | pencarian | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | pencarian | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | rumus | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | rumus | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | pencarian | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | pencarian | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | rumus | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | rumus | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | rumus | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | rumus | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | rumus | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | agregasi | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | pencarian | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | rumus | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | rumus | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | rumus | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | rumus | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | rumus | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | rumus | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | rumus | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | pencarian | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | rumus | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | pencarian | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | pencarian | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | rumus | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | rumus | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | rumus | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | rumus | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | rumus | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | pencarian | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | rumus | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | rumus | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | rumus | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | rumus | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | agregasi | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | rumus | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | rumus | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | rumus | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | rumus | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | rumus | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | rumus | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | pencarian | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | rumus | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | rumus | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | rumus | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | rumus | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | agregasi | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | rumus | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | rumus | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | rumus | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | rumus | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | rumus | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | rumus | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | pencarian | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | rumus | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | rumus | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | rumus | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | agregasi | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | rumus | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | rumus | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | rumus | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | rumus | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | rumus | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | rumus | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | pencarian | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | rumus | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | rumus | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | rumus | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | rumus | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | agregasi | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | rumus | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | rumus | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | rumus | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | rumus | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | rumus | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | rumus | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | pencarian | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | rumus | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | rumus | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | rumus | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | agregasi | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | rumus | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | agregasi | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | pencarian | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | rumus | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | rumus | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | rumus | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | rumus | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | rumus | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | rumus | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | pencarian | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | rumus | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | pencarian | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | rumus | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | rumus | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | rumus | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | agregasi | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | rumus | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | rumus | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | rumus | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | rumus | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | rumus | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | rumus | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | pencarian | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | rumus | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | rumus | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | rumus | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | rumus | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | rumus | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | rumus | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | pencarian | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | rumus | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | rumus | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | pencarian | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | pencarian | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | rumus | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | rumus | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | rumus | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | agregasi | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | agregasi | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | agregasi | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | agregasi | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | agregasi | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | agregasi | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | agregasi | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | agregasi | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | agregasi | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | agregasi | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | agregasi | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | agregasi | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | agregasi | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | agregasi | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | agregasi | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | agregasi | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | agregasi | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | agregasi | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | agregasi | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | agregasi | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | agregasi | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | agregasi | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | agregasi | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | rumus | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | rumus | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | rumus | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | rumus | `0` |
| **Reasoning.IsConsistent** | rumus | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | rumus | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | pencarian | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | pencarian | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | pencarian | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | pencarian | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | pencarian | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | pencarian | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | rumus | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | pencarian | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | rumus | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | pencarian | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | rumus | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | rumus | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | rumus | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | pencarian | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | pencarian | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | pencarian | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — notasi aturan bisnis deklaratif ciptaan **Ronald G. Ross** yang mengikuti konvensi **SBVR** — segera hadir. Sampai saat itu, halaman ini menampilkan dokumentasi biasa. [www.RonRoss.info](https://www.RonRoss.info)
