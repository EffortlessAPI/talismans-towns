# 📘 Effortless Towns, with a rulebook underneath — Документация

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Декларативные бизнес-правила, построенные из книги правил. Каждое утверждение
> выражает истину предметной области — это не процедура и не императив.
> Формулы книги правил — единственный источник истины; этот документ — их
> прочтение на простом языке.

## 1 Бизнес-словарь

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Определяется по приоритету: individual ID, если label пусто; во всех остальных случаях — label. | _The individual's label, or its id when it has none._ |
| Label | Определённый атрибут. | _Its rdfs:label._ |
| Is Stated Bandstand | Истинно, когда пустая строка. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Истинно, когда пустая строка. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Истинно, когда пустая строка. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Истинно, когда пустая строка. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Истинно, когда пустая строка. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Истинно, когда пустая строка. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Определённый атрибут. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Определённый атрибут. | _hasAddress._ |
| Has Favorite Color | Определённый атрибут. | _hasFavoriteColor._ |
| Has Grade Level | Определённый атрибут. | _hasGradeLevel._ |
| Has Role | Определённый атрибут. | _hasRole._ |
| Is Juggler | Истинно, когда пустая строка. | _isJuggler._ |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | Истинно, когда признак «stated bandstand» установлен. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Число записей «attends links» (individual), которые удовлетворяют условию «holds». | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Истинно, когда выполняется всё следующее: признак «domain range is on» установлен и attends as object count больше 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | Истинно, когда выполняется хотя бы одно из следующего: признак «stated school» установлен или признак «school by domain» установлен. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Число записей «attends links» (individual), которые удовлетворяют условию «holds». | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Истинно, когда выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: attends as subject count больше 0; has grade level имеет значение; или has role имеет значение. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | Истинно, когда выполняется хотя бы одно из следующего: признак «stated student» установлен или признак «student by domain» установлен. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Берётся из связанного «reasoning». | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Число записей «attends links» (individual), которые удовлетворяют условию «holds» и являются «subject is student». | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | Истинно, когда выполняется всё следующее: признак «school» установлен и big school count не меньше big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Число записей «attends links» (individual), которые удовлетворяют условию «holds» и являются «object is big school». | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | Истинно, когда big school student count больше 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Истинно, когда выполняется всё следующее: признак «subclass is on» установлен и признак «school» установлен. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | Истинно, когда выполняется хотя бы одно из следующего: признак «stated building» установлен или признак «building by subclass» установлен. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | Число записей «attends links» (individual), которые удовлетворяют условию «holds». | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | Истинно, когда выполняется всё следующее: признак «building» установлен и empty building count равно 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | Число записей «is sibling of links» (individual), которые являются «sibling of holds». | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | Истинно, когда выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: is sibling of as subject count больше 0; has address имеет значение; has favorite color имеет значение; или is juggler, затем пустая строка имеет значение. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Истинно, когда выполняется всё следующее: признак «subclass is on» установлен и признак «student» установлен. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | Истинно, когда выполняется хотя бы одно из следующего: признак «stated person» установлен; признак «person by domain» установлен; или признак «person by subclass» установлен. | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | Истинно, когда признак «stated teacher» установлен. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Истинно, когда выполняется всё следующее: признак «bandstand» установлен и признак «stated bandstand» не установлен. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Истинно, когда выполняется всё следующее: признак «building» установлен и признак «stated building» не установлен. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Истинно, когда выполняется всё следующее: признак «person» установлен и признак «stated person» не установлен. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Истинно, когда выполняется всё следующее: признак «school» установлен и признак «stated school» не установлен. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Истинно, когда выполняется всё следующее: признак «student» установлен и признак «stated student» не установлен. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Истинно, когда выполняется всё следующее: признак «teacher» установлен и признак «stated teacher» не установлен. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | Вычисляется как число выполняющихся условий из следующих: признак «bandstand concluded» установлен; признак «big school» установлен; признак «big school student» установлен; признак «building concluded» установлен; признак «empty building» установлен; признак «person concluded» установлен; признак «school concluded» установлен; признак «student concluded» установлен; и признак «teacher concluded» установлен. | _How many conclusions are counted on this row._ |
| Stated Count | Вычисляется как число выполняющихся условий из следующих: признак «stated bandstand» установлен; признак «stated building» установлен; признак «stated person» установлен; признак «stated school» установлен; признак «stated student» установлен; признак «stated teacher» установлен; has address имеет значение; has favorite color имеет значение; has grade level имеет значение; has role имеет значение; и is juggler, затем пустая строка имеет значение. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is parent of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Истинно, когда пустая строка. | — |
| Is Stated As Inverse | Истинно, когда пустая строка. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Истинно, когда связанный «reasoning» является «child of is in». | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Истинно, когда связанный «reasoning» является «parent of is in». | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Истинно, когда выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; и subject не равно object или выполняется всё следующее: признак «stated as inverse» установлен и признак «child of is in» установлен. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Истинно, когда выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен и признак «parent of is in» установлен или выполняется всё следующее: признак «stated as inverse» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; и subject не равно object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Истинно, когда связанный «reasoning» является «ancestor of is in». | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Истинно, когда выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен; признак «ancestor of is in» установлен; признак «parent of is in» установлен; признак «subproperty is on» установлен; и subject не равно object или выполняется всё следующее: признак «stated as inverse» установлен; признак «ancestor of is in» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; признак «subproperty is on» установлен; и subject не равно object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | Вычисляется как subject, затем «|», затем object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Вычисляется как object, затем «|», затем subject. | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | Истинно, когда выполняется всё следующее: признак «child of holds reversed» установлен и признак «stated as inverse» не установлен. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Истинно, когда выполняется всё следующее: признак «parent of holds» установлен и признак «stated» не установлен. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Число записей «is spouse of links» (is parent of links), которые являются «spouse of holds». | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Истинно, когда выполняется всё следующее: признак «disjoint is on» установлен; признак «parent of holds» установлен; и is parent of meets is spouse of count больше 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated as inverse» установлен и признак «child of is in» установлен. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «parent of is in» установлен. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Вычисляется как число выполняющихся условий из следующих: признак «child of is concluded reversed» установлен и признак «parent of is concluded» установлен. | _How many conclusions are counted on this row._ |
| Contradiction Count | Определяется по приоритету: 1, если признак «parent of clashes is spouse of» установлен; во всех остальных случаях — 0. | _How many contradictions this row shows._ |
| Stated Count | Вычисляется как число выполняющихся условий из следующих: признак «child of is stated and in» установлен и признак «parent of is stated and in» установлен. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « attends », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Истинно, когда пустая строка. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Истинно, когда связанный «reasoning» является «in». | _Whether attends is part of the ontology._ |
| Attends Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «attends is in» установлен. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Истинно, когда связанный «subject» является «student». | _Whether the individual at Subject is a Student._ |
| Object is Big School | Истинно, когда связанный «object» является «big school». | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Истинно, когда выполняется всё следующее: признак «attends holds» установлен и признак «stated» не установлен. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Attends is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «attends is in» установлен. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «attends is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «attends is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is friend of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Истинно, когда пустая строка. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Истинно, когда связанный «reasoning» является «friend of is in». | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «friend of is in» установлен. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «friend of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Вычисляется как subject, затем «|», затем object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Вычисляется как object, затем «|», затем subject. | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | Число записей «is friend of links» (is friend of links), которые являются «friend of holds reversed». | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «friend of stated here» установлен или is friend of from is friend of links reversed count больше 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Истинно, когда выполняется всё следующее: признак «friend of holds» установлен и признак «stated» не установлен. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «friend of is in» установлен. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «friend of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «friend of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is spouse of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Истинно, когда пустая строка. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Истинно, когда связанный «reasoning» является «spouse of is in». | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «spouse of is in» установлен. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «spouse of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Вычисляется как subject, затем «|», затем object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Вычисляется как object, затем «|», затем subject. | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | Число записей «is spouse of links» (is spouse of links), которые являются «spouse of holds reversed». | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «spouse of stated here» установлен или is spouse of from is spouse of links reversed count больше 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Истинно, когда выполняется всё следующее: признак «spouse of holds» установлен и признак «stated» не установлен. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «spouse of is in» установлен. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «spouse of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «spouse of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is grandparent of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Истинно, когда пустая строка. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Истинно, когда связанный «reasoning» является «grandparent of is in». | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «grandparent of is in» установлен. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | Вычисляется как subject, затем «|», затем object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Вычисляется как object, затем «|», затем subject. | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | Число записей «is grandparent of paths» (is grandparent of links), которые являются «grandparent of holds». | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «grandparent of stated here» установлен или is grandparent of from is grandparent of paths count больше 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Истинно, когда выполняется всё следующее: признак «grandparent of holds» установлен и признак «stated» не установлен. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «grandparent of is in» установлен. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «grandparent of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «grandparent of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is sibling of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Истинно, когда пустая строка. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Истинно, когда связанный «reasoning» является «sibling of is in». | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «sibling of is in» установлен. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «sibling of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Вычисляется как subject, затем «|», затем object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Вычисляется как object, затем «|», затем subject. | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | Число записей «is sibling of links» (is sibling of links), которые являются «sibling of holds reversed». | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «sibling of stated here» установлен или is sibling of from is sibling of links reversed count больше 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Истинно, когда выполняется всё следующее: признак «sibling of holds» установлен и признак «stated» не установлен. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «sibling of is in» установлен. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «sibling of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «sibling of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is ancestor of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Истинно, когда пустая строка. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Истинно, когда связанный «reasoning» является «ancestor of is in». | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «ancestor of is in» установлен. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | Вычисляется как subject, затем «|», затем object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Вычисляется как object, затем «|», затем subject. | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | Число записей «is parent of links» (is ancestor of links), которые являются «ancestor of holds». | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Истинно, когда выполняется хотя бы одно из следующего: признак «ancestor of stated here» установлен или is ancestor of from is parent of links count больше 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Определённый атрибут. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Число записей «vw is ancestor of links closure where holds directly», связанных с is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «holds directly» установлен или выполняется всё следующее: признак «transitive is on» установлен и is ancestor of reach count больше 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Истинно, когда выполняется всё следующее: признак «ancestor of holds» установлен и признак «stated» не установлен. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «ancestor of is in» установлен. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «ancestor of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «ancestor of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « is classmate of », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Истинно, когда пустая строка. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Истинно, когда связанный «reasoning» является «classmate of is in». | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «classmate of is in» установлен. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Истинно, когда выполняется всё следующее: признак «stated» установлен; признак «classmate of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Вычисляется как subject, затем «|», затем object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Вычисляется как object, затем «|», затем subject. | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | Число записей «is classmate of links» (is classmate of links), которые являются «classmate of holds reversed». | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Истинно, когда выполняется хотя бы одно из следующего: признак «classmate of stated here» установлен или is classmate of from is classmate of links reversed count больше 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Истинно, когда выполняется всё следующее: признак «classmate of holds» установлен и признак «stated» не установлен. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «classmate of is in» установлен. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «classmate of is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «classmate of is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « plays at », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Истинно, когда пустая строка. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Истинно, когда связанный «reasoning» является «in». | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «plays at is in» установлен. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Истинно, когда выполняется всё следующее: признак «plays at holds» установлен и признак «stated» не установлен. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «plays at is in» установлен. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «plays at is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «plays at is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Вычисляется как subject label, затем « teaches », затем object label. | _The row in words._ |
| Subject | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Is Stated | Истинно, когда пустая строка. | — |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Истинно, когда связанный «reasoning» является «in». | _Whether teaches is part of the ontology._ |
| Teaches Holds | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «teaches is in» установлен. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Истинно, когда выполняется всё следующее: признак «teaches holds» установлен и признак «stated» не установлен. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | «name» связанного «subject». | _The name of the individual the row begins at._ |
| Object Label | «name» связанного «object». | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Истинно, когда выполняется всё следующее: признак «stated» установлен и признак «teaches is in» установлен. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Определяется по приоритету: 1, если признак «teaches is concluded» установлен; во всех остальных случаях — 0. | _How many conclusions are counted on this row._ |
| Stated Count | Определяется по приоритету: 1, если признак «teaches is stated and in» установлен; во всех остальных случаях — 0. | _How many facts this row states._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Table** | ERB table идентифицируется по полю table name. | — |
| Table Name | Определённый атрибут. | — |
| Ontology Role | Определённый атрибут. | — |
| Ontology Label | Определённый атрибут. | — |
| Rdfs Label | Определённый атрибут. | — |
| Subject Field | Определённый атрибут. | — |
| Object Field | Определённый атрибут. | — |
| Value Field | Определённый атрибут. | — |
| Stated Field | Определённый атрибут. | — |
| Inverse Label | Определённый атрибут. | — |
| Inverse Rdfs Label | Определённый атрибут. | — |
| Inverse Stated Field | Определённый атрибут. | — |
| Is Symmetric | Истинно, когда пустая строка. | — |
| Is Transitive | Истинно, когда пустая строка. | — |
| Is Functional | Истинно, когда пустая строка. | — |
| Is Irreflexive | Истинно, когда пустая строка. | — |
| Is Asymmetric | Истинно, когда пустая строка. | — |
| Sub Property of | Определённый атрибут. | — |
| Disjoint With | Определённый атрибут. | — |
| Chain of | Определённый атрибут. | — |
| Domain Class | Определённый атрибут. | — |
| Range Class | Определённый атрибут. | — |

<details open>
<summary>Примеры данных</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Field** | ERB field идентифицируется по полю ERB table. | — |
| ERB Table | Определённый атрибут. | — |
| Field Name | Определённый атрибут. | — |
| Ontology Role | Определённый атрибут. | — |
| Ontology Label | Определённый атрибут. | — |
| Type of | Определённый атрибут. | — |
| Rdfs Label | Определённый атрибут. | — |
| Disjoint Classes | Определённый атрибут. | — |
| Rows are Distinct | Истинно, когда пустая строка. | — |
| Is Functional | Истинно, когда пустая строка. | — |
| Is Symmetric | Истинно, когда пустая строка. | — |
| Is Transitive | Истинно, когда пустая строка. | — |
| Is Irreflexive | Истинно, когда пустая строка. | — |
| Is Asymmetric | Истинно, когда пустая строка. | — |
| Sub Property of | Определённый атрибут. | — |
| Disjoint With | Определённый атрибут. | — |
| Domain Class | Определённый атрибут. | — |
| Range Class | Определённый атрибут. | — |
| Intersection of | Определённый атрибут. | — |
| On Property | Определённый атрибут. | — |
| On Inverse | Истинно, когда пустая строка. | — |
| Has Value | Определённый атрибут. | — |
| Some Values From | Определённый атрибут. | — |
| Min Count | Определённый атрибут. | — |
| On Class | Определённый атрибут. | — |

<details open>
<summary>Примеры данных</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Определённый атрибут. | — |
| Predicate | Определённый атрибут. | — |
| Object | Определённый атрибут. | — |
| Object is Literal | Истинно, когда пустая строка. | — |
| Datatype | Определённый атрибут. | — |
| Turtle | Определённый атрибут. | — |

<details open>
<summary>Примеры данных</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary идентифицируется по полю label. | — |
| Label | Определённый атрибут. | — |
| Namespace | Определённый атрибут. | — |

<details open>
<summary>Примеры данных</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link идентифицируется по полю thing. | — |
| Thing | Определённый атрибут. | — |
| Property | Определённый атрибут. | — |
| Relation | Определённый атрибут. | — |
| Vocabulary | Определённый атрибут. | — |
| Local Name | Определённый атрибут. | — |
| Outside Label | Определённый атрибут. | — |

<details open>
<summary>Примеры данных</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Истинно, когда пустая строка. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Истинно, когда пустая строка. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Истинно, когда пустая строка. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Истинно, когда пустая строка. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Истинно, когда пустая строка. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Истинно, когда пустая строка. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Истинно, когда пустая строка. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Истинно, когда пустая строка. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Истинно, когда пустая строка. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Истинно, когда пустая строка. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Истинно, когда пустая строка. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Истинно, когда пустая строка. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Истинно, когда пустая строка. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Истинно, когда пустая строка. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Истинно, когда пустая строка. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Истинно, когда пустая строка. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Истинно, когда пустая строка. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Истинно, когда пустая строка. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Истинно, когда пустая строка. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | Определённый атрибут. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Сумма «conclusion count» по записям «attends links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Сумма «stated count» по записям «attends links», связанным с reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | Сумма «conclusion count» по записям «individuals», связанным с reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | Сумма «stated count» по записям «individuals», связанным с reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Сумма «conclusion count» по записям «is ancestor of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Сумма «stated count» по записям «is ancestor of links», связанным с reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Сумма «conclusion count» по записям «is classmate of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Сумма «stated count» по записям «is classmate of links», связанным с reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Сумма «conclusion count» по записям «is friend of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Сумма «stated count» по записям «is friend of links», связанным с reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Сумма «conclusion count» по записям «is grandparent of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Сумма «stated count» по записям «is grandparent of links», связанным с reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Сумма «conclusion count» по записям «is parent of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Сумма «contradiction count» по записям «is parent of links», связанным с reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Сумма «stated count» по записям «is parent of links», связанным с reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Сумма «conclusion count» по записям «is sibling of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Сумма «stated count» по записям «is sibling of links», связанным с reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Сумма «conclusion count» по записям «is spouse of links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Сумма «stated count» по записям «is spouse of links», связанным с reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | Сумма «conclusion count» по записям «plays at links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Сумма «stated count» по записям «plays at links», связанным с reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | Сумма «conclusion count» по записям «teaches links», связанным с reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Сумма «stated count» по записям «teaches links», связанным с reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | Вычисляется как attends links stated count плюс individuals stated count плюс is ancestor of links stated count плюс is classmate of links stated count плюс is friend of links stated count плюс is grandparent of links stated count плюс is parent of links stated count плюс is sibling of links stated count плюс is spouse of links stated count плюс plays at links stated count плюс teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Вычисляется как attends links conclusion count плюс individuals conclusion count плюс is ancestor of links conclusion count плюс is classmate of links conclusion count плюс is friend of links conclusion count плюс is grandparent of links conclusion count плюс is parent of links conclusion count плюс is sibling of links conclusion count плюс is spouse of links conclusion count плюс plays at links conclusion count плюс teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Совпадает с is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Вычисляется как 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Истинно, когда выполняется всё следующее: count of contradictions равно 0 и count of violations равно 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Примеры данных</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Вычисляется как path start label, затем « is grandparent of », затем path end label, затем « through », затем middle label. | _The row in words._ |
| Upper | Определённый атрибут. | _The row that makes isParentOf true._ |
| Lower | Определённый атрибут. | _The row that makes isParentOf true._ |
| Path Start | «subject» связанного «upper». | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | «object» связанного «upper». | _Where the isParentOf fact ends._ |
| Lower Start | «subject» связанного «lower». | _Where the isParentOf fact begins._ |
| Path End | «object» связанного «lower». | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Истинно, когда связанный «upper» является «parent of holds». | _Whether the isParentOf fact holds._ |
| Lower Holds | Истинно, когда связанный «lower» является «parent of holds». | _Whether the isParentOf fact holds._ |
| Reasoning | Определённый атрибут. | _The row of Reasoning this row reads its switches from._ |
| Meets | Истинно, когда выполняется всё следующее: middle равно lower start и path start не равно path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Истинно, когда связанный «reasoning» является «on». | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Истинно, когда выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «lower holds» установлен. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Истинно, когда связанный «reasoning» является «grandparent of is in». | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Истинно, когда выполняется всё следующее: признак «holds» установлен и признак «grandparent of is in» установлен. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | Вычисляется как path start, затем «|», затем path end. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Вычисляется как path end, затем «|», затем path start. | _The row's two ends the other way round._ |
| Path Start Label | «subject label» связанного «upper». | _The name of the individual the path begins at._ |
| Middle Label | «object label» связанного «upper». | _The name of the individual the path passes through._ |
| Path End Label | «object label» связанного «lower». | _The name of the individual the path ends at._ |

<details open>
<summary>Примеры данных</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ обозначает вычисляемый столбец._

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Определённый атрибут. | _link (a property's fact) or class (a membership)._ |
| Term | Определённый атрибут. | _The property or the class._ |
| Words | Определённый атрибут. | _The term in words: its label where the ontology gives one._ |
| Table Name | Определённый атрибут. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Определённый атрибут. | _The field holding who the fact is said of._ |
| Object Field | Определённый атрибут. | _The field holding what it links to; none for a class._ |
| Holds Field | Определённый атрибут. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Определённый атрибут. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Определённый атрибут. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Определённый атрибут. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Примеры данных</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Определённый атрибут. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Определённый атрибут. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Определённый атрибут. | _The table whose rows can fail it._ |
| Subject Field | Определённый атрибут. | _The field holding the first individual._ |
| Object Field | Определённый атрибут. | _The field holding the second; none for classes._ |
| Flag Field | Определённый атрибут. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Примеры данных</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Определённый атрибут. | _What it says._ |
| Why | Определённый атрибут. | _Why no formula reads it._ |

| Термин | Описание | Пояснение |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Определённый атрибут. | _The class in words._ |
| Intersection of | Определённый атрибут. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Определённый атрибут. | _The property the definition asks about._ |
| On Inverse | Истинно, когда пустая строка. | _TRUE when the property is read backwards._ |
| Has Value | Определённый атрибут. | _The value, or the individual, the property must have._ |
| Some Values From | Определённый атрибут. | _The class at least one of the property's values must be of._ |
| Min Count | Определённый атрибут. | _The least number of the property's values._ |
| Min Count From | Определённый атрибут. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Определённый атрибут. | _The class the counted values must be of._ |
| Max Count | Определённый атрибут. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Истинно, когда пустая строка. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>Примеры данных</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 Типы фактов

- **is parent of links** может ссылаться на один **individual**
- **attends link** может ссылаться на один **individual**
- **is friend of links** может ссылаться на один **individual**
- **is spouse of links** может ссылаться на один **individual**
- **is grandparent of links** может ссылаться на один **individual**
- **is sibling of links** может ссылаться на один **individual**
- **is ancestor of links** может ссылаться на один **individual**
- **is classmate of links** может ссылаться на один **individual**
- **plays at link** может ссылаться на один **individual**
- **teaches link** может ссылаться на один **individual**
- **is grandparent of paths** может ссылаться на один **is parent of links**

## 2b Правила достижимости

_Правило достижимости — это транзитивное замыкание: отношения, действующие не только
напрямую, но и через любую цепочку того же отношения. Заявленные рёбра — единственный
источник истины; выведенные рёбра — их необходимые следствия._

- **Is Ancestor of Closure** — один is ancestor of links достижим из другого по отношению **is ancestor of**
  когда второй достижим из первого по одному или нескольким рёбрам **is ancestor of**
  (от его subject к его object), заявленным напрямую или достигнутым транзитивно.
  - Ребро **заявлено**, когда оно напрямую существует в is ancestor of links; оно **выведено**,
    когда прямого ребра нет, но оно следует из цепочки заявленных рёбер.
  - **Дистанция в шагах** достижимой пары — длина кратчайшей такой цепочки
    (1 для напрямую заявленного ребра).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Оперативные правила

_Оперативных правил пока нет. Обязательные поля и внешние ключи автоматически задают
структурные правила «обязан»; чтобы объявить семантические обязательства
(«обязан» / «не должен» / «следует»), добавьте таблицу **Constraints**, строки которой
указывают на булевы вычисляемые поля. См. README инструмента._

## 4 Определяющие правила

_Все утверждения выражают истины предметной области; это не процедуры и не
императивы. Вместо «тогда и только тогда» используется «только если», чтобы
одностороннюю необходимость не приняли за эквивалентность. Пометка
**⚠︎ механически** указывает правило, чья детерминированная формулировка верна,
но тяжеловесна — сигнал для необязательной переформулировки, а не дефект._

| ID | Декларативное правило |
|----|------------------|
| **DR-1 Name** | Поле «name» (Individual) определяется по следующему приоритету:<br>1. individual ID, если label пусто;<br>2. во всех остальных случаях — label. |
| **DR-2 Is Bandstand** | Individual считается «bandstand» только если individual считается «stated bandstand». |
| **DR-3 Attends As Object Count** | Individual: «attends as object count» — это число записей «attends links» (individual), которые удовлетворяют условию «holds». |
| **DR-4 Domain Range is on** | Individual: «domain range is on» истинно, когда связанный «reasoning» является «on». |
| **DR-5 Is School by Domain** | Individual считается «school by domain», если выполняется всё следующее: признак «domain range is on» установлен и attends as object count больше 0. |
| **DR-6 Is School** | Individual считается «school», если выполняется хотя бы одно из следующего: признак «stated school» установлен или признак «school by domain» установлен. |
| **DR-7 Attends As Subject Count** | Individual: «attends as subject count» — это число записей «attends links» (individual), которые удовлетворяют условию «holds». |
| **DR-8 Is Student by Domain** | Individual считается «student by domain», если выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: attends as subject count больше 0; has grade level имеет значение; или has role имеет значение. |
| **DR-9 Is Student** | Individual считается «student», если выполняется хотя бы одно из следующего: признак «stated student» установлен или признак «student by domain» установлен. |
| **DR-10 Big School Min Size** | Individual: «big school min size» — берётся из связанного «reasoning». |
| **DR-11 Big School Count** | Individual: «big school count» — это число записей «attends links» (individual), которые удовлетворяют условию «holds» и являются «subject is student». |
| **DR-12 Is Big School** | Individual считается «big school», если выполняется всё следующее: признак «school» установлен и big school count не меньше big school min size. |
| **DR-13 Big School Student Count** | Individual: «big school student count» — это число записей «attends links» (individual), которые удовлетворяют условию «holds» и являются «object is big school». |
| **DR-14 Is Big School Student** | Individual считается «big school student», если big school student count больше 0. |
| **DR-15 Subclass is on** | Individual: «subclass is on» истинно, когда связанный «reasoning» является «on». |
| **DR-16 Is Building by Subclass** | Individual считается «building by subclass», если выполняется всё следующее: признак «subclass is on» установлен и признак «school» установлен. |
| **DR-17 Is Building** | Individual считается «building», если выполняется хотя бы одно из следующего: признак «stated building» установлен или признак «building by subclass» установлен. |
| **DR-18 Empty Building Count** | Individual: «empty building count» — это число записей «attends links» (individual), которые удовлетворяют условию «holds». |
| **DR-19 Is Empty Building** | Individual считается «empty building», если выполняется всё следующее: признак «building» установлен и empty building count равно 0. |
| **DR-20 Is Sibling of As Subject Count** | Individual: «is sibling of as subject count» — это число записей «is sibling of links» (individual), которые являются «sibling of holds». |
| **DR-21 Is Person by Domain** | Individual считается «person by domain», если выполняется всё следующее: признак «domain range is on» установлен и выполняется хотя бы одно из следующего: is sibling of as subject count больше 0; has address имеет значение; has favorite color имеет значение; или is juggler, затем пустая строка имеет значение. |
| **DR-22 Is Person by Subclass** | Individual считается «person by subclass», если выполняется всё следующее: признак «subclass is on» установлен и признак «student» установлен. |
| **DR-23 Is Person** | Individual считается «person», если выполняется хотя бы одно из следующего: признак «stated person» установлен; признак «person by domain» установлен; или признак «person by subclass» установлен. |
| **DR-24 Is Teacher** | Individual считается «teacher» только если individual считается «stated teacher». |
| **DR-25 Is Bandstand Concluded** | Individual считается «bandstand concluded», если выполняется всё следующее: признак «bandstand» установлен и признак «stated bandstand» не установлен. |
| **DR-26 Is Building Concluded** | Individual считается «building concluded», если выполняется всё следующее: признак «building» установлен и признак «stated building» не установлен. |
| **DR-27 Is Person Concluded** | Individual считается «person concluded», если выполняется всё следующее: признак «person» установлен и признак «stated person» не установлен. |
| **DR-28 Is School Concluded** | Individual считается «school concluded», если выполняется всё следующее: признак «school» установлен и признак «stated school» не установлен. |
| **DR-29 Is Student Concluded** | Individual считается «student concluded», если выполняется всё следующее: признак «student» установлен и признак «stated student» не установлен. |
| **DR-30 Is Teacher Concluded** | Individual считается «teacher concluded», если выполняется всё следующее: признак «teacher» установлен и признак «stated teacher» не установлен. |
| **DR-31 Conclusion Count** | Individual: «conclusion count» вычисляется как число выполняющихся условий из следующих: признак «bandstand concluded» установлен; признак «big school» установлен; признак «big school student» установлен; признак «building concluded» установлен; признак «empty building» установлен; признак «person concluded» установлен; признак «school concluded» установлен; признак «student concluded» установлен; и признак «teacher concluded» установлен. |
| **DR-32 Stated Count** | Individual: «stated count» вычисляется как число выполняющихся условий из следующих: признак «stated bandstand» установлен; признак «stated building» установлен; признак «stated person» установлен; признак «stated school» установлен; признак «stated student» установлен; признак «stated teacher» установлен; has address имеет значение; has favorite color имеет значение; has grade level имеет значение; has role имеет значение; и is juggler, затем пустая строка имеет значение. |
| **DR-33 Name** | Is parent of links: «name» вычисляется как subject label, затем « is parent of », затем object label. |
| **DR-34 Is Child of is in** | Is parent of links: «is child of is in» истинно, когда связанный «reasoning» является «child of is in». |
| **DR-35 Is Parent of is in** | Is parent of links: «is parent of is in» истинно, когда связанный «reasoning» является «parent of is in». |
| **DR-36 Inverse is on** | Is parent of links: «inverse is on» истинно, когда связанный «reasoning» является «on». |
| **DR-37 Is Child of Holds Reversed** | Is parent of links считается «child of holds reversed», если выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; и subject не равно object или выполняется всё следующее: признак «stated as inverse» установлен и признак «child of is in» установлен. |
| **DR-38 Is Parent of Holds** | Is parent of links считается «parent of holds», если выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен и признак «parent of is in» установлен или выполняется всё следующее: признак «stated as inverse» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; и subject не равно object. |
| **DR-39 Is Ancestor of is in** | Is parent of links: «is ancestor of is in» истинно, когда связанный «reasoning» является «ancestor of is in». |
| **DR-40 Subproperty is on** | Is parent of links: «subproperty is on» истинно, когда связанный «reasoning» является «on». |
| **DR-41 Is Ancestor of Holds** | Is parent of links считается «ancestor of holds», если выполняется хотя бы одно из следующего: выполняется всё следующее: признак «stated» установлен; признак «ancestor of is in» установлен; признак «parent of is in» установлен; признак «subproperty is on» установлен; и subject не равно object или выполняется всё следующее: признак «stated as inverse» установлен; признак «ancestor of is in» установлен; признак «child of is in» установлен; признак «parent of is in» установлен; признак «inverse is on» установлен; признак «subproperty is on» установлен; и subject не равно object. |
| **DR-42 Pair Key** | Is parent of links: «pair key» вычисляется как subject, затем «|», затем object. |
| **DR-43 Reverse Pair Key** | Is parent of links: «reverse pair key» вычисляется как object, затем «|», затем subject. |
| **DR-44 Is Child of is Concluded Reversed** | Is parent of links считается «child of is concluded reversed», если выполняется всё следующее: признак «child of holds reversed» установлен и признак «stated as inverse» не установлен. |
| **DR-45 Is Parent of is Concluded** | Is parent of links считается «parent of is concluded», если выполняется всё следующее: признак «parent of holds» установлен и признак «stated» не установлен. |
| **DR-46 Is Parent of Meets is Spouse of Count** | Is parent of links: «is parent of meets is spouse of count» — это число записей «is spouse of links» (is parent of links), которые являются «spouse of holds». |
| **DR-47 Disjoint is on** | Is parent of links: «disjoint is on» истинно, когда связанный «reasoning» является «on». |
| **DR-48 Is Parent of Clashes is Spouse of** | Is parent of links считается «parent of clashes is spouse of», если выполняется всё следующее: признак «disjoint is on» установлен; признак «parent of holds» установлен; и is parent of meets is spouse of count больше 0. |
| **DR-49 Subject Label** | Is parent of links: «subject label» — это «name» связанного «subject». |
| **DR-50 Object Label** | Is parent of links: «object label» — это «name» связанного «object». |
| **DR-51 Is Child of is Stated and in** | Is parent of links считается «child of is stated and in», если выполняется всё следующее: признак «stated as inverse» установлен и признак «child of is in» установлен. |
| **DR-52 Is Parent of is Stated and in** | Is parent of links считается «parent of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «parent of is in» установлен. |
| **DR-53 Conclusion Count** | Is parent of links: «conclusion count» вычисляется как число выполняющихся условий из следующих: признак «child of is concluded reversed» установлен и признак «parent of is concluded» установлен. |
| **DR-54 Contradiction Count** | Поле «contradiction count» (Is parent of links) определяется по следующему приоритету:<br>1. 1, если признак «parent of clashes is spouse of» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-55 Stated Count** | Is parent of links: «stated count» вычисляется как число выполняющихся условий из следующих: признак «child of is stated and in» установлен и признак «parent of is stated and in» установлен. |
| **DR-56 Name** | Attends link: «name» вычисляется как subject label, затем « attends », затем object label. |
| **DR-57 Attends is in** | Attends link: «attends is in» истинно, когда связанный «reasoning» является «in». |
| **DR-58 Attends Holds** | Attends link считается удовлетворяющим условию «holds», если выполняется всё следующее: признак «stated» установлен и признак «attends is in» установлен. |
| **DR-59 Subject is Student** | Attends link: «subject is student» истинно, когда связанный «subject» является «student». |
| **DR-60 Object is Big School** | Attends link: «object is big school» истинно, когда связанный «object» является «big school». |
| **DR-61 Attends is Concluded** | Attends link считается удовлетворяющим условию «is concluded», если выполняется всё следующее: признак «attends holds» установлен и признак «stated» не установлен. |
| **DR-62 Subject Label** | Attends link: «subject label» — это «name» связанного «subject». |
| **DR-63 Object Label** | Attends link: «object label» — это «name» связанного «object». |
| **DR-64 Attends is Stated and in** | Attends link считается удовлетворяющим условию «is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «attends is in» установлен. |
| **DR-65 Conclusion Count** | Поле «conclusion count» (Attends link) определяется по следующему приоритету:<br>1. 1, если признак «attends is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-66 Stated Count** | Поле «stated count» (Attends link) определяется по следующему приоритету:<br>1. 1, если признак «attends is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-67 Name** | Is friend of links: «name» вычисляется как subject label, затем « is friend of », затем object label. |
| **DR-68 Is Friend of is in** | Is friend of links: «is friend of is in» истинно, когда связанный «reasoning» является «friend of is in». |
| **DR-69 Is Friend of Stated Here** | Is friend of links считается «friend of stated here», если выполняется всё следующее: признак «stated» установлен и признак «friend of is in» установлен. |
| **DR-70 Symmetric is on** | Is friend of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-71 Is Friend of Holds Reversed** | Is friend of links считается «friend of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «friend of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-72 Pair Key** | Is friend of links: «pair key» вычисляется как subject, затем «|», затем object. |
| **DR-73 Reverse Pair Key** | Is friend of links: «reverse pair key» вычисляется как object, затем «|», затем subject. |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | Is friend of links: «is friend of from is friend of links reversed count» — это число записей «is friend of links» (is friend of links), которые являются «friend of holds reversed». |
| **DR-75 Is Friend of Holds** | Is friend of links считается «friend of holds», если выполняется хотя бы одно из следующего: признак «friend of stated here» установлен или is friend of from is friend of links reversed count больше 0. |
| **DR-76 Is Friend of is Concluded** | Is friend of links считается «friend of is concluded», если выполняется всё следующее: признак «friend of holds» установлен и признак «stated» не установлен. |
| **DR-77 Subject Label** | Is friend of links: «subject label» — это «name» связанного «subject». |
| **DR-78 Object Label** | Is friend of links: «object label» — это «name» связанного «object». |
| **DR-79 Is Friend of is Stated and in** | Is friend of links считается «friend of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «friend of is in» установлен. |
| **DR-80 Conclusion Count** | Поле «conclusion count» (Is friend of links) определяется по следующему приоритету:<br>1. 1, если признак «friend of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-81 Stated Count** | Поле «stated count» (Is friend of links) определяется по следующему приоритету:<br>1. 1, если признак «friend of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-82 Name** | Is spouse of links: «name» вычисляется как subject label, затем « is spouse of », затем object label. |
| **DR-83 Is Spouse of is in** | Is spouse of links: «is spouse of is in» истинно, когда связанный «reasoning» является «spouse of is in». |
| **DR-84 Is Spouse of Stated Here** | Is spouse of links считается «spouse of stated here», если выполняется всё следующее: признак «stated» установлен и признак «spouse of is in» установлен. |
| **DR-85 Symmetric is on** | Is spouse of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-86 Is Spouse of Holds Reversed** | Is spouse of links считается «spouse of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «spouse of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-87 Pair Key** | Is spouse of links: «pair key» вычисляется как subject, затем «|», затем object. |
| **DR-88 Reverse Pair Key** | Is spouse of links: «reverse pair key» вычисляется как object, затем «|», затем subject. |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | Is spouse of links: «is spouse of from is spouse of links reversed count» — это число записей «is spouse of links» (is spouse of links), которые являются «spouse of holds reversed». |
| **DR-90 Is Spouse of Holds** | Is spouse of links считается «spouse of holds», если выполняется хотя бы одно из следующего: признак «spouse of stated here» установлен или is spouse of from is spouse of links reversed count больше 0. |
| **DR-91 Is Spouse of is Concluded** | Is spouse of links считается «spouse of is concluded», если выполняется всё следующее: признак «spouse of holds» установлен и признак «stated» не установлен. |
| **DR-92 Subject Label** | Is spouse of links: «subject label» — это «name» связанного «subject». |
| **DR-93 Object Label** | Is spouse of links: «object label» — это «name» связанного «object». |
| **DR-94 Is Spouse of is Stated and in** | Is spouse of links считается «spouse of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «spouse of is in» установлен. |
| **DR-95 Conclusion Count** | Поле «conclusion count» (Is spouse of links) определяется по следующему приоритету:<br>1. 1, если признак «spouse of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-96 Stated Count** | Поле «stated count» (Is spouse of links) определяется по следующему приоритету:<br>1. 1, если признак «spouse of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-97 Name** | Is grandparent of links: «name» вычисляется как subject label, затем « is grandparent of », затем object label. |
| **DR-98 Is Grandparent of is in** | Is grandparent of links: «is grandparent of is in» истинно, когда связанный «reasoning» является «grandparent of is in». |
| **DR-99 Is Grandparent of Stated Here** | Is grandparent of links считается «grandparent of stated here», если выполняется всё следующее: признак «stated» установлен и признак «grandparent of is in» установлен. |
| **DR-100 Pair Key** | Is grandparent of links: «pair key» вычисляется как subject, затем «|», затем object. |
| **DR-101 Reverse Pair Key** | Is grandparent of links: «reverse pair key» вычисляется как object, затем «|», затем subject. |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | Is grandparent of links: «is grandparent of from is grandparent of paths count» — это число записей «is grandparent of paths» (is grandparent of links), которые являются «grandparent of holds». |
| **DR-103 Is Grandparent of Holds** | Is grandparent of links считается «grandparent of holds», если выполняется хотя бы одно из следующего: признак «grandparent of stated here» установлен или is grandparent of from is grandparent of paths count больше 0. |
| **DR-104 Is Grandparent of is Concluded** | Is grandparent of links считается «grandparent of is concluded», если выполняется всё следующее: признак «grandparent of holds» установлен и признак «stated» не установлен. |
| **DR-105 Subject Label** | Is grandparent of links: «subject label» — это «name» связанного «subject». |
| **DR-106 Object Label** | Is grandparent of links: «object label» — это «name» связанного «object». |
| **DR-107 Is Grandparent of is Stated and in** | Is grandparent of links считается «grandparent of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «grandparent of is in» установлен. |
| **DR-108 Conclusion Count** | Поле «conclusion count» (Is grandparent of links) определяется по следующему приоритету:<br>1. 1, если признак «grandparent of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-109 Stated Count** | Поле «stated count» (Is grandparent of links) определяется по следующему приоритету:<br>1. 1, если признак «grandparent of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-110 Name** | Is sibling of links: «name» вычисляется как subject label, затем « is sibling of », затем object label. |
| **DR-111 Is Sibling of is in** | Is sibling of links: «is sibling of is in» истинно, когда связанный «reasoning» является «sibling of is in». |
| **DR-112 Is Sibling of Stated Here** | Is sibling of links считается «sibling of stated here», если выполняется всё следующее: признак «stated» установлен и признак «sibling of is in» установлен. |
| **DR-113 Symmetric is on** | Is sibling of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-114 Is Sibling of Holds Reversed** | Is sibling of links считается «sibling of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «sibling of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-115 Pair Key** | Is sibling of links: «pair key» вычисляется как subject, затем «|», затем object. |
| **DR-116 Reverse Pair Key** | Is sibling of links: «reverse pair key» вычисляется как object, затем «|», затем subject. |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | Is sibling of links: «is sibling of from is sibling of links reversed count» — это число записей «is sibling of links» (is sibling of links), которые являются «sibling of holds reversed». |
| **DR-118 Is Sibling of Holds** | Is sibling of links считается «sibling of holds», если выполняется хотя бы одно из следующего: признак «sibling of stated here» установлен или is sibling of from is sibling of links reversed count больше 0. |
| **DR-119 Is Sibling of is Concluded** | Is sibling of links считается «sibling of is concluded», если выполняется всё следующее: признак «sibling of holds» установлен и признак «stated» не установлен. |
| **DR-120 Subject Label** | Is sibling of links: «subject label» — это «name» связанного «subject». |
| **DR-121 Object Label** | Is sibling of links: «object label» — это «name» связанного «object». |
| **DR-122 Is Sibling of is Stated and in** | Is sibling of links считается «sibling of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «sibling of is in» установлен. |
| **DR-123 Conclusion Count** | Поле «conclusion count» (Is sibling of links) определяется по следующему приоритету:<br>1. 1, если признак «sibling of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-124 Stated Count** | Поле «stated count» (Is sibling of links) определяется по следующему приоритету:<br>1. 1, если признак «sibling of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-125 Name** | Is ancestor of links: «name» вычисляется как subject label, затем « is ancestor of », затем object label. |
| **DR-126 Is Ancestor of is in** | Is ancestor of links: «is ancestor of is in» истинно, когда связанный «reasoning» является «ancestor of is in». |
| **DR-127 Is Ancestor of Stated Here** | Is ancestor of links считается «ancestor of stated here», если выполняется всё следующее: признак «stated» установлен и признак «ancestor of is in» установлен. |
| **DR-128 Pair Key** | Is ancestor of links: «pair key» вычисляется как subject, затем «|», затем object. |
| **DR-129 Reverse Pair Key** | Is ancestor of links: «reverse pair key» вычисляется как object, затем «|», затем subject. |
| **DR-130 Is Ancestor of From is Parent of Links Count** | Is ancestor of links: «is ancestor of from is parent of links count» — это число записей «is parent of links» (is ancestor of links), которые являются «ancestor of holds». |
| **DR-131 Holds Directly** | Is ancestor of links считается удовлетворяющим условию «directly», если выполняется хотя бы одно из следующего: признак «ancestor of stated here» установлен или is ancestor of from is parent of links count больше 0. |
| **DR-132 Is Ancestor of Reach Count** | Is ancestor of links: «is ancestor of reach count» — это число записей «vw is ancestor of links closure where holds directly», связанных с is ancestor of links. |
| **DR-133 Transitive is on** | Is ancestor of links: «transitive is on» истинно, когда связанный «reasoning» является «on». |
| **DR-134 Is Ancestor of Holds** | Is ancestor of links считается «ancestor of holds», если выполняется хотя бы одно из следующего: признак «holds directly» установлен или выполняется всё следующее: признак «transitive is on» установлен и is ancestor of reach count больше 0. |
| **DR-135 Is Ancestor of is Concluded** | Is ancestor of links считается «ancestor of is concluded», если выполняется всё следующее: признак «ancestor of holds» установлен и признак «stated» не установлен. |
| **DR-136 Subject Label** | Is ancestor of links: «subject label» — это «name» связанного «subject». |
| **DR-137 Object Label** | Is ancestor of links: «object label» — это «name» связанного «object». |
| **DR-138 Is Ancestor of is Stated and in** | Is ancestor of links считается «ancestor of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «ancestor of is in» установлен. |
| **DR-139 Conclusion Count** | Поле «conclusion count» (Is ancestor of links) определяется по следующему приоритету:<br>1. 1, если признак «ancestor of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-140 Stated Count** | Поле «stated count» (Is ancestor of links) определяется по следующему приоритету:<br>1. 1, если признак «ancestor of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-141 Name** | Is classmate of links: «name» вычисляется как subject label, затем « is classmate of », затем object label. |
| **DR-142 Is Classmate of is in** | Is classmate of links: «is classmate of is in» истинно, когда связанный «reasoning» является «classmate of is in». |
| **DR-143 Is Classmate of Stated Here** | Is classmate of links считается «classmate of stated here», если выполняется всё следующее: признак «stated» установлен и признак «classmate of is in» установлен. |
| **DR-144 Symmetric is on** | Is classmate of links: «symmetric is on» истинно, когда связанный «reasoning» является «on». |
| **DR-145 Is Classmate of Holds Reversed** | Is classmate of links считается «classmate of holds reversed», если выполняется всё следующее: признак «stated» установлен; признак «classmate of is in» установлен; признак «symmetric is on» установлен; и subject не равно object. |
| **DR-146 Pair Key** | Is classmate of links: «pair key» вычисляется как subject, затем «|», затем object. |
| **DR-147 Reverse Pair Key** | Is classmate of links: «reverse pair key» вычисляется как object, затем «|», затем subject. |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | Is classmate of links: «is classmate of from is classmate of links reversed count» — это число записей «is classmate of links» (is classmate of links), которые являются «classmate of holds reversed». |
| **DR-149 Is Classmate of Holds** | Is classmate of links считается «classmate of holds», если выполняется хотя бы одно из следующего: признак «classmate of stated here» установлен или is classmate of from is classmate of links reversed count больше 0. |
| **DR-150 Is Classmate of is Concluded** | Is classmate of links считается «classmate of is concluded», если выполняется всё следующее: признак «classmate of holds» установлен и признак «stated» не установлен. |
| **DR-151 Subject Label** | Is classmate of links: «subject label» — это «name» связанного «subject». |
| **DR-152 Object Label** | Is classmate of links: «object label» — это «name» связанного «object». |
| **DR-153 Is Classmate of is Stated and in** | Is classmate of links считается «classmate of is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «classmate of is in» установлен. |
| **DR-154 Conclusion Count** | Поле «conclusion count» (Is classmate of links) определяется по следующему приоритету:<br>1. 1, если признак «classmate of is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-155 Stated Count** | Поле «stated count» (Is classmate of links) определяется по следующему приоритету:<br>1. 1, если признак «classmate of is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-156 Name** | Plays at link: «name» вычисляется как subject label, затем « plays at », затем object label. |
| **DR-157 Plays At is in** | Plays at link: «plays at is in» истинно, когда связанный «reasoning» является «in». |
| **DR-158 Plays At Holds** | Plays at link считается удовлетворяющим условию «at holds», если выполняется всё следующее: признак «stated» установлен и признак «plays at is in» установлен. |
| **DR-159 Plays At is Concluded** | Plays at link считается удовлетворяющим условию «at is concluded», если выполняется всё следующее: признак «plays at holds» установлен и признак «stated» не установлен. |
| **DR-160 Subject Label** | Plays at link: «subject label» — это «name» связанного «subject». |
| **DR-161 Object Label** | Plays at link: «object label» — это «name» связанного «object». |
| **DR-162 Plays At is Stated and in** | Plays at link считается удовлетворяющим условию «at is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «plays at is in» установлен. |
| **DR-163 Conclusion Count** | Поле «conclusion count» (Plays at link) определяется по следующему приоритету:<br>1. 1, если признак «plays at is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-164 Stated Count** | Поле «stated count» (Plays at link) определяется по следующему приоритету:<br>1. 1, если признак «plays at is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-165 Name** | Teaches link: «name» вычисляется как subject label, затем « teaches », затем object label. |
| **DR-166 Teaches is in** | Teaches link: «teaches is in» истинно, когда связанный «reasoning» является «in». |
| **DR-167 Teaches Holds** | Teaches link считается удовлетворяющим условию «holds», если выполняется всё следующее: признак «stated» установлен и признак «teaches is in» установлен. |
| **DR-168 Teaches is Concluded** | Teaches link считается удовлетворяющим условию «is concluded», если выполняется всё следующее: признак «teaches holds» установлен и признак «stated» не установлен. |
| **DR-169 Subject Label** | Teaches link: «subject label» — это «name» связанного «subject». |
| **DR-170 Object Label** | Teaches link: «object label» — это «name» связанного «object». |
| **DR-171 Teaches is Stated and in** | Teaches link считается удовлетворяющим условию «is stated and in», если выполняется всё следующее: признак «stated» установлен и признак «teaches is in» установлен. |
| **DR-172 Conclusion Count** | Поле «conclusion count» (Teaches link) определяется по следующему приоритету:<br>1. 1, если признак «teaches is concluded» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-173 Stated Count** | Поле «stated count» (Teaches link) определяется по следующему приоритету:<br>1. 1, если признак «teaches is stated and in» установлен;<br>2. во всех остальных случаях — 0. |
| **DR-174 Attends Links Conclusion Count** | Reasoning: «attends links conclusion count» — это сумма «conclusion count» по записям «attends links», связанным с reasoning. |
| **DR-175 Attends Links Stated Count** | Reasoning: «attends links stated count» — это сумма «stated count» по записям «attends links», связанным с reasoning. |
| **DR-176 Individuals Conclusion Count** | Reasoning: «individuals conclusion count» — это сумма «conclusion count» по записям «individuals», связанным с reasoning. |
| **DR-177 Individuals Stated Count** | Reasoning: «individuals stated count» — это сумма «stated count» по записям «individuals», связанным с reasoning. |
| **DR-178 Is Ancestor of Links Conclusion Count** | Reasoning: «is ancestor of links conclusion count» — это сумма «conclusion count» по записям «is ancestor of links», связанным с reasoning. |
| **DR-179 Is Ancestor of Links Stated Count** | Reasoning: «is ancestor of links stated count» — это сумма «stated count» по записям «is ancestor of links», связанным с reasoning. |
| **DR-180 Is Classmate of Links Conclusion Count** | Reasoning: «is classmate of links conclusion count» — это сумма «conclusion count» по записям «is classmate of links», связанным с reasoning. |
| **DR-181 Is Classmate of Links Stated Count** | Reasoning: «is classmate of links stated count» — это сумма «stated count» по записям «is classmate of links», связанным с reasoning. |
| **DR-182 Is Friend of Links Conclusion Count** | Reasoning: «is friend of links conclusion count» — это сумма «conclusion count» по записям «is friend of links», связанным с reasoning. |
| **DR-183 Is Friend of Links Stated Count** | Reasoning: «is friend of links stated count» — это сумма «stated count» по записям «is friend of links», связанным с reasoning. |
| **DR-184 Is Grandparent of Links Conclusion Count** | Reasoning: «is grandparent of links conclusion count» — это сумма «conclusion count» по записям «is grandparent of links», связанным с reasoning. |
| **DR-185 Is Grandparent of Links Stated Count** | Reasoning: «is grandparent of links stated count» — это сумма «stated count» по записям «is grandparent of links», связанным с reasoning. |
| **DR-186 Is Parent of Links Conclusion Count** | Reasoning: «is parent of links conclusion count» — это сумма «conclusion count» по записям «is parent of links», связанным с reasoning. |
| **DR-187 Is Parent of Links Contradiction Count** | Reasoning: «is parent of links contradiction count» — это сумма «contradiction count» по записям «is parent of links», связанным с reasoning. |
| **DR-188 Is Parent of Links Stated Count** | Reasoning: «is parent of links stated count» — это сумма «stated count» по записям «is parent of links», связанным с reasoning. |
| **DR-189 Is Sibling of Links Conclusion Count** | Reasoning: «is sibling of links conclusion count» — это сумма «conclusion count» по записям «is sibling of links», связанным с reasoning. |
| **DR-190 Is Sibling of Links Stated Count** | Reasoning: «is sibling of links stated count» — это сумма «stated count» по записям «is sibling of links», связанным с reasoning. |
| **DR-191 Is Spouse of Links Conclusion Count** | Reasoning: «is spouse of links conclusion count» — это сумма «conclusion count» по записям «is spouse of links», связанным с reasoning. |
| **DR-192 Is Spouse of Links Stated Count** | Reasoning: «is spouse of links stated count» — это сумма «stated count» по записям «is spouse of links», связанным с reasoning. |
| **DR-193 Plays At Links Conclusion Count** | Reasoning: «plays at links conclusion count» — это сумма «conclusion count» по записям «plays at links», связанным с reasoning. |
| **DR-194 Plays At Links Stated Count** | Reasoning: «plays at links stated count» — это сумма «stated count» по записям «plays at links», связанным с reasoning. |
| **DR-195 Teaches Links Conclusion Count** | Reasoning: «teaches links conclusion count» — это сумма «conclusion count» по записям «teaches links», связанным с reasoning. |
| **DR-196 Teaches Links Stated Count** | Reasoning: «teaches links stated count» — это сумма «stated count» по записям «teaches links», связанным с reasoning. |
| **DR-197 Count of Stated Facts** | Reasoning: «count of stated facts» вычисляется как attends links stated count плюс individuals stated count плюс is ancestor of links stated count плюс is classmate of links stated count плюс is friend of links stated count плюс is grandparent of links stated count плюс is parent of links stated count плюс is sibling of links stated count плюс is spouse of links stated count плюс plays at links stated count плюс teaches links stated count. |
| **DR-198 Count of Conclusions** | Reasoning: «count of conclusions» вычисляется как attends links conclusion count плюс individuals conclusion count плюс is ancestor of links conclusion count плюс is classmate of links conclusion count плюс is friend of links conclusion count плюс is grandparent of links conclusion count плюс is parent of links conclusion count плюс is sibling of links conclusion count плюс is spouse of links conclusion count плюс plays at links conclusion count плюс teaches links conclusion count. |
| **DR-199 Count of Contradictions** | Reasoning: «count of contradictions» совпадает с is parent of links contradiction count. |
| **DR-200 Count of Violations** | Reasoning: «count of violations» вычисляется как 0. |
| **DR-201 Is Consistent** | Reasoning считается «consistent», если выполняется всё следующее: count of contradictions равно 0 и count of violations равно 0. |
| **DR-202 Name** | Is grandparent of paths: «name» вычисляется как path start label, затем « is grandparent of », затем path end label, затем « through », затем middle label. |
| **DR-203 Path Start** | Is grandparent of paths: «path start» — это «subject» связанного «upper». |
| **DR-204 Middle** | Is grandparent of paths: «middle» — это «object» связанного «upper». |
| **DR-205 Lower Start** | Is grandparent of paths: «lower start» — это «subject» связанного «lower». |
| **DR-206 Path End** | Is grandparent of paths: «path end» — это «object» связанного «lower». |
| **DR-207 Upper Holds** | Is grandparent of paths: «upper holds» истинно, когда связанный «upper» является «parent of holds». |
| **DR-208 Lower Holds** | Is grandparent of paths: «lower holds» истинно, когда связанный «lower» является «parent of holds». |
| **DR-209 Meets** | Is grandparent of paths считается удовлетворяющим условию «», если выполняется всё следующее: middle равно lower start и path start не равно path end. |
| **DR-210 Chain is on** | Is grandparent of paths: «chain is on» истинно, когда связанный «reasoning» является «on». |
| **DR-211 Holds** | Is grandparent of paths считается удовлетворяющим условию «», если выполняется всё следующее: признак «meets» установлен; признак «chain is on» установлен; признак «upper holds» установлен; и признак «lower holds» установлен. |
| **DR-212 Is Grandparent of is in** | Is grandparent of paths: «is grandparent of is in» истинно, когда связанный «reasoning» является «grandparent of is in». |
| **DR-213 Is Grandparent of Holds** | Is grandparent of paths считается «grandparent of holds», если выполняется всё следующее: признак «holds» установлен и признак «grandparent of is in» установлен. |
| **DR-214 Pair Key** | Is grandparent of paths: «pair key» вычисляется как path start, затем «|», затем path end. |
| **DR-215 Reverse Pair Key** | Is grandparent of paths: «reverse pair key» вычисляется как path end, затем «|», затем path start. |
| **DR-216 Path Start Label** | Is grandparent of paths: «path start label» — это «subject label» связанного «upper». |
| **DR-217 Middle Label** | Is grandparent of paths: «middle label» — это «object label» связанного «upper». |
| **DR-218 Path End Label** | Is grandparent of paths: «path end label» — это «object label» связанного «lower». |

## 5 Прослеживаемость к схеме

_Колонка выражения — определение правила в нотации Документация:
та же логика, что хранит книга правил, записанная для бизнес-читателя._

| Элемент схемы | Вид | Выражение |
|----------------|------|------------|
| **Individuals.Name** | формула | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | формула | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | свёртка | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | подстановка | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | формула | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | формула | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | свёртка | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | формула | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | формула | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | подстановка | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | свёртка | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | формула | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | свёртка | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | формула | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | подстановка | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | формула | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | формула | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | свёртка | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | формула | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | свёртка | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | формула | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | формула | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | формула | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | формула | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | формула | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | формула | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | формула | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | формула | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | формула | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | формула | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | формула | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | формула | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | формула | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | подстановка | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | подстановка | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | подстановка | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | формула | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | формула | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | подстановка | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | подстановка | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | формула | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | формула | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | формула | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | формула | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | формула | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | свёртка | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | подстановка | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | формула | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | формула | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | формула | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | формула | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | формула | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | формула | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | формула | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | подстановка | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | формула | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | подстановка | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | подстановка | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | формула | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | формула | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | формула | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | формула | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | формула | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | подстановка | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | формула | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | подстановка | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | формула | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | формула | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | формула | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | свёртка | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | формула | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | формула | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | формула | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | формула | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | формула | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | формула | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | подстановка | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | формула | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | подстановка | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | формула | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | формула | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | формула | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | свёртка | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | формула | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | формула | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | формула | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | формула | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | формула | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | формула | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | подстановка | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | формула | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | формула | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | формула | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | свёртка | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | формула | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | формула | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | формула | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | формула | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | формула | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | формула | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | подстановка | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | формула | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | подстановка | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | формула | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | формула | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | формула | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | свёртка | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | формула | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | формула | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | формула | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | формула | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | формула | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | формула | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | подстановка | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | формула | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | формула | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | формула | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | свёртка | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | формула | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | свёртка | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | подстановка | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | формула | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | формула | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | формула | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | формула | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | формула | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | формула | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | подстановка | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | формула | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | подстановка | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | формула | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | формула | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | формула | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | свёртка | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | формула | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | формула | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | формула | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | формула | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | формула | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | формула | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | подстановка | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | формула | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | формула | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | формула | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | формула | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | формула | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | формула | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | подстановка | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | формула | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | формула | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | подстановка | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | подстановка | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | формула | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | формула | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | формула | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | свёртка | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | свёртка | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | свёртка | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | свёртка | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | свёртка | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | свёртка | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | свёртка | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | свёртка | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | свёртка | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | свёртка | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | свёртка | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | свёртка | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | свёртка | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | свёртка | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | свёртка | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | свёртка | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | свёртка | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | свёртка | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | свёртка | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | свёртка | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | свёртка | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | свёртка | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | свёртка | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | формула | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | формула | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | формула | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | формула | `0` |
| **Reasoning.IsConsistent** | формула | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | формула | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | подстановка | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | подстановка | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | подстановка | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | подстановка | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | подстановка | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | подстановка | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | формула | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | подстановка | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | формула | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | подстановка | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | формула | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | формула | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | формула | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | подстановка | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | подстановка | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | подстановка | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — декларативная нотация бизнес-правил, созданная **Рональдом Г. Россом** по соглашениям **SBVR**, — скоро появится. А пока эта страница показывает обычную документацию. [www.RonRoss.info](https://www.RonRoss.info)
