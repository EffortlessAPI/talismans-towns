# 📘 Effortless Towns, with a rulebook underneath — Docs

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Declarative business rules rendered from the rulebook. Every statement
> below expresses truth in the business domain — it is neither a procedure
> nor an imperative. The rulebook's formulas are the single source of truth;
> this document is their plain-language reading.

## 1 Business Vocabulary

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Determined by priority: the individual ID if the label is blank; in all other cases, the label. | _The individual's label, or its id when it has none._ |
| Label | A defined attribute. | _Its rdfs:label._ |
| Is Stated Bandstand | True when an empty string. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | True when an empty string. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | True when an empty string. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | True when an empty string. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | True when an empty string. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | True when an empty string. | _Stated to be a Teacher (rdf:type)._ |
| See Also | A defined attribute. | _A page about it (rdfs:seeAlso)._ |
| Has Address | A defined attribute. | _hasAddress._ |
| Has Favorite Color | A defined attribute. | _hasFavoriteColor._ |
| Has Grade Level | A defined attribute. | _hasGradeLevel._ |
| Has Role | A defined attribute. | _hasRole._ |
| Is Juggler | True when an empty string. | _isJuggler._ |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | True when the stated bandstand flag is set. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | The number of the individual's attends links that attend a holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | True when the linked reasoning is on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | True when all of the following hold: the domain range is on flag is set and the attends as object count is greater than 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | True when at least one of the following holds: the stated school flag is set or the school by domain flag is set. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | The number of the individual's attends links that attend a holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | True when all of the following hold: the domain range is on flag is set and at least one of the following holds: the attends as subject count is greater than 0; the has grade level has a value; or the has role has a value. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | True when at least one of the following holds: the stated student flag is set or the student by domain flag is set. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Taken from the linked reasoning. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | The number of the individual's attends links that attend a holds and are subject is student. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | True when all of the following hold: the school flag is set and the big school count is at least the big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | The number of the individual's attends links that attend a holds and are object is big school. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | True when the big school student count is greater than 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | True when the linked reasoning is on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | True when all of the following hold: the subclass is on flag is set and the school flag is set. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | True when at least one of the following holds: the stated building flag is set or the building by subclass flag is set. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | The number of the individual's attends links that attend a holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | True when all of the following hold: the building flag is set and the empty building count is 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | The number of the individual's is sibling of links that are sibling of holdses. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | True when all of the following hold: the domain range is on flag is set and at least one of the following holds: the is sibling of as subject count is greater than 0; the has address has a value; the has favorite color has a value; or the is juggler, followed by an empty string has a value. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | True when all of the following hold: the subclass is on flag is set and the student flag is set. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | True when at least one of the following holds: the stated person flag is set; the person by domain flag is set; or the person by subclass flag is set. | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | True when the stated teacher flag is set. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | True when all of the following hold: the bandstand flag is set and the stated bandstand flag is not set. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | True when all of the following hold: the building flag is set and the stated building flag is not set. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | True when all of the following hold: the person flag is set and the stated person flag is not set. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | True when all of the following hold: the school flag is set and the stated school flag is not set. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | True when all of the following hold: the student flag is set and the stated student flag is not set. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | True when all of the following hold: the teacher flag is set and the stated teacher flag is not set. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | Computed as the count of the following that hold: the bandstand concluded flag is set; the big school flag is set; the big school student flag is set; the building concluded flag is set; the empty building flag is set; the person concluded flag is set; the school concluded flag is set; the student concluded flag is set; and the teacher concluded flag is set. | _How many conclusions are counted on this row._ |
| Stated Count | Computed as the count of the following that hold: the stated bandstand flag is set; the stated building flag is set; the stated person flag is set; the stated school flag is set; the stated student flag is set; the stated teacher flag is set; the has address has a value; the has favorite color has a value; the has grade level has a value; the has role has a value; and the is juggler, followed by an empty string has a value. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is parent of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | True when an empty string. | — |
| Is Stated As Inverse | True when an empty string. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | True when the is parent of links's reasoning is a child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | True when the linked reasoning is a parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | True when the linked reasoning is on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | True when at least one of the following holds: all of the following hold: the stated flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; and the subject is not the object or all of the following hold: the stated as inverse flag is set and the child of is in flag is set. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | True when at least one of the following holds: all of the following hold: the stated flag is set and the parent of is in flag is set or all of the following hold: the stated as inverse flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; and the subject is not the object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | True when the linked reasoning is an ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | True when the linked reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | True when at least one of the following holds: all of the following hold: the stated flag is set; the ancestor of is in flag is set; the parent of is in flag is set; the subproperty is on flag is set; and the subject is not the object or all of the following hold: the stated as inverse flag is set; the ancestor of is in flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; the subproperty is on flag is set; and the subject is not the object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | Computed as the subject, followed by “|”, followed by the object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Computed as the object, followed by “|”, followed by the subject. | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | True when all of the following hold: the child of holds reversed flag is set and the stated as inverse flag is not set. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | True when all of the following hold: the parent of holds flag is set and the stated flag is not set. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | The number of the is parent of links's is spouse of links that are spouse of holdses. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | True when the linked reasoning is on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | True when all of the following hold: the disjoint is on flag is set; the parent of holds flag is set; and the is parent of meets is spouse of count is greater than 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | The name of the is parent of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is parent of links's object. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | True when all of the following hold: the stated as inverse flag is set and the child of is in flag is set. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | True when all of the following hold: the stated flag is set and the parent of is in flag is set. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Computed as the count of the following that hold: the child of is concluded reversed flag is set and the parent of is concluded flag is set. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determined by priority: 1 if the parent of clashes is spouse of flag is set; in all other cases, 0. | _How many contradictions this row shows._ |
| Stated Count | Computed as the count of the following that hold: the child of is stated and in flag is set and the parent of is stated and in flag is set. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ attends ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | True when an empty string. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | True when the linked reasoning is in. | _Whether attends is part of the ontology._ |
| Attends Holds | True when all of the following hold: the stated flag is set and the attends is in flag is set. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | True when the attends link's subject is a student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | True when the attends link's object is a big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | True when all of the following hold: the attends holds flag is set and the stated flag is not set. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the attends link's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the attends link's object. | _The name of the individual the row ends at._ |
| Attends is Stated and in | True when all of the following hold: the stated flag is set and the attends is in flag is set. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the attends is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the attends is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is friend of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | True when an empty string. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | True when the is friend of links's reasoning is a friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | True when all of the following hold: the stated flag is set and the friend of is in flag is set. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | True when the linked reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | True when all of the following hold: the stated flag is set; the friend of is in flag is set; the symmetric is on flag is set; and the subject is not the object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Computed as the subject, followed by “|”, followed by the object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Computed as the object, followed by “|”, followed by the subject. | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | The number of the is friend of links's is friend of links that are friend-of-holds-reversed. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | True when at least one of the following holds: the friend of stated here flag is set or the is friend of from is friend of links reversed count is greater than 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | True when all of the following hold: the friend of holds flag is set and the stated flag is not set. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is friend of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is friend of links's object. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | True when all of the following hold: the stated flag is set and the friend of is in flag is set. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the friend of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the friend of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is spouse of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | True when an empty string. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | True when the is spouse of links's reasoning is a spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | True when all of the following hold: the stated flag is set and the spouse of is in flag is set. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | True when the linked reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | True when all of the following hold: the stated flag is set; the spouse of is in flag is set; the symmetric is on flag is set; and the subject is not the object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Computed as the subject, followed by “|”, followed by the object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Computed as the object, followed by “|”, followed by the subject. | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | The number of the is spouse of links's is spouse of links that are spouse-of-holds-reversed. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | True when at least one of the following holds: the spouse of stated here flag is set or the is spouse of from is spouse of links reversed count is greater than 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | True when all of the following hold: the spouse of holds flag is set and the stated flag is not set. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is spouse of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is spouse of links's object. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | True when all of the following hold: the stated flag is set and the spouse of is in flag is set. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the spouse of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the spouse of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is grandparent of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | True when an empty string. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | True when the linked reasoning is a grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | True when all of the following hold: the stated flag is set and the grandparent of is in flag is set. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | Computed as the subject, followed by “|”, followed by the object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Computed as the object, followed by “|”, followed by the subject. | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | The number of the is grandparent of links's is grandparent of paths that are grandparent of holdses. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | True when at least one of the following holds: the grandparent of stated here flag is set or the is grandparent of from is grandparent of paths count is greater than 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | True when all of the following hold: the grandparent of holds flag is set and the stated flag is not set. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is grandparent of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is grandparent of links's object. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | True when all of the following hold: the stated flag is set and the grandparent of is in flag is set. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the grandparent of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the grandparent of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is sibling of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | True when an empty string. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | True when the is sibling of links's reasoning is a sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | True when all of the following hold: the stated flag is set and the sibling of is in flag is set. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | True when the linked reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | True when all of the following hold: the stated flag is set; the sibling of is in flag is set; the symmetric is on flag is set; and the subject is not the object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Computed as the subject, followed by “|”, followed by the object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Computed as the object, followed by “|”, followed by the subject. | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | The number of the is sibling of links's is sibling of links that are sibling-of-holds-reversed. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | True when at least one of the following holds: the sibling of stated here flag is set or the is sibling of from is sibling of links reversed count is greater than 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | True when all of the following hold: the sibling of holds flag is set and the stated flag is not set. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is sibling of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is sibling of links's object. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | True when all of the following hold: the stated flag is set and the sibling of is in flag is set. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the sibling of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the sibling of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is ancestor of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | True when an empty string. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | True when the linked reasoning is an ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | True when all of the following hold: the stated flag is set and the ancestor of is in flag is set. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | Computed as the subject, followed by “|”, followed by the object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Computed as the object, followed by “|”, followed by the subject. | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | The number of the is ancestor of links's is parent of links that are ancestor of holdses. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | True when at least one of the following holds: the ancestor of stated here flag is set or the is ancestor of from is parent of links count is greater than 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | A defined attribute. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | The number of vw is ancestor of links closure where holds directly related to the is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | True when the linked reasoning is on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | True when at least one of the following holds: the holds directly flag is set or all of the following hold: the transitive is on flag is set and the is ancestor of reach count is greater than 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | True when all of the following hold: the ancestor of holds flag is set and the stated flag is not set. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is ancestor of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is ancestor of links's object. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | True when all of the following hold: the stated flag is set and the ancestor of is in flag is set. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the ancestor of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the ancestor of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ is classmate of ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | True when an empty string. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | True when the linked reasoning is a classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | True when all of the following hold: the stated flag is set and the classmate of is in flag is set. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | True when the linked reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | True when all of the following hold: the stated flag is set; the classmate of is in flag is set; the symmetric is on flag is set; and the subject is not the object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Computed as the subject, followed by “|”, followed by the object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Computed as the object, followed by “|”, followed by the subject. | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | The number of the is classmate of links's is classmate of links that are classmate-of-holds-reversed. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | True when at least one of the following holds: the classmate of stated here flag is set or the is classmate of from is classmate of links reversed count is greater than 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | True when all of the following hold: the classmate of holds flag is set and the stated flag is not set. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the is classmate of links's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the is classmate of links's object. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | True when all of the following hold: the stated flag is set and the classmate of is in flag is set. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the classmate of is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the classmate of is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ plays at ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | True when an empty string. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | True when the linked reasoning is in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | True when all of the following hold: the stated flag is set and the plays at is in flag is set. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | True when all of the following hold: the plays at holds flag is set and the stated flag is not set. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the plays at link's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the plays at link's object. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | True when all of the following hold: the stated flag is set and the plays at is in flag is set. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the plays at is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the plays at is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Computed as the subject label, followed by “ teaches ”, followed by the object label. | _The row in words._ |
| Subject | A defined attribute. | — |
| Object | A defined attribute. | — |
| Is Stated | True when an empty string. | — |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | True when the linked reasoning is in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | True when all of the following hold: the stated flag is set and the teaches is in flag is set. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | True when all of the following hold: the teaches holds flag is set and the stated flag is not set. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | The name of the teaches link's subject. | _The name of the individual the row begins at._ |
| Object Label | The name of the teaches link's object. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | True when all of the following hold: the stated flag is set and the teaches is in flag is set. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Determined by priority: 1 if the teaches is concluded flag is set; in all other cases, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determined by priority: 1 if the teaches is stated and in flag is set; in all other cases, 0. | _How many facts this row states._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Table** | An ERB table is identified by its table name. | — |
| Table Name | A defined attribute. | — |
| Ontology Role | A defined attribute. | — |
| Ontology Label | A defined attribute. | — |
| Rdfs Label | A defined attribute. | — |
| Subject Field | A defined attribute. | — |
| Object Field | A defined attribute. | — |
| Value Field | A defined attribute. | — |
| Stated Field | A defined attribute. | — |
| Inverse Label | A defined attribute. | — |
| Inverse Rdfs Label | A defined attribute. | — |
| Inverse Stated Field | A defined attribute. | — |
| Is Symmetric | True when an empty string. | — |
| Is Transitive | True when an empty string. | — |
| Is Functional | True when an empty string. | — |
| Is Irreflexive | True when an empty string. | — |
| Is Asymmetric | True when an empty string. | — |
| Sub Property of | A defined attribute. | — |
| Disjoint With | A defined attribute. | — |
| Chain of | A defined attribute. | — |
| Domain Class | A defined attribute. | — |
| Range Class | A defined attribute. | — |

<details open>
<summary>Example data</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Field** | An ERB field is identified by its ERB table. | — |
| ERB Table | A defined attribute. | — |
| Field Name | A defined attribute. | — |
| Ontology Role | A defined attribute. | — |
| Ontology Label | A defined attribute. | — |
| Type of | A defined attribute. | — |
| Rdfs Label | A defined attribute. | — |
| Disjoint Classes | A defined attribute. | — |
| Rows are Distinct | True when an empty string. | — |
| Is Functional | True when an empty string. | — |
| Is Symmetric | True when an empty string. | — |
| Is Transitive | True when an empty string. | — |
| Is Irreflexive | True when an empty string. | — |
| Is Asymmetric | True when an empty string. | — |
| Sub Property of | A defined attribute. | — |
| Disjoint With | A defined attribute. | — |
| Domain Class | A defined attribute. | — |
| Range Class | A defined attribute. | — |
| Intersection of | A defined attribute. | — |
| On Property | A defined attribute. | — |
| On Inverse | True when an empty string. | — |
| Has Value | A defined attribute. | — |
| Some Values From | A defined attribute. | — |
| Min Count | A defined attribute. | — |
| On Class | A defined attribute. | — |

<details open>
<summary>Example data</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | A defined attribute. | — |
| Predicate | A defined attribute. | — |
| Object | A defined attribute. | — |
| Object is Literal | True when an empty string. | — |
| Datatype | A defined attribute. | — |
| Turtle | A defined attribute. | — |

<details open>
<summary>Example data</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Vocabulary** | A vocabulary is identified by its label. | — |
| Label | A defined attribute. | — |
| Namespace | A defined attribute. | — |

<details open>
<summary>Example data</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Vocabulary Link** | A vocabulary link is identified by its thing. | — |
| Thing | A defined attribute. | — |
| Property | A defined attribute. | — |
| Relation | A defined attribute. | — |
| Vocabulary | A defined attribute. | — |
| Local Name | A defined attribute. | — |
| Outside Label | A defined attribute. | — |

<details open>
<summary>Example data</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | True when an empty string. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | True when an empty string. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | True when an empty string. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | True when an empty string. | _Property chain: a property follows from one link then another._ |
| Transitive is on | True when an empty string. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | True when an empty string. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | True when an empty string. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | True when an empty string. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | True when an empty string. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | True when an empty string. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | True when an empty string. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | True when an empty string. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | True when an empty string. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | True when an empty string. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | True when an empty string. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | True when an empty string. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | True when an empty string. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | True when an empty string. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | True when an empty string. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | A defined attribute. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | The total conclusion count across the attends links related to the reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | The total stated count across the attends links related to the reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | The total conclusion count across the individuals related to the reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | The total stated count across the individuals related to the reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | The total conclusion count across the is ancestor of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | The total stated count across the is ancestor of links related to the reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | The total conclusion count across the is classmate of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | The total stated count across the is classmate of links related to the reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | The total conclusion count across the is friend of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | The total stated count across the is friend of links related to the reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | The total conclusion count across the is grandparent of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | The total stated count across the is grandparent of links related to the reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | The total conclusion count across the is parent of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | The total contradiction count across the is parent of links related to the reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | The total stated count across the is parent of links related to the reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | The total conclusion count across the is sibling of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | The total stated count across the is sibling of links related to the reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | The total conclusion count across the is spouse of links related to the reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | The total stated count across the is spouse of links related to the reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | The total conclusion count across the plays at links related to the reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | The total stated count across the plays at links related to the reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | The total conclusion count across the teaches links related to the reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | The total stated count across the teaches links related to the reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | Computed as the attends links stated count plus the individuals stated count plus the is ancestor of links stated count plus the is classmate of links stated count plus the is friend of links stated count plus the is grandparent of links stated count plus the is parent of links stated count plus the is sibling of links stated count plus the is spouse of links stated count plus the plays at links stated count plus the teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Computed as the attends links conclusion count plus the individuals conclusion count plus the is ancestor of links conclusion count plus the is classmate of links conclusion count plus the is friend of links conclusion count plus the is grandparent of links conclusion count plus the is parent of links conclusion count plus the is sibling of links conclusion count plus the is spouse of links conclusion count plus the plays at links conclusion count plus the teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | The same as its is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Computed as 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | True when all of the following hold: the count of contradictions is 0 and the count of violations is 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Example data</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Computed as the path start label, followed by “ is grandparent of ”, followed by the path end label, followed by “ through ”, followed by the middle label. | _The row in words._ |
| Upper | A defined attribute. | _The row that makes isParentOf true._ |
| Lower | A defined attribute. | _The row that makes isParentOf true._ |
| Path Start | The subject of the is grandparent of paths's upper. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | The object of the is grandparent of paths's upper. | _Where the isParentOf fact ends._ |
| Lower Start | The subject of the is grandparent of paths's lower. | _Where the isParentOf fact begins._ |
| Path End | The object of the is grandparent of paths's lower. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | True when the is grandparent of paths's upper is a parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | True when the is grandparent of paths's lower is a parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | A defined attribute. | _The row of Reasoning this row reads its switches from._ |
| Meets | True when all of the following hold: the middle is the lower start and the path start is not the path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | True when the linked reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | True when all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the lower holds flag is set. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | True when the linked reasoning is a grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | True when all of the following hold: the holds flag is set and the grandparent of is in flag is set. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | Computed as the path start, followed by “|”, followed by the path end. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Computed as the path end, followed by “|”, followed by the path start. | _The row's two ends the other way round._ |
| Path Start Label | The subject label of the is grandparent of paths's upper. | _The name of the individual the path begins at._ |
| Middle Label | The object label of the is grandparent of paths's upper. | _The name of the individual the path passes through._ |
| Path End Label | The object label of the is grandparent of paths's lower. | _The name of the individual the path ends at._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | A defined attribute. | _link (a property's fact) or class (a membership)._ |
| Term | A defined attribute. | _The property or the class._ |
| Words | A defined attribute. | _The term in words: its label where the ontology gives one._ |
| Table Name | A defined attribute. | _The table whose rows are its facts: one row for each._ |
| Subject Field | A defined attribute. | _The field holding who the fact is said of._ |
| Object Field | A defined attribute. | _The field holding what it links to; none for a class._ |
| Holds Field | A defined attribute. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | A defined attribute. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | A defined attribute. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | A defined attribute. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Example data</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | A defined attribute. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | A defined attribute. | _The property, the two properties or the two classes the check is about._ |
| Table Name | A defined attribute. | _The table whose rows can fail it._ |
| Subject Field | A defined attribute. | _The field holding the first individual._ |
| Object Field | A defined attribute. | _The field holding the second; none for classes._ |
| Flag Field | A defined attribute. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Example data</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | A defined attribute. | _What it says._ |
| Why | A defined attribute. | _Why no formula reads it._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | A defined attribute. | _The class in words._ |
| Intersection of | A defined attribute. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | A defined attribute. | _The property the definition asks about._ |
| On Inverse | True when an empty string. | _TRUE when the property is read backwards._ |
| Has Value | A defined attribute. | _The value, or the individual, the property must have._ |
| Some Values From | A defined attribute. | _The class at least one of the property's values must be of._ |
| Min Count | A defined attribute. | _The least number of the property's values._ |
| Min Count From | A defined attribute. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | A defined attribute. | _The class the counted values must be of._ |
| Max Count | A defined attribute. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | True when an empty string. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>Example data</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 Fact Types

- an **is parent of links** may reference one **individual**
- an **attends link** may reference one **individual**
- an **is friend of links** may reference one **individual**
- an **is spouse of links** may reference one **individual**
- an **is grandparent of links** may reference one **individual**
- an **is sibling of links** may reference one **individual**
- an **is ancestor of links** may reference one **individual**
- an **is classmate of links** may reference one **individual**
- a **plays at link** may reference one **individual**
- a **teaches link** may reference one **individual**
- an **is grandparent of paths** may reference one **is parent of links**

## 2b Reachability Rules

_A reachability rule is a transitive closure: relationships that hold not only
directly but through any chain of the same relationship. The asserted edges are
the single source of truth; the inferred edges are necessary consequences of them._

- **Is Ancestor of Closure** — one is ancestor of links is reachable from another by the **is ancestor of** relationship
  when the second can be reached from the first by following one or more **is ancestor of** edges
  (from its subject to its object), whether directly asserted or reached transitively.
  - An edge is **asserted** when it exists directly in the is ancestor of links; it is **inferred**
    when no direct edge states it but it follows from a chain of asserted edges.
  - The **hop distance** of a reachable pair is the length of the shortest such chain
    (1 for a directly-asserted edge).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Operative Rules

_No operative rules yet. Required fields and foreign keys imply structural
`must`-rules automatically; to declare semantic obligations (`must` / `must not` / `should`), add a **Constraints** table whose rows point at
boolean calculated fields. See the tool README for the column contract._

## 4 Definitional Rules

_All statements express truth in the business domain; they are neither
procedures nor imperatives. "iff" is avoided in favor of "only if" so a
one-directional necessity is not mistaken for an equivalence. A
**⚠︎ mechanical** chip marks a rule whose deterministic wording is faithful
but clunky — a flag for an optional downstream reword pass, not a defect._

| ID | Declarative rule |
|----|------------------|
| **DR-1 Name** | The individual's name is determined by the following priority:<br>1. the individual ID, if the label is blank;<br>2. in all other cases, the label. |
| **DR-2 Is Bandstand** | An individual is considered a bandstand only if the individual is considered a stated bandstand. |
| **DR-3 Attends As Object Count** | An individual's attends as object count is the number of the individual's attends links that attend a holds. |
| **DR-4 Domain Range is on** | An individual's domain range is on when the linked reasoning is on. |
| **DR-5 Is School by Domain** | An individual is considered a school by domain if all of the following hold: the domain range is on flag is set and the attends as object count is greater than 0. |
| **DR-6 Is School** | An individual is considered a school if at least one of the following holds: the stated school flag is set or the school by domain flag is set. |
| **DR-7 Attends As Subject Count** | An individual's attends as subject count is the number of the individual's attends links that attend a holds. |
| **DR-8 Is Student by Domain** | An individual is considered a student by domain if all of the following hold: the domain range is on flag is set and at least one of the following holds: the attends as subject count is greater than 0; the has grade level has a value; or the has role has a value. |
| **DR-9 Is Student** | An individual is considered a student if at least one of the following holds: the stated student flag is set or the student by domain flag is set. |
| **DR-10 Big School Min Size** | An individual's big school min size — taken from the linked reasoning. |
| **DR-11 Big School Count** | An individual's big school count is the number of the individual's attends links that attend a holds and are subject is student. |
| **DR-12 Is Big School** | An individual is considered a big school if all of the following hold: the school flag is set and the big school count is at least the big school min size. |
| **DR-13 Big School Student Count** | An individual's big school student count is the number of the individual's attends links that attend a holds and are object is big school. |
| **DR-14 Is Big School Student** | An individual is considered a big school student if the big school student count is greater than 0. |
| **DR-15 Subclass is on** | An individual's subclass is on when the linked reasoning is on. |
| **DR-16 Is Building by Subclass** | An individual is considered a building by subclass if all of the following hold: the subclass is on flag is set and the school flag is set. |
| **DR-17 Is Building** | An individual is considered building if at least one of the following holds: the stated building flag is set or the building by subclass flag is set. |
| **DR-18 Empty Building Count** | An individual's empty building count is the number of the individual's attends links that attend a holds. |
| **DR-19 Is Empty Building** | An individual is considered empty-building if all of the following hold: the building flag is set and the empty building count is 0. |
| **DR-20 Is Sibling of As Subject Count** | An individual's is sibling of as subject count is the number of the individual's is sibling of links that are sibling of holdses. |
| **DR-21 Is Person by Domain** | An individual is considered a person by domain if all of the following hold: the domain range is on flag is set and at least one of the following holds: the is sibling of as subject count is greater than 0; the has address has a value; the has favorite color has a value; or the is juggler, followed by an empty string has a value. |
| **DR-22 Is Person by Subclass** | An individual is considered a person by subclass if all of the following hold: the subclass is on flag is set and the student flag is set. |
| **DR-23 Is Person** | An individual is considered a person if at least one of the following holds: the stated person flag is set; the person by domain flag is set; or the person by subclass flag is set. |
| **DR-24 Is Teacher** | An individual is considered a teacher only if the individual is considered a stated teacher. |
| **DR-25 Is Bandstand Concluded** | An individual is considered bandstand-concluded if all of the following hold: the bandstand flag is set and the stated bandstand flag is not set. |
| **DR-26 Is Building Concluded** | An individual is considered building-concluded if all of the following hold: the building flag is set and the stated building flag is not set. |
| **DR-27 Is Person Concluded** | An individual is considered person-concluded if all of the following hold: the person flag is set and the stated person flag is not set. |
| **DR-28 Is School Concluded** | An individual is considered school-concluded if all of the following hold: the school flag is set and the stated school flag is not set. |
| **DR-29 Is Student Concluded** | An individual is considered student-concluded if all of the following hold: the student flag is set and the stated student flag is not set. |
| **DR-30 Is Teacher Concluded** | An individual is considered teacher-concluded if all of the following hold: the teacher flag is set and the stated teacher flag is not set. |
| **DR-31 Conclusion Count** | An individual's conclusion count is computed as the count of the following that hold: the bandstand concluded flag is set; the big school flag is set; the big school student flag is set; the building concluded flag is set; the empty building flag is set; the person concluded flag is set; the school concluded flag is set; the student concluded flag is set; and the teacher concluded flag is set. |
| **DR-32 Stated Count** | An individual's stated count is computed as the count of the following that hold: the stated bandstand flag is set; the stated building flag is set; the stated person flag is set; the stated school flag is set; the stated student flag is set; the stated teacher flag is set; the has address has a value; the has favorite color has a value; the has grade level has a value; the has role has a value; and the is juggler, followed by an empty string has a value. |
| **DR-33 Name** | An is parent of links's name is computed as the subject label, followed by “ is parent of ”, followed by the object label. |
| **DR-34 Is Child of is in** | An is parent of links's is child of is in is true when the is parent of links's reasoning is a child of is in. |
| **DR-35 Is Parent of is in** | An is parent of links's is parent of is in when the linked reasoning is a parent of is in. |
| **DR-36 Inverse is on** | An is parent of links's inverse is on when the linked reasoning is on. |
| **DR-37 Is Child of Holds Reversed** | An is parent of links is considered child-of-holds-reversed if at least one of the following holds: all of the following hold: the stated flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; and the subject is not the object or all of the following hold: the stated as inverse flag is set and the child of is in flag is set. |
| **DR-38 Is Parent of Holds** | An is parent of links is considered a parent of holds if at least one of the following holds: all of the following hold: the stated flag is set and the parent of is in flag is set or all of the following hold: the stated as inverse flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; and the subject is not the object. |
| **DR-39 Is Ancestor of is in** | An is parent of links's is ancestor of is in when the linked reasoning is an ancestor of is in. |
| **DR-40 Subproperty is on** | An is parent of links's subproperty is on when the linked reasoning is on. |
| **DR-41 Is Ancestor of Holds** | An is parent of links is considered an ancestor of holds if at least one of the following holds: all of the following hold: the stated flag is set; the ancestor of is in flag is set; the parent of is in flag is set; the subproperty is on flag is set; and the subject is not the object or all of the following hold: the stated as inverse flag is set; the ancestor of is in flag is set; the child of is in flag is set; the parent of is in flag is set; the inverse is on flag is set; the subproperty is on flag is set; and the subject is not the object. |
| **DR-42 Pair Key** | An is parent of links's pair key is computed as the subject, followed by “|”, followed by the object. |
| **DR-43 Reverse Pair Key** | An is parent of links's reverse pair key is computed as the object, followed by “|”, followed by the subject. |
| **DR-44 Is Child of is Concluded Reversed** | An is parent of links is considered child-of-is-concluded-reversed if all of the following hold: the child of holds reversed flag is set and the stated as inverse flag is not set. |
| **DR-45 Is Parent of is Concluded** | An is parent of links is considered parent-of-is-concluded if all of the following hold: the parent of holds flag is set and the stated flag is not set. |
| **DR-46 Is Parent of Meets is Spouse of Count** | An is parent of links's is parent of meets is spouse of count is the number of the is parent of links's is spouse of links that are spouse of holdses. |
| **DR-47 Disjoint is on** | An is parent of links's disjoint is on when the linked reasoning is on. |
| **DR-48 Is Parent of Clashes is Spouse of** | An is parent of links is considered a parent of clashes is spouse of if all of the following hold: the disjoint is on flag is set; the parent of holds flag is set; and the is parent of meets is spouse of count is greater than 0. |
| **DR-49 Subject Label** | An is parent of links's subject label is the name of the is parent of links's subject. |
| **DR-50 Object Label** | An is parent of links's object label is the name of the is parent of links's object. |
| **DR-51 Is Child of is Stated and in** | An is parent of links is considered a child of is stated and in if all of the following hold: the stated as inverse flag is set and the child of is in flag is set. |
| **DR-52 Is Parent of is Stated and in** | An is parent of links is considered a parent of is stated and in if all of the following hold: the stated flag is set and the parent of is in flag is set. |
| **DR-53 Conclusion Count** | An is parent of links's conclusion count is computed as the count of the following that hold: the child of is concluded reversed flag is set and the parent of is concluded flag is set. |
| **DR-54 Contradiction Count** | The is parent of links's contradiction count is determined by the following priority:<br>1. 1, if the parent of clashes is spouse of flag is set;<br>2. in all other cases, 0. |
| **DR-55 Stated Count** | An is parent of links's stated count is computed as the count of the following that hold: the child of is stated and in flag is set and the parent of is stated and in flag is set. |
| **DR-56 Name** | An attends link's name is computed as the subject label, followed by “ attends ”, followed by the object label. |
| **DR-57 Attends is in** | An attends link's attends is in when the linked reasoning is in. |
| **DR-58 Attends Holds** | An attends link is considered to attend a holds if all of the following hold: the stated flag is set and the attends is in flag is set. |
| **DR-59 Subject is Student** | An attends link's subject is student is true when the attends link's subject is a student. |
| **DR-60 Object is Big School** | An attends link's object is big school is true when the attends link's object is a big school. |
| **DR-61 Attends is Concluded** | An attends link is considered to attend is concluded if all of the following hold: the attends holds flag is set and the stated flag is not set. |
| **DR-62 Subject Label** | An attends link's subject label is the name of the attends link's subject. |
| **DR-63 Object Label** | An attends link's object label is the name of the attends link's object. |
| **DR-64 Attends is Stated and in** | An attends link is considered to attend is stated and in if all of the following hold: the stated flag is set and the attends is in flag is set. |
| **DR-65 Conclusion Count** | The attends link's conclusion count is determined by the following priority:<br>1. 1, if the attends is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-66 Stated Count** | The attends link's stated count is determined by the following priority:<br>1. 1, if the attends is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-67 Name** | An is friend of links's name is computed as the subject label, followed by “ is friend of ”, followed by the object label. |
| **DR-68 Is Friend of is in** | An is friend of links's is friend of is in is true when the is friend of links's reasoning is a friend of is in. |
| **DR-69 Is Friend of Stated Here** | An is friend of links is considered a friend of stated here if all of the following hold: the stated flag is set and the friend of is in flag is set. |
| **DR-70 Symmetric is on** | An is friend of links's symmetric is on when the linked reasoning is on. |
| **DR-71 Is Friend of Holds Reversed** | An is friend of links is considered friend-of-holds-reversed if all of the following hold: the stated flag is set; the friend of is in flag is set; the symmetric is on flag is set; and the subject is not the object. |
| **DR-72 Pair Key** | An is friend of links's pair key is computed as the subject, followed by “|”, followed by the object. |
| **DR-73 Reverse Pair Key** | An is friend of links's reverse pair key is computed as the object, followed by “|”, followed by the subject. |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | An is friend of links's is friend of from is friend of links reversed count is the number of the is friend of links's is friend of links that are friend-of-holds-reversed. |
| **DR-75 Is Friend of Holds** | An is friend of links is considered a friend of holds if at least one of the following holds: the friend of stated here flag is set or the is friend of from is friend of links reversed count is greater than 0. |
| **DR-76 Is Friend of is Concluded** | An is friend of links is considered friend-of-is-concluded if all of the following hold: the friend of holds flag is set and the stated flag is not set. |
| **DR-77 Subject Label** | An is friend of links's subject label is the name of the is friend of links's subject. |
| **DR-78 Object Label** | An is friend of links's object label is the name of the is friend of links's object. |
| **DR-79 Is Friend of is Stated and in** | An is friend of links is considered a friend of is stated and in if all of the following hold: the stated flag is set and the friend of is in flag is set. |
| **DR-80 Conclusion Count** | The is friend of links's conclusion count is determined by the following priority:<br>1. 1, if the friend of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-81 Stated Count** | The is friend of links's stated count is determined by the following priority:<br>1. 1, if the friend of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-82 Name** | An is spouse of links's name is computed as the subject label, followed by “ is spouse of ”, followed by the object label. |
| **DR-83 Is Spouse of is in** | An is spouse of links's is spouse of is in is true when the is spouse of links's reasoning is a spouse of is in. |
| **DR-84 Is Spouse of Stated Here** | An is spouse of links is considered a spouse of stated here if all of the following hold: the stated flag is set and the spouse of is in flag is set. |
| **DR-85 Symmetric is on** | An is spouse of links's symmetric is on when the linked reasoning is on. |
| **DR-86 Is Spouse of Holds Reversed** | An is spouse of links is considered spouse-of-holds-reversed if all of the following hold: the stated flag is set; the spouse of is in flag is set; the symmetric is on flag is set; and the subject is not the object. |
| **DR-87 Pair Key** | An is spouse of links's pair key is computed as the subject, followed by “|”, followed by the object. |
| **DR-88 Reverse Pair Key** | An is spouse of links's reverse pair key is computed as the object, followed by “|”, followed by the subject. |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | An is spouse of links's is spouse of from is spouse of links reversed count is the number of the is spouse of links's is spouse of links that are spouse-of-holds-reversed. |
| **DR-90 Is Spouse of Holds** | An is spouse of links is considered a spouse of holds if at least one of the following holds: the spouse of stated here flag is set or the is spouse of from is spouse of links reversed count is greater than 0. |
| **DR-91 Is Spouse of is Concluded** | An is spouse of links is considered spouse-of-is-concluded if all of the following hold: the spouse of holds flag is set and the stated flag is not set. |
| **DR-92 Subject Label** | An is spouse of links's subject label is the name of the is spouse of links's subject. |
| **DR-93 Object Label** | An is spouse of links's object label is the name of the is spouse of links's object. |
| **DR-94 Is Spouse of is Stated and in** | An is spouse of links is considered a spouse of is stated and in if all of the following hold: the stated flag is set and the spouse of is in flag is set. |
| **DR-95 Conclusion Count** | The is spouse of links's conclusion count is determined by the following priority:<br>1. 1, if the spouse of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-96 Stated Count** | The is spouse of links's stated count is determined by the following priority:<br>1. 1, if the spouse of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-97 Name** | An is grandparent of links's name is computed as the subject label, followed by “ is grandparent of ”, followed by the object label. |
| **DR-98 Is Grandparent of is in** | An is grandparent of links's is grandparent of is in when the linked reasoning is a grandparent of is in. |
| **DR-99 Is Grandparent of Stated Here** | An is grandparent of links is considered a grandparent of stated here if all of the following hold: the stated flag is set and the grandparent of is in flag is set. |
| **DR-100 Pair Key** | An is grandparent of links's pair key is computed as the subject, followed by “|”, followed by the object. |
| **DR-101 Reverse Pair Key** | An is grandparent of links's reverse pair key is computed as the object, followed by “|”, followed by the subject. |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | An is grandparent of links's is grandparent of from is grandparent of paths count is the number of the is grandparent of links's is grandparent of paths that are grandparent of holdses. |
| **DR-103 Is Grandparent of Holds** | An is grandparent of links is considered a grandparent of holds if at least one of the following holds: the grandparent of stated here flag is set or the is grandparent of from is grandparent of paths count is greater than 0. |
| **DR-104 Is Grandparent of is Concluded** | An is grandparent of links is considered grandparent-of-is-concluded if all of the following hold: the grandparent of holds flag is set and the stated flag is not set. |
| **DR-105 Subject Label** | An is grandparent of links's subject label is the name of the is grandparent of links's subject. |
| **DR-106 Object Label** | An is grandparent of links's object label is the name of the is grandparent of links's object. |
| **DR-107 Is Grandparent of is Stated and in** | An is grandparent of links is considered a grandparent of is stated and in if all of the following hold: the stated flag is set and the grandparent of is in flag is set. |
| **DR-108 Conclusion Count** | The is grandparent of links's conclusion count is determined by the following priority:<br>1. 1, if the grandparent of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-109 Stated Count** | The is grandparent of links's stated count is determined by the following priority:<br>1. 1, if the grandparent of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-110 Name** | An is sibling of links's name is computed as the subject label, followed by “ is sibling of ”, followed by the object label. |
| **DR-111 Is Sibling of is in** | An is sibling of links's is sibling of is in is true when the is sibling of links's reasoning is a sibling of is in. |
| **DR-112 Is Sibling of Stated Here** | An is sibling of links is considered a sibling of stated here if all of the following hold: the stated flag is set and the sibling of is in flag is set. |
| **DR-113 Symmetric is on** | An is sibling of links's symmetric is on when the linked reasoning is on. |
| **DR-114 Is Sibling of Holds Reversed** | An is sibling of links is considered sibling-of-holds-reversed if all of the following hold: the stated flag is set; the sibling of is in flag is set; the symmetric is on flag is set; and the subject is not the object. |
| **DR-115 Pair Key** | An is sibling of links's pair key is computed as the subject, followed by “|”, followed by the object. |
| **DR-116 Reverse Pair Key** | An is sibling of links's reverse pair key is computed as the object, followed by “|”, followed by the subject. |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | An is sibling of links's is sibling of from is sibling of links reversed count is the number of the is sibling of links's is sibling of links that are sibling-of-holds-reversed. |
| **DR-118 Is Sibling of Holds** | An is sibling of links is considered a sibling of holds if at least one of the following holds: the sibling of stated here flag is set or the is sibling of from is sibling of links reversed count is greater than 0. |
| **DR-119 Is Sibling of is Concluded** | An is sibling of links is considered sibling-of-is-concluded if all of the following hold: the sibling of holds flag is set and the stated flag is not set. |
| **DR-120 Subject Label** | An is sibling of links's subject label is the name of the is sibling of links's subject. |
| **DR-121 Object Label** | An is sibling of links's object label is the name of the is sibling of links's object. |
| **DR-122 Is Sibling of is Stated and in** | An is sibling of links is considered a sibling of is stated and in if all of the following hold: the stated flag is set and the sibling of is in flag is set. |
| **DR-123 Conclusion Count** | The is sibling of links's conclusion count is determined by the following priority:<br>1. 1, if the sibling of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-124 Stated Count** | The is sibling of links's stated count is determined by the following priority:<br>1. 1, if the sibling of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-125 Name** | An is ancestor of links's name is computed as the subject label, followed by “ is ancestor of ”, followed by the object label. |
| **DR-126 Is Ancestor of is in** | An is ancestor of links's is ancestor of is in when the linked reasoning is an ancestor of is in. |
| **DR-127 Is Ancestor of Stated Here** | An is ancestor of links is considered an ancestor of stated here if all of the following hold: the stated flag is set and the ancestor of is in flag is set. |
| **DR-128 Pair Key** | An is ancestor of links's pair key is computed as the subject, followed by “|”, followed by the object. |
| **DR-129 Reverse Pair Key** | An is ancestor of links's reverse pair key is computed as the object, followed by “|”, followed by the subject. |
| **DR-130 Is Ancestor of From is Parent of Links Count** | An is ancestor of links's is ancestor of from is parent of links count is the number of the is ancestor of links's is parent of links that are ancestor of holdses. |
| **DR-131 Holds Directly** | An is ancestor of links is considered to hold a directly if at least one of the following holds: the ancestor of stated here flag is set or the is ancestor of from is parent of links count is greater than 0. |
| **DR-132 Is Ancestor of Reach Count** | An is ancestor of links's is ancestor of reach count is the number of vw is ancestor of links closure where holds directly related to the is ancestor of links. |
| **DR-133 Transitive is on** | An is ancestor of links's transitive is on when the linked reasoning is on. |
| **DR-134 Is Ancestor of Holds** | An is ancestor of links is considered an ancestor of holds if at least one of the following holds: the holds directly flag is set or all of the following hold: the transitive is on flag is set and the is ancestor of reach count is greater than 0. |
| **DR-135 Is Ancestor of is Concluded** | An is ancestor of links is considered ancestor-of-is-concluded if all of the following hold: the ancestor of holds flag is set and the stated flag is not set. |
| **DR-136 Subject Label** | An is ancestor of links's subject label is the name of the is ancestor of links's subject. |
| **DR-137 Object Label** | An is ancestor of links's object label is the name of the is ancestor of links's object. |
| **DR-138 Is Ancestor of is Stated and in** | An is ancestor of links is considered an ancestor of is stated and in if all of the following hold: the stated flag is set and the ancestor of is in flag is set. |
| **DR-139 Conclusion Count** | The is ancestor of links's conclusion count is determined by the following priority:<br>1. 1, if the ancestor of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-140 Stated Count** | The is ancestor of links's stated count is determined by the following priority:<br>1. 1, if the ancestor of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-141 Name** | An is classmate of links's name is computed as the subject label, followed by “ is classmate of ”, followed by the object label. |
| **DR-142 Is Classmate of is in** | An is classmate of links's is classmate of is in when the linked reasoning is a classmate of is in. |
| **DR-143 Is Classmate of Stated Here** | An is classmate of links is considered a classmate of stated here if all of the following hold: the stated flag is set and the classmate of is in flag is set. |
| **DR-144 Symmetric is on** | An is classmate of links's symmetric is on when the linked reasoning is on. |
| **DR-145 Is Classmate of Holds Reversed** | An is classmate of links is considered classmate-of-holds-reversed if all of the following hold: the stated flag is set; the classmate of is in flag is set; the symmetric is on flag is set; and the subject is not the object. |
| **DR-146 Pair Key** | An is classmate of links's pair key is computed as the subject, followed by “|”, followed by the object. |
| **DR-147 Reverse Pair Key** | An is classmate of links's reverse pair key is computed as the object, followed by “|”, followed by the subject. |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | An is classmate of links's is classmate of from is classmate of links reversed count is the number of the is classmate of links's is classmate of links that are classmate-of-holds-reversed. |
| **DR-149 Is Classmate of Holds** | An is classmate of links is considered a classmate of holds if at least one of the following holds: the classmate of stated here flag is set or the is classmate of from is classmate of links reversed count is greater than 0. |
| **DR-150 Is Classmate of is Concluded** | An is classmate of links is considered classmate-of-is-concluded if all of the following hold: the classmate of holds flag is set and the stated flag is not set. |
| **DR-151 Subject Label** | An is classmate of links's subject label is the name of the is classmate of links's subject. |
| **DR-152 Object Label** | An is classmate of links's object label is the name of the is classmate of links's object. |
| **DR-153 Is Classmate of is Stated and in** | An is classmate of links is considered a classmate of is stated and in if all of the following hold: the stated flag is set and the classmate of is in flag is set. |
| **DR-154 Conclusion Count** | The is classmate of links's conclusion count is determined by the following priority:<br>1. 1, if the classmate of is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-155 Stated Count** | The is classmate of links's stated count is determined by the following priority:<br>1. 1, if the classmate of is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-156 Name** | A plays at link's name is computed as the subject label, followed by “ plays at ”, followed by the object label. |
| **DR-157 Plays At is in** | A plays at link's plays at is in when the linked reasoning is in. |
| **DR-158 Plays At Holds** | A plays at link is considered to play at holds if all of the following hold: the stated flag is set and the plays at is in flag is set. |
| **DR-159 Plays At is Concluded** | A plays at link is considered to play at is concluded if all of the following hold: the plays at holds flag is set and the stated flag is not set. |
| **DR-160 Subject Label** | A plays at link's subject label is the name of the plays at link's subject. |
| **DR-161 Object Label** | A plays at link's object label is the name of the plays at link's object. |
| **DR-162 Plays At is Stated and in** | A plays at link is considered to play at is stated and in if all of the following hold: the stated flag is set and the plays at is in flag is set. |
| **DR-163 Conclusion Count** | The plays at link's conclusion count is determined by the following priority:<br>1. 1, if the plays at is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-164 Stated Count** | The plays at link's stated count is determined by the following priority:<br>1. 1, if the plays at is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-165 Name** | A teaches link's name is computed as the subject label, followed by “ teaches ”, followed by the object label. |
| **DR-166 Teaches is in** | A teaches link's teaches is in when the linked reasoning is in. |
| **DR-167 Teaches Holds** | A teaches link is considered to teache a holds if all of the following hold: the stated flag is set and the teaches is in flag is set. |
| **DR-168 Teaches is Concluded** | A teaches link is considered to teache is concluded if all of the following hold: the teaches holds flag is set and the stated flag is not set. |
| **DR-169 Subject Label** | A teaches link's subject label is the name of the teaches link's subject. |
| **DR-170 Object Label** | A teaches link's object label is the name of the teaches link's object. |
| **DR-171 Teaches is Stated and in** | A teaches link is considered to teache is stated and in if all of the following hold: the stated flag is set and the teaches is in flag is set. |
| **DR-172 Conclusion Count** | The teaches link's conclusion count is determined by the following priority:<br>1. 1, if the teaches is concluded flag is set;<br>2. in all other cases, 0. |
| **DR-173 Stated Count** | The teaches link's stated count is determined by the following priority:<br>1. 1, if the teaches is stated and in flag is set;<br>2. in all other cases, 0. |
| **DR-174 Attends Links Conclusion Count** | A reasoning's attends links conclusion count is the total conclusion count across the attends links related to the reasoning. |
| **DR-175 Attends Links Stated Count** | A reasoning's attends links stated count is the total stated count across the attends links related to the reasoning. |
| **DR-176 Individuals Conclusion Count** | A reasoning's individuals conclusion count is the total conclusion count across the individuals related to the reasoning. |
| **DR-177 Individuals Stated Count** | A reasoning's individuals stated count is the total stated count across the individuals related to the reasoning. |
| **DR-178 Is Ancestor of Links Conclusion Count** | A reasoning's is ancestor of links conclusion count is the total conclusion count across the is ancestor of links related to the reasoning. |
| **DR-179 Is Ancestor of Links Stated Count** | A reasoning's is ancestor of links stated count is the total stated count across the is ancestor of links related to the reasoning. |
| **DR-180 Is Classmate of Links Conclusion Count** | A reasoning's is classmate of links conclusion count is the total conclusion count across the is classmate of links related to the reasoning. |
| **DR-181 Is Classmate of Links Stated Count** | A reasoning's is classmate of links stated count is the total stated count across the is classmate of links related to the reasoning. |
| **DR-182 Is Friend of Links Conclusion Count** | A reasoning's is friend of links conclusion count is the total conclusion count across the is friend of links related to the reasoning. |
| **DR-183 Is Friend of Links Stated Count** | A reasoning's is friend of links stated count is the total stated count across the is friend of links related to the reasoning. |
| **DR-184 Is Grandparent of Links Conclusion Count** | A reasoning's is grandparent of links conclusion count is the total conclusion count across the is grandparent of links related to the reasoning. |
| **DR-185 Is Grandparent of Links Stated Count** | A reasoning's is grandparent of links stated count is the total stated count across the is grandparent of links related to the reasoning. |
| **DR-186 Is Parent of Links Conclusion Count** | A reasoning's is parent of links conclusion count is the total conclusion count across the is parent of links related to the reasoning. |
| **DR-187 Is Parent of Links Contradiction Count** | A reasoning's is parent of links contradiction count is the total contradiction count across the is parent of links related to the reasoning. |
| **DR-188 Is Parent of Links Stated Count** | A reasoning's is parent of links stated count is the total stated count across the is parent of links related to the reasoning. |
| **DR-189 Is Sibling of Links Conclusion Count** | A reasoning's is sibling of links conclusion count is the total conclusion count across the is sibling of links related to the reasoning. |
| **DR-190 Is Sibling of Links Stated Count** | A reasoning's is sibling of links stated count is the total stated count across the is sibling of links related to the reasoning. |
| **DR-191 Is Spouse of Links Conclusion Count** | A reasoning's is spouse of links conclusion count is the total conclusion count across the is spouse of links related to the reasoning. |
| **DR-192 Is Spouse of Links Stated Count** | A reasoning's is spouse of links stated count is the total stated count across the is spouse of links related to the reasoning. |
| **DR-193 Plays At Links Conclusion Count** | A reasoning's plays at links conclusion count is the total conclusion count across the plays at links related to the reasoning. |
| **DR-194 Plays At Links Stated Count** | A reasoning's plays at links stated count is the total stated count across the plays at links related to the reasoning. |
| **DR-195 Teaches Links Conclusion Count** | A reasoning's teaches links conclusion count is the total conclusion count across the teaches links related to the reasoning. |
| **DR-196 Teaches Links Stated Count** | A reasoning's teaches links stated count is the total stated count across the teaches links related to the reasoning. |
| **DR-197 Count of Stated Facts** | A reasoning's count of stated facts is computed as the attends links stated count plus the individuals stated count plus the is ancestor of links stated count plus the is classmate of links stated count plus the is friend of links stated count plus the is grandparent of links stated count plus the is parent of links stated count plus the is sibling of links stated count plus the is spouse of links stated count plus the plays at links stated count plus the teaches links stated count. |
| **DR-198 Count of Conclusions** | A reasoning's count of conclusions is computed as the attends links conclusion count plus the individuals conclusion count plus the is ancestor of links conclusion count plus the is classmate of links conclusion count plus the is friend of links conclusion count plus the is grandparent of links conclusion count plus the is parent of links conclusion count plus the is sibling of links conclusion count plus the is spouse of links conclusion count plus the plays at links conclusion count plus the teaches links conclusion count. |
| **DR-199 Count of Contradictions** | A reasoning's count of contradictions is the same as its is parent of links contradiction count. |
| **DR-200 Count of Violations** | A reasoning's count of violations is computed as 0. |
| **DR-201 Is Consistent** | A reasoning is considered consistent if all of the following hold: the count of contradictions is 0 and the count of violations is 0. |
| **DR-202 Name** | An is grandparent of paths's name is computed as the path start label, followed by “ is grandparent of ”, followed by the path end label, followed by “ through ”, followed by the middle label. |
| **DR-203 Path Start** | An is grandparent of paths's path start is the subject of the is grandparent of paths's upper. |
| **DR-204 Middle** | An is grandparent of paths's middle is the object of the is grandparent of paths's upper. |
| **DR-205 Lower Start** | An is grandparent of paths's lower start is the subject of the is grandparent of paths's lower. |
| **DR-206 Path End** | An is grandparent of paths's path end is the object of the is grandparent of paths's lower. |
| **DR-207 Upper Holds** | An is grandparent of paths's upper holds is true when the is grandparent of paths's upper is a parent of holds. |
| **DR-208 Lower Holds** | An is grandparent of paths's lower holds is true when the is grandparent of paths's lower is a parent of holds. |
| **DR-209 Meets** | An is grandparent of paths is considered to meet if all of the following hold: the middle is the lower start and the path start is not the path end. |
| **DR-210 Chain is on** | An is grandparent of paths's chain is on when the linked reasoning is on. |
| **DR-211 Holds** | An is grandparent of paths is considered to hold if all of the following hold: the meets flag is set; the chain is on flag is set; the upper holds flag is set; and the lower holds flag is set. |
| **DR-212 Is Grandparent of is in** | An is grandparent of paths's is grandparent of is in when the linked reasoning is a grandparent of is in. |
| **DR-213 Is Grandparent of Holds** | An is grandparent of paths is considered a grandparent of holds if all of the following hold: the holds flag is set and the grandparent of is in flag is set. |
| **DR-214 Pair Key** | An is grandparent of paths's pair key is computed as the path start, followed by “|”, followed by the path end. |
| **DR-215 Reverse Pair Key** | An is grandparent of paths's reverse pair key is computed as the path end, followed by “|”, followed by the path start. |
| **DR-216 Path Start Label** | An is grandparent of paths's path start label is the subject label of the is grandparent of paths's upper. |
| **DR-217 Middle Label** | An is grandparent of paths's middle label is the object label of the is grandparent of paths's upper. |
| **DR-218 Path End Label** | An is grandparent of paths's path end label is the object label of the is grandparent of paths's lower. |

## 5 Traceability to Schema

_The expression column is the rule's definition in Docs notation —
the same logic the rulebook stores, written for a business reader._

| Schema element | Kind | Expression |
|----------------|------|------------|
| **Individuals.Name** | formula | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | formula | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | lookup | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | formula | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | formula | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | formula | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | formula | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | lookup | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | formula | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | formula | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | lookup | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | formula | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | formula | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | formula | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | rollup | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | formula | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | formula | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | formula | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | formula | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | formula | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | formula | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | formula | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | formula | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | formula | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | formula | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | formula | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | formula | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | formula | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | lookup | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | lookup | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | lookup | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | formula | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | formula | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | lookup | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | lookup | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | formula | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | formula | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | formula | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | formula | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | formula | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | rollup | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | lookup | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | formula | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | formula | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | formula | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | formula | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | formula | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | formula | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | formula | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | lookup | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | formula | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | lookup | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | lookup | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | formula | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | formula | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | formula | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | formula | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | formula | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | lookup | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | formula | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | formula | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | formula | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | formula | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | rollup | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | formula | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | formula | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | formula | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | formula | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | formula | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | formula | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | lookup | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | formula | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | formula | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | formula | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | formula | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | rollup | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | formula | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | formula | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | formula | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | formula | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | formula | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | formula | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | lookup | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | formula | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | formula | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | formula | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | rollup | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | formula | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | formula | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | formula | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | formula | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | formula | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | formula | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | lookup | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | formula | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | formula | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | formula | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | formula | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | rollup | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | formula | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | formula | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | formula | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | formula | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | formula | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | formula | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | lookup | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | formula | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | formula | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | formula | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | rollup | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | formula | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | rollup | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | lookup | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | formula | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | formula | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | formula | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | formula | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | formula | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | formula | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | lookup | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | formula | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | lookup | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | formula | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | formula | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | formula | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | rollup | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | formula | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | formula | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | formula | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | formula | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | formula | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | formula | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | lookup | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | formula | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | formula | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | formula | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | formula | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | formula | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | formula | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | lookup | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | formula | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | formula | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | lookup | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | lookup | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | formula | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | formula | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | formula | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | rollup | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | rollup | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | rollup | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | rollup | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | rollup | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | rollup | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | rollup | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | rollup | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | rollup | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | rollup | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | rollup | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | rollup | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | rollup | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | rollup | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | rollup | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | rollup | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | rollup | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | rollup | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | rollup | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | rollup | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | rollup | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | rollup | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | rollup | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formula | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | formula | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | formula | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | formula | `0` |
| **Reasoning.IsConsistent** | formula | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | formula | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | lookup | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | lookup | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | lookup | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | lookup | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | lookup | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | lookup | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | formula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | lookup | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | lookup | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | formula | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | formula | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | formula | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | lookup | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | lookup | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | lookup | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — the declarative business-rule notation created by **Ronald G. Ross**, following the conventions of **SBVR** — is coming soon. Until then this page shows the regular documentation. [www.RonRoss.info](https://www.RonRoss.info)
