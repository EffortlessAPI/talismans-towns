# 📘 Effortless Towns, with a rulebook underneath — Dokumentation

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Deklarative Geschäftsregeln, aus dem Regelbuch gerendert. Jede Aussage
> unten drückt eine Wahrheit der Geschäftsdomäne aus — sie ist weder eine
> Prozedur noch ein Imperativ. Die Formeln des Regelbuchs sind die einzige
> Quelle der Wahrheit; dieses Dokument ist ihre klarsprachliche Lesart.

## 1 Geschäftsvokabular

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Nach Priorität bestimmt: der Individual ID, wenn der Label leer ist; andernfalls der Label. | _The individual's label, or its id when it has none._ |
| Label | Ein definiertes Attribut. | _Its rdfs:label._ |
| Is Stated Bandstand | Wahr, wenn eine leere Zeichenkette. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Wahr, wenn eine leere Zeichenkette. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Wahr, wenn eine leere Zeichenkette. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Wahr, wenn eine leere Zeichenkette. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Wahr, wenn eine leere Zeichenkette. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Wahr, wenn eine leere Zeichenkette. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Ein definiertes Attribut. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Ein definiertes Attribut. | _hasAddress._ |
| Has Favorite Color | Ein definiertes Attribut. | _hasFavoriteColor._ |
| Has Grade Level | Ein definiertes Attribut. | _hasGradeLevel._ |
| Has Role | Ein definiertes Attribut. | _hasRole._ |
| Is Juggler | Wahr, wenn eine leere Zeichenkette. | _isJuggler._ |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | Wahr, wenn das Kennzeichen „Is Stated Bandstand“ gesetzt ist. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Die Anzahl der Attends Links des Individual, die Holds erfüllen. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Wahr, wenn der zugehörige Reasoning des Individual ist on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Wahr, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und der Attends As Object Count größer ist als 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated School“ gesetzt ist oder das Kennzeichen „Is School by Domain“ gesetzt ist. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Die Anzahl der Attends Links des Individual, die Holds erfüllen. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Wahr, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und mindestens eines des Folgenden gilt: der Attends As Subject Count größer ist als 0; der Has Grade Level einen Wert hat; oder die Has Role einen Wert hat. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Student“ gesetzt ist oder das Kennzeichen „Is Student by Domain“ gesetzt ist. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Aus dem zugehörigen Reasoning übernommen. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Die Anzahl der Attends Links des Individual, die Holds erfüllen und Subject is Student sind. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und der Big School Count mindestens die Big School Min Size ist. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Die Anzahl der Attends Links des Individual, die Holds erfüllen und Object is Big School sind. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | Wahr, wenn der Big School Student Count größer ist als 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Wahr, wenn der zugehörige Reasoning des Individual ist on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Wahr, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is School“ gesetzt ist. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Building“ gesetzt ist oder das Kennzeichen „Is Building by Subclass“ gesetzt ist. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | Die Anzahl der Attends Links des Individual, die Holds erfüllen. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Building“ gesetzt ist und der Empty Building Count 0 ist. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | Die Anzahl der Is Sibling of Links des Individual, die sibling of holds sind. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | Wahr, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und mindestens eines des Folgenden gilt: der Is Sibling of As Subject Count größer ist als 0; der Has Address einen Wert hat; der Has Favorite Color einen Wert hat; oder der Is Juggler, gefolgt von eine leere Zeichenkette einen Wert hat. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Wahr, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is Student“ gesetzt ist. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Person“ gesetzt ist; das Kennzeichen „Is Person by Domain“ gesetzt ist; oder das Kennzeichen „Is Person by Subclass“ gesetzt ist. | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | Wahr, wenn das Kennzeichen „Is Stated Teacher“ gesetzt ist. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Bandstand“ gesetzt ist und das Kennzeichen „Is Stated Bandstand“ nicht gesetzt ist. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Building“ gesetzt ist und das Kennzeichen „Is Stated Building“ nicht gesetzt ist. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Person“ gesetzt ist und das Kennzeichen „Is Stated Person“ nicht gesetzt ist. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und das Kennzeichen „Is Stated School“ nicht gesetzt ist. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Student“ gesetzt ist und das Kennzeichen „Is Stated Student“ nicht gesetzt ist. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Teacher“ gesetzt ist und das Kennzeichen „Is Stated Teacher“ nicht gesetzt ist. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | Berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Bandstand Concluded“ gesetzt ist; das Kennzeichen „Is Big School“ gesetzt ist; das Kennzeichen „Is Big School Student“ gesetzt ist; das Kennzeichen „Is Building Concluded“ gesetzt ist; das Kennzeichen „Is Empty Building“ gesetzt ist; das Kennzeichen „Is Person Concluded“ gesetzt ist; das Kennzeichen „Is School Concluded“ gesetzt ist; das Kennzeichen „Is Student Concluded“ gesetzt ist; und das Kennzeichen „Is Teacher Concluded“ gesetzt ist. | _How many conclusions are counted on this row._ |
| Stated Count | Berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Stated Bandstand“ gesetzt ist; das Kennzeichen „Is Stated Building“ gesetzt ist; das Kennzeichen „Is Stated Person“ gesetzt ist; das Kennzeichen „Is Stated School“ gesetzt ist; das Kennzeichen „Is Stated Student“ gesetzt ist; das Kennzeichen „Is Stated Teacher“ gesetzt ist; der Has Address einen Wert hat; der Has Favorite Color einen Wert hat; der Has Grade Level einen Wert hat; die Has Role einen Wert hat; und der Is Juggler, gefolgt von eine leere Zeichenkette einen Wert hat. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is parent of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | — |
| Is Stated As Inverse | Wahr, wenn eine leere Zeichenkette. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Wahr, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; und der Subject nicht der Object ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist und das Kennzeichen „Is Child of is in“ gesetzt ist. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Wahr, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Parent of is in“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Wahr, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Ancestor of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist; das Kennzeichen „Is Ancestor of is in“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | Berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Child of Holds Reversed“ gesetzt ist und das Kennzeichen „Is Stated As Inverse“ nicht gesetzt ist. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Parent of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Die Anzahl der Is Spouse of Links des Is Parent of Links, die spouse of holds sind. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Wahr, wenn alles Folgende gilt: das Kennzeichen „Disjoint is on“ gesetzt ist; das Kennzeichen „Is Parent of Holds“ gesetzt ist; und der Is Parent of Meets is Spouse of Count größer ist als 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | Der Name des zugehörigen Subject des Is Parent of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Parent of Links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist und das Kennzeichen „Is Child of is in“ gesetzt ist. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Parent of is in“ gesetzt ist. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Child of is Concluded Reversed“ gesetzt ist und das Kennzeichen „Is Parent of is Concluded“ gesetzt ist. | _How many conclusions are counted on this row._ |
| Contradiction Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Parent of Clashes is Spouse of“ gesetzt ist; andernfalls 0. | _How many contradictions this row shows._ |
| Stated Count | Berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Child of is Stated and in“ gesetzt ist und das Kennzeichen „Is Parent of is Stated and in“ gesetzt ist. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ attends “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Wahr, wenn der zugehörige Reasoning des Attends Link ist in. | _Whether attends is part of the ontology._ |
| Attends Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Attends is in“ gesetzt ist. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Wahr, wenn der zugehörige Subject des Attends Link ist ein Student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Wahr, wenn der zugehörige Object des Attends Link ist ein Big School. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Attends Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Attends Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Attends Link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Attends is in“ gesetzt ist. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Attends is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Attends is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is friend of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Wahr, wenn der zugehörige Reasoning des Is Friend of Links ist ein Friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Friend of is in“ gesetzt ist. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Is Friend of Links ist on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Friend of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | Die Anzahl der Is Friend of Links des Is Friend of Links, die friend of holds reversed sind. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Friend of Stated Here“ gesetzt ist oder der Is Friend of From is Friend of Links Reversed Count größer ist als 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Friend of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Friend of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Friend of Links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Friend of is in“ gesetzt ist. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Friend of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Friend of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is spouse of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Wahr, wenn der zugehörige Reasoning des Is Spouse of Links ist ein Spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Spouse of is in“ gesetzt ist. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Is Spouse of Links ist on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Spouse of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | Die Anzahl der Is Spouse of Links des Is Spouse of Links, die spouse of holds reversed sind. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Spouse of Stated Here“ gesetzt ist oder der Is Spouse of From is Spouse of Links Reversed Count größer ist als 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Spouse of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Spouse of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Spouse of Links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Spouse of is in“ gesetzt ist. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Spouse of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Spouse of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is grandparent of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Wahr, wenn der zugehörige Reasoning des Is Grandparent of Links ist ein Grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | Berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | Die Anzahl der Is Grandparent of Paths des Is Grandparent of Links, die grandparent of holds sind. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Grandparent of Stated Here“ gesetzt ist oder der Is Grandparent of From is Grandparent of Paths Count größer ist als 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Grandparent of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Grandparent of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Grandparent of Links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Grandparent of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Grandparent of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is sibling of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Wahr, wenn der zugehörige Reasoning des Is Sibling of Links ist ein Sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Sibling of is in“ gesetzt ist. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Is Sibling of Links ist on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Sibling of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | Die Anzahl der Is Sibling of Links des Is Sibling of Links, die sibling of holds reversed sind. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Sibling of Stated Here“ gesetzt ist oder der Is Sibling of From is Sibling of Links Reversed Count größer ist als 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Sibling of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Sibling of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Sibling of Links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Sibling of is in“ gesetzt ist. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Sibling of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Sibling of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is ancestor of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Wahr, wenn der zugehörige Reasoning des Is Ancestor of Links ist ein Ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Ancestor of is in“ gesetzt ist. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | Berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | Die Anzahl der Is Parent of Links des Is Ancestor of Links, die ancestor of holds sind. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Ancestor of Stated Here“ gesetzt ist oder der Is Ancestor of From is Parent of Links Count größer ist als 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Ein definiertes Attribut. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Die Anzahl der mit dem Is Ancestor of Links verbundenen vw is ancestor of links closure where holds directly. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Wahr, wenn der zugehörige Reasoning des Is Ancestor of Links ist on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Holds Directly“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist und der Is Ancestor of Reach Count größer ist als 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Ancestor of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Ancestor of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Ancestor of Links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Ancestor of is in“ gesetzt ist. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Ancestor of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Ancestor of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ is classmate of “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Wahr, wenn der zugehörige Reasoning des Is Classmate of Links ist ein Classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Classmate of is in“ gesetzt ist. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Wahr, wenn der zugehörige Reasoning des Is Classmate of Links ist on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Classmate of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | Die Anzahl der Is Classmate of Links des Is Classmate of Links, die classmate of holds reversed sind. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Wahr, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Classmate of Stated Here“ gesetzt ist oder der Is Classmate of From is Classmate of Links Reversed Count größer ist als 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Classmate of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Is Classmate of Links. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Is Classmate of Links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Classmate of is in“ gesetzt ist. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Classmate of is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Is Classmate of is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ plays at “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Wahr, wenn der zugehörige Reasoning des Plays At Link ist in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Plays At is in“ gesetzt ist. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Plays At Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Plays At Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Plays At Link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Plays At is in“ gesetzt ist. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Plays At is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Plays At is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Berechnet als der Subject Label, gefolgt von „ teaches “, gefolgt von der Object Label. | _The row in words._ |
| Subject | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Is Stated | Wahr, wenn eine leere Zeichenkette. | — |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Wahr, wenn der zugehörige Reasoning des Teaches Link ist in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches is in“ gesetzt ist. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Wahr, wenn alles Folgende gilt: das Kennzeichen „Teaches Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Der Name des zugehörigen Subject des Teaches Link. | _The name of the individual the row begins at._ |
| Object Label | Der Name des zugehörigen Object des Teaches Link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Wahr, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches is in“ gesetzt ist. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Teaches is Concluded“ gesetzt ist; andernfalls 0. | _How many conclusions are counted on this row._ |
| Stated Count | Nach Priorität bestimmt: 1, wenn das Kennzeichen „Teaches is Stated and in“ gesetzt ist; andernfalls 0. | _How many facts this row states._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Table** | Eine ERB Table wird durch Table Name identifiziert. | — |
| Table Name | Ein definiertes Attribut. | — |
| Ontology Role | Ein definiertes Attribut. | — |
| Ontology Label | Ein definiertes Attribut. | — |
| Rdfs Label | Ein definiertes Attribut. | — |
| Subject Field | Ein definiertes Attribut. | — |
| Object Field | Ein definiertes Attribut. | — |
| Value Field | Ein definiertes Attribut. | — |
| Stated Field | Ein definiertes Attribut. | — |
| Inverse Label | Ein definiertes Attribut. | — |
| Inverse Rdfs Label | Ein definiertes Attribut. | — |
| Inverse Stated Field | Ein definiertes Attribut. | — |
| Is Symmetric | Wahr, wenn eine leere Zeichenkette. | — |
| Is Transitive | Wahr, wenn eine leere Zeichenkette. | — |
| Is Functional | Wahr, wenn eine leere Zeichenkette. | — |
| Is Irreflexive | Wahr, wenn eine leere Zeichenkette. | — |
| Is Asymmetric | Wahr, wenn eine leere Zeichenkette. | — |
| Sub Property of | Ein definiertes Attribut. | — |
| Disjoint With | Ein definiertes Attribut. | — |
| Chain of | Ein definiertes Attribut. | — |
| Domain Class | Ein definiertes Attribut. | — |
| Range Class | Ein definiertes Attribut. | — |

<details open>
<summary>Beispieldaten</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Field** | Ein ERB Field wird durch ERB Table identifiziert. | — |
| ERB Table | Ein definiertes Attribut. | — |
| Field Name | Ein definiertes Attribut. | — |
| Ontology Role | Ein definiertes Attribut. | — |
| Ontology Label | Ein definiertes Attribut. | — |
| Type of | Ein definiertes Attribut. | — |
| Rdfs Label | Ein definiertes Attribut. | — |
| Disjoint Classes | Ein definiertes Attribut. | — |
| Rows are Distinct | Wahr, wenn eine leere Zeichenkette. | — |
| Is Functional | Wahr, wenn eine leere Zeichenkette. | — |
| Is Symmetric | Wahr, wenn eine leere Zeichenkette. | — |
| Is Transitive | Wahr, wenn eine leere Zeichenkette. | — |
| Is Irreflexive | Wahr, wenn eine leere Zeichenkette. | — |
| Is Asymmetric | Wahr, wenn eine leere Zeichenkette. | — |
| Sub Property of | Ein definiertes Attribut. | — |
| Disjoint With | Ein definiertes Attribut. | — |
| Domain Class | Ein definiertes Attribut. | — |
| Range Class | Ein definiertes Attribut. | — |
| Intersection of | Ein definiertes Attribut. | — |
| On Property | Ein definiertes Attribut. | — |
| On Inverse | Wahr, wenn eine leere Zeichenkette. | — |
| Has Value | Ein definiertes Attribut. | — |
| Some Values From | Ein definiertes Attribut. | — |
| Min Count | Ein definiertes Attribut. | — |
| On Class | Ein definiertes Attribut. | — |

<details open>
<summary>Beispieldaten</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Ein definiertes Attribut. | — |
| Predicate | Ein definiertes Attribut. | — |
| Object | Ein definiertes Attribut. | — |
| Object is Literal | Wahr, wenn eine leere Zeichenkette. | — |
| Datatype | Ein definiertes Attribut. | — |
| Turtle | Ein definiertes Attribut. | — |

<details open>
<summary>Beispieldaten</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Vocabulary** | Ein Vocabulary wird durch Label identifiziert. | — |
| Label | Ein definiertes Attribut. | — |
| Namespace | Ein definiertes Attribut. | — |

<details open>
<summary>Beispieldaten</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Vocabulary Link** | Ein Vocabulary Link wird durch Thing identifiziert. | — |
| Thing | Ein definiertes Attribut. | — |
| Property | Ein definiertes Attribut. | — |
| Relation | Ein definiertes Attribut. | — |
| Vocabulary | Ein definiertes Attribut. | — |
| Local Name | Ein definiertes Attribut. | — |
| Outside Label | Ein definiertes Attribut. | — |

<details open>
<summary>Beispieldaten</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Wahr, wenn eine leere Zeichenkette. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Wahr, wenn eine leere Zeichenkette. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Wahr, wenn eine leere Zeichenkette. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Wahr, wenn eine leere Zeichenkette. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Wahr, wenn eine leere Zeichenkette. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Wahr, wenn eine leere Zeichenkette. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Wahr, wenn eine leere Zeichenkette. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Wahr, wenn eine leere Zeichenkette. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Wahr, wenn eine leere Zeichenkette. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Wahr, wenn eine leere Zeichenkette. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Wahr, wenn eine leere Zeichenkette. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Wahr, wenn eine leere Zeichenkette. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Wahr, wenn eine leere Zeichenkette. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Wahr, wenn eine leere Zeichenkette. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Wahr, wenn eine leere Zeichenkette. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Wahr, wenn eine leere Zeichenkette. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Wahr, wenn eine leere Zeichenkette. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Wahr, wenn eine leere Zeichenkette. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Wahr, wenn eine leere Zeichenkette. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | Ein definiertes Attribut. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Attends Links. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Attends Links. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Individuals. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Individuals. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Ancestor of Links. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Ancestor of Links. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Classmate of Links. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Classmate of Links. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Friend of Links. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Friend of Links. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Grandparent of Links. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Grandparent of Links. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Parent of Links. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Die Gesamtsumme von Contradiction Count über die mit dem Reasoning verbundenen Is Parent of Links. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Parent of Links. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Sibling of Links. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Sibling of Links. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Spouse of Links. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Spouse of Links. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Plays At Links. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Plays At Links. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | Die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Teaches Links. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Teaches Links. | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | Berechnet als der Attends Links Stated Count plus der Individuals Stated Count plus der Is Ancestor of Links Stated Count plus der Is Classmate of Links Stated Count plus der Is Friend of Links Stated Count plus der Is Grandparent of Links Stated Count plus der Is Parent of Links Stated Count plus der Is Sibling of Links Stated Count plus der Is Spouse of Links Stated Count plus der Plays At Links Stated Count plus der Teaches Links Stated Count. | _How many facts are stated._ |
| Count of Conclusions | Berechnet als der Attends Links Conclusion Count plus der Individuals Conclusion Count plus der Is Ancestor of Links Conclusion Count plus der Is Classmate of Links Conclusion Count plus der Is Friend of Links Conclusion Count plus der Is Grandparent of Links Conclusion Count plus der Is Parent of Links Conclusion Count plus der Is Sibling of Links Conclusion Count plus der Is Spouse of Links Conclusion Count plus der Plays At Links Conclusion Count plus der Teaches Links Conclusion Count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Entspricht Is Parent of Links Contradiction Count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Berechnet als 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Wahr, wenn alles Folgende gilt: der Count of Contradictions 0 ist und der Count of Violations 0 ist. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Beispieldaten</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Berechnet als der Path Start Label, gefolgt von „ is grandparent of “, gefolgt von der Path End Label, gefolgt von „ through “, gefolgt von der Middle Label. | _The row in words._ |
| Upper | Ein definiertes Attribut. | _The row that makes isParentOf true._ |
| Lower | Ein definiertes Attribut. | _The row that makes isParentOf true._ |
| Path Start | Der Subject des zugehörigen Upper des Is Grandparent of Paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | Der Object des zugehörigen Upper des Is Grandparent of Paths. | _Where the isParentOf fact ends._ |
| Lower Start | Der Subject des zugehörigen Lower des Is Grandparent of Paths. | _Where the isParentOf fact begins._ |
| Path End | Der Object des zugehörigen Lower des Is Grandparent of Paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Wahr, wenn der zugehörige Upper des Is Grandparent of Paths ist ein Parent of Holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Wahr, wenn der zugehörige Lower des Is Grandparent of Paths ist ein Parent of Holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Ein definiertes Attribut. | _The row of Reasoning this row reads its switches from._ |
| Meets | Wahr, wenn alles Folgende gilt: die Middle der Lower Start ist und der Path Start nicht der Path End ist. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Wahr, wenn der zugehörige Reasoning des Is Grandparent of Paths ist on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Meets“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; und das Kennzeichen „Lower Holds“ gesetzt ist. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Wahr, wenn der zugehörige Reasoning des Is Grandparent of Paths ist ein Grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Wahr, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | Berechnet als der Path Start, gefolgt von „|“, gefolgt von der Path End. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berechnet als der Path End, gefolgt von „|“, gefolgt von der Path Start. | _The row's two ends the other way round._ |
| Path Start Label | Der Subject Label des zugehörigen Upper des Is Grandparent of Paths. | _The name of the individual the path begins at._ |
| Middle Label | Der Object Label des zugehörigen Upper des Is Grandparent of Paths. | _The name of the individual the path passes through._ |
| Path End Label | Der Object Label des zugehörigen Lower des Is Grandparent of Paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Beispieldaten</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ kennzeichnet eine berechnete Spalte._

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Ein definiertes Attribut. | _link (a property's fact) or class (a membership)._ |
| Term | Ein definiertes Attribut. | _The property or the class._ |
| Words | Ein definiertes Attribut. | _The term in words: its label where the ontology gives one._ |
| Table Name | Ein definiertes Attribut. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Ein definiertes Attribut. | _The field holding who the fact is said of._ |
| Object Field | Ein definiertes Attribut. | _The field holding what it links to; none for a class._ |
| Holds Field | Ein definiertes Attribut. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Ein definiertes Attribut. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Ein definiertes Attribut. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Ein definiertes Attribut. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Beispieldaten</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Ein definiertes Attribut. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Ein definiertes Attribut. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Ein definiertes Attribut. | _The table whose rows can fail it._ |
| Subject Field | Ein definiertes Attribut. | _The field holding the first individual._ |
| Object Field | Ein definiertes Attribut. | _The field holding the second; none for classes._ |
| Flag Field | Ein definiertes Attribut. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Beispieldaten</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Ein definiertes Attribut. | _What it says._ |
| Why | Ein definiertes Attribut. | _Why no formula reads it._ |

| Begriff | Beschreibung | Erläuternder Kommentar |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Ein definiertes Attribut. | _The class in words._ |
| Intersection of | Ein definiertes Attribut. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Ein definiertes Attribut. | _The property the definition asks about._ |
| On Inverse | Wahr, wenn eine leere Zeichenkette. | _TRUE when the property is read backwards._ |
| Has Value | Ein definiertes Attribut. | _The value, or the individual, the property must have._ |
| Some Values From | Ein definiertes Attribut. | _The class at least one of the property's values must be of._ |
| Min Count | Ein definiertes Attribut. | _The least number of the property's values._ |
| Min Count From | Ein definiertes Attribut. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Ein definiertes Attribut. | _The class the counted values must be of._ |
| Max Count | Ein definiertes Attribut. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Wahr, wenn eine leere Zeichenkette. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>Beispieldaten</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 Faktentypen

- ein **Is Parent of Links** kann auf ein **Individual** verweisen
- ein **Attends Link** kann auf ein **Individual** verweisen
- ein **Is Friend of Links** kann auf ein **Individual** verweisen
- ein **Is Spouse of Links** kann auf ein **Individual** verweisen
- ein **Is Grandparent of Links** kann auf ein **Individual** verweisen
- ein **Is Sibling of Links** kann auf ein **Individual** verweisen
- ein **Is Ancestor of Links** kann auf ein **Individual** verweisen
- ein **Is Classmate of Links** kann auf ein **Individual** verweisen
- ein **Plays At Link** kann auf ein **Individual** verweisen
- ein **Teaches Link** kann auf ein **Individual** verweisen
- ein **Is Grandparent of Paths** kann auf ein **Is Parent of Links** verweisen

## 2b Erreichbarkeitsregeln

_Eine Erreichbarkeitsregel ist eine transitive Hülle: Beziehungen, die nicht nur
direkt, sondern über jede Kette derselben Beziehung gelten. Die direkt behaupteten
Kanten sind die einzige Quelle der Wahrheit; die abgeleiteten Kanten sind ihre notwendigen Folgen._

- **Is Ancestor of Closure** — ein Is Ancestor of Links ist von einem anderen über die Beziehung **is ancestor of** erreichbar
  wenn das zweite vom ersten über eine oder mehrere **is ancestor of**-Kanten erreicht werden kann
  (von seinem Subject zu seinem Object), sei es direkt behauptet oder transitiv erreicht.
  - Eine Kante ist **behauptet**, wenn sie direkt in Is Ancestor of Links existiert; sie ist **abgeleitet**,
    wenn keine direkte Kante sie ausspricht, sie aber aus einer Kette behaupteter Kanten folgt.
  - Die **Sprungdistanz** eines erreichbaren Paars ist die Länge der kürzesten solchen Kette
    (1 für eine direkt behauptete Kante).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Operative Regeln

_Noch keine operativen Regeln. Pflichtfelder und Fremdschlüssel implizieren automatisch
strukturelle `muss`-Regeln; um semantische Verpflichtungen (`muss` / `darf nicht` / `sollte`)
zu erklären, fügen Sie eine **Constraints**-Tabelle hinzu, deren Zeilen auf boolesche
berechnete Felder zeigen. Details im README des Werkzeugs._

## 4 Definitorische Regeln

_Alle Aussagen drücken Wahrheiten der Geschäftsdomäne aus; sie sind weder Prozeduren
noch Imperative. Statt „genau dann, wenn“ wird „nur dann, wenn“ verwendet, damit eine
einseitige Notwendigkeit nicht mit einer Äquivalenz verwechselt wird. Ein
**⚠︎ mechanisch**-Hinweis markiert eine Regel, deren deterministische Formulierung treu,
aber hölzern ist — ein Signal für eine optionale Umformulierung, kein Fehler._

| ID | Deklarative Regel |
|----|------------------|
| **DR-1 Name** | Das Feld „Name“ des Individual wird nach folgender Priorität bestimmt:<br>1. der Individual ID, wenn der Label leer ist;<br>2. andernfalls der Label. |
| **DR-2 Is Bandstand** | Ein Individual gilt als ein Bandstand nur dann, wenn der Individual gilt als ein Stated Bandstand. |
| **DR-3 Attends As Object Count** | Ein Individual: Attends As Object Count ist die Anzahl der Attends Links des Individual, die Holds erfüllen. |
| **DR-4 Domain Range is on** | Ein Individual: Domain Range is on ist wahr, wenn der zugehörige Reasoning des Individual ist on. |
| **DR-5 Is School by Domain** | Ein Individual gilt als ein School by Domain, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und der Attends As Object Count größer ist als 0. |
| **DR-6 Is School** | Ein Individual gilt als ein School, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated School“ gesetzt ist oder das Kennzeichen „Is School by Domain“ gesetzt ist. |
| **DR-7 Attends As Subject Count** | Ein Individual: Attends As Subject Count ist die Anzahl der Attends Links des Individual, die Holds erfüllen. |
| **DR-8 Is Student by Domain** | Ein Individual gilt als ein Student by Domain, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und mindestens eines des Folgenden gilt: der Attends As Subject Count größer ist als 0; der Has Grade Level einen Wert hat; oder die Has Role einen Wert hat. |
| **DR-9 Is Student** | Ein Individual gilt als ein Student, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Student“ gesetzt ist oder das Kennzeichen „Is Student by Domain“ gesetzt ist. |
| **DR-10 Big School Min Size** | Ein Individual: Big School Min Size — aus dem zugehörigen Reasoning übernommen. |
| **DR-11 Big School Count** | Ein Individual: Big School Count ist die Anzahl der Attends Links des Individual, die Holds erfüllen und Subject is Student sind. |
| **DR-12 Is Big School** | Ein Individual gilt als ein Big School, wenn alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und der Big School Count mindestens die Big School Min Size ist. |
| **DR-13 Big School Student Count** | Ein Individual: Big School Student Count ist die Anzahl der Attends Links des Individual, die Holds erfüllen und Object is Big School sind. |
| **DR-14 Is Big School Student** | Ein Individual gilt als ein Big School Student, wenn der Big School Student Count größer ist als 0. |
| **DR-15 Subclass is on** | Ein Individual: Subclass is on ist wahr, wenn der zugehörige Reasoning des Individual ist on. |
| **DR-16 Is Building by Subclass** | Ein Individual gilt als ein Building by Subclass, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is School“ gesetzt ist. |
| **DR-17 Is Building** | Ein Individual gilt als building, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Building“ gesetzt ist oder das Kennzeichen „Is Building by Subclass“ gesetzt ist. |
| **DR-18 Empty Building Count** | Ein Individual: Empty Building Count ist die Anzahl der Attends Links des Individual, die Holds erfüllen. |
| **DR-19 Is Empty Building** | Ein Individual gilt als empty building, wenn alles Folgende gilt: das Kennzeichen „Is Building“ gesetzt ist und der Empty Building Count 0 ist. |
| **DR-20 Is Sibling of As Subject Count** | Ein Individual: Is Sibling of As Subject Count ist die Anzahl der Is Sibling of Links des Individual, die sibling of holds sind. |
| **DR-21 Is Person by Domain** | Ein Individual gilt als ein Person by Domain, wenn alles Folgende gilt: das Kennzeichen „Domain Range is on“ gesetzt ist und mindestens eines des Folgenden gilt: der Is Sibling of As Subject Count größer ist als 0; der Has Address einen Wert hat; der Has Favorite Color einen Wert hat; oder der Is Juggler, gefolgt von eine leere Zeichenkette einen Wert hat. |
| **DR-22 Is Person by Subclass** | Ein Individual gilt als ein Person by Subclass, wenn alles Folgende gilt: das Kennzeichen „Subclass is on“ gesetzt ist und das Kennzeichen „Is Student“ gesetzt ist. |
| **DR-23 Is Person** | Ein Individual gilt als ein Person, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Stated Person“ gesetzt ist; das Kennzeichen „Is Person by Domain“ gesetzt ist; oder das Kennzeichen „Is Person by Subclass“ gesetzt ist. |
| **DR-24 Is Teacher** | Ein Individual gilt als ein Teacher nur dann, wenn der Individual gilt als ein Stated Teacher. |
| **DR-25 Is Bandstand Concluded** | Ein Individual gilt als bandstand concluded, wenn alles Folgende gilt: das Kennzeichen „Is Bandstand“ gesetzt ist und das Kennzeichen „Is Stated Bandstand“ nicht gesetzt ist. |
| **DR-26 Is Building Concluded** | Ein Individual gilt als building concluded, wenn alles Folgende gilt: das Kennzeichen „Is Building“ gesetzt ist und das Kennzeichen „Is Stated Building“ nicht gesetzt ist. |
| **DR-27 Is Person Concluded** | Ein Individual gilt als person concluded, wenn alles Folgende gilt: das Kennzeichen „Is Person“ gesetzt ist und das Kennzeichen „Is Stated Person“ nicht gesetzt ist. |
| **DR-28 Is School Concluded** | Ein Individual gilt als school concluded, wenn alles Folgende gilt: das Kennzeichen „Is School“ gesetzt ist und das Kennzeichen „Is Stated School“ nicht gesetzt ist. |
| **DR-29 Is Student Concluded** | Ein Individual gilt als student concluded, wenn alles Folgende gilt: das Kennzeichen „Is Student“ gesetzt ist und das Kennzeichen „Is Stated Student“ nicht gesetzt ist. |
| **DR-30 Is Teacher Concluded** | Ein Individual gilt als teacher concluded, wenn alles Folgende gilt: das Kennzeichen „Is Teacher“ gesetzt ist und das Kennzeichen „Is Stated Teacher“ nicht gesetzt ist. |
| **DR-31 Conclusion Count** | Ein Individual: Conclusion Count wird berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Bandstand Concluded“ gesetzt ist; das Kennzeichen „Is Big School“ gesetzt ist; das Kennzeichen „Is Big School Student“ gesetzt ist; das Kennzeichen „Is Building Concluded“ gesetzt ist; das Kennzeichen „Is Empty Building“ gesetzt ist; das Kennzeichen „Is Person Concluded“ gesetzt ist; das Kennzeichen „Is School Concluded“ gesetzt ist; das Kennzeichen „Is Student Concluded“ gesetzt ist; und das Kennzeichen „Is Teacher Concluded“ gesetzt ist. |
| **DR-32 Stated Count** | Ein Individual: Stated Count wird berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Stated Bandstand“ gesetzt ist; das Kennzeichen „Is Stated Building“ gesetzt ist; das Kennzeichen „Is Stated Person“ gesetzt ist; das Kennzeichen „Is Stated School“ gesetzt ist; das Kennzeichen „Is Stated Student“ gesetzt ist; das Kennzeichen „Is Stated Teacher“ gesetzt ist; der Has Address einen Wert hat; der Has Favorite Color einen Wert hat; der Has Grade Level einen Wert hat; die Has Role einen Wert hat; und der Is Juggler, gefolgt von eine leere Zeichenkette einen Wert hat. |
| **DR-33 Name** | Ein Is Parent of Links: Name wird berechnet als der Subject Label, gefolgt von „ is parent of “, gefolgt von der Object Label. |
| **DR-34 Is Child of is in** | Ein Is Parent of Links: Is Child of is in ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Child of is in. |
| **DR-35 Is Parent of is in** | Ein Is Parent of Links: Is Parent of is in ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Parent of is in. |
| **DR-36 Inverse is on** | Ein Is Parent of Links: Inverse is on ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. |
| **DR-37 Is Child of Holds Reversed** | Ein Is Parent of Links gilt als child of holds reversed, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; und der Subject nicht der Object ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist und das Kennzeichen „Is Child of is in“ gesetzt ist. |
| **DR-38 Is Parent of Holds** | Ein Is Parent of Links gilt als ein Parent of Holds, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Parent of is in“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-39 Is Ancestor of is in** | Ein Is Parent of Links: Is Ancestor of is in ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist ein Ancestor of is in. |
| **DR-40 Subproperty is on** | Ein Is Parent of Links: Subproperty is on ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. |
| **DR-41 Is Ancestor of Holds** | Ein Is Parent of Links gilt als ein Ancestor of Holds, wenn mindestens eines des Folgenden gilt: alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Ancestor of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist oder alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist; das Kennzeichen „Is Ancestor of is in“ gesetzt ist; das Kennzeichen „Is Child of is in“ gesetzt ist; das Kennzeichen „Is Parent of is in“ gesetzt ist; das Kennzeichen „Inverse is on“ gesetzt ist; das Kennzeichen „Subproperty is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-42 Pair Key** | Ein Is Parent of Links: Pair Key wird berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. |
| **DR-43 Reverse Pair Key** | Ein Is Parent of Links: Reverse Pair Key wird berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. |
| **DR-44 Is Child of is Concluded Reversed** | Ein Is Parent of Links gilt als child of is concluded reversed, wenn alles Folgende gilt: das Kennzeichen „Is Child of Holds Reversed“ gesetzt ist und das Kennzeichen „Is Stated As Inverse“ nicht gesetzt ist. |
| **DR-45 Is Parent of is Concluded** | Ein Is Parent of Links gilt als parent of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Parent of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-46 Is Parent of Meets is Spouse of Count** | Ein Is Parent of Links: Is Parent of Meets is Spouse of Count ist die Anzahl der Is Spouse of Links des Is Parent of Links, die spouse of holds sind. |
| **DR-47 Disjoint is on** | Ein Is Parent of Links: Disjoint is on ist wahr, wenn der zugehörige Reasoning des Is Parent of Links ist on. |
| **DR-48 Is Parent of Clashes is Spouse of** | Ein Is Parent of Links gilt als ein Parent of Clashes is Spouse of, wenn alles Folgende gilt: das Kennzeichen „Disjoint is on“ gesetzt ist; das Kennzeichen „Is Parent of Holds“ gesetzt ist; und der Is Parent of Meets is Spouse of Count größer ist als 0. |
| **DR-49 Subject Label** | Ein Is Parent of Links: Subject Label ist der Name des zugehörigen Subject des Is Parent of Links. |
| **DR-50 Object Label** | Ein Is Parent of Links: Object Label ist der Name des zugehörigen Object des Is Parent of Links. |
| **DR-51 Is Child of is Stated and in** | Ein Is Parent of Links gilt als ein Child of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated As Inverse“ gesetzt ist und das Kennzeichen „Is Child of is in“ gesetzt ist. |
| **DR-52 Is Parent of is Stated and in** | Ein Is Parent of Links gilt als ein Parent of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Parent of is in“ gesetzt ist. |
| **DR-53 Conclusion Count** | Ein Is Parent of Links: Conclusion Count wird berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Child of is Concluded Reversed“ gesetzt ist und das Kennzeichen „Is Parent of is Concluded“ gesetzt ist. |
| **DR-54 Contradiction Count** | Das Feld „Contradiction Count“ des Is Parent of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Parent of Clashes is Spouse of“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-55 Stated Count** | Ein Is Parent of Links: Stated Count wird berechnet als die Anzahl der folgenden zutreffenden Bedingungen: das Kennzeichen „Is Child of is Stated and in“ gesetzt ist und das Kennzeichen „Is Parent of is Stated and in“ gesetzt ist. |
| **DR-56 Name** | Ein Attends Link: Name wird berechnet als der Subject Label, gefolgt von „ attends “, gefolgt von der Object Label. |
| **DR-57 Attends is in** | Ein Attends Link: Attends is in ist wahr, wenn der zugehörige Reasoning des Attends Link ist in. |
| **DR-58 Attends Holds** | Ein Attends Link gilt als Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Attends is in“ gesetzt ist. |
| **DR-59 Subject is Student** | Ein Attends Link: Subject is Student ist wahr, wenn der zugehörige Subject des Attends Link ist ein Student. |
| **DR-60 Object is Big School** | Ein Attends Link: Object is Big School ist wahr, wenn der zugehörige Object des Attends Link ist ein Big School. |
| **DR-61 Attends is Concluded** | Ein Attends Link gilt als Is Concluded erfüllend, wenn alles Folgende gilt: das Kennzeichen „Attends Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-62 Subject Label** | Ein Attends Link: Subject Label ist der Name des zugehörigen Subject des Attends Link. |
| **DR-63 Object Label** | Ein Attends Link: Object Label ist der Name des zugehörigen Object des Attends Link. |
| **DR-64 Attends is Stated and in** | Ein Attends Link gilt als Is Stated and in erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Attends is in“ gesetzt ist. |
| **DR-65 Conclusion Count** | Das Feld „Conclusion Count“ des Attends Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Attends is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-66 Stated Count** | Das Feld „Stated Count“ des Attends Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Attends is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-67 Name** | Ein Is Friend of Links: Name wird berechnet als der Subject Label, gefolgt von „ is friend of “, gefolgt von der Object Label. |
| **DR-68 Is Friend of is in** | Ein Is Friend of Links: Is Friend of is in ist wahr, wenn der zugehörige Reasoning des Is Friend of Links ist ein Friend of is in. |
| **DR-69 Is Friend of Stated Here** | Ein Is Friend of Links gilt als eine Friend of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Friend of is in“ gesetzt ist. |
| **DR-70 Symmetric is on** | Ein Is Friend of Links: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Is Friend of Links ist on. |
| **DR-71 Is Friend of Holds Reversed** | Ein Is Friend of Links gilt als friend of holds reversed, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Friend of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-72 Pair Key** | Ein Is Friend of Links: Pair Key wird berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. |
| **DR-73 Reverse Pair Key** | Ein Is Friend of Links: Reverse Pair Key wird berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | Ein Is Friend of Links: Is Friend of From is Friend of Links Reversed Count ist die Anzahl der Is Friend of Links des Is Friend of Links, die friend of holds reversed sind. |
| **DR-75 Is Friend of Holds** | Ein Is Friend of Links gilt als ein Friend of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Friend of Stated Here“ gesetzt ist oder der Is Friend of From is Friend of Links Reversed Count größer ist als 0. |
| **DR-76 Is Friend of is Concluded** | Ein Is Friend of Links gilt als friend of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Friend of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-77 Subject Label** | Ein Is Friend of Links: Subject Label ist der Name des zugehörigen Subject des Is Friend of Links. |
| **DR-78 Object Label** | Ein Is Friend of Links: Object Label ist der Name des zugehörigen Object des Is Friend of Links. |
| **DR-79 Is Friend of is Stated and in** | Ein Is Friend of Links gilt als ein Friend of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Friend of is in“ gesetzt ist. |
| **DR-80 Conclusion Count** | Das Feld „Conclusion Count“ des Is Friend of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Friend of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-81 Stated Count** | Das Feld „Stated Count“ des Is Friend of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Friend of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-82 Name** | Ein Is Spouse of Links: Name wird berechnet als der Subject Label, gefolgt von „ is spouse of “, gefolgt von der Object Label. |
| **DR-83 Is Spouse of is in** | Ein Is Spouse of Links: Is Spouse of is in ist wahr, wenn der zugehörige Reasoning des Is Spouse of Links ist ein Spouse of is in. |
| **DR-84 Is Spouse of Stated Here** | Ein Is Spouse of Links gilt als eine Spouse of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Spouse of is in“ gesetzt ist. |
| **DR-85 Symmetric is on** | Ein Is Spouse of Links: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Is Spouse of Links ist on. |
| **DR-86 Is Spouse of Holds Reversed** | Ein Is Spouse of Links gilt als spouse of holds reversed, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Spouse of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-87 Pair Key** | Ein Is Spouse of Links: Pair Key wird berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. |
| **DR-88 Reverse Pair Key** | Ein Is Spouse of Links: Reverse Pair Key wird berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | Ein Is Spouse of Links: Is Spouse of From is Spouse of Links Reversed Count ist die Anzahl der Is Spouse of Links des Is Spouse of Links, die spouse of holds reversed sind. |
| **DR-90 Is Spouse of Holds** | Ein Is Spouse of Links gilt als ein Spouse of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Spouse of Stated Here“ gesetzt ist oder der Is Spouse of From is Spouse of Links Reversed Count größer ist als 0. |
| **DR-91 Is Spouse of is Concluded** | Ein Is Spouse of Links gilt als spouse of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Spouse of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-92 Subject Label** | Ein Is Spouse of Links: Subject Label ist der Name des zugehörigen Subject des Is Spouse of Links. |
| **DR-93 Object Label** | Ein Is Spouse of Links: Object Label ist der Name des zugehörigen Object des Is Spouse of Links. |
| **DR-94 Is Spouse of is Stated and in** | Ein Is Spouse of Links gilt als ein Spouse of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Spouse of is in“ gesetzt ist. |
| **DR-95 Conclusion Count** | Das Feld „Conclusion Count“ des Is Spouse of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Spouse of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-96 Stated Count** | Das Feld „Stated Count“ des Is Spouse of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Spouse of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-97 Name** | Ein Is Grandparent of Links: Name wird berechnet als der Subject Label, gefolgt von „ is grandparent of “, gefolgt von der Object Label. |
| **DR-98 Is Grandparent of is in** | Ein Is Grandparent of Links: Is Grandparent of is in ist wahr, wenn der zugehörige Reasoning des Is Grandparent of Links ist ein Grandparent of is in. |
| **DR-99 Is Grandparent of Stated Here** | Ein Is Grandparent of Links gilt als eine Grandparent of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. |
| **DR-100 Pair Key** | Ein Is Grandparent of Links: Pair Key wird berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. |
| **DR-101 Reverse Pair Key** | Ein Is Grandparent of Links: Reverse Pair Key wird berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | Ein Is Grandparent of Links: Is Grandparent of From is Grandparent of Paths Count ist die Anzahl der Is Grandparent of Paths des Is Grandparent of Links, die grandparent of holds sind. |
| **DR-103 Is Grandparent of Holds** | Ein Is Grandparent of Links gilt als ein Grandparent of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Grandparent of Stated Here“ gesetzt ist oder der Is Grandparent of From is Grandparent of Paths Count größer ist als 0. |
| **DR-104 Is Grandparent of is Concluded** | Ein Is Grandparent of Links gilt als grandparent of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Grandparent of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-105 Subject Label** | Ein Is Grandparent of Links: Subject Label ist der Name des zugehörigen Subject des Is Grandparent of Links. |
| **DR-106 Object Label** | Ein Is Grandparent of Links: Object Label ist der Name des zugehörigen Object des Is Grandparent of Links. |
| **DR-107 Is Grandparent of is Stated and in** | Ein Is Grandparent of Links gilt als ein Grandparent of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. |
| **DR-108 Conclusion Count** | Das Feld „Conclusion Count“ des Is Grandparent of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Grandparent of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-109 Stated Count** | Das Feld „Stated Count“ des Is Grandparent of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Grandparent of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-110 Name** | Ein Is Sibling of Links: Name wird berechnet als der Subject Label, gefolgt von „ is sibling of “, gefolgt von der Object Label. |
| **DR-111 Is Sibling of is in** | Ein Is Sibling of Links: Is Sibling of is in ist wahr, wenn der zugehörige Reasoning des Is Sibling of Links ist ein Sibling of is in. |
| **DR-112 Is Sibling of Stated Here** | Ein Is Sibling of Links gilt als eine Sibling of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Sibling of is in“ gesetzt ist. |
| **DR-113 Symmetric is on** | Ein Is Sibling of Links: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Is Sibling of Links ist on. |
| **DR-114 Is Sibling of Holds Reversed** | Ein Is Sibling of Links gilt als sibling of holds reversed, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Sibling of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-115 Pair Key** | Ein Is Sibling of Links: Pair Key wird berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. |
| **DR-116 Reverse Pair Key** | Ein Is Sibling of Links: Reverse Pair Key wird berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | Ein Is Sibling of Links: Is Sibling of From is Sibling of Links Reversed Count ist die Anzahl der Is Sibling of Links des Is Sibling of Links, die sibling of holds reversed sind. |
| **DR-118 Is Sibling of Holds** | Ein Is Sibling of Links gilt als ein Sibling of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Sibling of Stated Here“ gesetzt ist oder der Is Sibling of From is Sibling of Links Reversed Count größer ist als 0. |
| **DR-119 Is Sibling of is Concluded** | Ein Is Sibling of Links gilt als sibling of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Sibling of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-120 Subject Label** | Ein Is Sibling of Links: Subject Label ist der Name des zugehörigen Subject des Is Sibling of Links. |
| **DR-121 Object Label** | Ein Is Sibling of Links: Object Label ist der Name des zugehörigen Object des Is Sibling of Links. |
| **DR-122 Is Sibling of is Stated and in** | Ein Is Sibling of Links gilt als ein Sibling of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Sibling of is in“ gesetzt ist. |
| **DR-123 Conclusion Count** | Das Feld „Conclusion Count“ des Is Sibling of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Sibling of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-124 Stated Count** | Das Feld „Stated Count“ des Is Sibling of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Sibling of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-125 Name** | Ein Is Ancestor of Links: Name wird berechnet als der Subject Label, gefolgt von „ is ancestor of “, gefolgt von der Object Label. |
| **DR-126 Is Ancestor of is in** | Ein Is Ancestor of Links: Is Ancestor of is in ist wahr, wenn der zugehörige Reasoning des Is Ancestor of Links ist ein Ancestor of is in. |
| **DR-127 Is Ancestor of Stated Here** | Ein Is Ancestor of Links gilt als eine Ancestor of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Ancestor of is in“ gesetzt ist. |
| **DR-128 Pair Key** | Ein Is Ancestor of Links: Pair Key wird berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. |
| **DR-129 Reverse Pair Key** | Ein Is Ancestor of Links: Reverse Pair Key wird berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. |
| **DR-130 Is Ancestor of From is Parent of Links Count** | Ein Is Ancestor of Links: Is Ancestor of From is Parent of Links Count ist die Anzahl der Is Parent of Links des Is Ancestor of Links, die ancestor of holds sind. |
| **DR-131 Holds Directly** | Ein Is Ancestor of Links gilt als Directly haltend, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Ancestor of Stated Here“ gesetzt ist oder der Is Ancestor of From is Parent of Links Count größer ist als 0. |
| **DR-132 Is Ancestor of Reach Count** | Ein Is Ancestor of Links: Is Ancestor of Reach Count ist die Anzahl der mit dem Is Ancestor of Links verbundenen vw is ancestor of links closure where holds directly. |
| **DR-133 Transitive is on** | Ein Is Ancestor of Links: Transitive is on ist wahr, wenn der zugehörige Reasoning des Is Ancestor of Links ist on. |
| **DR-134 Is Ancestor of Holds** | Ein Is Ancestor of Links gilt als ein Ancestor of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Holds Directly“ gesetzt ist oder alles Folgende gilt: das Kennzeichen „Transitive is on“ gesetzt ist und der Is Ancestor of Reach Count größer ist als 0. |
| **DR-135 Is Ancestor of is Concluded** | Ein Is Ancestor of Links gilt als ancestor of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Ancestor of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-136 Subject Label** | Ein Is Ancestor of Links: Subject Label ist der Name des zugehörigen Subject des Is Ancestor of Links. |
| **DR-137 Object Label** | Ein Is Ancestor of Links: Object Label ist der Name des zugehörigen Object des Is Ancestor of Links. |
| **DR-138 Is Ancestor of is Stated and in** | Ein Is Ancestor of Links gilt als ein Ancestor of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Ancestor of is in“ gesetzt ist. |
| **DR-139 Conclusion Count** | Das Feld „Conclusion Count“ des Is Ancestor of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Ancestor of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-140 Stated Count** | Das Feld „Stated Count“ des Is Ancestor of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Ancestor of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-141 Name** | Ein Is Classmate of Links: Name wird berechnet als der Subject Label, gefolgt von „ is classmate of “, gefolgt von der Object Label. |
| **DR-142 Is Classmate of is in** | Ein Is Classmate of Links: Is Classmate of is in ist wahr, wenn der zugehörige Reasoning des Is Classmate of Links ist ein Classmate of is in. |
| **DR-143 Is Classmate of Stated Here** | Ein Is Classmate of Links gilt als eine Classmate of Stated Here, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Classmate of is in“ gesetzt ist. |
| **DR-144 Symmetric is on** | Ein Is Classmate of Links: Symmetric is on ist wahr, wenn der zugehörige Reasoning des Is Classmate of Links ist on. |
| **DR-145 Is Classmate of Holds Reversed** | Ein Is Classmate of Links gilt als classmate of holds reversed, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist; das Kennzeichen „Is Classmate of is in“ gesetzt ist; das Kennzeichen „Symmetric is on“ gesetzt ist; und der Subject nicht der Object ist. |
| **DR-146 Pair Key** | Ein Is Classmate of Links: Pair Key wird berechnet als der Subject, gefolgt von „|“, gefolgt von der Object. |
| **DR-147 Reverse Pair Key** | Ein Is Classmate of Links: Reverse Pair Key wird berechnet als der Object, gefolgt von „|“, gefolgt von der Subject. |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | Ein Is Classmate of Links: Is Classmate of From is Classmate of Links Reversed Count ist die Anzahl der Is Classmate of Links des Is Classmate of Links, die classmate of holds reversed sind. |
| **DR-149 Is Classmate of Holds** | Ein Is Classmate of Links gilt als ein Classmate of Holds, wenn mindestens eines des Folgenden gilt: das Kennzeichen „Is Classmate of Stated Here“ gesetzt ist oder der Is Classmate of From is Classmate of Links Reversed Count größer ist als 0. |
| **DR-150 Is Classmate of is Concluded** | Ein Is Classmate of Links gilt als classmate of is concluded, wenn alles Folgende gilt: das Kennzeichen „Is Classmate of Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-151 Subject Label** | Ein Is Classmate of Links: Subject Label ist der Name des zugehörigen Subject des Is Classmate of Links. |
| **DR-152 Object Label** | Ein Is Classmate of Links: Object Label ist der Name des zugehörigen Object des Is Classmate of Links. |
| **DR-153 Is Classmate of is Stated and in** | Ein Is Classmate of Links gilt als ein Classmate of is Stated and in, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Is Classmate of is in“ gesetzt ist. |
| **DR-154 Conclusion Count** | Das Feld „Conclusion Count“ des Is Classmate of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Classmate of is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-155 Stated Count** | Das Feld „Stated Count“ des Is Classmate of Links wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Is Classmate of is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-156 Name** | Ein Plays At Link: Name wird berechnet als der Subject Label, gefolgt von „ plays at “, gefolgt von der Object Label. |
| **DR-157 Plays At is in** | Ein Plays At Link: Plays At is in ist wahr, wenn der zugehörige Reasoning des Plays At Link ist in. |
| **DR-158 Plays At Holds** | Ein Plays At Link gilt als At Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Plays At is in“ gesetzt ist. |
| **DR-159 Plays At is Concluded** | Ein Plays At Link gilt als At is Concluded erfüllend, wenn alles Folgende gilt: das Kennzeichen „Plays At Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-160 Subject Label** | Ein Plays At Link: Subject Label ist der Name des zugehörigen Subject des Plays At Link. |
| **DR-161 Object Label** | Ein Plays At Link: Object Label ist der Name des zugehörigen Object des Plays At Link. |
| **DR-162 Plays At is Stated and in** | Ein Plays At Link gilt als At is Stated and in erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Plays At is in“ gesetzt ist. |
| **DR-163 Conclusion Count** | Das Feld „Conclusion Count“ des Plays At Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Plays At is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-164 Stated Count** | Das Feld „Stated Count“ des Plays At Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Plays At is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-165 Name** | Ein Teaches Link: Name wird berechnet als der Subject Label, gefolgt von „ teaches “, gefolgt von der Object Label. |
| **DR-166 Teaches is in** | Ein Teaches Link: Teaches is in ist wahr, wenn der zugehörige Reasoning des Teaches Link ist in. |
| **DR-167 Teaches Holds** | Ein Teaches Link gilt als Holds erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches is in“ gesetzt ist. |
| **DR-168 Teaches is Concluded** | Ein Teaches Link gilt als Is Concluded erfüllend, wenn alles Folgende gilt: das Kennzeichen „Teaches Holds“ gesetzt ist und das Kennzeichen „Is Stated“ nicht gesetzt ist. |
| **DR-169 Subject Label** | Ein Teaches Link: Subject Label ist der Name des zugehörigen Subject des Teaches Link. |
| **DR-170 Object Label** | Ein Teaches Link: Object Label ist der Name des zugehörigen Object des Teaches Link. |
| **DR-171 Teaches is Stated and in** | Ein Teaches Link gilt als Is Stated and in erfüllend, wenn alles Folgende gilt: das Kennzeichen „Is Stated“ gesetzt ist und das Kennzeichen „Teaches is in“ gesetzt ist. |
| **DR-172 Conclusion Count** | Das Feld „Conclusion Count“ des Teaches Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Teaches is Concluded“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-173 Stated Count** | Das Feld „Stated Count“ des Teaches Link wird nach folgender Priorität bestimmt:<br>1. 1, wenn das Kennzeichen „Teaches is Stated and in“ gesetzt ist;<br>2. andernfalls 0. |
| **DR-174 Attends Links Conclusion Count** | Ein Reasoning: Attends Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Attends Links. |
| **DR-175 Attends Links Stated Count** | Ein Reasoning: Attends Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Attends Links. |
| **DR-176 Individuals Conclusion Count** | Ein Reasoning: Individuals Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Individuals. |
| **DR-177 Individuals Stated Count** | Ein Reasoning: Individuals Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Individuals. |
| **DR-178 Is Ancestor of Links Conclusion Count** | Ein Reasoning: Is Ancestor of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Ancestor of Links. |
| **DR-179 Is Ancestor of Links Stated Count** | Ein Reasoning: Is Ancestor of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Ancestor of Links. |
| **DR-180 Is Classmate of Links Conclusion Count** | Ein Reasoning: Is Classmate of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Classmate of Links. |
| **DR-181 Is Classmate of Links Stated Count** | Ein Reasoning: Is Classmate of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Classmate of Links. |
| **DR-182 Is Friend of Links Conclusion Count** | Ein Reasoning: Is Friend of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Friend of Links. |
| **DR-183 Is Friend of Links Stated Count** | Ein Reasoning: Is Friend of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Friend of Links. |
| **DR-184 Is Grandparent of Links Conclusion Count** | Ein Reasoning: Is Grandparent of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Grandparent of Links. |
| **DR-185 Is Grandparent of Links Stated Count** | Ein Reasoning: Is Grandparent of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Grandparent of Links. |
| **DR-186 Is Parent of Links Conclusion Count** | Ein Reasoning: Is Parent of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Parent of Links. |
| **DR-187 Is Parent of Links Contradiction Count** | Ein Reasoning: Is Parent of Links Contradiction Count ist die Gesamtsumme von Contradiction Count über die mit dem Reasoning verbundenen Is Parent of Links. |
| **DR-188 Is Parent of Links Stated Count** | Ein Reasoning: Is Parent of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Parent of Links. |
| **DR-189 Is Sibling of Links Conclusion Count** | Ein Reasoning: Is Sibling of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Sibling of Links. |
| **DR-190 Is Sibling of Links Stated Count** | Ein Reasoning: Is Sibling of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Sibling of Links. |
| **DR-191 Is Spouse of Links Conclusion Count** | Ein Reasoning: Is Spouse of Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Is Spouse of Links. |
| **DR-192 Is Spouse of Links Stated Count** | Ein Reasoning: Is Spouse of Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Is Spouse of Links. |
| **DR-193 Plays At Links Conclusion Count** | Ein Reasoning: Plays At Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Plays At Links. |
| **DR-194 Plays At Links Stated Count** | Ein Reasoning: Plays At Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Plays At Links. |
| **DR-195 Teaches Links Conclusion Count** | Ein Reasoning: Teaches Links Conclusion Count ist die Gesamtsumme von Conclusion Count über die mit dem Reasoning verbundenen Teaches Links. |
| **DR-196 Teaches Links Stated Count** | Ein Reasoning: Teaches Links Stated Count ist die Gesamtsumme von Stated Count über die mit dem Reasoning verbundenen Teaches Links. |
| **DR-197 Count of Stated Facts** | Ein Reasoning: Count of Stated Facts wird berechnet als der Attends Links Stated Count plus der Individuals Stated Count plus der Is Ancestor of Links Stated Count plus der Is Classmate of Links Stated Count plus der Is Friend of Links Stated Count plus der Is Grandparent of Links Stated Count plus der Is Parent of Links Stated Count plus der Is Sibling of Links Stated Count plus der Is Spouse of Links Stated Count plus der Plays At Links Stated Count plus der Teaches Links Stated Count. |
| **DR-198 Count of Conclusions** | Ein Reasoning: Count of Conclusions wird berechnet als der Attends Links Conclusion Count plus der Individuals Conclusion Count plus der Is Ancestor of Links Conclusion Count plus der Is Classmate of Links Conclusion Count plus der Is Friend of Links Conclusion Count plus der Is Grandparent of Links Conclusion Count plus der Is Parent of Links Conclusion Count plus der Is Sibling of Links Conclusion Count plus der Is Spouse of Links Conclusion Count plus der Plays At Links Conclusion Count plus der Teaches Links Conclusion Count. |
| **DR-199 Count of Contradictions** | Ein Reasoning: Count of Contradictions entspricht Is Parent of Links Contradiction Count. |
| **DR-200 Count of Violations** | Ein Reasoning: Count of Violations wird berechnet als 0. |
| **DR-201 Is Consistent** | Ein Reasoning gilt als ein Consistent, wenn alles Folgende gilt: der Count of Contradictions 0 ist und der Count of Violations 0 ist. |
| **DR-202 Name** | Ein Is Grandparent of Paths: Name wird berechnet als der Path Start Label, gefolgt von „ is grandparent of “, gefolgt von der Path End Label, gefolgt von „ through “, gefolgt von der Middle Label. |
| **DR-203 Path Start** | Ein Is Grandparent of Paths: Path Start ist der Subject des zugehörigen Upper des Is Grandparent of Paths. |
| **DR-204 Middle** | Ein Is Grandparent of Paths: Middle ist der Object des zugehörigen Upper des Is Grandparent of Paths. |
| **DR-205 Lower Start** | Ein Is Grandparent of Paths: Lower Start ist der Subject des zugehörigen Lower des Is Grandparent of Paths. |
| **DR-206 Path End** | Ein Is Grandparent of Paths: Path End ist der Object des zugehörigen Lower des Is Grandparent of Paths. |
| **DR-207 Upper Holds** | Ein Is Grandparent of Paths: Upper Holds ist wahr, wenn der zugehörige Upper des Is Grandparent of Paths ist ein Parent of Holds. |
| **DR-208 Lower Holds** | Ein Is Grandparent of Paths: Lower Holds ist wahr, wenn der zugehörige Lower des Is Grandparent of Paths ist ein Parent of Holds. |
| **DR-209 Meets** | Ein Is Grandparent of Paths gilt als erfüllend, wenn alles Folgende gilt: die Middle der Lower Start ist und der Path Start nicht der Path End ist. |
| **DR-210 Chain is on** | Ein Is Grandparent of Paths: Chain is on ist wahr, wenn der zugehörige Reasoning des Is Grandparent of Paths ist on. |
| **DR-211 Holds** | Ein Is Grandparent of Paths gilt als haltend, wenn alles Folgende gilt: das Kennzeichen „Meets“ gesetzt ist; das Kennzeichen „Chain is on“ gesetzt ist; das Kennzeichen „Upper Holds“ gesetzt ist; und das Kennzeichen „Lower Holds“ gesetzt ist. |
| **DR-212 Is Grandparent of is in** | Ein Is Grandparent of Paths: Is Grandparent of is in ist wahr, wenn der zugehörige Reasoning des Is Grandparent of Paths ist ein Grandparent of is in. |
| **DR-213 Is Grandparent of Holds** | Ein Is Grandparent of Paths gilt als ein Grandparent of Holds, wenn alles Folgende gilt: das Kennzeichen „Holds“ gesetzt ist und das Kennzeichen „Is Grandparent of is in“ gesetzt ist. |
| **DR-214 Pair Key** | Ein Is Grandparent of Paths: Pair Key wird berechnet als der Path Start, gefolgt von „|“, gefolgt von der Path End. |
| **DR-215 Reverse Pair Key** | Ein Is Grandparent of Paths: Reverse Pair Key wird berechnet als der Path End, gefolgt von „|“, gefolgt von der Path Start. |
| **DR-216 Path Start Label** | Ein Is Grandparent of Paths: Path Start Label ist der Subject Label des zugehörigen Upper des Is Grandparent of Paths. |
| **DR-217 Middle Label** | Ein Is Grandparent of Paths: Middle Label ist der Object Label des zugehörigen Upper des Is Grandparent of Paths. |
| **DR-218 Path End Label** | Ein Is Grandparent of Paths: Path End Label ist der Object Label des zugehörigen Lower des Is Grandparent of Paths. |

## 5 Rückverfolgbarkeit zum Schema

_Die Ausdrucksspalte ist die Definition der Regel in Dokumentation-Notation —
dieselbe Logik, die das Regelbuch speichert, geschrieben für Fachleser._

| Schema-Element | Art | Ausdruck |
|----------------|------|------------|
| **Individuals.Name** | Formel | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | Formel | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | Rollup | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | Nachschlagewert | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | Formel | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | Formel | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | Rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | Formel | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | Formel | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | Nachschlagewert | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | Rollup | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | Formel | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | Rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | Formel | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | Nachschlagewert | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | Formel | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | Formel | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | Rollup | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | Formel | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | Rollup | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | Formel | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | Formel | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | Formel | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | Formel | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | Formel | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | Formel | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | Formel | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | Formel | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | Formel | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | Formel | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | Formel | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | Formel | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | Formel | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | Nachschlagewert | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | Formel | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | Formel | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | Nachschlagewert | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | Formel | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | Formel | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | Formel | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | Formel | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | Formel | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | Rollup | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | Nachschlagewert | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | Formel | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | Formel | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | Formel | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | Formel | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | Formel | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | Formel | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | Formel | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | Nachschlagewert | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | Formel | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | Nachschlagewert | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | Nachschlagewert | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | Formel | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | Formel | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | Formel | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | Formel | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | Formel | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | Formel | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | Formel | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | Formel | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | Formel | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | Rollup | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | Formel | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | Formel | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | Formel | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | Formel | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | Formel | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | Formel | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | Formel | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | Formel | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | Formel | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | Formel | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | Rollup | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | Formel | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | Formel | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | Formel | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | Formel | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | Formel | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | Formel | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | Formel | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | Formel | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | Formel | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | Rollup | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | Formel | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | Formel | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | Formel | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | Formel | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | Formel | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | Formel | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | Formel | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | Formel | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | Formel | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | Formel | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | Rollup | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | Formel | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | Formel | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | Formel | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | Formel | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | Formel | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | Formel | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | Formel | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | Formel | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | Formel | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | Rollup | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | Formel | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | Rollup | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | Nachschlagewert | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | Formel | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | Formel | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | Formel | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | Formel | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | Formel | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | Formel | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | Formel | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | Nachschlagewert | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | Formel | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | Formel | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | Formel | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | Rollup | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | Formel | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | Formel | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | Formel | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | Formel | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | Formel | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | Formel | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | Nachschlagewert | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | Formel | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | Formel | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | Formel | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | Formel | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | Formel | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | Formel | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | Nachschlagewert | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | Formel | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | Formel | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | Nachschlagewert | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | Formel | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | Formel | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | Formel | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | Rollup | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | Rollup | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | Rollup | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | Rollup | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | Rollup | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | Rollup | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | Rollup | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | Rollup | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | Rollup | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | Rollup | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | Rollup | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | Rollup | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | Rollup | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | Rollup | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | Rollup | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | Rollup | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | Rollup | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | Rollup | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | Rollup | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | Rollup | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | Rollup | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | Rollup | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | Rollup | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | Formel | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | Formel | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | Formel | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | Formel | `0` |
| **Reasoning.IsConsistent** | Formel | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | Formel | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | Nachschlagewert | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | Nachschlagewert | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | Nachschlagewert | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | Nachschlagewert | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | Nachschlagewert | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | Nachschlagewert | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | Formel | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | Nachschlagewert | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | Formel | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | Nachschlagewert | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | Formel | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | Formel | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | Formel | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | Nachschlagewert | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | Nachschlagewert | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | Nachschlagewert | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — die von **Ronald G. Ross** geschaffene deklarative Geschäftsregel-Notation nach den Konventionen von **SBVR** — kommt bald. Bis dahin zeigt diese Seite die reguläre Dokumentation. [www.RonRoss.info](https://www.RonRoss.info)
