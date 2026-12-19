# 📘 Effortless Towns, with a rulebook underneath — Dokümantasyon

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Kural kitabından üretilmiş bildirimsel iş kuralları. Aşağıdaki her ifade
> iş bağlamındaki bir doğruyu dile getirir; ne bir prosedürdür ne de bir buyruk.
> Kural kitabındaki formüller tek doğruluk kaynağıdır;
> bu belge onların yalın dildeki okunuşudur.

## 1 İş Terimleri Sözlüğü

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Öncelik sırasına göre belirlenir: “label” alanı boş ise “individual ID”; diğer tüm durumlarda “label” alanı. | _The individual's label, or its id when it has none._ |
| Label | Tanımlı bir öznitelik. | _Its rdfs:label._ |
| Is Stated Bandstand | Doğru olma koşulu: boş metin. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Doğru olma koşulu: boş metin. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Doğru olma koşulu: boş metin. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Doğru olma koşulu: boş metin. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Doğru olma koşulu: boş metin. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Doğru olma koşulu: boş metin. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Tanımlı bir öznitelik. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Tanımlı bir öznitelik. | _hasAddress._ |
| Has Favorite Color | Tanımlı bir öznitelik. | _hasFavoriteColor._ |
| Has Grade Level | Tanımlı bir öznitelik. | _hasGradeLevel._ |
| Has Role | Tanımlı bir öznitelik. | _hasRole._ |
| Is Juggler | Doğru olma koşulu: boş metin. | _isJuggler._ |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | Doğru olma koşulu: “stated bandstand” bayrağı etkin. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Doğru olma koşulu: “domain range is on” bayrağı etkin ve “attends as object count” alanı 0 değerinden büyük. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | Doğru olma koşulu: “stated school” bayrağı etkin veya “school by domain” bayrağı etkin. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Doğru olma koşulu: “domain range is on” bayrağı etkin ve (“attends as subject count” alanı 0 değerinden büyük, “has grade level” alanı boş değil veya “has role” alanı boş değil). | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | Doğru olma koşulu: “stated student” bayrağı etkin veya “student by domain” bayrağı etkin. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | “reasoning” alanı üzerinden bağlı kayıttan alınır. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan ve “subject is student” olarak işaretli olan “attends links” kayıtlarının sayısı. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | Doğru olma koşulu: “school” bayrağı etkin ve “big school count” alanı en az “big school min size” alanı değerinde. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan ve “object is big school” olarak işaretli olan “attends links” kayıtlarının sayısı. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | Doğru olma koşulu: “big school student count” alanı 0 değerinden büyük. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Doğru olma koşulu: “subclass is on” bayrağı etkin ve “school” bayrağı etkin. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | Doğru olma koşulu: “stated building” bayrağı etkin veya “building by subclass” bayrağı etkin. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | Doğru olma koşulu: “building” bayrağı etkin ve “empty building count” alanı 0 değerine eşit. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | “individual” kaydıyla ilişkili, “sibling of holds” olan “is sibling of links” kayıtlarının sayısı. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | Doğru olma koşulu: “domain range is on” bayrağı etkin ve (“is sibling of as subject count” alanı 0 değerinden büyük; “has address” alanı boş değil; “has favorite color” alanı boş değil veya “is juggler” alanı, ardından boş metin boş değil). | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Doğru olma koşulu: “subclass is on” bayrağı etkin ve “student” bayrağı etkin. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | Doğru olma koşulu: “stated person” bayrağı etkin, “person by domain” bayrağı etkin veya “person by subclass” bayrağı etkin. | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | Doğru olma koşulu: “stated teacher” bayrağı etkin. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Doğru olma koşulu: “bandstand” bayrağı etkin ve “stated bandstand” bayrağı etkin değil. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Doğru olma koşulu: “building” bayrağı etkin ve “stated building” bayrağı etkin değil. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Doğru olma koşulu: “person” bayrağı etkin ve “stated person” bayrağı etkin değil. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Doğru olma koşulu: “school” bayrağı etkin ve “stated school” bayrağı etkin değil. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Doğru olma koşulu: “student” bayrağı etkin ve “stated student” bayrağı etkin değil. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Doğru olma koşulu: “teacher” bayrağı etkin ve “stated teacher” bayrağı etkin değil. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | Hesaplanan değer: (“bandstand concluded” bayrağı etkin, “big school” bayrağı etkin, “big school student” bayrağı etkin, “building concluded” bayrağı etkin, “empty building” bayrağı etkin, “person concluded” bayrağı etkin, “school concluded” bayrağı etkin, “student concluded” bayrağı etkin ve “teacher concluded” bayrağı etkin) koşullarından sağlananların sayısı. | _How many conclusions are counted on this row._ |
| Stated Count | Hesaplanan değer: (“stated bandstand” bayrağı etkin; “stated building” bayrağı etkin; “stated person” bayrağı etkin; “stated school” bayrağı etkin; “stated student” bayrağı etkin; “stated teacher” bayrağı etkin; “has address” alanı boş değil; “has favorite color” alanı boş değil; “has grade level” alanı boş değil; “has role” alanı boş değil ve “is juggler” alanı, ardından boş metin boş değil) koşullarından sağlananların sayısı. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is parent of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Doğru olma koşulu: boş metin. | — |
| Is Stated As Inverse | Doğru olma koşulu: boş metin. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | “reasoning” alanı üzerinden bağlı kayıt “child of is in” ise doğru. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | “reasoning” alanı üzerinden bağlı kayıt “parent of is in” ise doğru. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Doğru olma koşulu: (“stated” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) veya (“stated as inverse” bayrağı etkin ve “child of is in” bayrağı etkin). | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Doğru olma koşulu: (“stated” bayrağı etkin ve “parent of is in” bayrağı etkin) veya (“stated as inverse” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil). | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | “reasoning” alanı üzerinden bağlı kayıt “ancestor of is in” ise doğru. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Doğru olma koşulu: (“stated” bayrağı etkin, “ancestor of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) veya (“stated as inverse” bayrağı etkin, “ancestor of is in” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil). | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | Hesaplanan değer: “subject” alanı, ardından “|”, ardından “object” alanı. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Hesaplanan değer: “object” alanı, ardından “|”, ardından “subject” alanı. | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | Doğru olma koşulu: “child of holds reversed” bayrağı etkin ve “stated as inverse” bayrağı etkin değil. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Doğru olma koşulu: “parent of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | “is parent of links” kaydıyla ilişkili, “spouse of holds” olan “is spouse of links” kayıtlarının sayısı. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Doğru olma koşulu: “disjoint is on” bayrağı etkin, “parent of holds” bayrağı etkin ve “is parent of meets is spouse of count” alanı 0 değerinden büyük. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Doğru olma koşulu: “stated as inverse” bayrağı etkin ve “child of is in” bayrağı etkin. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “parent of is in” bayrağı etkin. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Hesaplanan değer: (“child of is concluded reversed” bayrağı etkin ve “parent of is concluded” bayrağı etkin) koşullarından sağlananların sayısı. | _How many conclusions are counted on this row._ |
| Contradiction Count | Öncelik sırasına göre belirlenir: “parent of clashes is spouse of” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many contradictions this row shows._ |
| Stated Count | Hesaplanan değer: (“child of is stated and in” bayrağı etkin ve “parent of is stated and in” bayrağı etkin) koşullarından sağlananların sayısı. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ attends ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Doğru olma koşulu: boş metin. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether attends is part of the ontology._ |
| Attends Holds | Doğru olma koşulu: “stated” bayrağı etkin ve “attends is in” bayrağı etkin. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | “subject” alanı üzerinden bağlı kayıt “student” ise doğru. | _Whether the individual at Subject is a Student._ |
| Object is Big School | “object” alanı üzerinden bağlı kayıt “big school” ise doğru. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Doğru olma koşulu: “attends holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “attends is in” bayrağı etkin. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “attends is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “attends is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is friend of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Doğru olma koşulu: boş metin. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | “reasoning” alanı üzerinden bağlı kayıt “friend of is in” ise doğru. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “friend of is in” bayrağı etkin. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Doğru olma koşulu: “stated” bayrağı etkin, “friend of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Hesaplanan değer: “subject” alanı, ardından “|”, ardından “object” alanı. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Hesaplanan değer: “object” alanı, ardından “|”, ardından “subject” alanı. | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | “is friend of links” kaydıyla ilişkili, “friend of holds reversed” olan “is friend of links” kayıtlarının sayısı. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Doğru olma koşulu: “friend of stated here” bayrağı etkin veya “is friend of from is friend of links reversed count” alanı 0 değerinden büyük. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Doğru olma koşulu: “friend of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “friend of is in” bayrağı etkin. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “friend of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “friend of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is spouse of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Doğru olma koşulu: boş metin. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | “reasoning” alanı üzerinden bağlı kayıt “spouse of is in” ise doğru. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “spouse of is in” bayrağı etkin. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Doğru olma koşulu: “stated” bayrağı etkin, “spouse of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Hesaplanan değer: “subject” alanı, ardından “|”, ardından “object” alanı. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Hesaplanan değer: “object” alanı, ardından “|”, ardından “subject” alanı. | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | “is spouse of links” kaydıyla ilişkili, “spouse of holds reversed” olan “is spouse of links” kayıtlarının sayısı. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Doğru olma koşulu: “spouse of stated here” bayrağı etkin veya “is spouse of from is spouse of links reversed count” alanı 0 değerinden büyük. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Doğru olma koşulu: “spouse of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “spouse of is in” bayrağı etkin. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “spouse of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “spouse of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is grandparent of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Doğru olma koşulu: boş metin. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | “reasoning” alanı üzerinden bağlı kayıt “grandparent of is in” ise doğru. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “grandparent of is in” bayrağı etkin. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | Hesaplanan değer: “subject” alanı, ardından “|”, ardından “object” alanı. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Hesaplanan değer: “object” alanı, ardından “|”, ardından “subject” alanı. | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | “is grandparent of links” kaydıyla ilişkili, “grandparent of holds” olan “is grandparent of paths” kayıtlarının sayısı. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Doğru olma koşulu: “grandparent of stated here” bayrağı etkin veya “is grandparent of from is grandparent of paths count” alanı 0 değerinden büyük. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Doğru olma koşulu: “grandparent of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “grandparent of is in” bayrağı etkin. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “grandparent of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “grandparent of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is sibling of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Doğru olma koşulu: boş metin. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | “reasoning” alanı üzerinden bağlı kayıt “sibling of is in” ise doğru. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “sibling of is in” bayrağı etkin. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Doğru olma koşulu: “stated” bayrağı etkin, “sibling of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Hesaplanan değer: “subject” alanı, ardından “|”, ardından “object” alanı. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Hesaplanan değer: “object” alanı, ardından “|”, ardından “subject” alanı. | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | “is sibling of links” kaydıyla ilişkili, “sibling of holds reversed” olan “is sibling of links” kayıtlarının sayısı. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Doğru olma koşulu: “sibling of stated here” bayrağı etkin veya “is sibling of from is sibling of links reversed count” alanı 0 değerinden büyük. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Doğru olma koşulu: “sibling of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “sibling of is in” bayrağı etkin. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “sibling of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “sibling of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is ancestor of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Doğru olma koşulu: boş metin. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | “reasoning” alanı üzerinden bağlı kayıt “ancestor of is in” ise doğru. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “ancestor of is in” bayrağı etkin. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | Hesaplanan değer: “subject” alanı, ardından “|”, ardından “object” alanı. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Hesaplanan değer: “object” alanı, ardından “|”, ardından “subject” alanı. | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | “is ancestor of links” kaydıyla ilişkili, “ancestor of holds” olan “is parent of links” kayıtlarının sayısı. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Doğru olma koşulu: “ancestor of stated here” bayrağı etkin veya “is ancestor of from is parent of links count” alanı 0 değerinden büyük. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Tanımlı bir öznitelik. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | “is ancestor of links” kaydıyla ilişkili “vw is ancestor of links closure where holds directly” kayıtlarının sayısı. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Doğru olma koşulu: “holds directly” bayrağı etkin veya (“transitive is on” bayrağı etkin ve “is ancestor of reach count” alanı 0 değerinden büyük). | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Doğru olma koşulu: “ancestor of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “ancestor of is in” bayrağı etkin. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “ancestor of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “ancestor of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is classmate of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Doğru olma koşulu: boş metin. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | “reasoning” alanı üzerinden bağlı kayıt “classmate of is in” ise doğru. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “classmate of is in” bayrağı etkin. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Doğru olma koşulu: “stated” bayrağı etkin, “classmate of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Hesaplanan değer: “subject” alanı, ardından “|”, ardından “object” alanı. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Hesaplanan değer: “object” alanı, ardından “|”, ardından “subject” alanı. | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | “is classmate of links” kaydıyla ilişkili, “classmate of holds reversed” olan “is classmate of links” kayıtlarının sayısı. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Doğru olma koşulu: “classmate of stated here” bayrağı etkin veya “is classmate of from is classmate of links reversed count” alanı 0 değerinden büyük. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Doğru olma koşulu: “classmate of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “classmate of is in” bayrağı etkin. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “classmate of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “classmate of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ plays at ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Doğru olma koşulu: boş metin. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Doğru olma koşulu: “stated” bayrağı etkin ve “plays at is in” bayrağı etkin. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Doğru olma koşulu: “plays at holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “plays at is in” bayrağı etkin. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “plays at is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “plays at is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ teaches ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Doğru olma koşulu: boş metin. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Doğru olma koşulu: “stated” bayrağı etkin ve “teaches is in” bayrağı etkin. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Doğru olma koşulu: “teaches holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “teaches is in” bayrağı etkin. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “teaches is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “teaches is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Table** | “ERB table” kaydı “table name” alanı ile tanımlanır. | — |
| Table Name | Tanımlı bir öznitelik. | — |
| Ontology Role | Tanımlı bir öznitelik. | — |
| Ontology Label | Tanımlı bir öznitelik. | — |
| Rdfs Label | Tanımlı bir öznitelik. | — |
| Subject Field | Tanımlı bir öznitelik. | — |
| Object Field | Tanımlı bir öznitelik. | — |
| Value Field | Tanımlı bir öznitelik. | — |
| Stated Field | Tanımlı bir öznitelik. | — |
| Inverse Label | Tanımlı bir öznitelik. | — |
| Inverse Rdfs Label | Tanımlı bir öznitelik. | — |
| Inverse Stated Field | Tanımlı bir öznitelik. | — |
| Is Symmetric | Doğru olma koşulu: boş metin. | — |
| Is Transitive | Doğru olma koşulu: boş metin. | — |
| Is Functional | Doğru olma koşulu: boş metin. | — |
| Is Irreflexive | Doğru olma koşulu: boş metin. | — |
| Is Asymmetric | Doğru olma koşulu: boş metin. | — |
| Sub Property of | Tanımlı bir öznitelik. | — |
| Disjoint With | Tanımlı bir öznitelik. | — |
| Chain of | Tanımlı bir öznitelik. | — |
| Domain Class | Tanımlı bir öznitelik. | — |
| Range Class | Tanımlı bir öznitelik. | — |

<details open>
<summary>Örnek veri</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Field** | “ERB field” kaydı “ERB table” alanı ile tanımlanır. | — |
| ERB Table | Tanımlı bir öznitelik. | — |
| Field Name | Tanımlı bir öznitelik. | — |
| Ontology Role | Tanımlı bir öznitelik. | — |
| Ontology Label | Tanımlı bir öznitelik. | — |
| Type of | Tanımlı bir öznitelik. | — |
| Rdfs Label | Tanımlı bir öznitelik. | — |
| Disjoint Classes | Tanımlı bir öznitelik. | — |
| Rows are Distinct | Doğru olma koşulu: boş metin. | — |
| Is Functional | Doğru olma koşulu: boş metin. | — |
| Is Symmetric | Doğru olma koşulu: boş metin. | — |
| Is Transitive | Doğru olma koşulu: boş metin. | — |
| Is Irreflexive | Doğru olma koşulu: boş metin. | — |
| Is Asymmetric | Doğru olma koşulu: boş metin. | — |
| Sub Property of | Tanımlı bir öznitelik. | — |
| Disjoint With | Tanımlı bir öznitelik. | — |
| Domain Class | Tanımlı bir öznitelik. | — |
| Range Class | Tanımlı bir öznitelik. | — |
| Intersection of | Tanımlı bir öznitelik. | — |
| On Property | Tanımlı bir öznitelik. | — |
| On Inverse | Doğru olma koşulu: boş metin. | — |
| Has Value | Tanımlı bir öznitelik. | — |
| Some Values From | Tanımlı bir öznitelik. | — |
| Min Count | Tanımlı bir öznitelik. | — |
| On Class | Tanımlı bir öznitelik. | — |

<details open>
<summary>Örnek veri</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Tanımlı bir öznitelik. | — |
| Predicate | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Object is Literal | Doğru olma koşulu: boş metin. | — |
| Datatype | Tanımlı bir öznitelik. | — |
| Turtle | Tanımlı bir öznitelik. | — |

<details open>
<summary>Örnek veri</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Vocabulary** | “vocabulary” kaydı “label” alanı ile tanımlanır. | — |
| Label | Tanımlı bir öznitelik. | — |
| Namespace | Tanımlı bir öznitelik. | — |

<details open>
<summary>Örnek veri</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Vocabulary Link** | “vocabulary link” kaydı “thing” alanı ile tanımlanır. | — |
| Thing | Tanımlı bir öznitelik. | — |
| Property | Tanımlı bir öznitelik. | — |
| Relation | Tanımlı bir öznitelik. | — |
| Vocabulary | Tanımlı bir öznitelik. | — |
| Local Name | Tanımlı bir öznitelik. | — |
| Outside Label | Tanımlı bir öznitelik. | — |

<details open>
<summary>Örnek veri</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Doğru olma koşulu: boş metin. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Doğru olma koşulu: boş metin. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Doğru olma koşulu: boş metin. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Doğru olma koşulu: boş metin. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Doğru olma koşulu: boş metin. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Doğru olma koşulu: boş metin. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Doğru olma koşulu: boş metin. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Doğru olma koşulu: boş metin. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Doğru olma koşulu: boş metin. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Doğru olma koşulu: boş metin. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Doğru olma koşulu: boş metin. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Doğru olma koşulu: boş metin. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Doğru olma koşulu: boş metin. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Doğru olma koşulu: boş metin. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Doğru olma koşulu: boş metin. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Doğru olma koşulu: boş metin. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Doğru olma koşulu: boş metin. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Doğru olma koşulu: boş metin. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Doğru olma koşulu: boş metin. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | Tanımlı bir öznitelik. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | “reasoning” kaydıyla ilişkili “attends links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | “reasoning” kaydıyla ilişkili “attends links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is ancestor of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | “reasoning” kaydıyla ilişkili “is ancestor of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is classmate of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | “reasoning” kaydıyla ilişkili “is classmate of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is friend of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | “reasoning” kaydıyla ilişkili “is friend of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is grandparent of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | “reasoning” kaydıyla ilişkili “is grandparent of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “contradiction count” değeri. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is sibling of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | “reasoning” kaydıyla ilişkili “is sibling of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is spouse of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | “reasoning” kaydıyla ilişkili “is spouse of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | “reasoning” kaydıyla ilişkili “plays at links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | “reasoning” kaydıyla ilişkili “plays at links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | “reasoning” kaydıyla ilişkili “teaches links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | “reasoning” kaydıyla ilişkili “teaches links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | Hesaplanan değer: “attends links stated count” alanı artı “individuals stated count” alanı artı “is ancestor of links stated count” alanı artı “is classmate of links stated count” alanı artı “is friend of links stated count” alanı artı “is grandparent of links stated count” alanı artı “is parent of links stated count” alanı artı “is sibling of links stated count” alanı artı “is spouse of links stated count” alanı artı “plays at links stated count” alanı artı “teaches links stated count” alanı. | _How many facts are stated._ |
| Count of Conclusions | Hesaplanan değer: “attends links conclusion count” alanı artı “individuals conclusion count” alanı artı “is ancestor of links conclusion count” alanı artı “is classmate of links conclusion count” alanı artı “is friend of links conclusion count” alanı artı “is grandparent of links conclusion count” alanı artı “is parent of links conclusion count” alanı artı “is sibling of links conclusion count” alanı artı “is spouse of links conclusion count” alanı artı “plays at links conclusion count” alanı artı “teaches links conclusion count” alanı. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | “is parent of links contradiction count” alanı ile aynı değeri taşır. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Hesaplanan değer: 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Doğru olma koşulu: “count of contradictions” alanı 0 değerine eşit ve “count of violations” alanı 0 değerine eşit. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Örnek veri</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Hesaplanan değer: “path start label” alanı, ardından “ is grandparent of ”, ardından “path end label” alanı, ardından “ through ”, ardından “middle label” alanı. | _The row in words._ |
| Upper | Tanımlı bir öznitelik. | _The row that makes isParentOf true._ |
| Lower | Tanımlı bir öznitelik. | _The row that makes isParentOf true._ |
| Path Start | “upper” alanı üzerinden bağlı kaydın “subject” alanı. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | “upper” alanı üzerinden bağlı kaydın “object” alanı. | _Where the isParentOf fact ends._ |
| Lower Start | “lower” alanı üzerinden bağlı kaydın “subject” alanı. | _Where the isParentOf fact begins._ |
| Path End | “lower” alanı üzerinden bağlı kaydın “object” alanı. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | “upper” alanı üzerinden bağlı kayıt “parent of holds” ise doğru. | _Whether the isParentOf fact holds._ |
| Lower Holds | “lower” alanı üzerinden bağlı kayıt “parent of holds” ise doğru. | _Whether the isParentOf fact holds._ |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Meets | Doğru olma koşulu: “middle” alanı “lower start” alanı değerine eşit ve “path start” alanı “path end” alanı değerine eşit değil. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Doğru olma koşulu: “meets” bayrağı etkin, “chain is on” bayrağı etkin, “upper holds” bayrağı etkin ve “lower holds” bayrağı etkin. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | “reasoning” alanı üzerinden bağlı kayıt “grandparent of is in” ise doğru. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Doğru olma koşulu: “holds” bayrağı etkin ve “grandparent of is in” bayrağı etkin. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | Hesaplanan değer: “path start” alanı, ardından “|”, ardından “path end” alanı. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Hesaplanan değer: “path end” alanı, ardından “|”, ardından “path start” alanı. | _The row's two ends the other way round._ |
| Path Start Label | “upper” alanı üzerinden bağlı kaydın “subject label” alanı. | _The name of the individual the path begins at._ |
| Middle Label | “upper” alanı üzerinden bağlı kaydın “object label” alanı. | _The name of the individual the path passes through._ |
| Path End Label | “lower” alanı üzerinden bağlı kaydın “object label” alanı. | _The name of the individual the path ends at._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Tanımlı bir öznitelik. | _link (a property's fact) or class (a membership)._ |
| Term | Tanımlı bir öznitelik. | _The property or the class._ |
| Words | Tanımlı bir öznitelik. | _The term in words: its label where the ontology gives one._ |
| Table Name | Tanımlı bir öznitelik. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Tanımlı bir öznitelik. | _The field holding who the fact is said of._ |
| Object Field | Tanımlı bir öznitelik. | _The field holding what it links to; none for a class._ |
| Holds Field | Tanımlı bir öznitelik. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Tanımlı bir öznitelik. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Tanımlı bir öznitelik. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Tanımlı bir öznitelik. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Örnek veri</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Tanımlı bir öznitelik. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Tanımlı bir öznitelik. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Tanımlı bir öznitelik. | _The table whose rows can fail it._ |
| Subject Field | Tanımlı bir öznitelik. | _The field holding the first individual._ |
| Object Field | Tanımlı bir öznitelik. | _The field holding the second; none for classes._ |
| Flag Field | Tanımlı bir öznitelik. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Örnek veri</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Tanımlı bir öznitelik. | _What it says._ |
| Why | Tanımlı bir öznitelik. | _Why no formula reads it._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Tanımlı bir öznitelik. | _The class in words._ |
| Intersection of | Tanımlı bir öznitelik. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Tanımlı bir öznitelik. | _The property the definition asks about._ |
| On Inverse | Doğru olma koşulu: boş metin. | _TRUE when the property is read backwards._ |
| Has Value | Tanımlı bir öznitelik. | _The value, or the individual, the property must have._ |
| Some Values From | Tanımlı bir öznitelik. | _The class at least one of the property's values must be of._ |
| Min Count | Tanımlı bir öznitelik. | _The least number of the property's values._ |
| Min Count From | Tanımlı bir öznitelik. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Tanımlı bir öznitelik. | _The class the counted values must be of._ |
| Max Count | Tanımlı bir öznitelik. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Doğru olma koşulu: boş metin. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>Örnek veri</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 Olgu Türleri

- Her **is parent of links** kaydı bir **individual** kaydına referans verebilir
- Her **attends link** kaydı bir **individual** kaydına referans verebilir
- Her **is friend of links** kaydı bir **individual** kaydına referans verebilir
- Her **is spouse of links** kaydı bir **individual** kaydına referans verebilir
- Her **is grandparent of links** kaydı bir **individual** kaydına referans verebilir
- Her **is sibling of links** kaydı bir **individual** kaydına referans verebilir
- Her **is ancestor of links** kaydı bir **individual** kaydına referans verebilir
- Her **is classmate of links** kaydı bir **individual** kaydına referans verebilir
- Her **plays at link** kaydı bir **individual** kaydına referans verebilir
- Her **teaches link** kaydı bir **individual** kaydına referans verebilir
- Her **is grandparent of paths** kaydı bir **is parent of links** kaydına referans verebilir

## 2b Erişilebilirlik Kuralları

_Erişilebilirlik kuralı bir geçişli kapanıştır: yalnızca doğrudan değil, aynı ilişkinin
herhangi bir zinciri üzerinden de geçerli olan ilişkileri kapsar. Beyan edilen kenarlar tek
doğruluk kaynağıdır; çıkarsanan kenarlar bunların zorunlu sonuçlarıdır._

- **Is Ancestor of Closure** — bir “is ancestor of links” kaydı, bir başkasından **is ancestor of** ilişkisi yoluyla şu durumda erişilebilir sayılır:
  ikincisine birincisinden bir veya daha fazla **is ancestor of** kenarı izlenerek ulaşılabiliyorsa
  (her kenarda “subject” alanından “object” alanına doğru); kenarın doğrudan beyan edilmiş ya da geçişli olarak elde edilmiş olması fark etmez.
  - Bir kenar, “is ancestor of links” kayıtları arasında doğrudan yer alıyorsa **beyan edilmiş**;
    doğrudan bir kenarla belirtilmemiş ancak beyan edilmiş kenarlar zincirinden çıkıyorsa **çıkarsanmış** sayılır.
  - Erişilebilir bir çiftin **adım uzaklığı**, bu tür en kısa zincirin uzunluğudur
    (doğrudan beyan edilmiş bir kenar için 1).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 İşletimsel Kurallar

_Henüz işletimsel kural yok. Zorunlu alanlar ve yabancı anahtarlar yapısal
`zorundadır` kurallarını kendiliğinden doğurur; anlamsal yükümlülükler (`zorundadır` / `oluşmamalıdır` / `önerilir`) bildirmek için, satırları
hesaplanan mantıksal alanlara işaret eden bir **Constraints** tablosu ekleyin. Sütun sözleşmesi için aracın README dosyasına bakın._

## 4 Tanımsal Kurallar

_Tüm ifadeler iş bağlamındaki bir doğruyu dile getirir; ne prosedürdür ne de buyruk.
Tek yönlü bir gereklilik denklik sanılmasın diye “ancak ve ancak” yerine
“yalnızca … ise” kullanılır. **⚠︎ mekanik** etiketi, belirlenimci ifadesi aslına sadık
ama hantal olan bir kuralı gösterir — isteğe bağlı bir yeniden yazım turu için
bir işarettir, kusur değildir._

| Kural No | Bildirimsel kural |
|----|------------------|
| **DR-1 Name** | “individual” kaydının “name” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “label” alanı boş ise “individual ID”;<br>2. diğer tüm durumlarda “label” alanı. |
| **DR-2 Is Bandstand** | “individual” kaydı, yalnızca “individual” kaydı “stated bandstand” sayılır ise “bandstand” sayılır. |
| **DR-3 Attends As Object Count** | “individual” kaydının “attends as object count” alanı, “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı olarak belirlenir. |
| **DR-4 Domain Range is on** | “individual” kaydının “domain range is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-5 Is School by Domain** | “individual” kaydı, “domain range is on” bayrağı etkin ve “attends as object count” alanı 0 değerinden büyük ise “school by domain” sayılır. |
| **DR-6 Is School** | “individual” kaydı, “stated school” bayrağı etkin veya “school by domain” bayrağı etkin ise “school” sayılır. |
| **DR-7 Attends As Subject Count** | “individual” kaydının “attends as subject count” alanı, “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı olarak belirlenir. |
| **DR-8 Is Student by Domain** | “individual” kaydı, “domain range is on” bayrağı etkin ve (“attends as subject count” alanı 0 değerinden büyük, “has grade level” alanı boş değil veya “has role” alanı boş değil) ise “student by domain” sayılır. |
| **DR-9 Is Student** | “individual” kaydı, “stated student” bayrağı etkin veya “student by domain” bayrağı etkin ise “student” sayılır. |
| **DR-10 Big School Min Size** | “individual” kaydının “big school min size” alanı, “reasoning” alanı üzerinden bağlı kayıttan alınır. |
| **DR-11 Big School Count** | “individual” kaydının “big school count” alanı, “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan ve “subject is student” olarak işaretli olan “attends links” kayıtlarının sayısı olarak belirlenir. |
| **DR-12 Is Big School** | “individual” kaydı, “school” bayrağı etkin ve “big school count” alanı en az “big school min size” alanı değerinde ise “big school” sayılır. |
| **DR-13 Big School Student Count** | “individual” kaydının “big school student count” alanı, “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan ve “object is big school” olarak işaretli olan “attends links” kayıtlarının sayısı olarak belirlenir. |
| **DR-14 Is Big School Student** | “individual” kaydı, “big school student count” alanı 0 değerinden büyük ise “big school student” sayılır. |
| **DR-15 Subclass is on** | “individual” kaydının “subclass is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-16 Is Building by Subclass** | “individual” kaydı, “subclass is on” bayrağı etkin ve “school” bayrağı etkin ise “building by subclass” sayılır. |
| **DR-17 Is Building** | “individual” kaydı, “stated building” bayrağı etkin veya “building by subclass” bayrağı etkin ise “building” sayılır. |
| **DR-18 Empty Building Count** | “individual” kaydının “empty building count” alanı, “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı olarak belirlenir. |
| **DR-19 Is Empty Building** | “individual” kaydı, “building” bayrağı etkin ve “empty building count” alanı 0 değerine eşit ise “empty building” sayılır. |
| **DR-20 Is Sibling of As Subject Count** | “individual” kaydının “is sibling of as subject count” alanı, “individual” kaydıyla ilişkili, “sibling of holds” olan “is sibling of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-21 Is Person by Domain** | “individual” kaydı, “domain range is on” bayrağı etkin ve (“is sibling of as subject count” alanı 0 değerinden büyük; “has address” alanı boş değil; “has favorite color” alanı boş değil veya “is juggler” alanı, ardından boş metin boş değil) ise “person by domain” sayılır. |
| **DR-22 Is Person by Subclass** | “individual” kaydı, “subclass is on” bayrağı etkin ve “student” bayrağı etkin ise “person by subclass” sayılır. |
| **DR-23 Is Person** | “individual” kaydı, “stated person” bayrağı etkin, “person by domain” bayrağı etkin veya “person by subclass” bayrağı etkin ise “person” sayılır. |
| **DR-24 Is Teacher** | “individual” kaydı, yalnızca “individual” kaydı “stated teacher” sayılır ise “teacher” sayılır. |
| **DR-25 Is Bandstand Concluded** | “individual” kaydı, “bandstand” bayrağı etkin ve “stated bandstand” bayrağı etkin değil ise “bandstand concluded” sayılır. |
| **DR-26 Is Building Concluded** | “individual” kaydı, “building” bayrağı etkin ve “stated building” bayrağı etkin değil ise “building concluded” sayılır. |
| **DR-27 Is Person Concluded** | “individual” kaydı, “person” bayrağı etkin ve “stated person” bayrağı etkin değil ise “person concluded” sayılır. |
| **DR-28 Is School Concluded** | “individual” kaydı, “school” bayrağı etkin ve “stated school” bayrağı etkin değil ise “school concluded” sayılır. |
| **DR-29 Is Student Concluded** | “individual” kaydı, “student” bayrağı etkin ve “stated student” bayrağı etkin değil ise “student concluded” sayılır. |
| **DR-30 Is Teacher Concluded** | “individual” kaydı, “teacher” bayrağı etkin ve “stated teacher” bayrağı etkin değil ise “teacher concluded” sayılır. |
| **DR-31 Conclusion Count** | “individual” kaydının “conclusion count” alanı, (“bandstand concluded” bayrağı etkin, “big school” bayrağı etkin, “big school student” bayrağı etkin, “building concluded” bayrağı etkin, “empty building” bayrağı etkin, “person concluded” bayrağı etkin, “school concluded” bayrağı etkin, “student concluded” bayrağı etkin ve “teacher concluded” bayrağı etkin) koşullarından sağlananların sayısı olarak hesaplanır. |
| **DR-32 Stated Count** | “individual” kaydının “stated count” alanı, (“stated bandstand” bayrağı etkin; “stated building” bayrağı etkin; “stated person” bayrağı etkin; “stated school” bayrağı etkin; “stated student” bayrağı etkin; “stated teacher” bayrağı etkin; “has address” alanı boş değil; “has favorite color” alanı boş değil; “has grade level” alanı boş değil; “has role” alanı boş değil ve “is juggler” alanı, ardından boş metin boş değil) koşullarından sağlananların sayısı olarak hesaplanır. |
| **DR-33 Name** | “is parent of links” kaydının “name” alanı, “subject label” alanı, ardından “ is parent of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-34 Is Child of is in** | “is parent of links” kaydının “is child of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “child of is in” ise doğrudur. |
| **DR-35 Is Parent of is in** | “is parent of links” kaydının “is parent of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “parent of is in” ise doğrudur. |
| **DR-36 Inverse is on** | “is parent of links” kaydının “inverse is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-37 Is Child of Holds Reversed** | “is parent of links” kaydı, (“stated” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) veya (“stated as inverse” bayrağı etkin ve “child of is in” bayrağı etkin) ise “child of holds reversed” sayılır. |
| **DR-38 Is Parent of Holds** | “is parent of links” kaydı, (“stated” bayrağı etkin ve “parent of is in” bayrağı etkin) veya (“stated as inverse” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) ise “parent of holds” sayılır. |
| **DR-39 Is Ancestor of is in** | “is parent of links” kaydının “is ancestor of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “ancestor of is in” ise doğrudur. |
| **DR-40 Subproperty is on** | “is parent of links” kaydının “subproperty is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-41 Is Ancestor of Holds** | “is parent of links” kaydı, (“stated” bayrağı etkin, “ancestor of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) veya (“stated as inverse” bayrağı etkin, “ancestor of is in” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) ise “ancestor of holds” sayılır. |
| **DR-42 Pair Key** | “is parent of links” kaydının “pair key” alanı, “subject” alanı, ardından “|”, ardından “object” alanı olarak hesaplanır. |
| **DR-43 Reverse Pair Key** | “is parent of links” kaydının “reverse pair key” alanı, “object” alanı, ardından “|”, ardından “subject” alanı olarak hesaplanır. |
| **DR-44 Is Child of is Concluded Reversed** | “is parent of links” kaydı, “child of holds reversed” bayrağı etkin ve “stated as inverse” bayrağı etkin değil ise “child of is concluded reversed” sayılır. |
| **DR-45 Is Parent of is Concluded** | “is parent of links” kaydı, “parent of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “parent of is concluded” sayılır. |
| **DR-46 Is Parent of Meets is Spouse of Count** | “is parent of links” kaydının “is parent of meets is spouse of count” alanı, “is parent of links” kaydıyla ilişkili, “spouse of holds” olan “is spouse of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-47 Disjoint is on** | “is parent of links” kaydının “disjoint is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-48 Is Parent of Clashes is Spouse of** | “is parent of links” kaydı, “disjoint is on” bayrağı etkin, “parent of holds” bayrağı etkin ve “is parent of meets is spouse of count” alanı 0 değerinden büyük ise “parent of clashes is spouse of” sayılır. |
| **DR-49 Subject Label** | “is parent of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-50 Object Label** | “is parent of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-51 Is Child of is Stated and in** | “is parent of links” kaydı, “stated as inverse” bayrağı etkin ve “child of is in” bayrağı etkin ise “child of is stated and in” sayılır. |
| **DR-52 Is Parent of is Stated and in** | “is parent of links” kaydı, “stated” bayrağı etkin ve “parent of is in” bayrağı etkin ise “parent of is stated and in” sayılır. |
| **DR-53 Conclusion Count** | “is parent of links” kaydının “conclusion count” alanı, (“child of is concluded reversed” bayrağı etkin ve “parent of is concluded” bayrağı etkin) koşullarından sağlananların sayısı olarak hesaplanır. |
| **DR-54 Contradiction Count** | “is parent of links” kaydının “contradiction count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “parent of clashes is spouse of” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-55 Stated Count** | “is parent of links” kaydının “stated count” alanı, (“child of is stated and in” bayrağı etkin ve “parent of is stated and in” bayrağı etkin) koşullarından sağlananların sayısı olarak hesaplanır. |
| **DR-56 Name** | “attends link” kaydının “name” alanı, “subject label” alanı, ardından “ attends ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-57 Attends is in** | “attends link” kaydının “attends is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-58 Attends Holds** | “attends link” kaydı, “stated” bayrağı etkin ve “attends is in” bayrağı etkin ise “attends holds” koşulunu sağlamış sayılır. |
| **DR-59 Subject is Student** | “attends link” kaydının “subject is student” alanı, “subject” alanı üzerinden bağlı kayıt “student” ise doğrudur. |
| **DR-60 Object is Big School** | “attends link” kaydının “object is big school” alanı, “object” alanı üzerinden bağlı kayıt “big school” ise doğrudur. |
| **DR-61 Attends is Concluded** | “attends link” kaydı, “attends holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “attends is concluded” koşulunu sağlamış sayılır. |
| **DR-62 Subject Label** | “attends link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-63 Object Label** | “attends link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-64 Attends is Stated and in** | “attends link” kaydı, “stated” bayrağı etkin ve “attends is in” bayrağı etkin ise “attends is stated and in” koşulunu sağlamış sayılır. |
| **DR-65 Conclusion Count** | “attends link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “attends is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-66 Stated Count** | “attends link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “attends is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-67 Name** | “is friend of links” kaydının “name” alanı, “subject label” alanı, ardından “ is friend of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-68 Is Friend of is in** | “is friend of links” kaydının “is friend of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “friend of is in” ise doğrudur. |
| **DR-69 Is Friend of Stated Here** | “is friend of links” kaydı, “stated” bayrağı etkin ve “friend of is in” bayrağı etkin ise “friend of stated here” sayılır. |
| **DR-70 Symmetric is on** | “is friend of links” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-71 Is Friend of Holds Reversed** | “is friend of links” kaydı, “stated” bayrağı etkin, “friend of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “friend of holds reversed” sayılır. |
| **DR-72 Pair Key** | “is friend of links” kaydının “pair key” alanı, “subject” alanı, ardından “|”, ardından “object” alanı olarak hesaplanır. |
| **DR-73 Reverse Pair Key** | “is friend of links” kaydının “reverse pair key” alanı, “object” alanı, ardından “|”, ardından “subject” alanı olarak hesaplanır. |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | “is friend of links” kaydının “is friend of from is friend of links reversed count” alanı, “is friend of links” kaydıyla ilişkili, “friend of holds reversed” olan “is friend of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-75 Is Friend of Holds** | “is friend of links” kaydı, “friend of stated here” bayrağı etkin veya “is friend of from is friend of links reversed count” alanı 0 değerinden büyük ise “friend of holds” sayılır. |
| **DR-76 Is Friend of is Concluded** | “is friend of links” kaydı, “friend of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “friend of is concluded” sayılır. |
| **DR-77 Subject Label** | “is friend of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-78 Object Label** | “is friend of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-79 Is Friend of is Stated and in** | “is friend of links” kaydı, “stated” bayrağı etkin ve “friend of is in” bayrağı etkin ise “friend of is stated and in” sayılır. |
| **DR-80 Conclusion Count** | “is friend of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “friend of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-81 Stated Count** | “is friend of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “friend of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-82 Name** | “is spouse of links” kaydının “name” alanı, “subject label” alanı, ardından “ is spouse of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-83 Is Spouse of is in** | “is spouse of links” kaydının “is spouse of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “spouse of is in” ise doğrudur. |
| **DR-84 Is Spouse of Stated Here** | “is spouse of links” kaydı, “stated” bayrağı etkin ve “spouse of is in” bayrağı etkin ise “spouse of stated here” sayılır. |
| **DR-85 Symmetric is on** | “is spouse of links” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-86 Is Spouse of Holds Reversed** | “is spouse of links” kaydı, “stated” bayrağı etkin, “spouse of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “spouse of holds reversed” sayılır. |
| **DR-87 Pair Key** | “is spouse of links” kaydının “pair key” alanı, “subject” alanı, ardından “|”, ardından “object” alanı olarak hesaplanır. |
| **DR-88 Reverse Pair Key** | “is spouse of links” kaydının “reverse pair key” alanı, “object” alanı, ardından “|”, ardından “subject” alanı olarak hesaplanır. |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | “is spouse of links” kaydının “is spouse of from is spouse of links reversed count” alanı, “is spouse of links” kaydıyla ilişkili, “spouse of holds reversed” olan “is spouse of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-90 Is Spouse of Holds** | “is spouse of links” kaydı, “spouse of stated here” bayrağı etkin veya “is spouse of from is spouse of links reversed count” alanı 0 değerinden büyük ise “spouse of holds” sayılır. |
| **DR-91 Is Spouse of is Concluded** | “is spouse of links” kaydı, “spouse of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “spouse of is concluded” sayılır. |
| **DR-92 Subject Label** | “is spouse of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-93 Object Label** | “is spouse of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-94 Is Spouse of is Stated and in** | “is spouse of links” kaydı, “stated” bayrağı etkin ve “spouse of is in” bayrağı etkin ise “spouse of is stated and in” sayılır. |
| **DR-95 Conclusion Count** | “is spouse of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “spouse of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-96 Stated Count** | “is spouse of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “spouse of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-97 Name** | “is grandparent of links” kaydının “name” alanı, “subject label” alanı, ardından “ is grandparent of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-98 Is Grandparent of is in** | “is grandparent of links” kaydının “is grandparent of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “grandparent of is in” ise doğrudur. |
| **DR-99 Is Grandparent of Stated Here** | “is grandparent of links” kaydı, “stated” bayrağı etkin ve “grandparent of is in” bayrağı etkin ise “grandparent of stated here” sayılır. |
| **DR-100 Pair Key** | “is grandparent of links” kaydının “pair key” alanı, “subject” alanı, ardından “|”, ardından “object” alanı olarak hesaplanır. |
| **DR-101 Reverse Pair Key** | “is grandparent of links” kaydının “reverse pair key” alanı, “object” alanı, ardından “|”, ardından “subject” alanı olarak hesaplanır. |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | “is grandparent of links” kaydının “is grandparent of from is grandparent of paths count” alanı, “is grandparent of links” kaydıyla ilişkili, “grandparent of holds” olan “is grandparent of paths” kayıtlarının sayısı olarak belirlenir. |
| **DR-103 Is Grandparent of Holds** | “is grandparent of links” kaydı, “grandparent of stated here” bayrağı etkin veya “is grandparent of from is grandparent of paths count” alanı 0 değerinden büyük ise “grandparent of holds” sayılır. |
| **DR-104 Is Grandparent of is Concluded** | “is grandparent of links” kaydı, “grandparent of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “grandparent of is concluded” sayılır. |
| **DR-105 Subject Label** | “is grandparent of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-106 Object Label** | “is grandparent of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-107 Is Grandparent of is Stated and in** | “is grandparent of links” kaydı, “stated” bayrağı etkin ve “grandparent of is in” bayrağı etkin ise “grandparent of is stated and in” sayılır. |
| **DR-108 Conclusion Count** | “is grandparent of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “grandparent of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-109 Stated Count** | “is grandparent of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “grandparent of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-110 Name** | “is sibling of links” kaydının “name” alanı, “subject label” alanı, ardından “ is sibling of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-111 Is Sibling of is in** | “is sibling of links” kaydının “is sibling of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “sibling of is in” ise doğrudur. |
| **DR-112 Is Sibling of Stated Here** | “is sibling of links” kaydı, “stated” bayrağı etkin ve “sibling of is in” bayrağı etkin ise “sibling of stated here” sayılır. |
| **DR-113 Symmetric is on** | “is sibling of links” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-114 Is Sibling of Holds Reversed** | “is sibling of links” kaydı, “stated” bayrağı etkin, “sibling of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “sibling of holds reversed” sayılır. |
| **DR-115 Pair Key** | “is sibling of links” kaydının “pair key” alanı, “subject” alanı, ardından “|”, ardından “object” alanı olarak hesaplanır. |
| **DR-116 Reverse Pair Key** | “is sibling of links” kaydının “reverse pair key” alanı, “object” alanı, ardından “|”, ardından “subject” alanı olarak hesaplanır. |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | “is sibling of links” kaydının “is sibling of from is sibling of links reversed count” alanı, “is sibling of links” kaydıyla ilişkili, “sibling of holds reversed” olan “is sibling of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-118 Is Sibling of Holds** | “is sibling of links” kaydı, “sibling of stated here” bayrağı etkin veya “is sibling of from is sibling of links reversed count” alanı 0 değerinden büyük ise “sibling of holds” sayılır. |
| **DR-119 Is Sibling of is Concluded** | “is sibling of links” kaydı, “sibling of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “sibling of is concluded” sayılır. |
| **DR-120 Subject Label** | “is sibling of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-121 Object Label** | “is sibling of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-122 Is Sibling of is Stated and in** | “is sibling of links” kaydı, “stated” bayrağı etkin ve “sibling of is in” bayrağı etkin ise “sibling of is stated and in” sayılır. |
| **DR-123 Conclusion Count** | “is sibling of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “sibling of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-124 Stated Count** | “is sibling of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “sibling of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-125 Name** | “is ancestor of links” kaydının “name” alanı, “subject label” alanı, ardından “ is ancestor of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-126 Is Ancestor of is in** | “is ancestor of links” kaydının “is ancestor of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “ancestor of is in” ise doğrudur. |
| **DR-127 Is Ancestor of Stated Here** | “is ancestor of links” kaydı, “stated” bayrağı etkin ve “ancestor of is in” bayrağı etkin ise “ancestor of stated here” sayılır. |
| **DR-128 Pair Key** | “is ancestor of links” kaydının “pair key” alanı, “subject” alanı, ardından “|”, ardından “object” alanı olarak hesaplanır. |
| **DR-129 Reverse Pair Key** | “is ancestor of links” kaydının “reverse pair key” alanı, “object” alanı, ardından “|”, ardından “subject” alanı olarak hesaplanır. |
| **DR-130 Is Ancestor of From is Parent of Links Count** | “is ancestor of links” kaydının “is ancestor of from is parent of links count” alanı, “is ancestor of links” kaydıyla ilişkili, “ancestor of holds” olan “is parent of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-131 Holds Directly** | “is ancestor of links” kaydı, “ancestor of stated here” bayrağı etkin veya “is ancestor of from is parent of links count” alanı 0 değerinden büyük ise “holds directly” koşulunu sağlamış sayılır. |
| **DR-132 Is Ancestor of Reach Count** | “is ancestor of links” kaydının “is ancestor of reach count” alanı, “is ancestor of links” kaydıyla ilişkili “vw is ancestor of links closure where holds directly” kayıtlarının sayısı olarak belirlenir. |
| **DR-133 Transitive is on** | “is ancestor of links” kaydının “transitive is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-134 Is Ancestor of Holds** | “is ancestor of links” kaydı, “holds directly” bayrağı etkin veya (“transitive is on” bayrağı etkin ve “is ancestor of reach count” alanı 0 değerinden büyük) ise “ancestor of holds” sayılır. |
| **DR-135 Is Ancestor of is Concluded** | “is ancestor of links” kaydı, “ancestor of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “ancestor of is concluded” sayılır. |
| **DR-136 Subject Label** | “is ancestor of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-137 Object Label** | “is ancestor of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-138 Is Ancestor of is Stated and in** | “is ancestor of links” kaydı, “stated” bayrağı etkin ve “ancestor of is in” bayrağı etkin ise “ancestor of is stated and in” sayılır. |
| **DR-139 Conclusion Count** | “is ancestor of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “ancestor of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-140 Stated Count** | “is ancestor of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “ancestor of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-141 Name** | “is classmate of links” kaydının “name” alanı, “subject label” alanı, ardından “ is classmate of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-142 Is Classmate of is in** | “is classmate of links” kaydının “is classmate of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “classmate of is in” ise doğrudur. |
| **DR-143 Is Classmate of Stated Here** | “is classmate of links” kaydı, “stated” bayrağı etkin ve “classmate of is in” bayrağı etkin ise “classmate of stated here” sayılır. |
| **DR-144 Symmetric is on** | “is classmate of links” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-145 Is Classmate of Holds Reversed** | “is classmate of links” kaydı, “stated” bayrağı etkin, “classmate of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “classmate of holds reversed” sayılır. |
| **DR-146 Pair Key** | “is classmate of links” kaydının “pair key” alanı, “subject” alanı, ardından “|”, ardından “object” alanı olarak hesaplanır. |
| **DR-147 Reverse Pair Key** | “is classmate of links” kaydının “reverse pair key” alanı, “object” alanı, ardından “|”, ardından “subject” alanı olarak hesaplanır. |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | “is classmate of links” kaydının “is classmate of from is classmate of links reversed count” alanı, “is classmate of links” kaydıyla ilişkili, “classmate of holds reversed” olan “is classmate of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-149 Is Classmate of Holds** | “is classmate of links” kaydı, “classmate of stated here” bayrağı etkin veya “is classmate of from is classmate of links reversed count” alanı 0 değerinden büyük ise “classmate of holds” sayılır. |
| **DR-150 Is Classmate of is Concluded** | “is classmate of links” kaydı, “classmate of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “classmate of is concluded” sayılır. |
| **DR-151 Subject Label** | “is classmate of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-152 Object Label** | “is classmate of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-153 Is Classmate of is Stated and in** | “is classmate of links” kaydı, “stated” bayrağı etkin ve “classmate of is in” bayrağı etkin ise “classmate of is stated and in” sayılır. |
| **DR-154 Conclusion Count** | “is classmate of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “classmate of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-155 Stated Count** | “is classmate of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “classmate of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-156 Name** | “plays at link” kaydının “name” alanı, “subject label” alanı, ardından “ plays at ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-157 Plays At is in** | “plays at link” kaydının “plays at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-158 Plays At Holds** | “plays at link” kaydı, “stated” bayrağı etkin ve “plays at is in” bayrağı etkin ise “plays at holds” koşulunu sağlamış sayılır. |
| **DR-159 Plays At is Concluded** | “plays at link” kaydı, “plays at holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “plays at is concluded” koşulunu sağlamış sayılır. |
| **DR-160 Subject Label** | “plays at link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-161 Object Label** | “plays at link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-162 Plays At is Stated and in** | “plays at link” kaydı, “stated” bayrağı etkin ve “plays at is in” bayrağı etkin ise “plays at is stated and in” koşulunu sağlamış sayılır. |
| **DR-163 Conclusion Count** | “plays at link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “plays at is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-164 Stated Count** | “plays at link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “plays at is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-165 Name** | “teaches link” kaydının “name” alanı, “subject label” alanı, ardından “ teaches ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-166 Teaches is in** | “teaches link” kaydının “teaches is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-167 Teaches Holds** | “teaches link” kaydı, “stated” bayrağı etkin ve “teaches is in” bayrağı etkin ise “teaches holds” koşulunu sağlamış sayılır. |
| **DR-168 Teaches is Concluded** | “teaches link” kaydı, “teaches holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “teaches is concluded” koşulunu sağlamış sayılır. |
| **DR-169 Subject Label** | “teaches link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-170 Object Label** | “teaches link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-171 Teaches is Stated and in** | “teaches link” kaydı, “stated” bayrağı etkin ve “teaches is in” bayrağı etkin ise “teaches is stated and in” koşulunu sağlamış sayılır. |
| **DR-172 Conclusion Count** | “teaches link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “teaches is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-173 Stated Count** | “teaches link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “teaches is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-174 Attends Links Conclusion Count** | “reasoning” kaydının “attends links conclusion count” alanı, “reasoning” kaydıyla ilişkili “attends links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-175 Attends Links Stated Count** | “reasoning” kaydının “attends links stated count” alanı, “reasoning” kaydıyla ilişkili “attends links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-176 Individuals Conclusion Count** | “reasoning” kaydının “individuals conclusion count” alanı, “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-177 Individuals Stated Count** | “reasoning” kaydının “individuals stated count” alanı, “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-178 Is Ancestor of Links Conclusion Count** | “reasoning” kaydının “is ancestor of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is ancestor of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-179 Is Ancestor of Links Stated Count** | “reasoning” kaydının “is ancestor of links stated count” alanı, “reasoning” kaydıyla ilişkili “is ancestor of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-180 Is Classmate of Links Conclusion Count** | “reasoning” kaydının “is classmate of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is classmate of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-181 Is Classmate of Links Stated Count** | “reasoning” kaydının “is classmate of links stated count” alanı, “reasoning” kaydıyla ilişkili “is classmate of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-182 Is Friend of Links Conclusion Count** | “reasoning” kaydının “is friend of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is friend of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-183 Is Friend of Links Stated Count** | “reasoning” kaydının “is friend of links stated count” alanı, “reasoning” kaydıyla ilişkili “is friend of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-184 Is Grandparent of Links Conclusion Count** | “reasoning” kaydının “is grandparent of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is grandparent of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-185 Is Grandparent of Links Stated Count** | “reasoning” kaydının “is grandparent of links stated count” alanı, “reasoning” kaydıyla ilişkili “is grandparent of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-186 Is Parent of Links Conclusion Count** | “reasoning” kaydının “is parent of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-187 Is Parent of Links Contradiction Count** | “reasoning” kaydının “is parent of links contradiction count” alanı, “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “contradiction count” değeri olarak belirlenir. |
| **DR-188 Is Parent of Links Stated Count** | “reasoning” kaydının “is parent of links stated count” alanı, “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-189 Is Sibling of Links Conclusion Count** | “reasoning” kaydının “is sibling of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is sibling of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-190 Is Sibling of Links Stated Count** | “reasoning” kaydının “is sibling of links stated count” alanı, “reasoning” kaydıyla ilişkili “is sibling of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-191 Is Spouse of Links Conclusion Count** | “reasoning” kaydının “is spouse of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is spouse of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-192 Is Spouse of Links Stated Count** | “reasoning” kaydının “is spouse of links stated count” alanı, “reasoning” kaydıyla ilişkili “is spouse of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-193 Plays At Links Conclusion Count** | “reasoning” kaydının “plays at links conclusion count” alanı, “reasoning” kaydıyla ilişkili “plays at links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-194 Plays At Links Stated Count** | “reasoning” kaydının “plays at links stated count” alanı, “reasoning” kaydıyla ilişkili “plays at links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-195 Teaches Links Conclusion Count** | “reasoning” kaydının “teaches links conclusion count” alanı, “reasoning” kaydıyla ilişkili “teaches links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-196 Teaches Links Stated Count** | “reasoning” kaydının “teaches links stated count” alanı, “reasoning” kaydıyla ilişkili “teaches links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-197 Count of Stated Facts** | “reasoning” kaydının “count of stated facts” alanı, “attends links stated count” alanı artı “individuals stated count” alanı artı “is ancestor of links stated count” alanı artı “is classmate of links stated count” alanı artı “is friend of links stated count” alanı artı “is grandparent of links stated count” alanı artı “is parent of links stated count” alanı artı “is sibling of links stated count” alanı artı “is spouse of links stated count” alanı artı “plays at links stated count” alanı artı “teaches links stated count” alanı olarak hesaplanır. |
| **DR-198 Count of Conclusions** | “reasoning” kaydının “count of conclusions” alanı, “attends links conclusion count” alanı artı “individuals conclusion count” alanı artı “is ancestor of links conclusion count” alanı artı “is classmate of links conclusion count” alanı artı “is friend of links conclusion count” alanı artı “is grandparent of links conclusion count” alanı artı “is parent of links conclusion count” alanı artı “is sibling of links conclusion count” alanı artı “is spouse of links conclusion count” alanı artı “plays at links conclusion count” alanı artı “teaches links conclusion count” alanı olarak hesaplanır. |
| **DR-199 Count of Contradictions** | “reasoning” kaydının “count of contradictions” alanı, “is parent of links contradiction count” alanı ile aynı değeri taşır. |
| **DR-200 Count of Violations** | “reasoning” kaydının “count of violations” alanı, 0 olarak hesaplanır. |
| **DR-201 Is Consistent** | “reasoning” kaydı, “count of contradictions” alanı 0 değerine eşit ve “count of violations” alanı 0 değerine eşit ise “consistent” sayılır. |
| **DR-202 Name** | “is grandparent of paths” kaydının “name” alanı, “path start label” alanı, ardından “ is grandparent of ”, ardından “path end label” alanı, ardından “ through ”, ardından “middle label” alanı olarak hesaplanır. |
| **DR-203 Path Start** | “is grandparent of paths” kaydının “path start” alanı, “upper” alanı üzerinden bağlı kaydın “subject” alanından alınır. |
| **DR-204 Middle** | “is grandparent of paths” kaydının “middle” alanı, “upper” alanı üzerinden bağlı kaydın “object” alanından alınır. |
| **DR-205 Lower Start** | “is grandparent of paths” kaydının “lower start” alanı, “lower” alanı üzerinden bağlı kaydın “subject” alanından alınır. |
| **DR-206 Path End** | “is grandparent of paths” kaydının “path end” alanı, “lower” alanı üzerinden bağlı kaydın “object” alanından alınır. |
| **DR-207 Upper Holds** | “is grandparent of paths” kaydının “upper holds” alanı, “upper” alanı üzerinden bağlı kayıt “parent of holds” ise doğrudur. |
| **DR-208 Lower Holds** | “is grandparent of paths” kaydının “lower holds” alanı, “lower” alanı üzerinden bağlı kayıt “parent of holds” ise doğrudur. |
| **DR-209 Meets** | “is grandparent of paths” kaydı, “middle” alanı “lower start” alanı değerine eşit ve “path start” alanı “path end” alanı değerine eşit değil ise “meets” koşulunu sağlamış sayılır. |
| **DR-210 Chain is on** | “is grandparent of paths” kaydının “chain is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-211 Holds** | “is grandparent of paths” kaydı, “meets” bayrağı etkin, “chain is on” bayrağı etkin, “upper holds” bayrağı etkin ve “lower holds” bayrağı etkin ise “holds” koşulunu sağlamış sayılır. |
| **DR-212 Is Grandparent of is in** | “is grandparent of paths” kaydının “is grandparent of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “grandparent of is in” ise doğrudur. |
| **DR-213 Is Grandparent of Holds** | “is grandparent of paths” kaydı, “holds” bayrağı etkin ve “grandparent of is in” bayrağı etkin ise “grandparent of holds” sayılır. |
| **DR-214 Pair Key** | “is grandparent of paths” kaydının “pair key” alanı, “path start” alanı, ardından “|”, ardından “path end” alanı olarak hesaplanır. |
| **DR-215 Reverse Pair Key** | “is grandparent of paths” kaydının “reverse pair key” alanı, “path end” alanı, ardından “|”, ardından “path start” alanı olarak hesaplanır. |
| **DR-216 Path Start Label** | “is grandparent of paths” kaydının “path start label” alanı, “upper” alanı üzerinden bağlı kaydın “subject label” alanından alınır. |
| **DR-217 Middle Label** | “is grandparent of paths” kaydının “middle label” alanı, “upper” alanı üzerinden bağlı kaydın “object label” alanından alınır. |
| **DR-218 Path End Label** | “is grandparent of paths” kaydının “path end label” alanı, “lower” alanı üzerinden bağlı kaydın “object label” alanından alınır. |

## 5 Şemaya İzlenebilirlik

_İfade sütunu, kuralın Dokümantasyon gösterimindeki tanımıdır —
kural kitabının sakladığı mantığın aynısı, iş okuru için yazılmış biçimiyle._

| Şema öğesi | Tür | İfade |
|----------------|------|------------|
| **Individuals.Name** | formül | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | formül | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | özet | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | arama | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | formül | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | formül | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | özet | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | formül | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | formül | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | arama | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | özet | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | formül | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | özet | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | formül | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | arama | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | formül | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | formül | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | özet | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | formül | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | özet | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | formül | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | formül | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | formül | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | formül | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | formül | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | formül | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | formül | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | formül | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | formül | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | formül | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | formül | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | formül | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | formül | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | arama | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | arama | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | arama | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | formül | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | formül | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | arama | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | arama | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | formül | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | formül | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | formül | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | formül | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | formül | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | özet | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | arama | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | formül | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | formül | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | formül | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | formül | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | formül | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | formül | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | formül | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | arama | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | formül | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | arama | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | arama | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | formül | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | formül | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | formül | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | formül | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | formül | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | arama | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | formül | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | formül | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | formül | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | formül | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | özet | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | formül | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | formül | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | formül | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | formül | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | formül | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | formül | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | arama | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | formül | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | formül | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | formül | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | formül | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | özet | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | formül | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | formül | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | formül | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | formül | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | formül | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | formül | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | arama | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | formül | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | formül | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | formül | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | özet | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | formül | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | formül | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | formül | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | formül | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | formül | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | formül | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | arama | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | formül | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | formül | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | formül | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | formül | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | özet | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | formül | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | formül | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | formül | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | formül | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | formül | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | formül | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | arama | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | formül | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | formül | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | formül | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | özet | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | formül | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | özet | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | arama | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | formül | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | formül | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | formül | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | formül | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | formül | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | formül | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | arama | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | formül | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | formül | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | formül | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | formül | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | özet | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | formül | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | formül | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | formül | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | formül | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | formül | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | formül | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | arama | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | formül | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | formül | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | formül | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | formül | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | formül | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | formül | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | arama | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | formül | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | formül | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | formül | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | formül | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | formül | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | özet | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | özet | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | özet | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | özet | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | özet | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | özet | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | özet | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | özet | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | özet | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | özet | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | özet | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | özet | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | özet | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | özet | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | özet | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | özet | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | özet | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | özet | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | özet | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | özet | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | özet | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | özet | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | özet | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formül | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | formül | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | formül | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | formül | `0` |
| **Reasoning.IsConsistent** | formül | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | formül | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | arama | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | arama | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | arama | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | arama | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | arama | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | arama | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | formül | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | arama | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | formül | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | arama | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | formül | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | formül | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | formül | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | arama | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | arama | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | arama | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — **Ronald G. Ross** tarafından geliştirilen, **SBVR** kurallarına uyan bildirimsel iş kuralı gösterimi — yakında geliyor. O zamana kadar bu sayfa olağan dokümantasyonu gösterir. [www.RonRoss.info](https://www.RonRoss.info)
