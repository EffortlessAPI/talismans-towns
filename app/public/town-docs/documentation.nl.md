# 📘 Effortless Towns, with a rulebook underneath — Documentatie

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Declaratieve bedrijfsregels, gegenereerd uit het regelboek. Elke uitspraak
> drukt een waarheid van het bedrijfsdomein uit — het is geen procedure en geen
> imperatief. De formules van het regelboek zijn de enige bron van waarheid;
> dit document is hun lezing in klare taal.

## 1 Bedrijfsvocabulaire

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Bepaald op prioriteit: de individual ID als de label leeg is; in alle andere gevallen de label. | _The individual's label, or its id when it has none._ |
| Label | Een gedefinieerd attribuut. | _Its rdfs:label._ |
| Is Stated Bandstand | Waar wanneer een lege tekenreeks. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Waar wanneer een lege tekenreeks. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Waar wanneer een lege tekenreeks. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Waar wanneer een lege tekenreeks. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Waar wanneer een lege tekenreeks. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Waar wanneer een lege tekenreeks. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Een gedefinieerd attribuut. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Een gedefinieerd attribuut. | _hasAddress._ |
| Has Favorite Color | Een gedefinieerd attribuut. | _hasFavoriteColor._ |
| Has Grade Level | Een gedefinieerd attribuut. | _hasGradeLevel._ |
| Has Role | Een gedefinieerd attribuut. | _hasRole._ |
| Is Juggler | Waar wanneer een lege tekenreeks. | _isJuggler._ |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | Waar wanneer de vlag ‘stated bandstand’ is gezet. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Het aantal attends links van de individual dat voldoen aan: holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Waar wanneer al het volgende geldt: de vlag ‘domain range is on’ is gezet en de attends as object count groter is dan 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | Waar wanneer ten minste één van het volgende geldt: de vlag ‘stated school’ is gezet of de vlag ‘school by domain’ is gezet. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Het aantal attends links van de individual dat voldoen aan: holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Waar wanneer al het volgende geldt: de vlag ‘domain range is on’ is gezet en ten minste één van het volgende geldt: de attends as subject count groter is dan 0; de has grade level een waarde heeft; of de has role een waarde heeft. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | Waar wanneer ten minste één van het volgende geldt: de vlag ‘stated student’ is gezet of de vlag ‘student by domain’ is gezet. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Overgenomen van de gekoppelde reasoning. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Het aantal attends links van de individual dat voldoen aan: holds en subject is student zijn. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | Waar wanneer al het volgende geldt: de vlag ‘school’ is gezet en de big school count ten minste de big school min size is. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Het aantal attends links van de individual dat voldoen aan: holds en object is big school zijn. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | Waar wanneer de big school student count groter is dan 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Waar wanneer al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘school’ is gezet. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | Waar wanneer ten minste één van het volgende geldt: de vlag ‘stated building’ is gezet of de vlag ‘building by subclass’ is gezet. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | Het aantal attends links van de individual dat voldoen aan: holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | Waar wanneer al het volgende geldt: de vlag ‘building’ is gezet en de empty building count 0 is. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | Het aantal is sibling of links van de individual dat sibling of holds zijn. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | Waar wanneer al het volgende geldt: de vlag ‘domain range is on’ is gezet en ten minste één van het volgende geldt: de is sibling of as subject count groter is dan 0; de has address een waarde heeft; de has favorite color een waarde heeft; of de is juggler, gevolgd door een lege tekenreeks een waarde heeft. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Waar wanneer al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘student’ is gezet. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | Waar wanneer ten minste één van het volgende geldt: de vlag ‘stated person’ is gezet; de vlag ‘person by domain’ is gezet; of de vlag ‘person by subclass’ is gezet. | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | Waar wanneer de vlag ‘stated teacher’ is gezet. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Waar wanneer al het volgende geldt: de vlag ‘bandstand’ is gezet en de vlag ‘stated bandstand’ niet is gezet. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Waar wanneer al het volgende geldt: de vlag ‘building’ is gezet en de vlag ‘stated building’ niet is gezet. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Waar wanneer al het volgende geldt: de vlag ‘person’ is gezet en de vlag ‘stated person’ niet is gezet. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Waar wanneer al het volgende geldt: de vlag ‘school’ is gezet en de vlag ‘stated school’ niet is gezet. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Waar wanneer al het volgende geldt: de vlag ‘student’ is gezet en de vlag ‘stated student’ niet is gezet. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Waar wanneer al het volgende geldt: de vlag ‘teacher’ is gezet en de vlag ‘stated teacher’ niet is gezet. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | Berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘bandstand concluded’ is gezet; de vlag ‘big school’ is gezet; de vlag ‘big school student’ is gezet; de vlag ‘building concluded’ is gezet; de vlag ‘empty building’ is gezet; de vlag ‘person concluded’ is gezet; de vlag ‘school concluded’ is gezet; de vlag ‘student concluded’ is gezet; en de vlag ‘teacher concluded’ is gezet. | _How many conclusions are counted on this row._ |
| Stated Count | Berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘stated bandstand’ is gezet; de vlag ‘stated building’ is gezet; de vlag ‘stated person’ is gezet; de vlag ‘stated school’ is gezet; de vlag ‘stated student’ is gezet; de vlag ‘stated teacher’ is gezet; de has address een waarde heeft; de has favorite color een waarde heeft; de has grade level een waarde heeft; de has role een waarde heeft; en de is juggler, gevolgd door een lege tekenreeks een waarde heeft. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is parent of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Waar wanneer een lege tekenreeks. | — |
| Is Stated As Inverse | Waar wanneer een lege tekenreeks. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Waar wanneer de gekoppelde reasoning is een child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Waar wanneer de gekoppelde reasoning is een parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Waar wanneer ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; en de subject niet de object is of al het volgende geldt: de vlag ‘stated as inverse’ is gezet en de vlag ‘child of is in’ is gezet. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Waar wanneer ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent of is in’ is gezet of al het volgende geldt: de vlag ‘stated as inverse’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Waar wanneer de gekoppelde reasoning is een ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Waar wanneer ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘ancestor of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is of al het volgende geldt: de vlag ‘stated as inverse’ is gezet; de vlag ‘ancestor of is in’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | Berekend als de subject, gevolgd door ‘|’, gevolgd door de object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berekend als de object, gevolgd door ‘|’, gevolgd door de subject. | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | Waar wanneer al het volgende geldt: de vlag ‘child of holds reversed’ is gezet en de vlag ‘stated as inverse’ niet is gezet. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘parent of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Het aantal is spouse of links van de is parent of links dat spouse of holds zijn. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Waar wanneer al het volgende geldt: de vlag ‘disjoint is on’ is gezet; de vlag ‘parent of holds’ is gezet; en de is parent of meets is spouse of count groter is dan 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | De name van de gekoppelde subject van de is parent of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is parent of links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated as inverse’ is gezet en de vlag ‘child of is in’ is gezet. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent of is in’ is gezet. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘child of is concluded reversed’ is gezet en de vlag ‘parent of is concluded’ is gezet. | _How many conclusions are counted on this row._ |
| Contradiction Count | Bepaald op prioriteit: 1 als de vlag ‘parent of clashes is spouse of’ is gezet; in alle andere gevallen 0. | _How many contradictions this row shows._ |
| Stated Count | Berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘child of is stated and in’ is gezet en de vlag ‘parent of is stated and in’ is gezet. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ attends ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Waar wanneer een lege tekenreeks. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Waar wanneer de gekoppelde reasoning is in. | _Whether attends is part of the ontology._ |
| Attends Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘attends is in’ is gezet. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Waar wanneer de gekoppelde subject is een student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Waar wanneer de gekoppelde object is een big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Waar wanneer al het volgende geldt: de vlag ‘attends holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de attends link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de attends link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘attends is in’ is gezet. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘attends is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘attends is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is friend of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Waar wanneer een lege tekenreeks. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Waar wanneer de gekoppelde reasoning is een friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘friend of is in’ is gezet. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘friend of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Berekend als de subject, gevolgd door ‘|’, gevolgd door de object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berekend als de object, gevolgd door ‘|’, gevolgd door de subject. | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | Het aantal is friend of links van de is friend of links dat friend of holds reversed zijn. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘friend of stated here’ is gezet of de is friend of from is friend of links reversed count groter is dan 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘friend of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is friend of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is friend of links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘friend of is in’ is gezet. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘friend of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘friend of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is spouse of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Waar wanneer een lege tekenreeks. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Waar wanneer de gekoppelde reasoning is een spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse of is in’ is gezet. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘spouse of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Berekend als de subject, gevolgd door ‘|’, gevolgd door de object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berekend als de object, gevolgd door ‘|’, gevolgd door de subject. | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | Het aantal is spouse of links van de is spouse of links dat spouse of holds reversed zijn. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘spouse of stated here’ is gezet of de is spouse of from is spouse of links reversed count groter is dan 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘spouse of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is spouse of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is spouse of links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse of is in’ is gezet. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘spouse of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘spouse of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is grandparent of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Waar wanneer een lege tekenreeks. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Waar wanneer de gekoppelde reasoning is een grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘grandparent of is in’ is gezet. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | Berekend als de subject, gevolgd door ‘|’, gevolgd door de object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berekend als de object, gevolgd door ‘|’, gevolgd door de subject. | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | Het aantal is grandparent of paths van de is grandparent of links dat grandparent of holds zijn. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘grandparent of stated here’ is gezet of de is grandparent of from is grandparent of paths count groter is dan 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘grandparent of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is grandparent of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is grandparent of links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘grandparent of is in’ is gezet. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘grandparent of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘grandparent of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is sibling of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Waar wanneer een lege tekenreeks. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Waar wanneer de gekoppelde reasoning is een sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘sibling of is in’ is gezet. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘sibling of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Berekend als de subject, gevolgd door ‘|’, gevolgd door de object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berekend als de object, gevolgd door ‘|’, gevolgd door de subject. | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | Het aantal is sibling of links van de is sibling of links dat sibling of holds reversed zijn. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘sibling of stated here’ is gezet of de is sibling of from is sibling of links reversed count groter is dan 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘sibling of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is sibling of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is sibling of links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘sibling of is in’ is gezet. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘sibling of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘sibling of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is ancestor of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Waar wanneer een lege tekenreeks. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Waar wanneer de gekoppelde reasoning is een ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘ancestor of is in’ is gezet. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | Berekend als de subject, gevolgd door ‘|’, gevolgd door de object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berekend als de object, gevolgd door ‘|’, gevolgd door de subject. | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | Het aantal is parent of links van de is ancestor of links dat ancestor of holds zijn. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Waar wanneer ten minste één van het volgende geldt: de vlag ‘ancestor of stated here’ is gezet of de is ancestor of from is parent of links count groter is dan 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Een gedefinieerd attribuut. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Het aantal vw is ancestor of links closure where holds directly dat is gekoppeld aan de is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘holds directly’ is gezet of al het volgende geldt: de vlag ‘transitive is on’ is gezet en de is ancestor of reach count groter is dan 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘ancestor of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is ancestor of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is ancestor of links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘ancestor of is in’ is gezet. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘ancestor of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘ancestor of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ is classmate of ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Waar wanneer een lege tekenreeks. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Waar wanneer de gekoppelde reasoning is een classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘classmate of is in’ is gezet. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘classmate of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Berekend als de subject, gevolgd door ‘|’, gevolgd door de object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berekend als de object, gevolgd door ‘|’, gevolgd door de subject. | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | Het aantal is classmate of links van de is classmate of links dat classmate of holds reversed zijn. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Waar wanneer ten minste één van het volgende geldt: de vlag ‘classmate of stated here’ is gezet of de is classmate of from is classmate of links reversed count groter is dan 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Waar wanneer al het volgende geldt: de vlag ‘classmate of holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de is classmate of links. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de is classmate of links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘classmate of is in’ is gezet. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘classmate of is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘classmate of is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ plays at ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Waar wanneer een lege tekenreeks. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Waar wanneer de gekoppelde reasoning is in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘plays at is in’ is gezet. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Waar wanneer al het volgende geldt: de vlag ‘plays at holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de plays at link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de plays at link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘plays at is in’ is gezet. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘plays at is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘plays at is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Berekend als de subject label, gevolgd door ‘ teaches ’, gevolgd door de object label. | _The row in words._ |
| Subject | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Is Stated | Waar wanneer een lege tekenreeks. | — |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Waar wanneer de gekoppelde reasoning is in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches is in’ is gezet. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Waar wanneer al het volgende geldt: de vlag ‘teaches holds’ is gezet en de vlag ‘stated’ niet is gezet. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | De name van de gekoppelde subject van de teaches link. | _The name of the individual the row begins at._ |
| Object Label | De name van de gekoppelde object van de teaches link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Waar wanneer al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches is in’ is gezet. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Bepaald op prioriteit: 1 als de vlag ‘teaches is concluded’ is gezet; in alle andere gevallen 0. | _How many conclusions are counted on this row._ |
| Stated Count | Bepaald op prioriteit: 1 als de vlag ‘teaches is stated and in’ is gezet; in alle andere gevallen 0. | _How many facts this row states._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Table** | Een ERB table wordt geïdentificeerd door zijn table name. | — |
| Table Name | Een gedefinieerd attribuut. | — |
| Ontology Role | Een gedefinieerd attribuut. | — |
| Ontology Label | Een gedefinieerd attribuut. | — |
| Rdfs Label | Een gedefinieerd attribuut. | — |
| Subject Field | Een gedefinieerd attribuut. | — |
| Object Field | Een gedefinieerd attribuut. | — |
| Value Field | Een gedefinieerd attribuut. | — |
| Stated Field | Een gedefinieerd attribuut. | — |
| Inverse Label | Een gedefinieerd attribuut. | — |
| Inverse Rdfs Label | Een gedefinieerd attribuut. | — |
| Inverse Stated Field | Een gedefinieerd attribuut. | — |
| Is Symmetric | Waar wanneer een lege tekenreeks. | — |
| Is Transitive | Waar wanneer een lege tekenreeks. | — |
| Is Functional | Waar wanneer een lege tekenreeks. | — |
| Is Irreflexive | Waar wanneer een lege tekenreeks. | — |
| Is Asymmetric | Waar wanneer een lege tekenreeks. | — |
| Sub Property of | Een gedefinieerd attribuut. | — |
| Disjoint With | Een gedefinieerd attribuut. | — |
| Chain of | Een gedefinieerd attribuut. | — |
| Domain Class | Een gedefinieerd attribuut. | — |
| Range Class | Een gedefinieerd attribuut. | — |

<details open>
<summary>Voorbeeldgegevens</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Field** | Een ERB field wordt geïdentificeerd door zijn ERB table. | — |
| ERB Table | Een gedefinieerd attribuut. | — |
| Field Name | Een gedefinieerd attribuut. | — |
| Ontology Role | Een gedefinieerd attribuut. | — |
| Ontology Label | Een gedefinieerd attribuut. | — |
| Type of | Een gedefinieerd attribuut. | — |
| Rdfs Label | Een gedefinieerd attribuut. | — |
| Disjoint Classes | Een gedefinieerd attribuut. | — |
| Rows are Distinct | Waar wanneer een lege tekenreeks. | — |
| Is Functional | Waar wanneer een lege tekenreeks. | — |
| Is Symmetric | Waar wanneer een lege tekenreeks. | — |
| Is Transitive | Waar wanneer een lege tekenreeks. | — |
| Is Irreflexive | Waar wanneer een lege tekenreeks. | — |
| Is Asymmetric | Waar wanneer een lege tekenreeks. | — |
| Sub Property of | Een gedefinieerd attribuut. | — |
| Disjoint With | Een gedefinieerd attribuut. | — |
| Domain Class | Een gedefinieerd attribuut. | — |
| Range Class | Een gedefinieerd attribuut. | — |
| Intersection of | Een gedefinieerd attribuut. | — |
| On Property | Een gedefinieerd attribuut. | — |
| On Inverse | Waar wanneer een lege tekenreeks. | — |
| Has Value | Een gedefinieerd attribuut. | — |
| Some Values From | Een gedefinieerd attribuut. | — |
| Min Count | Een gedefinieerd attribuut. | — |
| On Class | Een gedefinieerd attribuut. | — |

<details open>
<summary>Voorbeeldgegevens</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Een gedefinieerd attribuut. | — |
| Predicate | Een gedefinieerd attribuut. | — |
| Object | Een gedefinieerd attribuut. | — |
| Object is Literal | Waar wanneer een lege tekenreeks. | — |
| Datatype | Een gedefinieerd attribuut. | — |
| Turtle | Een gedefinieerd attribuut. | — |

<details open>
<summary>Voorbeeldgegevens</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Vocabulary** | Een vocabulary wordt geïdentificeerd door zijn label. | — |
| Label | Een gedefinieerd attribuut. | — |
| Namespace | Een gedefinieerd attribuut. | — |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Vocabulary Link** | Een vocabulary link wordt geïdentificeerd door zijn thing. | — |
| Thing | Een gedefinieerd attribuut. | — |
| Property | Een gedefinieerd attribuut. | — |
| Relation | Een gedefinieerd attribuut. | — |
| Vocabulary | Een gedefinieerd attribuut. | — |
| Local Name | Een gedefinieerd attribuut. | — |
| Outside Label | Een gedefinieerd attribuut. | — |

<details open>
<summary>Voorbeeldgegevens</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Waar wanneer een lege tekenreeks. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Waar wanneer een lege tekenreeks. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Waar wanneer een lege tekenreeks. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Waar wanneer een lege tekenreeks. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Waar wanneer een lege tekenreeks. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Waar wanneer een lege tekenreeks. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Waar wanneer een lege tekenreeks. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Waar wanneer een lege tekenreeks. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Waar wanneer een lege tekenreeks. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Waar wanneer een lege tekenreeks. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Waar wanneer een lege tekenreeks. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Waar wanneer een lege tekenreeks. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Waar wanneer een lege tekenreeks. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Waar wanneer een lege tekenreeks. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Waar wanneer een lege tekenreeks. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Waar wanneer een lege tekenreeks. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Waar wanneer een lege tekenreeks. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Waar wanneer een lege tekenreeks. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Waar wanneer een lege tekenreeks. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | Een gedefinieerd attribuut. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Het totaal van conclusion count over de attends links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Het totaal van stated count over de attends links gekoppeld aan de reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | Het totaal van conclusion count over de individuals gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | Het totaal van stated count over de individuals gekoppeld aan de reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Het totaal van conclusion count over de is ancestor of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Het totaal van stated count over de is ancestor of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Het totaal van conclusion count over de is classmate of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Het totaal van stated count over de is classmate of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Het totaal van conclusion count over de is friend of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Het totaal van stated count over de is friend of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Het totaal van conclusion count over de is grandparent of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Het totaal van stated count over de is grandparent of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Het totaal van conclusion count over de is parent of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Het totaal van contradiction count over de is parent of links gekoppeld aan de reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Het totaal van stated count over de is parent of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Het totaal van conclusion count over de is sibling of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Het totaal van stated count over de is sibling of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Het totaal van conclusion count over de is spouse of links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Het totaal van stated count over de is spouse of links gekoppeld aan de reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | Het totaal van conclusion count over de plays at links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Het totaal van stated count over de plays at links gekoppeld aan de reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | Het totaal van conclusion count over de teaches links gekoppeld aan de reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Het totaal van stated count over de teaches links gekoppeld aan de reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | Berekend als de attends links stated count plus de individuals stated count plus de is ancestor of links stated count plus de is classmate of links stated count plus de is friend of links stated count plus de is grandparent of links stated count plus de is parent of links stated count plus de is sibling of links stated count plus de is spouse of links stated count plus de plays at links stated count plus de teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Berekend als de attends links conclusion count plus de individuals conclusion count plus de is ancestor of links conclusion count plus de is classmate of links conclusion count plus de is friend of links conclusion count plus de is grandparent of links conclusion count plus de is parent of links conclusion count plus de is sibling of links conclusion count plus de is spouse of links conclusion count plus de plays at links conclusion count plus de teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Gelijk aan is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Berekend als 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Waar wanneer al het volgende geldt: de count of contradictions 0 is en de count of violations 0 is. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Berekend als de path start label, gevolgd door ‘ is grandparent of ’, gevolgd door de path end label, gevolgd door ‘ through ’, gevolgd door de middle label. | _The row in words._ |
| Upper | Een gedefinieerd attribuut. | _The row that makes isParentOf true._ |
| Lower | Een gedefinieerd attribuut. | _The row that makes isParentOf true._ |
| Path Start | De subject van de gekoppelde upper van de is grandparent of paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | De object van de gekoppelde upper van de is grandparent of paths. | _Where the isParentOf fact ends._ |
| Lower Start | De subject van de gekoppelde lower van de is grandparent of paths. | _Where the isParentOf fact begins._ |
| Path End | De object van de gekoppelde lower van de is grandparent of paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Waar wanneer de gekoppelde upper is een parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Waar wanneer de gekoppelde lower is een parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Een gedefinieerd attribuut. | _The row of Reasoning this row reads its switches from._ |
| Meets | Waar wanneer al het volgende geldt: de middle de lower start is en de path start niet de path end is. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Waar wanneer de gekoppelde reasoning is on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Waar wanneer al het volgende geldt: de vlag ‘meets’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘upper holds’ is gezet; en de vlag ‘lower holds’ is gezet. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Waar wanneer de gekoppelde reasoning is een grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Waar wanneer al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘grandparent of is in’ is gezet. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | Berekend als de path start, gevolgd door ‘|’, gevolgd door de path end. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Berekend als de path end, gevolgd door ‘|’, gevolgd door de path start. | _The row's two ends the other way round._ |
| Path Start Label | De subject label van de gekoppelde upper van de is grandparent of paths. | _The name of the individual the path begins at._ |
| Middle Label | De object label van de gekoppelde upper van de is grandparent of paths. | _The name of the individual the path passes through._ |
| Path End Label | De object label van de gekoppelde lower van de is grandparent of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ markeert een berekende kolom._

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Een gedefinieerd attribuut. | _link (a property's fact) or class (a membership)._ |
| Term | Een gedefinieerd attribuut. | _The property or the class._ |
| Words | Een gedefinieerd attribuut. | _The term in words: its label where the ontology gives one._ |
| Table Name | Een gedefinieerd attribuut. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Een gedefinieerd attribuut. | _The field holding who the fact is said of._ |
| Object Field | Een gedefinieerd attribuut. | _The field holding what it links to; none for a class._ |
| Holds Field | Een gedefinieerd attribuut. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Een gedefinieerd attribuut. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Een gedefinieerd attribuut. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Een gedefinieerd attribuut. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Een gedefinieerd attribuut. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Een gedefinieerd attribuut. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Een gedefinieerd attribuut. | _The table whose rows can fail it._ |
| Subject Field | Een gedefinieerd attribuut. | _The field holding the first individual._ |
| Object Field | Een gedefinieerd attribuut. | _The field holding the second; none for classes._ |
| Flag Field | Een gedefinieerd attribuut. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Een gedefinieerd attribuut. | _What it says._ |
| Why | Een gedefinieerd attribuut. | _Why no formula reads it._ |

| Term | Beschrijving | Toelichting |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Een gedefinieerd attribuut. | _The class in words._ |
| Intersection of | Een gedefinieerd attribuut. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Een gedefinieerd attribuut. | _The property the definition asks about._ |
| On Inverse | Waar wanneer een lege tekenreeks. | _TRUE when the property is read backwards._ |
| Has Value | Een gedefinieerd attribuut. | _The value, or the individual, the property must have._ |
| Some Values From | Een gedefinieerd attribuut. | _The class at least one of the property's values must be of._ |
| Min Count | Een gedefinieerd attribuut. | _The least number of the property's values._ |
| Min Count From | Een gedefinieerd attribuut. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Een gedefinieerd attribuut. | _The class the counted values must be of._ |
| Max Count | Een gedefinieerd attribuut. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Waar wanneer een lege tekenreeks. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>Voorbeeldgegevens</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 Feittypen

- een **is parent of links** kan naar één **individual** verwijzen
- een **attends link** kan naar één **individual** verwijzen
- een **is friend of links** kan naar één **individual** verwijzen
- een **is spouse of links** kan naar één **individual** verwijzen
- een **is grandparent of links** kan naar één **individual** verwijzen
- een **is sibling of links** kan naar één **individual** verwijzen
- een **is ancestor of links** kan naar één **individual** verwijzen
- een **is classmate of links** kan naar één **individual** verwijzen
- een **plays at link** kan naar één **individual** verwijzen
- een **teaches link** kan naar één **individual** verwijzen
- een **is grandparent of paths** kan naar één **is parent of links** verwijzen

## 2b Bereikbaarheidsregels

_Een bereikbaarheidsregel is een transitieve afsluiting: relaties die niet alleen
direct gelden, maar via elke keten van dezelfde relatie. De beweerde kanten zijn de
enige bron van waarheid; de afgeleide kanten zijn hun noodzakelijke gevolgen._

- **Is Ancestor of Closure** — een is ancestor of links is vanaf een andere bereikbaar via de relatie **is ancestor of**
  wanneer de tweede vanaf de eerste kan worden bereikt via één of meer **is ancestor of**-kanten
  (van zijn subject naar zijn object), direct beweerd of transitief bereikt.
  - Een kant is **beweerd** wanneer die direct in is ancestor of links bestaat; hij is **afgeleid**
    wanneer geen directe kant hem uitspreekt maar hij volgt uit een keten van beweerde kanten.
  - De **sprongafstand** van een bereikbaar paar is de lengte van de kortste keten
    (1 voor een direct beweerde kant).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Operationele regels

_Nog geen operationele regels. Verplichte velden en vreemde sleutels impliceren
automatisch structurele `moet`-regels; om semantische verplichtingen te verklaren
(`moet` / `mag niet` / `zou moeten`), voeg een **Constraints**-tabel toe waarvan de
rijen naar berekende boolean-velden wijzen. Zie de README van het gereedschap._

## 4 Definitieregels

_Alle uitspraken drukken waarheden van het bedrijfsdomein uit; het zijn geen
procedures en geen imperatieven. ‘dan en slechts dan’ wordt vermeden ten gunste van
‘alleen als’, zodat een eenzijdige noodzaak niet wordt aangezien voor een equivalentie.
Een **⚠︎ mechanisch**-markering duidt een regel aan waarvan de deterministische
formulering trouw maar houterig is — een signaal voor optionele herformulering, geen fout._

| ID | Declaratieve regel |
|----|------------------|
| **DR-1 Name** | Het veld ‘name’ van de individual wordt bepaald volgens de volgende prioriteit:<br>1. de individual ID, als de label leeg is;<br>2. in alle andere gevallen de label. |
| **DR-2 Is Bandstand** | Een individual geldt als een bandstand alleen als de individual geldt als een stated bandstand. |
| **DR-3 Attends As Object Count** | Een individual: attends as object count is het aantal attends links van de individual dat voldoen aan: holds. |
| **DR-4 Domain Range is on** | Een individual: domain range is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-5 Is School by Domain** | Een individual geldt als een school by domain als al het volgende geldt: de vlag ‘domain range is on’ is gezet en de attends as object count groter is dan 0. |
| **DR-6 Is School** | Een individual geldt als een school als ten minste één van het volgende geldt: de vlag ‘stated school’ is gezet of de vlag ‘school by domain’ is gezet. |
| **DR-7 Attends As Subject Count** | Een individual: attends as subject count is het aantal attends links van de individual dat voldoen aan: holds. |
| **DR-8 Is Student by Domain** | Een individual geldt als een student by domain als al het volgende geldt: de vlag ‘domain range is on’ is gezet en ten minste één van het volgende geldt: de attends as subject count groter is dan 0; de has grade level een waarde heeft; of de has role een waarde heeft. |
| **DR-9 Is Student** | Een individual geldt als een student als ten minste één van het volgende geldt: de vlag ‘stated student’ is gezet of de vlag ‘student by domain’ is gezet. |
| **DR-10 Big School Min Size** | Een individual: big school min size — overgenomen van de gekoppelde reasoning. |
| **DR-11 Big School Count** | Een individual: big school count is het aantal attends links van de individual dat voldoen aan: holds en subject is student zijn. |
| **DR-12 Is Big School** | Een individual geldt als een big school als al het volgende geldt: de vlag ‘school’ is gezet en de big school count ten minste de big school min size is. |
| **DR-13 Big School Student Count** | Een individual: big school student count is het aantal attends links van de individual dat voldoen aan: holds en object is big school zijn. |
| **DR-14 Is Big School Student** | Een individual geldt als een big school student als de big school student count groter is dan 0. |
| **DR-15 Subclass is on** | Een individual: subclass is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-16 Is Building by Subclass** | Een individual geldt als een building by subclass als al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘school’ is gezet. |
| **DR-17 Is Building** | Een individual geldt als building als ten minste één van het volgende geldt: de vlag ‘stated building’ is gezet of de vlag ‘building by subclass’ is gezet. |
| **DR-18 Empty Building Count** | Een individual: empty building count is het aantal attends links van de individual dat voldoen aan: holds. |
| **DR-19 Is Empty Building** | Een individual geldt als empty building als al het volgende geldt: de vlag ‘building’ is gezet en de empty building count 0 is. |
| **DR-20 Is Sibling of As Subject Count** | Een individual: is sibling of as subject count is het aantal is sibling of links van de individual dat sibling of holds zijn. |
| **DR-21 Is Person by Domain** | Een individual geldt als een person by domain als al het volgende geldt: de vlag ‘domain range is on’ is gezet en ten minste één van het volgende geldt: de is sibling of as subject count groter is dan 0; de has address een waarde heeft; de has favorite color een waarde heeft; of de is juggler, gevolgd door een lege tekenreeks een waarde heeft. |
| **DR-22 Is Person by Subclass** | Een individual geldt als een person by subclass als al het volgende geldt: de vlag ‘subclass is on’ is gezet en de vlag ‘student’ is gezet. |
| **DR-23 Is Person** | Een individual geldt als een person als ten minste één van het volgende geldt: de vlag ‘stated person’ is gezet; de vlag ‘person by domain’ is gezet; of de vlag ‘person by subclass’ is gezet. |
| **DR-24 Is Teacher** | Een individual geldt als een teacher alleen als de individual geldt als een stated teacher. |
| **DR-25 Is Bandstand Concluded** | Een individual geldt als bandstand concluded als al het volgende geldt: de vlag ‘bandstand’ is gezet en de vlag ‘stated bandstand’ niet is gezet. |
| **DR-26 Is Building Concluded** | Een individual geldt als building concluded als al het volgende geldt: de vlag ‘building’ is gezet en de vlag ‘stated building’ niet is gezet. |
| **DR-27 Is Person Concluded** | Een individual geldt als person concluded als al het volgende geldt: de vlag ‘person’ is gezet en de vlag ‘stated person’ niet is gezet. |
| **DR-28 Is School Concluded** | Een individual geldt als school concluded als al het volgende geldt: de vlag ‘school’ is gezet en de vlag ‘stated school’ niet is gezet. |
| **DR-29 Is Student Concluded** | Een individual geldt als student concluded als al het volgende geldt: de vlag ‘student’ is gezet en de vlag ‘stated student’ niet is gezet. |
| **DR-30 Is Teacher Concluded** | Een individual geldt als teacher concluded als al het volgende geldt: de vlag ‘teacher’ is gezet en de vlag ‘stated teacher’ niet is gezet. |
| **DR-31 Conclusion Count** | Een individual: conclusion count wordt berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘bandstand concluded’ is gezet; de vlag ‘big school’ is gezet; de vlag ‘big school student’ is gezet; de vlag ‘building concluded’ is gezet; de vlag ‘empty building’ is gezet; de vlag ‘person concluded’ is gezet; de vlag ‘school concluded’ is gezet; de vlag ‘student concluded’ is gezet; en de vlag ‘teacher concluded’ is gezet. |
| **DR-32 Stated Count** | Een individual: stated count wordt berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘stated bandstand’ is gezet; de vlag ‘stated building’ is gezet; de vlag ‘stated person’ is gezet; de vlag ‘stated school’ is gezet; de vlag ‘stated student’ is gezet; de vlag ‘stated teacher’ is gezet; de has address een waarde heeft; de has favorite color een waarde heeft; de has grade level een waarde heeft; de has role een waarde heeft; en de is juggler, gevolgd door een lege tekenreeks een waarde heeft. |
| **DR-33 Name** | Een is parent of links: name wordt berekend als de subject label, gevolgd door ‘ is parent of ’, gevolgd door de object label. |
| **DR-34 Is Child of is in** | Een is parent of links: is child of is in is waar wanneer de gekoppelde reasoning is een child of is in. |
| **DR-35 Is Parent of is in** | Een is parent of links: is parent of is in is waar wanneer de gekoppelde reasoning is een parent of is in. |
| **DR-36 Inverse is on** | Een is parent of links: inverse is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-37 Is Child of Holds Reversed** | Een is parent of links geldt als child of holds reversed als ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; en de subject niet de object is of al het volgende geldt: de vlag ‘stated as inverse’ is gezet en de vlag ‘child of is in’ is gezet. |
| **DR-38 Is Parent of Holds** | Een is parent of links geldt als een parent of holds als ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent of is in’ is gezet of al het volgende geldt: de vlag ‘stated as inverse’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; en de subject niet de object is. |
| **DR-39 Is Ancestor of is in** | Een is parent of links: is ancestor of is in is waar wanneer de gekoppelde reasoning is een ancestor of is in. |
| **DR-40 Subproperty is on** | Een is parent of links: subproperty is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-41 Is Ancestor of Holds** | Een is parent of links geldt als een ancestor of holds als ten minste één van het volgende geldt: al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘ancestor of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is of al het volgende geldt: de vlag ‘stated as inverse’ is gezet; de vlag ‘ancestor of is in’ is gezet; de vlag ‘child of is in’ is gezet; de vlag ‘parent of is in’ is gezet; de vlag ‘inverse is on’ is gezet; de vlag ‘subproperty is on’ is gezet; en de subject niet de object is. |
| **DR-42 Pair Key** | Een is parent of links: pair key wordt berekend als de subject, gevolgd door ‘|’, gevolgd door de object. |
| **DR-43 Reverse Pair Key** | Een is parent of links: reverse pair key wordt berekend als de object, gevolgd door ‘|’, gevolgd door de subject. |
| **DR-44 Is Child of is Concluded Reversed** | Een is parent of links geldt als child of is concluded reversed als al het volgende geldt: de vlag ‘child of holds reversed’ is gezet en de vlag ‘stated as inverse’ niet is gezet. |
| **DR-45 Is Parent of is Concluded** | Een is parent of links geldt als parent of is concluded als al het volgende geldt: de vlag ‘parent of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-46 Is Parent of Meets is Spouse of Count** | Een is parent of links: is parent of meets is spouse of count is het aantal is spouse of links van de is parent of links dat spouse of holds zijn. |
| **DR-47 Disjoint is on** | Een is parent of links: disjoint is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-48 Is Parent of Clashes is Spouse of** | Een is parent of links geldt als een parent of clashes is spouse of als al het volgende geldt: de vlag ‘disjoint is on’ is gezet; de vlag ‘parent of holds’ is gezet; en de is parent of meets is spouse of count groter is dan 0. |
| **DR-49 Subject Label** | Een is parent of links: subject label is de name van de gekoppelde subject. |
| **DR-50 Object Label** | Een is parent of links: object label is de name van de gekoppelde object. |
| **DR-51 Is Child of is Stated and in** | Een is parent of links geldt als een child of is stated and in als al het volgende geldt: de vlag ‘stated as inverse’ is gezet en de vlag ‘child of is in’ is gezet. |
| **DR-52 Is Parent of is Stated and in** | Een is parent of links geldt als een parent of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘parent of is in’ is gezet. |
| **DR-53 Conclusion Count** | Een is parent of links: conclusion count wordt berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘child of is concluded reversed’ is gezet en de vlag ‘parent of is concluded’ is gezet. |
| **DR-54 Contradiction Count** | Het veld ‘contradiction count’ van de is parent of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘parent of clashes is spouse of’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-55 Stated Count** | Een is parent of links: stated count wordt berekend als het aantal van de volgende voorwaarden dat geldt: de vlag ‘child of is stated and in’ is gezet en de vlag ‘parent of is stated and in’ is gezet. |
| **DR-56 Name** | Een attends link: name wordt berekend als de subject label, gevolgd door ‘ attends ’, gevolgd door de object label. |
| **DR-57 Attends is in** | Een attends link: attends is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-58 Attends Holds** | Een attends link geldt als voldoend aan: holds als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘attends is in’ is gezet. |
| **DR-59 Subject is Student** | Een attends link: subject is student is waar wanneer de gekoppelde subject is een student. |
| **DR-60 Object is Big School** | Een attends link: object is big school is waar wanneer de gekoppelde object is een big school. |
| **DR-61 Attends is Concluded** | Een attends link geldt als voldoend aan: is concluded als al het volgende geldt: de vlag ‘attends holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-62 Subject Label** | Een attends link: subject label is de name van de gekoppelde subject. |
| **DR-63 Object Label** | Een attends link: object label is de name van de gekoppelde object. |
| **DR-64 Attends is Stated and in** | Een attends link geldt als voldoend aan: is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘attends is in’ is gezet. |
| **DR-65 Conclusion Count** | Het veld ‘conclusion count’ van de attends link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘attends is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-66 Stated Count** | Het veld ‘stated count’ van de attends link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘attends is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-67 Name** | Een is friend of links: name wordt berekend als de subject label, gevolgd door ‘ is friend of ’, gevolgd door de object label. |
| **DR-68 Is Friend of is in** | Een is friend of links: is friend of is in is waar wanneer de gekoppelde reasoning is een friend of is in. |
| **DR-69 Is Friend of Stated Here** | Een is friend of links geldt als een friend of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘friend of is in’ is gezet. |
| **DR-70 Symmetric is on** | Een is friend of links: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-71 Is Friend of Holds Reversed** | Een is friend of links geldt als friend of holds reversed als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘friend of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. |
| **DR-72 Pair Key** | Een is friend of links: pair key wordt berekend als de subject, gevolgd door ‘|’, gevolgd door de object. |
| **DR-73 Reverse Pair Key** | Een is friend of links: reverse pair key wordt berekend als de object, gevolgd door ‘|’, gevolgd door de subject. |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | Een is friend of links: is friend of from is friend of links reversed count is het aantal is friend of links van de is friend of links dat friend of holds reversed zijn. |
| **DR-75 Is Friend of Holds** | Een is friend of links geldt als een friend of holds als ten minste één van het volgende geldt: de vlag ‘friend of stated here’ is gezet of de is friend of from is friend of links reversed count groter is dan 0. |
| **DR-76 Is Friend of is Concluded** | Een is friend of links geldt als friend of is concluded als al het volgende geldt: de vlag ‘friend of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-77 Subject Label** | Een is friend of links: subject label is de name van de gekoppelde subject. |
| **DR-78 Object Label** | Een is friend of links: object label is de name van de gekoppelde object. |
| **DR-79 Is Friend of is Stated and in** | Een is friend of links geldt als een friend of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘friend of is in’ is gezet. |
| **DR-80 Conclusion Count** | Het veld ‘conclusion count’ van de is friend of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘friend of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-81 Stated Count** | Het veld ‘stated count’ van de is friend of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘friend of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-82 Name** | Een is spouse of links: name wordt berekend als de subject label, gevolgd door ‘ is spouse of ’, gevolgd door de object label. |
| **DR-83 Is Spouse of is in** | Een is spouse of links: is spouse of is in is waar wanneer de gekoppelde reasoning is een spouse of is in. |
| **DR-84 Is Spouse of Stated Here** | Een is spouse of links geldt als een spouse of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse of is in’ is gezet. |
| **DR-85 Symmetric is on** | Een is spouse of links: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-86 Is Spouse of Holds Reversed** | Een is spouse of links geldt als spouse of holds reversed als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘spouse of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. |
| **DR-87 Pair Key** | Een is spouse of links: pair key wordt berekend als de subject, gevolgd door ‘|’, gevolgd door de object. |
| **DR-88 Reverse Pair Key** | Een is spouse of links: reverse pair key wordt berekend als de object, gevolgd door ‘|’, gevolgd door de subject. |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | Een is spouse of links: is spouse of from is spouse of links reversed count is het aantal is spouse of links van de is spouse of links dat spouse of holds reversed zijn. |
| **DR-90 Is Spouse of Holds** | Een is spouse of links geldt als een spouse of holds als ten minste één van het volgende geldt: de vlag ‘spouse of stated here’ is gezet of de is spouse of from is spouse of links reversed count groter is dan 0. |
| **DR-91 Is Spouse of is Concluded** | Een is spouse of links geldt als spouse of is concluded als al het volgende geldt: de vlag ‘spouse of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-92 Subject Label** | Een is spouse of links: subject label is de name van de gekoppelde subject. |
| **DR-93 Object Label** | Een is spouse of links: object label is de name van de gekoppelde object. |
| **DR-94 Is Spouse of is Stated and in** | Een is spouse of links geldt als een spouse of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘spouse of is in’ is gezet. |
| **DR-95 Conclusion Count** | Het veld ‘conclusion count’ van de is spouse of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘spouse of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-96 Stated Count** | Het veld ‘stated count’ van de is spouse of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘spouse of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-97 Name** | Een is grandparent of links: name wordt berekend als de subject label, gevolgd door ‘ is grandparent of ’, gevolgd door de object label. |
| **DR-98 Is Grandparent of is in** | Een is grandparent of links: is grandparent of is in is waar wanneer de gekoppelde reasoning is een grandparent of is in. |
| **DR-99 Is Grandparent of Stated Here** | Een is grandparent of links geldt als een grandparent of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘grandparent of is in’ is gezet. |
| **DR-100 Pair Key** | Een is grandparent of links: pair key wordt berekend als de subject, gevolgd door ‘|’, gevolgd door de object. |
| **DR-101 Reverse Pair Key** | Een is grandparent of links: reverse pair key wordt berekend als de object, gevolgd door ‘|’, gevolgd door de subject. |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | Een is grandparent of links: is grandparent of from is grandparent of paths count is het aantal is grandparent of paths van de is grandparent of links dat grandparent of holds zijn. |
| **DR-103 Is Grandparent of Holds** | Een is grandparent of links geldt als een grandparent of holds als ten minste één van het volgende geldt: de vlag ‘grandparent of stated here’ is gezet of de is grandparent of from is grandparent of paths count groter is dan 0. |
| **DR-104 Is Grandparent of is Concluded** | Een is grandparent of links geldt als grandparent of is concluded als al het volgende geldt: de vlag ‘grandparent of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-105 Subject Label** | Een is grandparent of links: subject label is de name van de gekoppelde subject. |
| **DR-106 Object Label** | Een is grandparent of links: object label is de name van de gekoppelde object. |
| **DR-107 Is Grandparent of is Stated and in** | Een is grandparent of links geldt als een grandparent of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘grandparent of is in’ is gezet. |
| **DR-108 Conclusion Count** | Het veld ‘conclusion count’ van de is grandparent of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘grandparent of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-109 Stated Count** | Het veld ‘stated count’ van de is grandparent of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘grandparent of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-110 Name** | Een is sibling of links: name wordt berekend als de subject label, gevolgd door ‘ is sibling of ’, gevolgd door de object label. |
| **DR-111 Is Sibling of is in** | Een is sibling of links: is sibling of is in is waar wanneer de gekoppelde reasoning is een sibling of is in. |
| **DR-112 Is Sibling of Stated Here** | Een is sibling of links geldt als een sibling of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘sibling of is in’ is gezet. |
| **DR-113 Symmetric is on** | Een is sibling of links: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-114 Is Sibling of Holds Reversed** | Een is sibling of links geldt als sibling of holds reversed als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘sibling of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. |
| **DR-115 Pair Key** | Een is sibling of links: pair key wordt berekend als de subject, gevolgd door ‘|’, gevolgd door de object. |
| **DR-116 Reverse Pair Key** | Een is sibling of links: reverse pair key wordt berekend als de object, gevolgd door ‘|’, gevolgd door de subject. |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | Een is sibling of links: is sibling of from is sibling of links reversed count is het aantal is sibling of links van de is sibling of links dat sibling of holds reversed zijn. |
| **DR-118 Is Sibling of Holds** | Een is sibling of links geldt als een sibling of holds als ten minste één van het volgende geldt: de vlag ‘sibling of stated here’ is gezet of de is sibling of from is sibling of links reversed count groter is dan 0. |
| **DR-119 Is Sibling of is Concluded** | Een is sibling of links geldt als sibling of is concluded als al het volgende geldt: de vlag ‘sibling of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-120 Subject Label** | Een is sibling of links: subject label is de name van de gekoppelde subject. |
| **DR-121 Object Label** | Een is sibling of links: object label is de name van de gekoppelde object. |
| **DR-122 Is Sibling of is Stated and in** | Een is sibling of links geldt als een sibling of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘sibling of is in’ is gezet. |
| **DR-123 Conclusion Count** | Het veld ‘conclusion count’ van de is sibling of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘sibling of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-124 Stated Count** | Het veld ‘stated count’ van de is sibling of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘sibling of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-125 Name** | Een is ancestor of links: name wordt berekend als de subject label, gevolgd door ‘ is ancestor of ’, gevolgd door de object label. |
| **DR-126 Is Ancestor of is in** | Een is ancestor of links: is ancestor of is in is waar wanneer de gekoppelde reasoning is een ancestor of is in. |
| **DR-127 Is Ancestor of Stated Here** | Een is ancestor of links geldt als een ancestor of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘ancestor of is in’ is gezet. |
| **DR-128 Pair Key** | Een is ancestor of links: pair key wordt berekend als de subject, gevolgd door ‘|’, gevolgd door de object. |
| **DR-129 Reverse Pair Key** | Een is ancestor of links: reverse pair key wordt berekend als de object, gevolgd door ‘|’, gevolgd door de subject. |
| **DR-130 Is Ancestor of From is Parent of Links Count** | Een is ancestor of links: is ancestor of from is parent of links count is het aantal is parent of links van de is ancestor of links dat ancestor of holds zijn. |
| **DR-131 Holds Directly** | Een is ancestor of links geldt als voldoend aan: directly als ten minste één van het volgende geldt: de vlag ‘ancestor of stated here’ is gezet of de is ancestor of from is parent of links count groter is dan 0. |
| **DR-132 Is Ancestor of Reach Count** | Een is ancestor of links: is ancestor of reach count is het aantal vw is ancestor of links closure where holds directly dat is gekoppeld aan de is ancestor of links. |
| **DR-133 Transitive is on** | Een is ancestor of links: transitive is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-134 Is Ancestor of Holds** | Een is ancestor of links geldt als een ancestor of holds als ten minste één van het volgende geldt: de vlag ‘holds directly’ is gezet of al het volgende geldt: de vlag ‘transitive is on’ is gezet en de is ancestor of reach count groter is dan 0. |
| **DR-135 Is Ancestor of is Concluded** | Een is ancestor of links geldt als ancestor of is concluded als al het volgende geldt: de vlag ‘ancestor of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-136 Subject Label** | Een is ancestor of links: subject label is de name van de gekoppelde subject. |
| **DR-137 Object Label** | Een is ancestor of links: object label is de name van de gekoppelde object. |
| **DR-138 Is Ancestor of is Stated and in** | Een is ancestor of links geldt als een ancestor of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘ancestor of is in’ is gezet. |
| **DR-139 Conclusion Count** | Het veld ‘conclusion count’ van de is ancestor of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘ancestor of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-140 Stated Count** | Het veld ‘stated count’ van de is ancestor of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘ancestor of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-141 Name** | Een is classmate of links: name wordt berekend als de subject label, gevolgd door ‘ is classmate of ’, gevolgd door de object label. |
| **DR-142 Is Classmate of is in** | Een is classmate of links: is classmate of is in is waar wanneer de gekoppelde reasoning is een classmate of is in. |
| **DR-143 Is Classmate of Stated Here** | Een is classmate of links geldt als een classmate of stated here als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘classmate of is in’ is gezet. |
| **DR-144 Symmetric is on** | Een is classmate of links: symmetric is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-145 Is Classmate of Holds Reversed** | Een is classmate of links geldt als classmate of holds reversed als al het volgende geldt: de vlag ‘stated’ is gezet; de vlag ‘classmate of is in’ is gezet; de vlag ‘symmetric is on’ is gezet; en de subject niet de object is. |
| **DR-146 Pair Key** | Een is classmate of links: pair key wordt berekend als de subject, gevolgd door ‘|’, gevolgd door de object. |
| **DR-147 Reverse Pair Key** | Een is classmate of links: reverse pair key wordt berekend als de object, gevolgd door ‘|’, gevolgd door de subject. |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | Een is classmate of links: is classmate of from is classmate of links reversed count is het aantal is classmate of links van de is classmate of links dat classmate of holds reversed zijn. |
| **DR-149 Is Classmate of Holds** | Een is classmate of links geldt als een classmate of holds als ten minste één van het volgende geldt: de vlag ‘classmate of stated here’ is gezet of de is classmate of from is classmate of links reversed count groter is dan 0. |
| **DR-150 Is Classmate of is Concluded** | Een is classmate of links geldt als classmate of is concluded als al het volgende geldt: de vlag ‘classmate of holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-151 Subject Label** | Een is classmate of links: subject label is de name van de gekoppelde subject. |
| **DR-152 Object Label** | Een is classmate of links: object label is de name van de gekoppelde object. |
| **DR-153 Is Classmate of is Stated and in** | Een is classmate of links geldt als een classmate of is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘classmate of is in’ is gezet. |
| **DR-154 Conclusion Count** | Het veld ‘conclusion count’ van de is classmate of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘classmate of is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-155 Stated Count** | Het veld ‘stated count’ van de is classmate of links wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘classmate of is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-156 Name** | Een plays at link: name wordt berekend als de subject label, gevolgd door ‘ plays at ’, gevolgd door de object label. |
| **DR-157 Plays At is in** | Een plays at link: plays at is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-158 Plays At Holds** | Een plays at link geldt als voldoend aan: at holds als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘plays at is in’ is gezet. |
| **DR-159 Plays At is Concluded** | Een plays at link geldt als voldoend aan: at is concluded als al het volgende geldt: de vlag ‘plays at holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-160 Subject Label** | Een plays at link: subject label is de name van de gekoppelde subject. |
| **DR-161 Object Label** | Een plays at link: object label is de name van de gekoppelde object. |
| **DR-162 Plays At is Stated and in** | Een plays at link geldt als voldoend aan: at is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘plays at is in’ is gezet. |
| **DR-163 Conclusion Count** | Het veld ‘conclusion count’ van de plays at link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘plays at is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-164 Stated Count** | Het veld ‘stated count’ van de plays at link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘plays at is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-165 Name** | Een teaches link: name wordt berekend als de subject label, gevolgd door ‘ teaches ’, gevolgd door de object label. |
| **DR-166 Teaches is in** | Een teaches link: teaches is in geldt wanneer de gekoppelde reasoning is in. |
| **DR-167 Teaches Holds** | Een teaches link geldt als voldoend aan: holds als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches is in’ is gezet. |
| **DR-168 Teaches is Concluded** | Een teaches link geldt als voldoend aan: is concluded als al het volgende geldt: de vlag ‘teaches holds’ is gezet en de vlag ‘stated’ niet is gezet. |
| **DR-169 Subject Label** | Een teaches link: subject label is de name van de gekoppelde subject. |
| **DR-170 Object Label** | Een teaches link: object label is de name van de gekoppelde object. |
| **DR-171 Teaches is Stated and in** | Een teaches link geldt als voldoend aan: is stated and in als al het volgende geldt: de vlag ‘stated’ is gezet en de vlag ‘teaches is in’ is gezet. |
| **DR-172 Conclusion Count** | Het veld ‘conclusion count’ van de teaches link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘teaches is concluded’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-173 Stated Count** | Het veld ‘stated count’ van de teaches link wordt bepaald volgens de volgende prioriteit:<br>1. 1, als de vlag ‘teaches is stated and in’ is gezet;<br>2. in alle andere gevallen 0. |
| **DR-174 Attends Links Conclusion Count** | Een reasoning: attends links conclusion count is het totaal van conclusion count over de attends links gekoppeld aan de reasoning. |
| **DR-175 Attends Links Stated Count** | Een reasoning: attends links stated count is het totaal van stated count over de attends links gekoppeld aan de reasoning. |
| **DR-176 Individuals Conclusion Count** | Een reasoning: individuals conclusion count is het totaal van conclusion count over de individuals gekoppeld aan de reasoning. |
| **DR-177 Individuals Stated Count** | Een reasoning: individuals stated count is het totaal van stated count over de individuals gekoppeld aan de reasoning. |
| **DR-178 Is Ancestor of Links Conclusion Count** | Een reasoning: is ancestor of links conclusion count is het totaal van conclusion count over de is ancestor of links gekoppeld aan de reasoning. |
| **DR-179 Is Ancestor of Links Stated Count** | Een reasoning: is ancestor of links stated count is het totaal van stated count over de is ancestor of links gekoppeld aan de reasoning. |
| **DR-180 Is Classmate of Links Conclusion Count** | Een reasoning: is classmate of links conclusion count is het totaal van conclusion count over de is classmate of links gekoppeld aan de reasoning. |
| **DR-181 Is Classmate of Links Stated Count** | Een reasoning: is classmate of links stated count is het totaal van stated count over de is classmate of links gekoppeld aan de reasoning. |
| **DR-182 Is Friend of Links Conclusion Count** | Een reasoning: is friend of links conclusion count is het totaal van conclusion count over de is friend of links gekoppeld aan de reasoning. |
| **DR-183 Is Friend of Links Stated Count** | Een reasoning: is friend of links stated count is het totaal van stated count over de is friend of links gekoppeld aan de reasoning. |
| **DR-184 Is Grandparent of Links Conclusion Count** | Een reasoning: is grandparent of links conclusion count is het totaal van conclusion count over de is grandparent of links gekoppeld aan de reasoning. |
| **DR-185 Is Grandparent of Links Stated Count** | Een reasoning: is grandparent of links stated count is het totaal van stated count over de is grandparent of links gekoppeld aan de reasoning. |
| **DR-186 Is Parent of Links Conclusion Count** | Een reasoning: is parent of links conclusion count is het totaal van conclusion count over de is parent of links gekoppeld aan de reasoning. |
| **DR-187 Is Parent of Links Contradiction Count** | Een reasoning: is parent of links contradiction count is het totaal van contradiction count over de is parent of links gekoppeld aan de reasoning. |
| **DR-188 Is Parent of Links Stated Count** | Een reasoning: is parent of links stated count is het totaal van stated count over de is parent of links gekoppeld aan de reasoning. |
| **DR-189 Is Sibling of Links Conclusion Count** | Een reasoning: is sibling of links conclusion count is het totaal van conclusion count over de is sibling of links gekoppeld aan de reasoning. |
| **DR-190 Is Sibling of Links Stated Count** | Een reasoning: is sibling of links stated count is het totaal van stated count over de is sibling of links gekoppeld aan de reasoning. |
| **DR-191 Is Spouse of Links Conclusion Count** | Een reasoning: is spouse of links conclusion count is het totaal van conclusion count over de is spouse of links gekoppeld aan de reasoning. |
| **DR-192 Is Spouse of Links Stated Count** | Een reasoning: is spouse of links stated count is het totaal van stated count over de is spouse of links gekoppeld aan de reasoning. |
| **DR-193 Plays At Links Conclusion Count** | Een reasoning: plays at links conclusion count is het totaal van conclusion count over de plays at links gekoppeld aan de reasoning. |
| **DR-194 Plays At Links Stated Count** | Een reasoning: plays at links stated count is het totaal van stated count over de plays at links gekoppeld aan de reasoning. |
| **DR-195 Teaches Links Conclusion Count** | Een reasoning: teaches links conclusion count is het totaal van conclusion count over de teaches links gekoppeld aan de reasoning. |
| **DR-196 Teaches Links Stated Count** | Een reasoning: teaches links stated count is het totaal van stated count over de teaches links gekoppeld aan de reasoning. |
| **DR-197 Count of Stated Facts** | Een reasoning: count of stated facts wordt berekend als de attends links stated count plus de individuals stated count plus de is ancestor of links stated count plus de is classmate of links stated count plus de is friend of links stated count plus de is grandparent of links stated count plus de is parent of links stated count plus de is sibling of links stated count plus de is spouse of links stated count plus de plays at links stated count plus de teaches links stated count. |
| **DR-198 Count of Conclusions** | Een reasoning: count of conclusions wordt berekend als de attends links conclusion count plus de individuals conclusion count plus de is ancestor of links conclusion count plus de is classmate of links conclusion count plus de is friend of links conclusion count plus de is grandparent of links conclusion count plus de is parent of links conclusion count plus de is sibling of links conclusion count plus de is spouse of links conclusion count plus de plays at links conclusion count plus de teaches links conclusion count. |
| **DR-199 Count of Contradictions** | Een reasoning: count of contradictions is gelijk aan is parent of links contradiction count. |
| **DR-200 Count of Violations** | Een reasoning: count of violations wordt berekend als 0. |
| **DR-201 Is Consistent** | Een reasoning geldt als consistent als al het volgende geldt: de count of contradictions 0 is en de count of violations 0 is. |
| **DR-202 Name** | Een is grandparent of paths: name wordt berekend als de path start label, gevolgd door ‘ is grandparent of ’, gevolgd door de path end label, gevolgd door ‘ through ’, gevolgd door de middle label. |
| **DR-203 Path Start** | Een is grandparent of paths: path start is de subject van de gekoppelde upper. |
| **DR-204 Middle** | Een is grandparent of paths: middle is de object van de gekoppelde upper. |
| **DR-205 Lower Start** | Een is grandparent of paths: lower start is de subject van de gekoppelde lower. |
| **DR-206 Path End** | Een is grandparent of paths: path end is de object van de gekoppelde lower. |
| **DR-207 Upper Holds** | Een is grandparent of paths: upper holds is waar wanneer de gekoppelde upper is een parent of holds. |
| **DR-208 Lower Holds** | Een is grandparent of paths: lower holds is waar wanneer de gekoppelde lower is een parent of holds. |
| **DR-209 Meets** | Een is grandparent of paths geldt als voldoend aan: als al het volgende geldt: de middle de lower start is en de path start niet de path end is. |
| **DR-210 Chain is on** | Een is grandparent of paths: chain is on geldt wanneer de gekoppelde reasoning is on. |
| **DR-211 Holds** | Een is grandparent of paths geldt als voldoend aan: als al het volgende geldt: de vlag ‘meets’ is gezet; de vlag ‘chain is on’ is gezet; de vlag ‘upper holds’ is gezet; en de vlag ‘lower holds’ is gezet. |
| **DR-212 Is Grandparent of is in** | Een is grandparent of paths: is grandparent of is in is waar wanneer de gekoppelde reasoning is een grandparent of is in. |
| **DR-213 Is Grandparent of Holds** | Een is grandparent of paths geldt als een grandparent of holds als al het volgende geldt: de vlag ‘holds’ is gezet en de vlag ‘grandparent of is in’ is gezet. |
| **DR-214 Pair Key** | Een is grandparent of paths: pair key wordt berekend als de path start, gevolgd door ‘|’, gevolgd door de path end. |
| **DR-215 Reverse Pair Key** | Een is grandparent of paths: reverse pair key wordt berekend als de path end, gevolgd door ‘|’, gevolgd door de path start. |
| **DR-216 Path Start Label** | Een is grandparent of paths: path start label is de subject label van de gekoppelde upper. |
| **DR-217 Middle Label** | Een is grandparent of paths: middle label is de object label van de gekoppelde upper. |
| **DR-218 Path End Label** | Een is grandparent of paths: path end label is de object label van de gekoppelde lower. |

## 5 Herleidbaarheid naar het schema

_De expressiekolom is de definitie van de regel in Documentatie-notatie —
dezelfde logica die het regelboek opslaat, geschreven voor een zakelijke lezer._

| Schema-element | Soort | Expressie |
|----------------|------|------------|
| **Individuals.Name** | formule | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | formule | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | opzoekwaarde | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | formule | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | formule | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | formule | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | formule | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | opzoekwaarde | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | formule | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | rollup | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | formule | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | opzoekwaarde | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | formule | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | formule | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | rollup | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | formule | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | rollup | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | formule | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | formule | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | formule | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | formule | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | formule | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | formule | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | formule | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | formule | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | formule | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | formule | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | formule | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | formule | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | formule | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | opzoekwaarde | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | formule | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | formule | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | opzoekwaarde | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | formule | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | formule | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | formule | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | formule | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | formule | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | rollup | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | opzoekwaarde | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | formule | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | formule | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | formule | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | formule | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | formule | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | formule | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | formule | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | opzoekwaarde | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | formule | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | opzoekwaarde | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | opzoekwaarde | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | formule | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | formule | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | formule | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | formule | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | formule | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | formule | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | formule | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | formule | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | formule | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | rollup | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | formule | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | formule | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | formule | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | formule | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | formule | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | formule | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | formule | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | formule | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | formule | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | formule | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | rollup | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | formule | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | formule | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | formule | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | formule | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | formule | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | formule | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | formule | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | formule | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | formule | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | rollup | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | formule | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | formule | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | formule | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | formule | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | formule | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | formule | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | formule | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | formule | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | formule | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | formule | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | rollup | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | formule | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | formule | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | formule | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | formule | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | formule | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | formule | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | formule | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | formule | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | formule | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | rollup | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | formule | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | rollup | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | opzoekwaarde | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | formule | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | formule | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | formule | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | formule | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | formule | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | formule | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | formule | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | opzoekwaarde | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | formule | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | formule | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | formule | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | rollup | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | formule | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | formule | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | formule | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | formule | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | formule | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | formule | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | opzoekwaarde | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | formule | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | formule | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | formule | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | formule | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | formule | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | formule | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | opzoekwaarde | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | formule | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | formule | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | opzoekwaarde | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | formule | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | formule | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | formule | `If(TeachesIsStatedAndIn, 1, 0)` |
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
| **Reasoning.CountOfStatedFacts** | formule | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | formule | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | formule | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | formule | `0` |
| **Reasoning.IsConsistent** | formule | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | formule | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | opzoekwaarde | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | opzoekwaarde | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | opzoekwaarde | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | opzoekwaarde | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | opzoekwaarde | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | opzoekwaarde | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | formule | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | opzoekwaarde | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | formule | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | opzoekwaarde | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | formule | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | formule | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | formule | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | opzoekwaarde | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | opzoekwaarde | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | opzoekwaarde | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — de declaratieve notatie voor bedrijfsregels van **Ronald G. Ross**, volgens de conventies van **SBVR** — komt binnenkort. Tot die tijd toont deze pagina de gewone documentatie. [www.RonRoss.info](https://www.RonRoss.info)
