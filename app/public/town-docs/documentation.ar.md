# 📘 Effortless Towns, with a rulebook underneath — التوثيق

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> قواعد عمل تصريحية مستخرجة من دفتر القواعد. كل عبارة واردة أدناه تعبّر عن حقيقة
> في مجال العمل؛ فهي ليست إجراءً ولا أمرًا. صيغ دفتر القواعد هي المصدر الوحيد للحقيقة،
> وهذه الوثيقة قراءتها بلغة مبسّطة.

## 1 مفردات العمل

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | يتحدد وفق الأولوية: «individual ID» إذا تحقق أنّ حقل «label» فارغ؛ وفي سائر الحالات حقل «label». | _The individual's label, or its id when it has none._ |
| Label | سمة معرّفة. | _Its rdfs:label._ |
| Is Stated Bandstand | صحيح إذا تحقق أنّ نص فارغ. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | صحيح إذا تحقق أنّ نص فارغ. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | صحيح إذا تحقق أنّ نص فارغ. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | صحيح إذا تحقق أنّ نص فارغ. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | صحيح إذا تحقق أنّ نص فارغ. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | صحيح إذا تحقق أنّ نص فارغ. | _Stated to be a Teacher (rdf:type)._ |
| See Also | سمة معرّفة. | _A page about it (rdfs:seeAlso)._ |
| Has Address | سمة معرّفة. | _hasAddress._ |
| Has Favorite Color | سمة معرّفة. | _hasFavoriteColor._ |
| Has Grade Level | سمة معرّفة. | _hasGradeLevel._ |
| Has Role | سمة معرّفة. | _hasRole._ |
| Is Juggler | صحيح إذا تحقق أنّ نص فارغ. | _isJuggler._ |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | صحيح إذا تحقق أنّ علامة «stated bandstand» مفعّلة. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة وحقل «attends as object count» أكبر من 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated school» مفعّلة أو علامة «school by domain» مفعّلة. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «attends as subject count» أكبر من 0، أو حقل «has grade level» له قيمة، أو حقل «has role» له قيمة. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated student» مفعّلة أو علامة «student by domain» مفعّلة. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | مأخوذ من السجل المرتبط عبر حقل «reasoning». | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds» وتحمل علامة «subject is student». | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وحقل «big school count» لا يقل عن حقل «big school min size». | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds» وتحمل علامة «object is big school». | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | صحيح إذا تحقق أنّ حقل «big school student count» أكبر من 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «school» مفعّلة. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated building» مفعّلة أو علامة «building by subclass» مفعّلة. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «building» مفعّلة وحقل «empty building count» يساوي 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | عدد سجلات «is sibling of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «sibling of holds». | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «is sibling of as subject count» أكبر من 0؛ أو حقل «has address» له قيمة؛ أو حقل «has favorite color» له قيمة؛ أو حقل «is juggler»، ثم نص فارغ له قيمة. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «student» مفعّلة. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated person» مفعّلة، أو علامة «person by domain» مفعّلة، أو علامة «person by subclass» مفعّلة. | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | صحيح إذا تحقق أنّ علامة «stated teacher» مفعّلة. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «bandstand» مفعّلة وعلامة «stated bandstand» غير مفعّلة. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «building» مفعّلة وعلامة «stated building» غير مفعّلة. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person» مفعّلة وعلامة «stated person» غير مفعّلة. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وعلامة «stated school» غير مفعّلة. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «student» مفعّلة وعلامة «stated student» غير مفعّلة. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teacher» مفعّلة وعلامة «stated teacher» غير مفعّلة. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «bandstand concluded» مفعّلة، وعلامة «big school» مفعّلة، وعلامة «big school student» مفعّلة، وعلامة «building concluded» مفعّلة، وعلامة «empty building» مفعّلة، وعلامة «person concluded» مفعّلة، وعلامة «school concluded» مفعّلة، وعلامة «student concluded» مفعّلة، وعلامة «teacher concluded» مفعّلة. | _How many conclusions are counted on this row._ |
| Stated Count | يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «stated bandstand» مفعّلة؛ وعلامة «stated building» مفعّلة؛ وعلامة «stated person» مفعّلة؛ وعلامة «stated school» مفعّلة؛ وعلامة «stated student» مفعّلة؛ وعلامة «stated teacher» مفعّلة؛ وحقل «has address» له قيمة؛ وحقل «has favorite color» له قيمة؛ وحقل «has grade level» له قيمة؛ وحقل «has role» له قيمة؛ وحقل «is juggler»، ثم نص فارغ له قيمة. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is parent of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | — |
| Is Stated As Inverse | صحيح إذا تحقق أنّ نص فارغ. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «child of is in». | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «parent of is in». | _Whether isParentOf is part of the ontology._ |
| Inverse is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وحقل «subject» لا يساوي حقل «object»؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة وعلامة «child of is in» مفعّلة. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent of is in» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «ancestor of is in». | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «ancestor of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object»؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة، وعلامة «ancestor of is in» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child of holds reversed» مفعّلة وعلامة «stated as inverse» غير مفعّلة. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | عدد سجلات «is spouse of links» المرتبطة بسجل «is parent of links» التي تُصنّف على أنها «spouse of holds». | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «disjoint is on» مفعّلة، وعلامة «parent of holds» مفعّلة، وحقل «is parent of meets is spouse of count» أكبر من 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة وعلامة «child of is in» مفعّلة. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent of is in» مفعّلة. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «child of is concluded reversed» مفعّلة وعلامة «parent of is concluded» مفعّلة. | _How many conclusions are counted on this row._ |
| Contradiction Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «parent of clashes is spouse of» مفعّلة؛ وفي سائر الحالات 0. | _How many contradictions this row shows._ |
| Stated Count | يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «child of is stated and in» مفعّلة وعلامة «parent of is stated and in» مفعّلة. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « attends »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether attends is part of the ontology._ |
| Attends Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «attends is in» مفعّلة. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | صحيح عندما يكون السجل المرتبط عبر حقل «subject» مصنّفًا على أنه «student». | _Whether the individual at Subject is a Student._ |
| Object is Big School | صحيح عندما يكون السجل المرتبط عبر حقل «object» مصنّفًا على أنه «big school». | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «attends holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Attends is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «attends is in» مفعّلة. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «attends is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «attends is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is friend of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «friend of is in». | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «friend of is in» مفعّلة. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «friend of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | عدد سجلات «is friend of links» المرتبطة بسجل «is friend of links» التي تُصنّف على أنها «friend of holds reversed». | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «friend of stated here» مفعّلة أو حقل «is friend of from is friend of links reversed count» أكبر من 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «friend of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «friend of is in» مفعّلة. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «friend of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «friend of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is spouse of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «spouse of is in». | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse of is in» مفعّلة. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «spouse of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | عدد سجلات «is spouse of links» المرتبطة بسجل «is spouse of links» التي تُصنّف على أنها «spouse of holds reversed». | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «spouse of stated here» مفعّلة أو حقل «is spouse of from is spouse of links reversed count» أكبر من 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «spouse of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse of is in» مفعّلة. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «spouse of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «spouse of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is grandparent of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «grandparent of is in». | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «grandparent of is in» مفعّلة. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | عدد سجلات «is grandparent of paths» المرتبطة بسجل «is grandparent of links» التي تُصنّف على أنها «grandparent of holds». | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «grandparent of stated here» مفعّلة أو حقل «is grandparent of from is grandparent of paths count» أكبر من 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «grandparent of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «grandparent of is in» مفعّلة. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «grandparent of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «grandparent of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is sibling of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «sibling of is in». | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «sibling of is in» مفعّلة. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «sibling of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | عدد سجلات «is sibling of links» المرتبطة بسجل «is sibling of links» التي تُصنّف على أنها «sibling of holds reversed». | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «sibling of stated here» مفعّلة أو حقل «is sibling of from is sibling of links reversed count» أكبر من 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «sibling of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «sibling of is in» مفعّلة. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «sibling of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «sibling of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is ancestor of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «ancestor of is in». | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «ancestor of is in» مفعّلة. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | عدد سجلات «is parent of links» المرتبطة بسجل «is ancestor of links» التي تُصنّف على أنها «ancestor of holds». | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «ancestor of stated here» مفعّلة أو حقل «is ancestor of from is parent of links count» أكبر من 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | سمة معرّفة. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | عدد سجلات «vw is ancestor of links closure where holds directly» المرتبطة بسجل «is ancestor of links». | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds directly» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة وحقل «is ancestor of reach count» أكبر من 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «ancestor of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «ancestor of is in» مفعّلة. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «ancestor of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «ancestor of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « is classmate of »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «classmate of is in». | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «classmate of is in» مفعّلة. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «classmate of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | عدد سجلات «is classmate of links» المرتبطة بسجل «is classmate of links» التي تُصنّف على أنها «classmate of holds reversed». | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | صحيح إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «classmate of stated here» مفعّلة أو حقل «is classmate of from is classmate of links reversed count» أكبر من 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «classmate of holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «classmate of is in» مفعّلة. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «classmate of is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «classmate of is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « plays at »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether playsAt is part of the ontology._ |
| Plays At Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «plays at is in» مفعّلة. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «plays at holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Plays At is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «plays at is in» مفعّلة. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «plays at is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «plays at is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | يُحسب على النحو الآتي: حقل «subject label»، ثم « teaches »، ثم حقل «object label». | _The row in words._ |
| Subject | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Is Stated | صحيح إذا تحقق أنّ نص فارغ. | — |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «in». | _Whether teaches is part of the ontology._ |
| Teaches Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches is in» مفعّلة. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teaches holds» مفعّلة وعلامة «stated» غير مفعّلة. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | حقل «name» من السجل المرتبط عبر حقل «subject». | _The name of the individual the row begins at._ |
| Object Label | حقل «name» من السجل المرتبط عبر حقل «object». | _The name of the individual the row ends at._ |
| Teaches is Stated and in | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches is in» مفعّلة. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «teaches is concluded» مفعّلة؛ وفي سائر الحالات 0. | _How many conclusions are counted on this row._ |
| Stated Count | يتحدد وفق الأولوية: 1 إذا تحقق أنّ علامة «teaches is stated and in» مفعّلة؛ وفي سائر الحالات 0. | _How many facts this row states._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Table** | سجل «ERB table» يُعرّف بحقل «table name». | — |
| Table Name | سمة معرّفة. | — |
| Ontology Role | سمة معرّفة. | — |
| Ontology Label | سمة معرّفة. | — |
| Rdfs Label | سمة معرّفة. | — |
| Subject Field | سمة معرّفة. | — |
| Object Field | سمة معرّفة. | — |
| Value Field | سمة معرّفة. | — |
| Stated Field | سمة معرّفة. | — |
| Inverse Label | سمة معرّفة. | — |
| Inverse Rdfs Label | سمة معرّفة. | — |
| Inverse Stated Field | سمة معرّفة. | — |
| Is Symmetric | صحيح إذا تحقق أنّ نص فارغ. | — |
| Is Transitive | صحيح إذا تحقق أنّ نص فارغ. | — |
| Is Functional | صحيح إذا تحقق أنّ نص فارغ. | — |
| Is Irreflexive | صحيح إذا تحقق أنّ نص فارغ. | — |
| Is Asymmetric | صحيح إذا تحقق أنّ نص فارغ. | — |
| Sub Property of | سمة معرّفة. | — |
| Disjoint With | سمة معرّفة. | — |
| Chain of | سمة معرّفة. | — |
| Domain Class | سمة معرّفة. | — |
| Range Class | سمة معرّفة. | — |

<details open>
<summary>بيانات توضيحية</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Field** | سجل «ERB field» يُعرّف بحقل «ERB table». | — |
| ERB Table | سمة معرّفة. | — |
| Field Name | سمة معرّفة. | — |
| Ontology Role | سمة معرّفة. | — |
| Ontology Label | سمة معرّفة. | — |
| Type of | سمة معرّفة. | — |
| Rdfs Label | سمة معرّفة. | — |
| Disjoint Classes | سمة معرّفة. | — |
| Rows are Distinct | صحيح إذا تحقق أنّ نص فارغ. | — |
| Is Functional | صحيح إذا تحقق أنّ نص فارغ. | — |
| Is Symmetric | صحيح إذا تحقق أنّ نص فارغ. | — |
| Is Transitive | صحيح إذا تحقق أنّ نص فارغ. | — |
| Is Irreflexive | صحيح إذا تحقق أنّ نص فارغ. | — |
| Is Asymmetric | صحيح إذا تحقق أنّ نص فارغ. | — |
| Sub Property of | سمة معرّفة. | — |
| Disjoint With | سمة معرّفة. | — |
| Domain Class | سمة معرّفة. | — |
| Range Class | سمة معرّفة. | — |
| Intersection of | سمة معرّفة. | — |
| On Property | سمة معرّفة. | — |
| On Inverse | صحيح إذا تحقق أنّ نص فارغ. | — |
| Has Value | سمة معرّفة. | — |
| Some Values From | سمة معرّفة. | — |
| Min Count | سمة معرّفة. | — |
| On Class | سمة معرّفة. | — |

<details open>
<summary>بيانات توضيحية</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | سمة معرّفة. | — |
| Predicate | سمة معرّفة. | — |
| Object | سمة معرّفة. | — |
| Object is Literal | صحيح إذا تحقق أنّ نص فارغ. | — |
| Datatype | سمة معرّفة. | — |
| Turtle | سمة معرّفة. | — |

<details open>
<summary>بيانات توضيحية</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Vocabulary** | سجل «vocabulary» يُعرّف بحقل «label». | — |
| Label | سمة معرّفة. | — |
| Namespace | سمة معرّفة. | — |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Vocabulary Link** | سجل «vocabulary link» يُعرّف بحقل «thing». | — |
| Thing | سمة معرّفة. | — |
| Property | سمة معرّفة. | — |
| Relation | سمة معرّفة. | — |
| Vocabulary | سمة معرّفة. | — |
| Local Name | سمة معرّفة. | — |
| Outside Label | سمة معرّفة. | — |

<details open>
<summary>بيانات توضيحية</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | صحيح إذا تحقق أنّ نص فارغ. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | صحيح إذا تحقق أنّ نص فارغ. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | صحيح إذا تحقق أنّ نص فارغ. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | صحيح إذا تحقق أنّ نص فارغ. | _Property chain: a property follows from one link then another._ |
| Transitive is on | صحيح إذا تحقق أنّ نص فارغ. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | صحيح إذا تحقق أنّ نص فارغ. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | صحيح إذا تحقق أنّ نص فارغ. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | صحيح إذا تحقق أنّ نص فارغ. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | صحيح إذا تحقق أنّ نص فارغ. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | سمة معرّفة. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «attends links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «attends links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | مجموع قيم حقل «stated count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is ancestor of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is ancestor of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is classmate of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is classmate of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is friend of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is friend of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is grandparent of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is grandparent of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | مجموع قيم حقل «contradiction count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is sibling of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is sibling of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | مجموع قيم حقل «conclusion count» عبر سجلات «teaches links» المرتبطة بسجل «reasoning». | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | مجموع قيم حقل «stated count» عبر سجلات «teaches links» المرتبطة بسجل «reasoning». | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | يُحسب على النحو الآتي: حقل «attends links stated count» زائد حقل «individuals stated count» زائد حقل «is ancestor of links stated count» زائد حقل «is classmate of links stated count» زائد حقل «is friend of links stated count» زائد حقل «is grandparent of links stated count» زائد حقل «is parent of links stated count» زائد حقل «is sibling of links stated count» زائد حقل «is spouse of links stated count» زائد حقل «plays at links stated count» زائد حقل «teaches links stated count». | _How many facts are stated._ |
| Count of Conclusions | يُحسب على النحو الآتي: حقل «attends links conclusion count» زائد حقل «individuals conclusion count» زائد حقل «is ancestor of links conclusion count» زائد حقل «is classmate of links conclusion count» زائد حقل «is friend of links conclusion count» زائد حقل «is grandparent of links conclusion count» زائد حقل «is parent of links conclusion count» زائد حقل «is sibling of links conclusion count» زائد حقل «is spouse of links conclusion count» زائد حقل «plays at links conclusion count» زائد حقل «teaches links conclusion count». | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | يطابق حقل «is parent of links contradiction count» في السجل نفسه. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | يُحسب على النحو الآتي: 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «count of contradictions» يساوي 0 وحقل «count of violations» يساوي 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>بيانات توضيحية</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | يُحسب على النحو الآتي: حقل «path start label»، ثم « is grandparent of »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». | _The row in words._ |
| Upper | سمة معرّفة. | _The row that makes isParentOf true._ |
| Lower | سمة معرّفة. | _The row that makes isParentOf true._ |
| Path Start | حقل «subject» من السجل المرتبط عبر حقل «upper». | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | حقل «object» من السجل المرتبط عبر حقل «upper». | _Where the isParentOf fact ends._ |
| Lower Start | حقل «subject» من السجل المرتبط عبر حقل «lower». | _Where the isParentOf fact begins._ |
| Path End | حقل «object» من السجل المرتبط عبر حقل «lower». | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | صحيح عندما يكون السجل المرتبط عبر حقل «upper» مصنّفًا على أنه «parent of holds». | _Whether the isParentOf fact holds._ |
| Lower Holds | صحيح عندما يكون السجل المرتبط عبر حقل «lower» مصنّفًا على أنه «parent of holds». | _Whether the isParentOf fact holds._ |
| Reasoning | سمة معرّفة. | _The row of Reasoning this row reads its switches from._ |
| Meets | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | صحيح عندما يكون السجل المرتبط عبر حقل «reasoning» مصنّفًا على أنه «grandparent of is in». | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | صحيح إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «grandparent of is in» مفعّلة. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | يُحسب على النحو الآتي: حقل «path start»، ثم «|»، ثم حقل «path end». | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | يُحسب على النحو الآتي: حقل «path end»، ثم «|»، ثم حقل «path start». | _The row's two ends the other way round._ |
| Path Start Label | حقل «subject label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path begins at._ |
| Middle Label | حقل «object label» من السجل المرتبط عبر حقل «upper». | _The name of the individual the path passes through._ |
| Path End Label | حقل «object label» من السجل المرتبط عبر حقل «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>بيانات توضيحية</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ تدل على عمود محسوب._

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | سمة معرّفة. | _link (a property's fact) or class (a membership)._ |
| Term | سمة معرّفة. | _The property or the class._ |
| Words | سمة معرّفة. | _The term in words: its label where the ontology gives one._ |
| Table Name | سمة معرّفة. | _The table whose rows are its facts: one row for each._ |
| Subject Field | سمة معرّفة. | _The field holding who the fact is said of._ |
| Object Field | سمة معرّفة. | _The field holding what it links to; none for a class._ |
| Holds Field | سمة معرّفة. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | سمة معرّفة. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | سمة معرّفة. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | سمة معرّفة. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>بيانات توضيحية</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | سمة معرّفة. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | سمة معرّفة. | _The property, the two properties or the two classes the check is about._ |
| Table Name | سمة معرّفة. | _The table whose rows can fail it._ |
| Subject Field | سمة معرّفة. | _The field holding the first individual._ |
| Object Field | سمة معرّفة. | _The field holding the second; none for classes._ |
| Flag Field | سمة معرّفة. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>بيانات توضيحية</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | سمة معرّفة. | _What it says._ |
| Why | سمة معرّفة. | _Why no formula reads it._ |

| المصطلح | الوصف | تعليق توضيحي |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | سمة معرّفة. | _The class in words._ |
| Intersection of | سمة معرّفة. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | سمة معرّفة. | _The property the definition asks about._ |
| On Inverse | صحيح إذا تحقق أنّ نص فارغ. | _TRUE when the property is read backwards._ |
| Has Value | سمة معرّفة. | _The value, or the individual, the property must have._ |
| Some Values From | سمة معرّفة. | _The class at least one of the property's values must be of._ |
| Min Count | سمة معرّفة. | _The least number of the property's values._ |
| Min Count From | سمة معرّفة. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | سمة معرّفة. | _The class the counted values must be of._ |
| Max Count | سمة معرّفة. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | صحيح إذا تحقق أنّ نص فارغ. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>بيانات توضيحية</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 أنواع الحقائق

- كل سجل «**is parent of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**attends link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is friend of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is spouse of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is grandparent of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is sibling of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is ancestor of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is classmate of links**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**plays at link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**teaches link**» يجوز أن يشير إلى سجل «**individual**» واحد
- كل سجل «**is grandparent of paths**» يجوز أن يشير إلى سجل «**is parent of links**» واحد

## 2b قواعد قابلية الوصول

_قاعدة قابلية الوصول إغلاق متعدٍّ: علاقات لا تقوم مباشرةً فحسب، بل عبر أي سلسلة
من العلاقة نفسها. الحواف المصرّح بها هي المصدر الوحيد للحقيقة، أما الحواف المستنتجة
فهي نتائج لازمة عنها._

- **Is Ancestor of Closure** — يمكن الوصول إلى سجل «is ancestor of links» من سجل آخر عبر علاقة **is ancestor of**
  عندما يمكن بلوغ الثاني انطلاقًا من الأول باتباع حافة واحدة أو أكثر من حواف **is ancestor of**
  (من حقل «subject» إلى حقل «object»)، سواء كان ذلك مصرّحًا به مباشرةً أم متوصّلًا إليه بالتعدّي.
  - تكون الحافة **مصرّحًا بها** عندما توجد مباشرةً في سجلات «is ancestor of links»؛ وتكون **مستنتجة**
    عندما لا تنص عليها حافة مباشرة لكنها تنتج عن سلسلة من الحواف المصرّح بها.
  - **مسافة القفزات** لزوج قابل للوصول هي طول أقصر سلسلة من هذا النوع
    (1 للحافة المصرّح بها مباشرةً).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 القواعد التشغيلية

_لا توجد قواعد تشغيلية بعد. الحقول الإلزامية والمفاتيح الأجنبية تستتبع تلقائيًا قواعد بنيوية
من نوع `يجب أن`؛ ولإعلان التزامات دلالية (`يجب أن` / `يجب ألا` / `ينبغي أن`)، أضف جدول **Constraints** تشير صفوفه إلى
حقول محسوبة منطقية. راجع ملف README الخاص بالأداة لمعرفة الأعمدة المطلوبة._

## 4 القواعد التعريفية

_جميع العبارات تعبّر عن حقيقة في مجال العمل؛ فهي ليست إجراءات ولا أوامر.
يُتجنّب التعبير «إذا وفقط إذا» ويُستعمل «فقط إذا»، حتى لا تُحسب الضرورة في اتجاه واحد تكافؤًا.
وتدل شارة **⚠︎ آلي** على قاعدة صياغتها الحتمية أمينة لكنها متكلّفة —
فهي إشارة إلى إعادة صياغة اختيارية لاحقة، لا إلى عيب._

| المعرّف | القاعدة التصريحية |
|----|------------------|
| **DR-1 Name** | حقل «name» في سجل «individual» يتحدد وفق ترتيب الأولوية الآتي:<br>1. «individual ID»، إذا تحقق أنّ حقل «label» فارغ؛<br>2. حقل «label»، في سائر الحالات. |
| **DR-2 Is Bandstand** | يُصنّف سجل «individual» على أنه «bandstand» فقط إذا كان سجل «individual» نفسه يُصنّف على أنه «stated bandstand». |
| **DR-3 Attends As Object Count** | حقل «attends as object count» في سجل «individual» هو عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». |
| **DR-4 Domain Range is on** | حقل «domain range is on» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-5 Is School by Domain** | يُصنّف سجل «individual» على أنه «school by domain» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة وحقل «attends as object count» أكبر من 0. |
| **DR-6 Is School** | يُصنّف سجل «individual» على أنه «school» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated school» مفعّلة أو علامة «school by domain» مفعّلة. |
| **DR-7 Attends As Subject Count** | حقل «attends as subject count» في سجل «individual» هو عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». |
| **DR-8 Is Student by Domain** | يُصنّف سجل «individual» على أنه «student by domain» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «attends as subject count» أكبر من 0، أو حقل «has grade level» له قيمة، أو حقل «has role» له قيمة. |
| **DR-9 Is Student** | يُصنّف سجل «individual» على أنه «student» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated student» مفعّلة أو علامة «student by domain» مفعّلة. |
| **DR-10 Big School Min Size** | حقل «big school min size» في سجل «individual» مأخوذ من السجل المرتبط به عبر حقل «reasoning». |
| **DR-11 Big School Count** | حقل «big school count» في سجل «individual» هو عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds» وتحمل علامة «subject is student». |
| **DR-12 Is Big School** | يُصنّف سجل «individual» على أنه «big school» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وحقل «big school count» لا يقل عن حقل «big school min size». |
| **DR-13 Big School Student Count** | حقل «big school student count» في سجل «individual» هو عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds» وتحمل علامة «object is big school». |
| **DR-14 Is Big School Student** | يُصنّف سجل «individual» على أنه «big school student» إذا تحقق أنّ حقل «big school student count» أكبر من 0. |
| **DR-15 Subclass is on** | حقل «subclass is on» في سجل «individual» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-16 Is Building by Subclass** | يُصنّف سجل «individual» على أنه «building by subclass» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «school» مفعّلة. |
| **DR-17 Is Building** | يُصنّف سجل «individual» على أنه «building» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated building» مفعّلة أو علامة «building by subclass» مفعّلة. |
| **DR-18 Empty Building Count** | حقل «empty building count» في سجل «individual» هو عدد سجلات «attends links» المرتبطة بسجل «individual» التي تحقق شرط «attends holds». |
| **DR-19 Is Empty Building** | يُصنّف سجل «individual» على أنه «empty building» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «building» مفعّلة وحقل «empty building count» يساوي 0. |
| **DR-20 Is Sibling of As Subject Count** | حقل «is sibling of as subject count» في سجل «individual» هو عدد سجلات «is sibling of links» المرتبطة بسجل «individual» التي تُصنّف على أنها «sibling of holds». |
| **DR-21 Is Person by Domain** | يُصنّف سجل «individual» على أنه «person by domain» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «domain range is on» مفعّلة؛ وواحد على الأقل من الشروط الآتية متحقق: حقل «is sibling of as subject count» أكبر من 0؛ أو حقل «has address» له قيمة؛ أو حقل «has favorite color» له قيمة؛ أو حقل «is juggler»، ثم نص فارغ له قيمة. |
| **DR-22 Is Person by Subclass** | يُصنّف سجل «individual» على أنه «person by subclass» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «subclass is on» مفعّلة وعلامة «student» مفعّلة. |
| **DR-23 Is Person** | يُصنّف سجل «individual» على أنه «person» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «stated person» مفعّلة، أو علامة «person by domain» مفعّلة، أو علامة «person by subclass» مفعّلة. |
| **DR-24 Is Teacher** | يُصنّف سجل «individual» على أنه «teacher» فقط إذا كان سجل «individual» نفسه يُصنّف على أنه «stated teacher». |
| **DR-25 Is Bandstand Concluded** | يُصنّف سجل «individual» على أنه «bandstand concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «bandstand» مفعّلة وعلامة «stated bandstand» غير مفعّلة. |
| **DR-26 Is Building Concluded** | يُصنّف سجل «individual» على أنه «building concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «building» مفعّلة وعلامة «stated building» غير مفعّلة. |
| **DR-27 Is Person Concluded** | يُصنّف سجل «individual» على أنه «person concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «person» مفعّلة وعلامة «stated person» غير مفعّلة. |
| **DR-28 Is School Concluded** | يُصنّف سجل «individual» على أنه «school concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «school» مفعّلة وعلامة «stated school» غير مفعّلة. |
| **DR-29 Is Student Concluded** | يُصنّف سجل «individual» على أنه «student concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «student» مفعّلة وعلامة «stated student» غير مفعّلة. |
| **DR-30 Is Teacher Concluded** | يُصنّف سجل «individual» على أنه «teacher concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teacher» مفعّلة وعلامة «stated teacher» غير مفعّلة. |
| **DR-31 Conclusion Count** | حقل «conclusion count» في سجل «individual» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «bandstand concluded» مفعّلة، وعلامة «big school» مفعّلة، وعلامة «big school student» مفعّلة، وعلامة «building concluded» مفعّلة، وعلامة «empty building» مفعّلة، وعلامة «person concluded» مفعّلة، وعلامة «school concluded» مفعّلة، وعلامة «student concluded» مفعّلة، وعلامة «teacher concluded» مفعّلة. |
| **DR-32 Stated Count** | حقل «stated count» في سجل «individual» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «stated bandstand» مفعّلة؛ وعلامة «stated building» مفعّلة؛ وعلامة «stated person» مفعّلة؛ وعلامة «stated school» مفعّلة؛ وعلامة «stated student» مفعّلة؛ وعلامة «stated teacher» مفعّلة؛ وحقل «has address» له قيمة؛ وحقل «has favorite color» له قيمة؛ وحقل «has grade level» له قيمة؛ وحقل «has role» له قيمة؛ وحقل «is juggler»، ثم نص فارغ له قيمة. |
| **DR-33 Name** | حقل «name» في سجل «is parent of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is parent of »، ثم حقل «object label». |
| **DR-34 Is Child of is in** | حقل «is child of is in» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «child of is in». |
| **DR-35 Is Parent of is in** | حقل «is parent of is in» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «parent of is in». |
| **DR-36 Inverse is on** | حقل «inverse is on» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-37 Is Child of Holds Reversed** | يُصنّف سجل «is parent of links» على أنه «child of holds reversed» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وحقل «subject» لا يساوي حقل «object»؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة وعلامة «child of is in» مفعّلة. |
| **DR-38 Is Parent of Holds** | يُصنّف سجل «is parent of links» على أنه «parent of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent of is in» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-39 Is Ancestor of is in** | حقل «is ancestor of is in» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «ancestor of is in». |
| **DR-40 Subproperty is on** | حقل «subproperty is on» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-41 Is Ancestor of Holds** | يُصنّف سجل «is parent of links» على أنه «ancestor of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «ancestor of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object»؛ أو جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة، وعلامة «ancestor of is in» مفعّلة، وعلامة «child of is in» مفعّلة، وعلامة «parent of is in» مفعّلة، وعلامة «inverse is on» مفعّلة، وعلامة «subproperty is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-42 Pair Key** | حقل «pair key» في سجل «is parent of links» يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». |
| **DR-43 Reverse Pair Key** | حقل «reverse pair key» في سجل «is parent of links» يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». |
| **DR-44 Is Child of is Concluded Reversed** | يُصنّف سجل «is parent of links» على أنه «child of is concluded reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «child of holds reversed» مفعّلة وعلامة «stated as inverse» غير مفعّلة. |
| **DR-45 Is Parent of is Concluded** | يُصنّف سجل «is parent of links» على أنه «parent of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «parent of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-46 Is Parent of Meets is Spouse of Count** | حقل «is parent of meets is spouse of count» في سجل «is parent of links» هو عدد سجلات «is spouse of links» المرتبطة بسجل «is parent of links» التي تُصنّف على أنها «spouse of holds». |
| **DR-47 Disjoint is on** | حقل «disjoint is on» في سجل «is parent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-48 Is Parent of Clashes is Spouse of** | يُصنّف سجل «is parent of links» على أنه «parent of clashes is spouse of» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «disjoint is on» مفعّلة، وعلامة «parent of holds» مفعّلة، وحقل «is parent of meets is spouse of count» أكبر من 0. |
| **DR-49 Subject Label** | حقل «subject label» في سجل «is parent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-50 Object Label** | حقل «object label» في سجل «is parent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-51 Is Child of is Stated and in** | يُصنّف سجل «is parent of links» على أنه «child of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated as inverse» مفعّلة وعلامة «child of is in» مفعّلة. |
| **DR-52 Is Parent of is Stated and in** | يُصنّف سجل «is parent of links» على أنه «parent of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «parent of is in» مفعّلة. |
| **DR-53 Conclusion Count** | حقل «conclusion count» في سجل «is parent of links» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «child of is concluded reversed» مفعّلة وعلامة «parent of is concluded» مفعّلة. |
| **DR-54 Contradiction Count** | حقل «contradiction count» في سجل «is parent of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «parent of clashes is spouse of» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-55 Stated Count** | حقل «stated count» في سجل «is parent of links» يُحسب على النحو الآتي: عدد ما يتحقق من الشروط الآتية: علامة «child of is stated and in» مفعّلة وعلامة «parent of is stated and in» مفعّلة. |
| **DR-56 Name** | حقل «name» في سجل «attends link» يُحسب على النحو الآتي: حقل «subject label»، ثم « attends »، ثم حقل «object label». |
| **DR-57 Attends is in** | حقل «attends is in» في سجل «attends link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-58 Attends Holds** | يُعدّ سجل «attends link» محققًا لشرط «attends holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «attends is in» مفعّلة. |
| **DR-59 Subject is Student** | حقل «subject is student» في سجل «attends link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «subject» مصنّفًا على أنه «student». |
| **DR-60 Object is Big School** | حقل «object is big school» في سجل «attends link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «object» مصنّفًا على أنه «big school». |
| **DR-61 Attends is Concluded** | يُعدّ سجل «attends link» محققًا لشرط «attends is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «attends holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-62 Subject Label** | حقل «subject label» في سجل «attends link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-63 Object Label** | حقل «object label» في سجل «attends link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-64 Attends is Stated and in** | يُعدّ سجل «attends link» محققًا لشرط «attends is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «attends is in» مفعّلة. |
| **DR-65 Conclusion Count** | حقل «conclusion count» في سجل «attends link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «attends is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-66 Stated Count** | حقل «stated count» في سجل «attends link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «attends is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-67 Name** | حقل «name» في سجل «is friend of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is friend of »، ثم حقل «object label». |
| **DR-68 Is Friend of is in** | حقل «is friend of is in» في سجل «is friend of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «friend of is in». |
| **DR-69 Is Friend of Stated Here** | يُصنّف سجل «is friend of links» على أنه «friend of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «friend of is in» مفعّلة. |
| **DR-70 Symmetric is on** | حقل «symmetric is on» في سجل «is friend of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-71 Is Friend of Holds Reversed** | يُصنّف سجل «is friend of links» على أنه «friend of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «friend of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-72 Pair Key** | حقل «pair key» في سجل «is friend of links» يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». |
| **DR-73 Reverse Pair Key** | حقل «reverse pair key» في سجل «is friend of links» يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | حقل «is friend of from is friend of links reversed count» في سجل «is friend of links» هو عدد سجلات «is friend of links» المرتبطة بسجل «is friend of links» التي تُصنّف على أنها «friend of holds reversed». |
| **DR-75 Is Friend of Holds** | يُصنّف سجل «is friend of links» على أنه «friend of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «friend of stated here» مفعّلة أو حقل «is friend of from is friend of links reversed count» أكبر من 0. |
| **DR-76 Is Friend of is Concluded** | يُصنّف سجل «is friend of links» على أنه «friend of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «friend of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-77 Subject Label** | حقل «subject label» في سجل «is friend of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-78 Object Label** | حقل «object label» في سجل «is friend of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-79 Is Friend of is Stated and in** | يُصنّف سجل «is friend of links» على أنه «friend of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «friend of is in» مفعّلة. |
| **DR-80 Conclusion Count** | حقل «conclusion count» في سجل «is friend of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «friend of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-81 Stated Count** | حقل «stated count» في سجل «is friend of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «friend of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-82 Name** | حقل «name» في سجل «is spouse of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is spouse of »، ثم حقل «object label». |
| **DR-83 Is Spouse of is in** | حقل «is spouse of is in» في سجل «is spouse of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «spouse of is in». |
| **DR-84 Is Spouse of Stated Here** | يُصنّف سجل «is spouse of links» على أنه «spouse of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse of is in» مفعّلة. |
| **DR-85 Symmetric is on** | حقل «symmetric is on» في سجل «is spouse of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-86 Is Spouse of Holds Reversed** | يُصنّف سجل «is spouse of links» على أنه «spouse of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «spouse of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-87 Pair Key** | حقل «pair key» في سجل «is spouse of links» يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». |
| **DR-88 Reverse Pair Key** | حقل «reverse pair key» في سجل «is spouse of links» يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | حقل «is spouse of from is spouse of links reversed count» في سجل «is spouse of links» هو عدد سجلات «is spouse of links» المرتبطة بسجل «is spouse of links» التي تُصنّف على أنها «spouse of holds reversed». |
| **DR-90 Is Spouse of Holds** | يُصنّف سجل «is spouse of links» على أنه «spouse of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «spouse of stated here» مفعّلة أو حقل «is spouse of from is spouse of links reversed count» أكبر من 0. |
| **DR-91 Is Spouse of is Concluded** | يُصنّف سجل «is spouse of links» على أنه «spouse of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «spouse of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-92 Subject Label** | حقل «subject label» في سجل «is spouse of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-93 Object Label** | حقل «object label» في سجل «is spouse of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-94 Is Spouse of is Stated and in** | يُصنّف سجل «is spouse of links» على أنه «spouse of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «spouse of is in» مفعّلة. |
| **DR-95 Conclusion Count** | حقل «conclusion count» في سجل «is spouse of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «spouse of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-96 Stated Count** | حقل «stated count» في سجل «is spouse of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «spouse of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-97 Name** | حقل «name» في سجل «is grandparent of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is grandparent of »، ثم حقل «object label». |
| **DR-98 Is Grandparent of is in** | حقل «is grandparent of is in» في سجل «is grandparent of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «grandparent of is in». |
| **DR-99 Is Grandparent of Stated Here** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «grandparent of is in» مفعّلة. |
| **DR-100 Pair Key** | حقل «pair key» في سجل «is grandparent of links» يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». |
| **DR-101 Reverse Pair Key** | حقل «reverse pair key» في سجل «is grandparent of links» يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | حقل «is grandparent of from is grandparent of paths count» في سجل «is grandparent of links» هو عدد سجلات «is grandparent of paths» المرتبطة بسجل «is grandparent of links» التي تُصنّف على أنها «grandparent of holds». |
| **DR-103 Is Grandparent of Holds** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «grandparent of stated here» مفعّلة أو حقل «is grandparent of from is grandparent of paths count» أكبر من 0. |
| **DR-104 Is Grandparent of is Concluded** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «grandparent of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-105 Subject Label** | حقل «subject label» في سجل «is grandparent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-106 Object Label** | حقل «object label» في سجل «is grandparent of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-107 Is Grandparent of is Stated and in** | يُصنّف سجل «is grandparent of links» على أنه «grandparent of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «grandparent of is in» مفعّلة. |
| **DR-108 Conclusion Count** | حقل «conclusion count» في سجل «is grandparent of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «grandparent of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-109 Stated Count** | حقل «stated count» في سجل «is grandparent of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «grandparent of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-110 Name** | حقل «name» في سجل «is sibling of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is sibling of »، ثم حقل «object label». |
| **DR-111 Is Sibling of is in** | حقل «is sibling of is in» في سجل «is sibling of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «sibling of is in». |
| **DR-112 Is Sibling of Stated Here** | يُصنّف سجل «is sibling of links» على أنه «sibling of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «sibling of is in» مفعّلة. |
| **DR-113 Symmetric is on** | حقل «symmetric is on» في سجل «is sibling of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-114 Is Sibling of Holds Reversed** | يُصنّف سجل «is sibling of links» على أنه «sibling of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «sibling of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-115 Pair Key** | حقل «pair key» في سجل «is sibling of links» يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». |
| **DR-116 Reverse Pair Key** | حقل «reverse pair key» في سجل «is sibling of links» يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | حقل «is sibling of from is sibling of links reversed count» في سجل «is sibling of links» هو عدد سجلات «is sibling of links» المرتبطة بسجل «is sibling of links» التي تُصنّف على أنها «sibling of holds reversed». |
| **DR-118 Is Sibling of Holds** | يُصنّف سجل «is sibling of links» على أنه «sibling of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «sibling of stated here» مفعّلة أو حقل «is sibling of from is sibling of links reversed count» أكبر من 0. |
| **DR-119 Is Sibling of is Concluded** | يُصنّف سجل «is sibling of links» على أنه «sibling of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «sibling of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-120 Subject Label** | حقل «subject label» في سجل «is sibling of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-121 Object Label** | حقل «object label» في سجل «is sibling of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-122 Is Sibling of is Stated and in** | يُصنّف سجل «is sibling of links» على أنه «sibling of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «sibling of is in» مفعّلة. |
| **DR-123 Conclusion Count** | حقل «conclusion count» في سجل «is sibling of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «sibling of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-124 Stated Count** | حقل «stated count» في سجل «is sibling of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «sibling of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-125 Name** | حقل «name» في سجل «is ancestor of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is ancestor of »، ثم حقل «object label». |
| **DR-126 Is Ancestor of is in** | حقل «is ancestor of is in» في سجل «is ancestor of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «ancestor of is in». |
| **DR-127 Is Ancestor of Stated Here** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «ancestor of is in» مفعّلة. |
| **DR-128 Pair Key** | حقل «pair key» في سجل «is ancestor of links» يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». |
| **DR-129 Reverse Pair Key** | حقل «reverse pair key» في سجل «is ancestor of links» يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». |
| **DR-130 Is Ancestor of From is Parent of Links Count** | حقل «is ancestor of from is parent of links count» في سجل «is ancestor of links» هو عدد سجلات «is parent of links» المرتبطة بسجل «is ancestor of links» التي تُصنّف على أنها «ancestor of holds». |
| **DR-131 Holds Directly** | يُعدّ سجل «is ancestor of links» محققًا لشرط «holds directly» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «ancestor of stated here» مفعّلة أو حقل «is ancestor of from is parent of links count» أكبر من 0. |
| **DR-132 Is Ancestor of Reach Count** | حقل «is ancestor of reach count» في سجل «is ancestor of links» هو عدد سجلات «vw is ancestor of links closure where holds directly» المرتبطة بسجل «is ancestor of links». |
| **DR-133 Transitive is on** | حقل «transitive is on» في سجل «is ancestor of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-134 Is Ancestor of Holds** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «holds directly» مفعّلة؛ أو جميع الشروط الآتية متحققة: علامة «transitive is on» مفعّلة وحقل «is ancestor of reach count» أكبر من 0. |
| **DR-135 Is Ancestor of is Concluded** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «ancestor of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-136 Subject Label** | حقل «subject label» في سجل «is ancestor of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-137 Object Label** | حقل «object label» في سجل «is ancestor of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-138 Is Ancestor of is Stated and in** | يُصنّف سجل «is ancestor of links» على أنه «ancestor of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «ancestor of is in» مفعّلة. |
| **DR-139 Conclusion Count** | حقل «conclusion count» في سجل «is ancestor of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «ancestor of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-140 Stated Count** | حقل «stated count» في سجل «is ancestor of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «ancestor of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-141 Name** | حقل «name» في سجل «is classmate of links» يُحسب على النحو الآتي: حقل «subject label»، ثم « is classmate of »، ثم حقل «object label». |
| **DR-142 Is Classmate of is in** | حقل «is classmate of is in» في سجل «is classmate of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «classmate of is in». |
| **DR-143 Is Classmate of Stated Here** | يُصنّف سجل «is classmate of links» على أنه «classmate of stated here» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «classmate of is in» مفعّلة. |
| **DR-144 Symmetric is on** | حقل «symmetric is on» في سجل «is classmate of links» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-145 Is Classmate of Holds Reversed** | يُصنّف سجل «is classmate of links» على أنه «classmate of holds reversed» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة، وعلامة «classmate of is in» مفعّلة، وعلامة «symmetric is on» مفعّلة، وحقل «subject» لا يساوي حقل «object». |
| **DR-146 Pair Key** | حقل «pair key» في سجل «is classmate of links» يُحسب على النحو الآتي: حقل «subject»، ثم «|»، ثم حقل «object». |
| **DR-147 Reverse Pair Key** | حقل «reverse pair key» في سجل «is classmate of links» يُحسب على النحو الآتي: حقل «object»، ثم «|»، ثم حقل «subject». |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | حقل «is classmate of from is classmate of links reversed count» في سجل «is classmate of links» هو عدد سجلات «is classmate of links» المرتبطة بسجل «is classmate of links» التي تُصنّف على أنها «classmate of holds reversed». |
| **DR-149 Is Classmate of Holds** | يُصنّف سجل «is classmate of links» على أنه «classmate of holds» إذا تحقق أنّ واحد على الأقل من الشروط الآتية متحقق: علامة «classmate of stated here» مفعّلة أو حقل «is classmate of from is classmate of links reversed count» أكبر من 0. |
| **DR-150 Is Classmate of is Concluded** | يُصنّف سجل «is classmate of links» على أنه «classmate of is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «classmate of holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-151 Subject Label** | حقل «subject label» في سجل «is classmate of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-152 Object Label** | حقل «object label» في سجل «is classmate of links» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-153 Is Classmate of is Stated and in** | يُصنّف سجل «is classmate of links» على أنه «classmate of is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «classmate of is in» مفعّلة. |
| **DR-154 Conclusion Count** | حقل «conclusion count» في سجل «is classmate of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «classmate of is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-155 Stated Count** | حقل «stated count» في سجل «is classmate of links» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «classmate of is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-156 Name** | حقل «name» في سجل «plays at link» يُحسب على النحو الآتي: حقل «subject label»، ثم « plays at »، ثم حقل «object label». |
| **DR-157 Plays At is in** | حقل «plays at is in» في سجل «plays at link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-158 Plays At Holds** | يُعدّ سجل «plays at link» محققًا لشرط «plays at holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «plays at is in» مفعّلة. |
| **DR-159 Plays At is Concluded** | يُعدّ سجل «plays at link» محققًا لشرط «plays at is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «plays at holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-160 Subject Label** | حقل «subject label» في سجل «plays at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-161 Object Label** | حقل «object label» في سجل «plays at link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-162 Plays At is Stated and in** | يُعدّ سجل «plays at link» محققًا لشرط «plays at is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «plays at is in» مفعّلة. |
| **DR-163 Conclusion Count** | حقل «conclusion count» في سجل «plays at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «plays at is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-164 Stated Count** | حقل «stated count» في سجل «plays at link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «plays at is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-165 Name** | حقل «name» في سجل «teaches link» يُحسب على النحو الآتي: حقل «subject label»، ثم « teaches »، ثم حقل «object label». |
| **DR-166 Teaches is in** | حقل «teaches is in» في سجل «teaches link» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «in». |
| **DR-167 Teaches Holds** | يُعدّ سجل «teaches link» محققًا لشرط «teaches holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches is in» مفعّلة. |
| **DR-168 Teaches is Concluded** | يُعدّ سجل «teaches link» محققًا لشرط «teaches is concluded» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «teaches holds» مفعّلة وعلامة «stated» غير مفعّلة. |
| **DR-169 Subject Label** | حقل «subject label» في سجل «teaches link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «subject». |
| **DR-170 Object Label** | حقل «object label» في سجل «teaches link» يأخذ قيمة حقل «name» من السجل المرتبط به عبر حقل «object». |
| **DR-171 Teaches is Stated and in** | يُعدّ سجل «teaches link» محققًا لشرط «teaches is stated and in» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «stated» مفعّلة وعلامة «teaches is in» مفعّلة. |
| **DR-172 Conclusion Count** | حقل «conclusion count» في سجل «teaches link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «teaches is concluded» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-173 Stated Count** | حقل «stated count» في سجل «teaches link» يتحدد وفق ترتيب الأولوية الآتي:<br>1. 1، إذا تحقق أنّ علامة «teaches is stated and in» مفعّلة؛<br>2. 0، في سائر الحالات. |
| **DR-174 Attends Links Conclusion Count** | حقل «attends links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «attends links» المرتبطة بسجل «reasoning». |
| **DR-175 Attends Links Stated Count** | حقل «attends links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «attends links» المرتبطة بسجل «reasoning». |
| **DR-176 Individuals Conclusion Count** | حقل «individuals conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». |
| **DR-177 Individuals Stated Count** | حقل «individuals stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «individuals» المرتبطة بسجل «reasoning». |
| **DR-178 Is Ancestor of Links Conclusion Count** | حقل «is ancestor of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is ancestor of links» المرتبطة بسجل «reasoning». |
| **DR-179 Is Ancestor of Links Stated Count** | حقل «is ancestor of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is ancestor of links» المرتبطة بسجل «reasoning». |
| **DR-180 Is Classmate of Links Conclusion Count** | حقل «is classmate of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is classmate of links» المرتبطة بسجل «reasoning». |
| **DR-181 Is Classmate of Links Stated Count** | حقل «is classmate of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is classmate of links» المرتبطة بسجل «reasoning». |
| **DR-182 Is Friend of Links Conclusion Count** | حقل «is friend of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is friend of links» المرتبطة بسجل «reasoning». |
| **DR-183 Is Friend of Links Stated Count** | حقل «is friend of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is friend of links» المرتبطة بسجل «reasoning». |
| **DR-184 Is Grandparent of Links Conclusion Count** | حقل «is grandparent of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is grandparent of links» المرتبطة بسجل «reasoning». |
| **DR-185 Is Grandparent of Links Stated Count** | حقل «is grandparent of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is grandparent of links» المرتبطة بسجل «reasoning». |
| **DR-186 Is Parent of Links Conclusion Count** | حقل «is parent of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». |
| **DR-187 Is Parent of Links Contradiction Count** | حقل «is parent of links contradiction count» في سجل «reasoning» هو مجموع قيم حقل «contradiction count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». |
| **DR-188 Is Parent of Links Stated Count** | حقل «is parent of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is parent of links» المرتبطة بسجل «reasoning». |
| **DR-189 Is Sibling of Links Conclusion Count** | حقل «is sibling of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is sibling of links» المرتبطة بسجل «reasoning». |
| **DR-190 Is Sibling of Links Stated Count** | حقل «is sibling of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is sibling of links» المرتبطة بسجل «reasoning». |
| **DR-191 Is Spouse of Links Conclusion Count** | حقل «is spouse of links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». |
| **DR-192 Is Spouse of Links Stated Count** | حقل «is spouse of links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «is spouse of links» المرتبطة بسجل «reasoning». |
| **DR-193 Plays At Links Conclusion Count** | حقل «plays at links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». |
| **DR-194 Plays At Links Stated Count** | حقل «plays at links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «plays at links» المرتبطة بسجل «reasoning». |
| **DR-195 Teaches Links Conclusion Count** | حقل «teaches links conclusion count» في سجل «reasoning» هو مجموع قيم حقل «conclusion count» عبر سجلات «teaches links» المرتبطة بسجل «reasoning». |
| **DR-196 Teaches Links Stated Count** | حقل «teaches links stated count» في سجل «reasoning» هو مجموع قيم حقل «stated count» عبر سجلات «teaches links» المرتبطة بسجل «reasoning». |
| **DR-197 Count of Stated Facts** | حقل «count of stated facts» في سجل «reasoning» يُحسب على النحو الآتي: حقل «attends links stated count» زائد حقل «individuals stated count» زائد حقل «is ancestor of links stated count» زائد حقل «is classmate of links stated count» زائد حقل «is friend of links stated count» زائد حقل «is grandparent of links stated count» زائد حقل «is parent of links stated count» زائد حقل «is sibling of links stated count» زائد حقل «is spouse of links stated count» زائد حقل «plays at links stated count» زائد حقل «teaches links stated count». |
| **DR-198 Count of Conclusions** | حقل «count of conclusions» في سجل «reasoning» يُحسب على النحو الآتي: حقل «attends links conclusion count» زائد حقل «individuals conclusion count» زائد حقل «is ancestor of links conclusion count» زائد حقل «is classmate of links conclusion count» زائد حقل «is friend of links conclusion count» زائد حقل «is grandparent of links conclusion count» زائد حقل «is parent of links conclusion count» زائد حقل «is sibling of links conclusion count» زائد حقل «is spouse of links conclusion count» زائد حقل «plays at links conclusion count» زائد حقل «teaches links conclusion count». |
| **DR-199 Count of Contradictions** | حقل «count of contradictions» في سجل «reasoning» يطابق حقل «is parent of links contradiction count» في السجل نفسه. |
| **DR-200 Count of Violations** | حقل «count of violations» في سجل «reasoning» يُحسب على النحو الآتي: 0. |
| **DR-201 Is Consistent** | يُصنّف سجل «reasoning» على أنه «consistent» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «count of contradictions» يساوي 0 وحقل «count of violations» يساوي 0. |
| **DR-202 Name** | حقل «name» في سجل «is grandparent of paths» يُحسب على النحو الآتي: حقل «path start label»، ثم « is grandparent of »، ثم حقل «path end label»، ثم « through »، ثم حقل «middle label». |
| **DR-203 Path Start** | حقل «path start» في سجل «is grandparent of paths» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «upper». |
| **DR-204 Middle** | حقل «middle» في سجل «is grandparent of paths» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «upper». |
| **DR-205 Lower Start** | حقل «lower start» في سجل «is grandparent of paths» يأخذ قيمة حقل «subject» من السجل المرتبط به عبر حقل «lower». |
| **DR-206 Path End** | حقل «path end» في سجل «is grandparent of paths» يأخذ قيمة حقل «object» من السجل المرتبط به عبر حقل «lower». |
| **DR-207 Upper Holds** | حقل «upper holds» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «upper» مصنّفًا على أنه «parent of holds». |
| **DR-208 Lower Holds** | حقل «lower holds» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «lower» مصنّفًا على أنه «parent of holds». |
| **DR-209 Meets** | يُعدّ سجل «is grandparent of paths» محققًا لشرط «meets» إذا تحقق أنّ جميع الشروط الآتية متحققة: حقل «middle» يساوي حقل «lower start» وحقل «path start» لا يساوي حقل «path end». |
| **DR-210 Chain is on** | حقل «chain is on» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «on». |
| **DR-211 Holds** | يُعدّ سجل «is grandparent of paths» محققًا لشرط «holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «meets» مفعّلة، وعلامة «chain is on» مفعّلة، وعلامة «upper holds» مفعّلة، وعلامة «lower holds» مفعّلة. |
| **DR-212 Is Grandparent of is in** | حقل «is grandparent of is in» في سجل «is grandparent of paths» يكون صحيحًا عندما يكون السجل المرتبط به عبر حقل «reasoning» مصنّفًا على أنه «grandparent of is in». |
| **DR-213 Is Grandparent of Holds** | يُصنّف سجل «is grandparent of paths» على أنه «grandparent of holds» إذا تحقق أنّ جميع الشروط الآتية متحققة: علامة «holds» مفعّلة وعلامة «grandparent of is in» مفعّلة. |
| **DR-214 Pair Key** | حقل «pair key» في سجل «is grandparent of paths» يُحسب على النحو الآتي: حقل «path start»، ثم «|»، ثم حقل «path end». |
| **DR-215 Reverse Pair Key** | حقل «reverse pair key» في سجل «is grandparent of paths» يُحسب على النحو الآتي: حقل «path end»، ثم «|»، ثم حقل «path start». |
| **DR-216 Path Start Label** | حقل «path start label» في سجل «is grandparent of paths» يأخذ قيمة حقل «subject label» من السجل المرتبط به عبر حقل «upper». |
| **DR-217 Middle Label** | حقل «middle label» في سجل «is grandparent of paths» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «upper». |
| **DR-218 Path End Label** | حقل «path end label» في سجل «is grandparent of paths» يأخذ قيمة حقل «object label» من السجل المرتبط به عبر حقل «lower». |

## 5 التتبّع إلى المخطط

_عمود التعبير هو تعريف القاعدة بترميز التوثيق —
المنطق نفسه الذي يخزّنه دفتر القواعد، مكتوبًا لقارئ من أهل العمل._

| عنصر المخطط | النوع | التعبير |
|----------------|------|------------|
| **Individuals.Name** | صيغة | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | صيغة | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | تجميع | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | بحث | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | صيغة | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | صيغة | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | تجميع | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | صيغة | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | صيغة | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | بحث | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | تجميع | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | صيغة | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | تجميع | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | صيغة | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | بحث | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | صيغة | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | صيغة | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | تجميع | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | صيغة | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | تجميع | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | صيغة | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | صيغة | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | صيغة | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | صيغة | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | صيغة | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | صيغة | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | صيغة | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | صيغة | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | صيغة | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | صيغة | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | صيغة | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | صيغة | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | بحث | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | بحث | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | بحث | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | صيغة | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | صيغة | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | بحث | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | بحث | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | صيغة | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | صيغة | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | صيغة | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | صيغة | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | صيغة | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | تجميع | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | بحث | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | صيغة | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | صيغة | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | صيغة | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | صيغة | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | صيغة | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | صيغة | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | صيغة | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | بحث | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | صيغة | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | بحث | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | بحث | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | صيغة | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | صيغة | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | صيغة | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | صيغة | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | بحث | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | صيغة | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | صيغة | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | صيغة | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | صيغة | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | تجميع | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | صيغة | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | صيغة | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | صيغة | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | صيغة | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | صيغة | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | بحث | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | صيغة | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | صيغة | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | صيغة | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | صيغة | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | تجميع | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | صيغة | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | صيغة | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | صيغة | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | صيغة | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | صيغة | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | بحث | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | صيغة | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | صيغة | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | صيغة | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | تجميع | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | صيغة | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | صيغة | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | صيغة | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | صيغة | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | صيغة | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | بحث | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | صيغة | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | صيغة | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | صيغة | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | صيغة | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | تجميع | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | صيغة | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | صيغة | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | صيغة | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | صيغة | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | صيغة | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | بحث | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | صيغة | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | صيغة | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | صيغة | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | تجميع | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | صيغة | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | تجميع | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | بحث | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | صيغة | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | صيغة | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | صيغة | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | صيغة | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | صيغة | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | صيغة | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | بحث | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | صيغة | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | بحث | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | صيغة | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | صيغة | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | صيغة | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | تجميع | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | صيغة | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | صيغة | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | صيغة | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | صيغة | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | صيغة | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | صيغة | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | بحث | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | صيغة | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | صيغة | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | صيغة | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | صيغة | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | صيغة | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | صيغة | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | بحث | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | صيغة | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | صيغة | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | بحث | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | بحث | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | صيغة | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | صيغة | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | صيغة | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | تجميع | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | تجميع | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | تجميع | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | تجميع | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | تجميع | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | تجميع | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | تجميع | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | تجميع | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | تجميع | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | تجميع | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | تجميع | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | تجميع | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | تجميع | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | تجميع | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | تجميع | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | تجميع | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | تجميع | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | تجميع | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | تجميع | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | تجميع | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | تجميع | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | تجميع | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | تجميع | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | صيغة | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | صيغة | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | صيغة | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | صيغة | `0` |
| **Reasoning.IsConsistent** | صيغة | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | صيغة | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | بحث | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | بحث | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | بحث | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | بحث | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | بحث | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | بحث | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | صيغة | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | بحث | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | صيغة | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | بحث | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | صيغة | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | صيغة | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | صيغة | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | بحث | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | بحث | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | بحث | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — صيغة قواعد العمل التصريحية التي ابتكرها **Ronald G. Ross** وفق اصطلاحات **SBVR** — قادمة قريبًا. إلى ذلك الحين تعرض هذه الصفحة التوثيق المعتاد. [www.RonRoss.info](https://www.RonRoss.info)
