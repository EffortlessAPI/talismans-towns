# 📘 Effortless Towns, with a rulebook underneath — दस्तावेज़ीकरण

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> नियम-पुस्तिका से प्रस्तुत घोषणात्मक व्यावसायिक नियम। नीचे दिया गया हर कथन
> व्यावसायिक क्षेत्र का सत्य व्यक्त करता है — यह न कोई प्रक्रिया है, न कोई आदेश।
> नियम-पुस्तिका के सूत्र ही सत्य के एकमात्र स्रोत हैं; यह दस्तावेज़ उनका
> सरल भाषा में पठन है।

## 1 व्यावसायिक शब्दावली

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | प्राथमिकता से निर्धारित: individual ID, यदि label खाली है; अन्य सभी स्थितियों में, label। | _The individual's label, or its id when it has none._ |
| Label | एक परिभाषित विशेषता। | _Its rdfs:label._ |
| Is Stated Bandstand | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated to be a Person (rdf:type)._ |
| Is Stated School | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated to be a School (rdf:type)._ |
| Is Stated Student | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | तब सत्य, जब एक खाली स्ट्रिंग। | _Stated to be a Teacher (rdf:type)._ |
| See Also | एक परिभाषित विशेषता। | _A page about it (rdfs:seeAlso)._ |
| Has Address | एक परिभाषित विशेषता। | _hasAddress._ |
| Has Favorite Color | एक परिभाषित विशेषता। | _hasFavoriteColor._ |
| Has Grade Level | एक परिभाषित विशेषता। | _hasGradeLevel._ |
| Has Role | एक परिभाषित विशेषता। | _hasRole._ |
| Is Juggler | तब सत्य, जब एक खाली स्ट्रिंग। | _isJuggler._ |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | तब सत्य, जब “stated bandstand” ध्वज लगा हुआ है। | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं। | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | तब सत्य, जब individual के “reasoning” का “on” है। | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | तब सत्य, जब निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और attends as object count 0 से अधिक है। | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “stated school” ध्वज लगा हुआ है या “school by domain” ध्वज लगा हुआ है। | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं। | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | तब सत्य, जब निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: attends as subject count 0 से अधिक है, has grade level में कोई मान है या has role में कोई मान है। | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “stated student” ध्वज लगा हुआ है या “student by domain” ध्वज लगा हुआ है। | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | लिंक किए गए “reasoning” से लिया जाता है। | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं और “subject is student” हैं। | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | तब सत्य, जब निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और big school count कम से कम big school min size है। | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं और “object is big school” हैं। | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | तब सत्य, जब big school student count 0 से अधिक है। | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | तब सत्य, जब individual के “reasoning” का “on” है। | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | तब सत्य, जब निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “school” ध्वज लगा हुआ है। | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “stated building” ध्वज लगा हुआ है या “building by subclass” ध्वज लगा हुआ है। | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | Individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं। | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | तब सत्य, जब निम्नलिखित सभी सही हैं: “building” ध्वज लगा हुआ है और empty building count 0 है। | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | Individual के उन “is sibling of links” की संख्या, जो “sibling of holds” हैं। | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | तब सत्य, जब निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: is sibling of as subject count 0 से अधिक है, has address में कोई मान है, has favorite color में कोई मान है या is juggler, उसके बाद एक खाली स्ट्रिंग में कोई मान है। | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | तब सत्य, जब निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “student” ध्वज लगा हुआ है। | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “stated person” ध्वज लगा हुआ है, “person by domain” ध्वज लगा हुआ है या “person by subclass” ध्वज लगा हुआ है। | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | तब सत्य, जब “stated teacher” ध्वज लगा हुआ है। | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “bandstand” ध्वज लगा हुआ है और “stated bandstand” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “building” ध्वज लगा हुआ है और “stated building” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “person” ध्वज लगा हुआ है और “stated person” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और “stated school” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “student” ध्वज लगा हुआ है और “stated student” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “teacher” ध्वज लगा हुआ है और “stated teacher” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “bandstand concluded” ध्वज लगा हुआ है, “big school” ध्वज लगा हुआ है, “big school student” ध्वज लगा हुआ है, “building concluded” ध्वज लगा हुआ है, “empty building” ध्वज लगा हुआ है, “person concluded” ध्वज लगा हुआ है, “school concluded” ध्वज लगा हुआ है, “student concluded” ध्वज लगा हुआ है और “teacher concluded” ध्वज लगा हुआ है के रूप में गणना किया जाता है। | _How many conclusions are counted on this row._ |
| Stated Count | निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “stated bandstand” ध्वज लगा हुआ है, “stated building” ध्वज लगा हुआ है, “stated person” ध्वज लगा हुआ है, “stated school” ध्वज लगा हुआ है, “stated student” ध्वज लगा हुआ है, “stated teacher” ध्वज लगा हुआ है, has address में कोई मान है, has favorite color में कोई मान है, has grade level में कोई मान है, has role में कोई मान है और is juggler, उसके बाद एक खाली स्ट्रिंग में कोई मान है के रूप में गणना किया जाता है। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is parent of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Is Stated As Inverse | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | तब सत्य, जब is parent of links के “reasoning” का “child of is in” है। | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | तब सत्य, जब is parent of links के “reasoning” का “parent of is in” है। | _Whether isParentOf is part of the ontology._ |
| Inverse is on | तब सत्य, जब is parent of links के “reasoning” का “on” है। | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है और subject object नहीं है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है और “child of is in” ध्वज लगा हुआ है। | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “parent of is in” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | तब सत्य, जब is parent of links के “reasoning” का “ancestor of is in” है। | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | तब सत्य, जब is parent of links के “reasoning” का “on” है। | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “ancestor of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है, “ancestor of is in” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “child of holds reversed” ध्वज लगा हुआ है और “stated as inverse” ध्वज लगा हुआ नहीं है। | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “parent of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Is parent of links के उन “is spouse of links” की संख्या, जो “spouse of holds” हैं। | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | तब सत्य, जब is parent of links के “reasoning” का “on” है। | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | तब सत्य, जब निम्नलिखित सभी सही हैं: “disjoint is on” ध्वज लगा हुआ है, “parent of holds” ध्वज लगा हुआ है और is parent of meets is spouse of count 0 से अधिक है। | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | is parent of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is parent of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है और “child of is in” ध्वज लगा हुआ है। | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “parent of is in” ध्वज लगा हुआ है। | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “child of is concluded reversed” ध्वज लगा हुआ है और “parent of is concluded” ध्वज लगा हुआ है के रूप में गणना किया जाता है। | _How many conclusions are counted on this row._ |
| Contradiction Count | प्राथमिकता से निर्धारित: 1, यदि “parent of clashes is spouse of” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many contradictions this row shows._ |
| Stated Count | निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “child of is stated and in” ध्वज लगा हुआ है और “parent of is stated and in” ध्वज लगा हुआ है के रूप में गणना किया जाता है। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | subject label, उसके बाद “ attends ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Attends is in | तब सत्य, जब attends link के “reasoning” का “in” है। | _Whether attends is part of the ontology._ |
| Attends Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “attends is in” ध्वज लगा हुआ है। | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | तब सत्य, जब attends link के “subject” का “student” है। | _Whether the individual at Subject is a Student._ |
| Object is Big School | तब सत्य, जब attends link के “object” का “big school” है। | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “attends holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | attends link के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | attends link के “object” का “name”। | _The name of the individual the row ends at._ |
| Attends is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “attends is in” ध्वज लगा हुआ है। | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “attends is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “attends is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is friend of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | तब सत्य, जब is friend of links के “reasoning” का “friend of is in” है। | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “friend of is in” ध्वज लगा हुआ है। | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | तब सत्य, जब is friend of links के “reasoning” का “on” है। | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “friend of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | Is friend of links के उन “is friend of links” की संख्या, जो “friend of holds reversed” हैं। | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “friend of stated here” ध्वज लगा हुआ है या is friend of from is friend of links reversed count 0 से अधिक है। | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “friend of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is friend of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is friend of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “friend of is in” ध्वज लगा हुआ है। | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “friend of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “friend of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is spouse of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | तब सत्य, जब is spouse of links के “reasoning” का “spouse of is in” है। | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | तब सत्य, जब is spouse of links के “reasoning” का “on” है। | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “spouse of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | Is spouse of links के उन “is spouse of links” की संख्या, जो “spouse of holds reversed” हैं। | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “spouse of stated here” ध्वज लगा हुआ है या is spouse of from is spouse of links reversed count 0 से अधिक है। | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “spouse of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is spouse of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is spouse of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “spouse of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “spouse of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is grandparent of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | तब सत्य, जब is grandparent of links के “reasoning” का “grandparent of is in” है। | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है। | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | Is grandparent of links के उन “is grandparent of paths” की संख्या, जो “grandparent of holds” हैं। | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “grandparent of stated here” ध्वज लगा हुआ है या is grandparent of from is grandparent of paths count 0 से अधिक है। | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “grandparent of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is grandparent of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is grandparent of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है। | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “grandparent of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “grandparent of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is sibling of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | तब सत्य, जब is sibling of links के “reasoning” का “sibling of is in” है। | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “sibling of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | तब सत्य, जब is sibling of links के “reasoning” का “on” है। | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “sibling of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | Is sibling of links के उन “is sibling of links” की संख्या, जो “sibling of holds reversed” हैं। | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “sibling of stated here” ध्वज लगा हुआ है या is sibling of from is sibling of links reversed count 0 से अधिक है। | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “sibling of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is sibling of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is sibling of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “sibling of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “sibling of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “sibling of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is ancestor of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | तब सत्य, जब is ancestor of links के “reasoning” का “ancestor of is in” है। | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “ancestor of is in” ध्वज लगा हुआ है। | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | Is ancestor of links के उन “is parent of links” की संख्या, जो “ancestor of holds” हैं। | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “ancestor of stated here” ध्वज लगा हुआ है या is ancestor of from is parent of links count 0 से अधिक है। | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | एक परिभाषित विशेषता। | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Is ancestor of links से संबंधित “vw is ancestor of links closure where holds directly” की संख्या। | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | तब सत्य, जब is ancestor of links के “reasoning” का “on” है। | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “holds directly” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है और is ancestor of reach count 0 से अधिक है। | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “ancestor of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is ancestor of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is ancestor of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “ancestor of is in” ध्वज लगा हुआ है। | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “ancestor of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “ancestor of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is classmate of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | तब सत्य, जब is classmate of links के “reasoning” का “classmate of is in” है। | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “classmate of is in” ध्वज लगा हुआ है। | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | तब सत्य, जब is classmate of links के “reasoning” का “on” है। | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “classmate of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | Is classmate of links के उन “is classmate of links” की संख्या, जो “classmate of holds reversed” हैं। | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “classmate of stated here” ध्वज लगा हुआ है या is classmate of from is classmate of links reversed count 0 से अधिक है। | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “classmate of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is classmate of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is classmate of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “classmate of is in” ध्वज लगा हुआ है। | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “classmate of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “classmate of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | subject label, उसके बाद “ plays at ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | तब सत्य, जब plays at link के “reasoning” का “in” है। | _Whether playsAt is part of the ontology._ |
| Plays At Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “plays at is in” ध्वज लगा हुआ है। | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “plays at holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | plays at link के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | plays at link के “object” का “name”। | _The name of the individual the row ends at._ |
| Plays At is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “plays at is in” ध्वज लगा हुआ है। | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “plays at is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “plays at is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | subject label, उसके बाद “ teaches ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | तब सत्य, जब teaches link के “reasoning” का “in” है। | _Whether teaches is part of the ontology._ |
| Teaches Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches is in” ध्वज लगा हुआ है। | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “teaches holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | teaches link के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | teaches link के “object” का “name”। | _The name of the individual the row ends at._ |
| Teaches is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches is in” ध्वज लगा हुआ है। | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “teaches is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “teaches is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Table** | ERB table अपने “table name” से पहचाना जाता है. | — |
| Table Name | एक परिभाषित विशेषता। | — |
| Ontology Role | एक परिभाषित विशेषता। | — |
| Ontology Label | एक परिभाषित विशेषता। | — |
| Rdfs Label | एक परिभाषित विशेषता। | — |
| Subject Field | एक परिभाषित विशेषता। | — |
| Object Field | एक परिभाषित विशेषता। | — |
| Value Field | एक परिभाषित विशेषता। | — |
| Stated Field | एक परिभाषित विशेषता। | — |
| Inverse Label | एक परिभाषित विशेषता। | — |
| Inverse Rdfs Label | एक परिभाषित विशेषता। | — |
| Inverse Stated Field | एक परिभाषित विशेषता। | — |
| Is Symmetric | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Is Transitive | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Is Functional | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Is Irreflexive | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Is Asymmetric | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Sub Property of | एक परिभाषित विशेषता। | — |
| Disjoint With | एक परिभाषित विशेषता। | — |
| Chain of | एक परिभाषित विशेषता। | — |
| Domain Class | एक परिभाषित विशेषता। | — |
| Range Class | एक परिभाषित विशेषता। | — |

<details open>
<summary>उदाहरण डेटा</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Field** | ERB field अपने “ERB table” से पहचाना जाता है. | — |
| ERB Table | एक परिभाषित विशेषता। | — |
| Field Name | एक परिभाषित विशेषता। | — |
| Ontology Role | एक परिभाषित विशेषता। | — |
| Ontology Label | एक परिभाषित विशेषता। | — |
| Type of | एक परिभाषित विशेषता। | — |
| Rdfs Label | एक परिभाषित विशेषता। | — |
| Disjoint Classes | एक परिभाषित विशेषता। | — |
| Rows are Distinct | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Is Functional | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Is Symmetric | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Is Transitive | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Is Irreflexive | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Is Asymmetric | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Sub Property of | एक परिभाषित विशेषता। | — |
| Disjoint With | एक परिभाषित विशेषता। | — |
| Domain Class | एक परिभाषित विशेषता। | — |
| Range Class | एक परिभाषित विशेषता। | — |
| Intersection of | एक परिभाषित विशेषता। | — |
| On Property | एक परिभाषित विशेषता। | — |
| On Inverse | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Has Value | एक परिभाषित विशेषता। | — |
| Some Values From | एक परिभाषित विशेषता। | — |
| Min Count | एक परिभाषित विशेषता। | — |
| On Class | एक परिभाषित विशेषता। | — |

<details open>
<summary>उदाहरण डेटा</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | एक परिभाषित विशेषता। | — |
| Predicate | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Object is Literal | तब सत्य, जब एक खाली स्ट्रिंग। | — |
| Datatype | एक परिभाषित विशेषता। | — |
| Turtle | एक परिभाषित विशेषता। | — |

<details open>
<summary>उदाहरण डेटा</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary अपने “label” से पहचाना जाता है. | — |
| Label | एक परिभाषित विशेषता। | — |
| Namespace | एक परिभाषित विशेषता। | — |

<details open>
<summary>उदाहरण डेटा</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link अपने “thing” से पहचाना जाता है. | — |
| Thing | एक परिभाषित विशेषता। | — |
| Property | एक परिभाषित विशेषता। | — |
| Relation | एक परिभाषित विशेषता। | — |
| Vocabulary | एक परिभाषित विशेषता। | — |
| Local Name | एक परिभाषित विशेषता। | — |
| Outside Label | एक परिभाषित विशेषता। | — |

<details open>
<summary>उदाहरण डेटा</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Property chain: a property follows from one link then another._ |
| Transitive is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | तब सत्य, जब एक खाली स्ट्रिंग। | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | तब सत्य, जब एक खाली स्ट्रिंग। | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | एक परिभाषित विशेषता। | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Reasoning से संबंधित “attends links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Reasoning से संबंधित “attends links” पर कुल “stated count”। | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | Reasoning से संबंधित “individuals” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | Reasoning से संबंधित “individuals” पर कुल “stated count”। | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Reasoning से संबंधित “is ancestor of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Reasoning से संबंधित “is ancestor of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Reasoning से संबंधित “is classmate of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Reasoning से संबंधित “is classmate of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Reasoning से संबंधित “is friend of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Reasoning से संबंधित “is friend of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Reasoning से संबंधित “is grandparent of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Reasoning से संबंधित “is grandparent of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Reasoning से संबंधित “is parent of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Reasoning से संबंधित “is parent of links” पर कुल “contradiction count”। | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Reasoning से संबंधित “is parent of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Reasoning से संबंधित “is sibling of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Reasoning से संबंधित “is sibling of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Reasoning से संबंधित “is spouse of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Reasoning से संबंधित “is spouse of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | Reasoning से संबंधित “plays at links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Reasoning से संबंधित “plays at links” पर कुल “stated count”। | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | Reasoning से संबंधित “teaches links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Reasoning से संबंधित “teaches links” पर कुल “stated count”। | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | attends links stated count जोड़ individuals stated count जोड़ is ancestor of links stated count जोड़ is classmate of links stated count जोड़ is friend of links stated count जोड़ is grandparent of links stated count जोड़ is parent of links stated count जोड़ is sibling of links stated count जोड़ is spouse of links stated count जोड़ plays at links stated count जोड़ teaches links stated count के रूप में गणना किया जाता है। | _How many facts are stated._ |
| Count of Conclusions | attends links conclusion count जोड़ individuals conclusion count जोड़ is ancestor of links conclusion count जोड़ is classmate of links conclusion count जोड़ is friend of links conclusion count जोड़ is grandparent of links conclusion count जोड़ is parent of links conclusion count जोड़ is sibling of links conclusion count जोड़ is spouse of links conclusion count जोड़ plays at links conclusion count जोड़ teaches links conclusion count के रूप में गणना किया जाता है। | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | उसके “is parent of links contradiction count” के समान। | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | 0 के रूप में गणना किया जाता है। | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | तब सत्य, जब निम्नलिखित सभी सही हैं: count of contradictions 0 है और count of violations 0 है। | _TRUE when nothing that must not hold does._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | path start label, उसके बाद “ is grandparent of ”, उसके बाद path end label, उसके बाद “ through ”, उसके बाद middle label के रूप में गणना किया जाता है। | _The row in words._ |
| Upper | एक परिभाषित विशेषता। | _The row that makes isParentOf true._ |
| Lower | एक परिभाषित विशेषता। | _The row that makes isParentOf true._ |
| Path Start | is grandparent of paths के “upper” का “subject”। | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | is grandparent of paths के “upper” का “object”। | _Where the isParentOf fact ends._ |
| Lower Start | is grandparent of paths के “lower” का “subject”। | _Where the isParentOf fact begins._ |
| Path End | is grandparent of paths के “lower” का “object”। | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | तब सत्य, जब is grandparent of paths के “upper” का “parent of holds” है। | _Whether the isParentOf fact holds._ |
| Lower Holds | तब सत्य, जब is grandparent of paths के “lower” का “parent of holds” है। | _Whether the isParentOf fact holds._ |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Meets | तब सत्य, जब निम्नलिखित सभी सही हैं: middle lower start है और path start path end नहीं है। | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | तब सत्य, जब is grandparent of paths के “reasoning” का “on” है। | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “lower holds” ध्वज लगा हुआ है। | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | तब सत्य, जब is grandparent of paths के “reasoning” का “grandparent of is in” है। | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है। | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | path start, उसके बाद “|”, उसके बाद path end के रूप में गणना किया जाता है। | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | path end, उसके बाद “|”, उसके बाद path start के रूप में गणना किया जाता है। | _The row's two ends the other way round._ |
| Path Start Label | is grandparent of paths के “upper” का “subject label”। | _The name of the individual the path begins at._ |
| Middle Label | is grandparent of paths के “upper” का “object label”। | _The name of the individual the path passes through._ |
| Path End Label | is grandparent of paths के “lower” का “object label”। | _The name of the individual the path ends at._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | एक परिभाषित विशेषता। | _link (a property's fact) or class (a membership)._ |
| Term | एक परिभाषित विशेषता। | _The property or the class._ |
| Words | एक परिभाषित विशेषता। | _The term in words: its label where the ontology gives one._ |
| Table Name | एक परिभाषित विशेषता। | _The table whose rows are its facts: one row for each._ |
| Subject Field | एक परिभाषित विशेषता। | _The field holding who the fact is said of._ |
| Object Field | एक परिभाषित विशेषता। | _The field holding what it links to; none for a class._ |
| Holds Field | एक परिभाषित विशेषता। | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | एक परिभाषित विशेषता। | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | एक परिभाषित विशेषता। | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | एक परिभाषित विशेषता। | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | एक परिभाषित विशेषता। | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | एक परिभाषित विशेषता। | _The property, the two properties or the two classes the check is about._ |
| Table Name | एक परिभाषित विशेषता। | _The table whose rows can fail it._ |
| Subject Field | एक परिभाषित विशेषता। | _The field holding the first individual._ |
| Object Field | एक परिभाषित विशेषता। | _The field holding the second; none for classes._ |
| Flag Field | एक परिभाषित विशेषता। | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | एक परिभाषित विशेषता। | _What it says._ |
| Why | एक परिभाषित विशेषता। | _Why no formula reads it._ |

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | एक परिभाषित विशेषता। | _The class in words._ |
| Intersection of | एक परिभाषित विशेषता। | _The classes a member is of, all of them (comma-separated)._ |
| On Property | एक परिभाषित विशेषता। | _The property the definition asks about._ |
| On Inverse | तब सत्य, जब एक खाली स्ट्रिंग। | _TRUE when the property is read backwards._ |
| Has Value | एक परिभाषित विशेषता। | _The value, or the individual, the property must have._ |
| Some Values From | एक परिभाषित विशेषता। | _The class at least one of the property's values must be of._ |
| Min Count | एक परिभाषित विशेषता। | _The least number of the property's values._ |
| Min Count From | एक परिभाषित विशेषता। | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | एक परिभाषित विशेषता। | _The class the counted values must be of._ |
| Max Count | एक परिभाषित विशेषता। | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | तब सत्य, जब एक खाली स्ट्रिंग। | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 तथ्य-प्रकार

- **is parent of links** एक **individual** का संदर्भ दे सकता है
- **attends link** एक **individual** का संदर्भ दे सकता है
- **is friend of links** एक **individual** का संदर्भ दे सकता है
- **is spouse of links** एक **individual** का संदर्भ दे सकता है
- **is grandparent of links** एक **individual** का संदर्भ दे सकता है
- **is sibling of links** एक **individual** का संदर्भ दे सकता है
- **is ancestor of links** एक **individual** का संदर्भ दे सकता है
- **is classmate of links** एक **individual** का संदर्भ दे सकता है
- **plays at link** एक **individual** का संदर्भ दे सकता है
- **teaches link** एक **individual** का संदर्भ दे सकता है
- **is grandparent of paths** एक **is parent of links** का संदर्भ दे सकता है

## 2b पहुँच-नियम

_पहुँच-नियम एक संक्रामक संवृति है: वे संबंध जो केवल सीधे नहीं, बल्कि उसी संबंध की
किसी भी शृंखला से भी लागू होते हैं। घोषित कड़ियाँ ही सत्य का एकमात्र स्रोत हैं;
निगमित कड़ियाँ उनके अनिवार्य परिणाम हैं।_

- **Is Ancestor of Closure** — एक is ancestor of links दूसरे से **is ancestor of** संबंध द्वारा पहुँच-योग्य है
  जब दूसरे तक पहले से एक या अधिक **is ancestor of** कड़ियों के द्वारा पहुँचा जा सके
  (उसके subject से उसके object तक), चाहे सीधे घोषित हों या संक्रामक रूप से प्राप्त।
  - कोई कड़ी तब **घोषित** होती है जब वह is ancestor of links में सीधे मौजूद हो; वह तब **निगमित** होती है
    जब कोई सीधी कड़ी उसे न बताए, पर वह घोषित कड़ियों की शृंखला से सिद्ध हो।
  - किसी पहुँच-योग्य युग्म की **चरण-दूरी** ऐसी सबसे छोटी शृंखला की लंबाई है
    (सीधे घोषित कड़ी के लिए 1)।
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 प्रवर्तनकारी नियम

_अभी कोई प्रवर्तनकारी नियम नहीं है। अनिवार्य फ़ील्ड और विदेशी कुंजियाँ स्वतः ही संरचनात्मक
`अनिवार्य`-नियम बना देती हैं; अर्थगत दायित्व (`अनिवार्य` / `नहीं होना चाहिए` / `चाहिए`) घोषित करने के लिए
एक **Constraints** तालिका जोड़ें जिसकी पंक्तियाँ बूलियन गणना-फ़ील्डों की ओर संकेत करें।
स्तंभ-अनुबंध के लिए उपकरण का README देखें।_

## 4 परिभाषात्मक नियम

_सभी कथन व्यावसायिक क्षेत्र का सत्य व्यक्त करते हैं; ये न प्रक्रियाएँ हैं, न आदेश।
"यदि और केवल यदि" के स्थान पर "केवल तभी जब" का प्रयोग किया गया है, ताकि एकतरफ़ा
अनिवार्यता को समतुल्यता न समझ लिया जाए। **⚠︎ यांत्रिक** चिह्न ऐसे नियम को दर्शाता है
जिसका निर्धारित शब्द-विन्यास सही तो है पर बोझिल — यह वैकल्पिक पुनर्लेखन का संकेत है,
कोई दोष नहीं।_

| क्रमांक | घोषणात्मक नियम |
|----|------------------|
| **DR-1 Name** | Individual का “name” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. individual ID, यदि label खाली है;<br>2. अन्य सभी स्थितियों में, label। |
| **DR-2 Is Bandstand** | individual “bandstand” माना जाता है, केवल तभी जब individual “stated bandstand” माना जाता है। |
| **DR-3 Attends As Object Count** | individual का “attends as object count” individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं है। |
| **DR-4 Domain Range is on** | individual का “domain range is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-5 Is School by Domain** | यदि निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और attends as object count 0 से अधिक है, तो individual “school by domain” माना जाता है। |
| **DR-6 Is School** | यदि निम्नलिखित में से कम से कम एक सही है: “stated school” ध्वज लगा हुआ है या “school by domain” ध्वज लगा हुआ है, तो individual “school” माना जाता है। |
| **DR-7 Attends As Subject Count** | individual का “attends as subject count” individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं है। |
| **DR-8 Is Student by Domain** | यदि निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: attends as subject count 0 से अधिक है, has grade level में कोई मान है या has role में कोई मान है, तो individual “student by domain” माना जाता है। |
| **DR-9 Is Student** | यदि निम्नलिखित में से कम से कम एक सही है: “stated student” ध्वज लगा हुआ है या “student by domain” ध्वज लगा हुआ है, तो individual “student” माना जाता है। |
| **DR-10 Big School Min Size** | individual का “big school min size” — लिंक किए गए “reasoning” से लिया जाता है। |
| **DR-11 Big School Count** | individual का “big school count” individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं और “subject is student” हैं है। |
| **DR-12 Is Big School** | यदि निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और big school count कम से कम big school min size है, तो individual “big school” माना जाता है। |
| **DR-13 Big School Student Count** | individual का “big school student count” individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं और “object is big school” हैं है। |
| **DR-14 Is Big School Student** | यदि big school student count 0 से अधिक है, तो individual “big school student” माना जाता है। |
| **DR-15 Subclass is on** | individual का “subclass is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-16 Is Building by Subclass** | यदि निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “school” ध्वज लगा हुआ है, तो individual “building by subclass” माना जाता है। |
| **DR-17 Is Building** | यदि निम्नलिखित में से कम से कम एक सही है: “stated building” ध्वज लगा हुआ है या “building by subclass” ध्वज लगा हुआ है, तो individual “building” माना जाता है। |
| **DR-18 Empty Building Count** | individual का “empty building count” individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं है। |
| **DR-19 Is Empty Building** | यदि निम्नलिखित सभी सही हैं: “building” ध्वज लगा हुआ है और empty building count 0 है, तो individual “empty building” माना जाता है। |
| **DR-20 Is Sibling of As Subject Count** | individual का “is sibling of as subject count” individual के उन “is sibling of links” की संख्या, जो “sibling of holds” हैं है। |
| **DR-21 Is Person by Domain** | यदि निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: is sibling of as subject count 0 से अधिक है, has address में कोई मान है, has favorite color में कोई मान है या is juggler, उसके बाद एक खाली स्ट्रिंग में कोई मान है, तो individual “person by domain” माना जाता है। |
| **DR-22 Is Person by Subclass** | यदि निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “student” ध्वज लगा हुआ है, तो individual “person by subclass” माना जाता है। |
| **DR-23 Is Person** | यदि निम्नलिखित में से कम से कम एक सही है: “stated person” ध्वज लगा हुआ है, “person by domain” ध्वज लगा हुआ है या “person by subclass” ध्वज लगा हुआ है, तो individual “person” माना जाता है। |
| **DR-24 Is Teacher** | individual “teacher” माना जाता है, केवल तभी जब individual “stated teacher” माना जाता है। |
| **DR-25 Is Bandstand Concluded** | यदि निम्नलिखित सभी सही हैं: “bandstand” ध्वज लगा हुआ है और “stated bandstand” ध्वज लगा हुआ नहीं है, तो individual “bandstand concluded” माना जाता है। |
| **DR-26 Is Building Concluded** | यदि निम्नलिखित सभी सही हैं: “building” ध्वज लगा हुआ है और “stated building” ध्वज लगा हुआ नहीं है, तो individual “building concluded” माना जाता है। |
| **DR-27 Is Person Concluded** | यदि निम्नलिखित सभी सही हैं: “person” ध्वज लगा हुआ है और “stated person” ध्वज लगा हुआ नहीं है, तो individual “person concluded” माना जाता है। |
| **DR-28 Is School Concluded** | यदि निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और “stated school” ध्वज लगा हुआ नहीं है, तो individual “school concluded” माना जाता है। |
| **DR-29 Is Student Concluded** | यदि निम्नलिखित सभी सही हैं: “student” ध्वज लगा हुआ है और “stated student” ध्वज लगा हुआ नहीं है, तो individual “student concluded” माना जाता है। |
| **DR-30 Is Teacher Concluded** | यदि निम्नलिखित सभी सही हैं: “teacher” ध्वज लगा हुआ है और “stated teacher” ध्वज लगा हुआ नहीं है, तो individual “teacher concluded” माना जाता है। |
| **DR-31 Conclusion Count** | individual का “conclusion count” निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “bandstand concluded” ध्वज लगा हुआ है, “big school” ध्वज लगा हुआ है, “big school student” ध्वज लगा हुआ है, “building concluded” ध्वज लगा हुआ है, “empty building” ध्वज लगा हुआ है, “person concluded” ध्वज लगा हुआ है, “school concluded” ध्वज लगा हुआ है, “student concluded” ध्वज लगा हुआ है और “teacher concluded” ध्वज लगा हुआ है के रूप में गणना किया जाता है। |
| **DR-32 Stated Count** | individual का “stated count” निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “stated bandstand” ध्वज लगा हुआ है, “stated building” ध्वज लगा हुआ है, “stated person” ध्वज लगा हुआ है, “stated school” ध्वज लगा हुआ है, “stated student” ध्वज लगा हुआ है, “stated teacher” ध्वज लगा हुआ है, has address में कोई मान है, has favorite color में कोई मान है, has grade level में कोई मान है, has role में कोई मान है और is juggler, उसके बाद एक खाली स्ट्रिंग में कोई मान है के रूप में गणना किया जाता है। |
| **DR-33 Name** | is parent of links का “name” subject label, उसके बाद “ is parent of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-34 Is Child of is in** | is parent of links का “is child of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “child of is in” है। |
| **DR-35 Is Parent of is in** | is parent of links का “is parent of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “parent of is in” है। |
| **DR-36 Inverse is on** | is parent of links का “inverse is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-37 Is Child of Holds Reversed** | यदि निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है और subject object नहीं है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है और “child of is in” ध्वज लगा हुआ है, तो is parent of links “child of holds reversed” माना जाता है। |
| **DR-38 Is Parent of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “parent of is in” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है और subject object नहीं है, तो is parent of links “parent of holds” माना जाता है। |
| **DR-39 Is Ancestor of is in** | is parent of links का “is ancestor of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “ancestor of is in” है। |
| **DR-40 Subproperty is on** | is parent of links का “subproperty is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-41 Is Ancestor of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “ancestor of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है, “ancestor of is in” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है, तो is parent of links “ancestor of holds” माना जाता है। |
| **DR-42 Pair Key** | is parent of links का “pair key” subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। |
| **DR-43 Reverse Pair Key** | is parent of links का “reverse pair key” object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। |
| **DR-44 Is Child of is Concluded Reversed** | यदि निम्नलिखित सभी सही हैं: “child of holds reversed” ध्वज लगा हुआ है और “stated as inverse” ध्वज लगा हुआ नहीं है, तो is parent of links “child of is concluded reversed” माना जाता है। |
| **DR-45 Is Parent of is Concluded** | यदि निम्नलिखित सभी सही हैं: “parent of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is parent of links “parent of is concluded” माना जाता है। |
| **DR-46 Is Parent of Meets is Spouse of Count** | is parent of links का “is parent of meets is spouse of count” is parent of links के उन “is spouse of links” की संख्या, जो “spouse of holds” हैं है। |
| **DR-47 Disjoint is on** | is parent of links का “disjoint is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-48 Is Parent of Clashes is Spouse of** | यदि निम्नलिखित सभी सही हैं: “disjoint is on” ध्वज लगा हुआ है, “parent of holds” ध्वज लगा हुआ है और is parent of meets is spouse of count 0 से अधिक है, तो is parent of links “parent of clashes is spouse of” माना जाता है। |
| **DR-49 Subject Label** | is parent of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-50 Object Label** | is parent of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-51 Is Child of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है और “child of is in” ध्वज लगा हुआ है, तो is parent of links “child of is stated and in” माना जाता है। |
| **DR-52 Is Parent of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “parent of is in” ध्वज लगा हुआ है, तो is parent of links “parent of is stated and in” माना जाता है। |
| **DR-53 Conclusion Count** | is parent of links का “conclusion count” निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “child of is concluded reversed” ध्वज लगा हुआ है और “parent of is concluded” ध्वज लगा हुआ है के रूप में गणना किया जाता है। |
| **DR-54 Contradiction Count** | Is parent of links का “contradiction count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “parent of clashes is spouse of” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-55 Stated Count** | is parent of links का “stated count” निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “child of is stated and in” ध्वज लगा हुआ है और “parent of is stated and in” ध्वज लगा हुआ है के रूप में गणना किया जाता है। |
| **DR-56 Name** | attends link का “name” subject label, उसके बाद “ attends ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-57 Attends is in** | attends link का “attends is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-58 Attends Holds** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “attends is in” ध्वज लगा हुआ है, तो attends link “holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-59 Subject is Student** | attends link का “subject is student” तब सत्य होता है, जब लिंक किए गए “subject” का “student” है। |
| **DR-60 Object is Big School** | attends link का “object is big school” तब सत्य होता है, जब लिंक किए गए “object” का “big school” है। |
| **DR-61 Attends is Concluded** | यदि निम्नलिखित सभी सही हैं: “attends holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो attends link “is concluded” की शर्त पूरी करने वाला माना जाता है। |
| **DR-62 Subject Label** | attends link का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-63 Object Label** | attends link का “object label” लिंक किए गए “object” का “name” है। |
| **DR-64 Attends is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “attends is in” ध्वज लगा हुआ है, तो attends link “is stated and in” की शर्त पूरी करने वाला माना जाता है। |
| **DR-65 Conclusion Count** | Attends link का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “attends is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-66 Stated Count** | Attends link का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “attends is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-67 Name** | is friend of links का “name” subject label, उसके बाद “ is friend of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-68 Is Friend of is in** | is friend of links का “is friend of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “friend of is in” है। |
| **DR-69 Is Friend of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “friend of is in” ध्वज लगा हुआ है, तो is friend of links “friend of stated here” माना जाता है। |
| **DR-70 Symmetric is on** | is friend of links का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-71 Is Friend of Holds Reversed** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “friend of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है, तो is friend of links “friend of holds reversed” माना जाता है। |
| **DR-72 Pair Key** | is friend of links का “pair key” subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। |
| **DR-73 Reverse Pair Key** | is friend of links का “reverse pair key” object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | is friend of links का “is friend of from is friend of links reversed count” is friend of links के उन “is friend of links” की संख्या, जो “friend of holds reversed” हैं है। |
| **DR-75 Is Friend of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “friend of stated here” ध्वज लगा हुआ है या is friend of from is friend of links reversed count 0 से अधिक है, तो is friend of links “friend of holds” माना जाता है। |
| **DR-76 Is Friend of is Concluded** | यदि निम्नलिखित सभी सही हैं: “friend of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is friend of links “friend of is concluded” माना जाता है। |
| **DR-77 Subject Label** | is friend of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-78 Object Label** | is friend of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-79 Is Friend of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “friend of is in” ध्वज लगा हुआ है, तो is friend of links “friend of is stated and in” माना जाता है। |
| **DR-80 Conclusion Count** | Is friend of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “friend of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-81 Stated Count** | Is friend of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “friend of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-82 Name** | is spouse of links का “name” subject label, उसके बाद “ is spouse of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-83 Is Spouse of is in** | is spouse of links का “is spouse of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “spouse of is in” है। |
| **DR-84 Is Spouse of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse of is in” ध्वज लगा हुआ है, तो is spouse of links “spouse of stated here” माना जाता है। |
| **DR-85 Symmetric is on** | is spouse of links का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-86 Is Spouse of Holds Reversed** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “spouse of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है, तो is spouse of links “spouse of holds reversed” माना जाता है। |
| **DR-87 Pair Key** | is spouse of links का “pair key” subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। |
| **DR-88 Reverse Pair Key** | is spouse of links का “reverse pair key” object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | is spouse of links का “is spouse of from is spouse of links reversed count” is spouse of links के उन “is spouse of links” की संख्या, जो “spouse of holds reversed” हैं है। |
| **DR-90 Is Spouse of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “spouse of stated here” ध्वज लगा हुआ है या is spouse of from is spouse of links reversed count 0 से अधिक है, तो is spouse of links “spouse of holds” माना जाता है। |
| **DR-91 Is Spouse of is Concluded** | यदि निम्नलिखित सभी सही हैं: “spouse of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is spouse of links “spouse of is concluded” माना जाता है। |
| **DR-92 Subject Label** | is spouse of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-93 Object Label** | is spouse of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-94 Is Spouse of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse of is in” ध्वज लगा हुआ है, तो is spouse of links “spouse of is stated and in” माना जाता है। |
| **DR-95 Conclusion Count** | Is spouse of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “spouse of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-96 Stated Count** | Is spouse of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “spouse of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-97 Name** | is grandparent of links का “name” subject label, उसके बाद “ is grandparent of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-98 Is Grandparent of is in** | is grandparent of links का “is grandparent of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “grandparent of is in” है। |
| **DR-99 Is Grandparent of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है, तो is grandparent of links “grandparent of stated here” माना जाता है। |
| **DR-100 Pair Key** | is grandparent of links का “pair key” subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। |
| **DR-101 Reverse Pair Key** | is grandparent of links का “reverse pair key” object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | is grandparent of links का “is grandparent of from is grandparent of paths count” is grandparent of links के उन “is grandparent of paths” की संख्या, जो “grandparent of holds” हैं है। |
| **DR-103 Is Grandparent of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “grandparent of stated here” ध्वज लगा हुआ है या is grandparent of from is grandparent of paths count 0 से अधिक है, तो is grandparent of links “grandparent of holds” माना जाता है। |
| **DR-104 Is Grandparent of is Concluded** | यदि निम्नलिखित सभी सही हैं: “grandparent of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is grandparent of links “grandparent of is concluded” माना जाता है। |
| **DR-105 Subject Label** | is grandparent of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-106 Object Label** | is grandparent of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-107 Is Grandparent of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है, तो is grandparent of links “grandparent of is stated and in” माना जाता है। |
| **DR-108 Conclusion Count** | Is grandparent of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “grandparent of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-109 Stated Count** | Is grandparent of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “grandparent of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-110 Name** | is sibling of links का “name” subject label, उसके बाद “ is sibling of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-111 Is Sibling of is in** | is sibling of links का “is sibling of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “sibling of is in” है। |
| **DR-112 Is Sibling of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “sibling of is in” ध्वज लगा हुआ है, तो is sibling of links “sibling of stated here” माना जाता है। |
| **DR-113 Symmetric is on** | is sibling of links का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-114 Is Sibling of Holds Reversed** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “sibling of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है, तो is sibling of links “sibling of holds reversed” माना जाता है। |
| **DR-115 Pair Key** | is sibling of links का “pair key” subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। |
| **DR-116 Reverse Pair Key** | is sibling of links का “reverse pair key” object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | is sibling of links का “is sibling of from is sibling of links reversed count” is sibling of links के उन “is sibling of links” की संख्या, जो “sibling of holds reversed” हैं है। |
| **DR-118 Is Sibling of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “sibling of stated here” ध्वज लगा हुआ है या is sibling of from is sibling of links reversed count 0 से अधिक है, तो is sibling of links “sibling of holds” माना जाता है। |
| **DR-119 Is Sibling of is Concluded** | यदि निम्नलिखित सभी सही हैं: “sibling of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is sibling of links “sibling of is concluded” माना जाता है। |
| **DR-120 Subject Label** | is sibling of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-121 Object Label** | is sibling of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-122 Is Sibling of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “sibling of is in” ध्वज लगा हुआ है, तो is sibling of links “sibling of is stated and in” माना जाता है। |
| **DR-123 Conclusion Count** | Is sibling of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “sibling of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-124 Stated Count** | Is sibling of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “sibling of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-125 Name** | is ancestor of links का “name” subject label, उसके बाद “ is ancestor of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-126 Is Ancestor of is in** | is ancestor of links का “is ancestor of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “ancestor of is in” है। |
| **DR-127 Is Ancestor of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “ancestor of is in” ध्वज लगा हुआ है, तो is ancestor of links “ancestor of stated here” माना जाता है। |
| **DR-128 Pair Key** | is ancestor of links का “pair key” subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। |
| **DR-129 Reverse Pair Key** | is ancestor of links का “reverse pair key” object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। |
| **DR-130 Is Ancestor of From is Parent of Links Count** | is ancestor of links का “is ancestor of from is parent of links count” is ancestor of links के उन “is parent of links” की संख्या, जो “ancestor of holds” हैं है। |
| **DR-131 Holds Directly** | यदि निम्नलिखित में से कम से कम एक सही है: “ancestor of stated here” ध्वज लगा हुआ है या is ancestor of from is parent of links count 0 से अधिक है, तो is ancestor of links “directly” की शर्त पूरी करने वाला माना जाता है। |
| **DR-132 Is Ancestor of Reach Count** | is ancestor of links का “is ancestor of reach count” is ancestor of links से संबंधित “vw is ancestor of links closure where holds directly” की संख्या है। |
| **DR-133 Transitive is on** | is ancestor of links का “transitive is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-134 Is Ancestor of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “holds directly” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है और is ancestor of reach count 0 से अधिक है, तो is ancestor of links “ancestor of holds” माना जाता है। |
| **DR-135 Is Ancestor of is Concluded** | यदि निम्नलिखित सभी सही हैं: “ancestor of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is ancestor of links “ancestor of is concluded” माना जाता है। |
| **DR-136 Subject Label** | is ancestor of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-137 Object Label** | is ancestor of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-138 Is Ancestor of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “ancestor of is in” ध्वज लगा हुआ है, तो is ancestor of links “ancestor of is stated and in” माना जाता है। |
| **DR-139 Conclusion Count** | Is ancestor of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “ancestor of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-140 Stated Count** | Is ancestor of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “ancestor of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-141 Name** | is classmate of links का “name” subject label, उसके बाद “ is classmate of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-142 Is Classmate of is in** | is classmate of links का “is classmate of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “classmate of is in” है। |
| **DR-143 Is Classmate of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “classmate of is in” ध्वज लगा हुआ है, तो is classmate of links “classmate of stated here” माना जाता है। |
| **DR-144 Symmetric is on** | is classmate of links का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-145 Is Classmate of Holds Reversed** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “classmate of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है, तो is classmate of links “classmate of holds reversed” माना जाता है। |
| **DR-146 Pair Key** | is classmate of links का “pair key” subject, उसके बाद “|”, उसके बाद object के रूप में गणना किया जाता है। |
| **DR-147 Reverse Pair Key** | is classmate of links का “reverse pair key” object, उसके बाद “|”, उसके बाद subject के रूप में गणना किया जाता है। |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | is classmate of links का “is classmate of from is classmate of links reversed count” is classmate of links के उन “is classmate of links” की संख्या, जो “classmate of holds reversed” हैं है। |
| **DR-149 Is Classmate of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “classmate of stated here” ध्वज लगा हुआ है या is classmate of from is classmate of links reversed count 0 से अधिक है, तो is classmate of links “classmate of holds” माना जाता है। |
| **DR-150 Is Classmate of is Concluded** | यदि निम्नलिखित सभी सही हैं: “classmate of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is classmate of links “classmate of is concluded” माना जाता है। |
| **DR-151 Subject Label** | is classmate of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-152 Object Label** | is classmate of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-153 Is Classmate of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “classmate of is in” ध्वज लगा हुआ है, तो is classmate of links “classmate of is stated and in” माना जाता है। |
| **DR-154 Conclusion Count** | Is classmate of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “classmate of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-155 Stated Count** | Is classmate of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “classmate of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-156 Name** | plays at link का “name” subject label, उसके बाद “ plays at ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-157 Plays At is in** | plays at link का “plays at is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-158 Plays At Holds** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “plays at is in” ध्वज लगा हुआ है, तो plays at link “at holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-159 Plays At is Concluded** | यदि निम्नलिखित सभी सही हैं: “plays at holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो plays at link “at is concluded” की शर्त पूरी करने वाला माना जाता है। |
| **DR-160 Subject Label** | plays at link का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-161 Object Label** | plays at link का “object label” लिंक किए गए “object” का “name” है। |
| **DR-162 Plays At is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “plays at is in” ध्वज लगा हुआ है, तो plays at link “at is stated and in” की शर्त पूरी करने वाला माना जाता है। |
| **DR-163 Conclusion Count** | Plays at link का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “plays at is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-164 Stated Count** | Plays at link का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “plays at is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-165 Name** | teaches link का “name” subject label, उसके बाद “ teaches ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-166 Teaches is in** | teaches link का “teaches is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-167 Teaches Holds** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches is in” ध्वज लगा हुआ है, तो teaches link “holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-168 Teaches is Concluded** | यदि निम्नलिखित सभी सही हैं: “teaches holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो teaches link “is concluded” की शर्त पूरी करने वाला माना जाता है। |
| **DR-169 Subject Label** | teaches link का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-170 Object Label** | teaches link का “object label” लिंक किए गए “object” का “name” है। |
| **DR-171 Teaches is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches is in” ध्वज लगा हुआ है, तो teaches link “is stated and in” की शर्त पूरी करने वाला माना जाता है। |
| **DR-172 Conclusion Count** | Teaches link का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “teaches is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-173 Stated Count** | Teaches link का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “teaches is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-174 Attends Links Conclusion Count** | reasoning का “attends links conclusion count” reasoning से संबंधित “attends links” पर कुल “conclusion count” है। |
| **DR-175 Attends Links Stated Count** | reasoning का “attends links stated count” reasoning से संबंधित “attends links” पर कुल “stated count” है। |
| **DR-176 Individuals Conclusion Count** | reasoning का “individuals conclusion count” reasoning से संबंधित “individuals” पर कुल “conclusion count” है। |
| **DR-177 Individuals Stated Count** | reasoning का “individuals stated count” reasoning से संबंधित “individuals” पर कुल “stated count” है। |
| **DR-178 Is Ancestor of Links Conclusion Count** | reasoning का “is ancestor of links conclusion count” reasoning से संबंधित “is ancestor of links” पर कुल “conclusion count” है। |
| **DR-179 Is Ancestor of Links Stated Count** | reasoning का “is ancestor of links stated count” reasoning से संबंधित “is ancestor of links” पर कुल “stated count” है। |
| **DR-180 Is Classmate of Links Conclusion Count** | reasoning का “is classmate of links conclusion count” reasoning से संबंधित “is classmate of links” पर कुल “conclusion count” है। |
| **DR-181 Is Classmate of Links Stated Count** | reasoning का “is classmate of links stated count” reasoning से संबंधित “is classmate of links” पर कुल “stated count” है। |
| **DR-182 Is Friend of Links Conclusion Count** | reasoning का “is friend of links conclusion count” reasoning से संबंधित “is friend of links” पर कुल “conclusion count” है। |
| **DR-183 Is Friend of Links Stated Count** | reasoning का “is friend of links stated count” reasoning से संबंधित “is friend of links” पर कुल “stated count” है। |
| **DR-184 Is Grandparent of Links Conclusion Count** | reasoning का “is grandparent of links conclusion count” reasoning से संबंधित “is grandparent of links” पर कुल “conclusion count” है। |
| **DR-185 Is Grandparent of Links Stated Count** | reasoning का “is grandparent of links stated count” reasoning से संबंधित “is grandparent of links” पर कुल “stated count” है। |
| **DR-186 Is Parent of Links Conclusion Count** | reasoning का “is parent of links conclusion count” reasoning से संबंधित “is parent of links” पर कुल “conclusion count” है। |
| **DR-187 Is Parent of Links Contradiction Count** | reasoning का “is parent of links contradiction count” reasoning से संबंधित “is parent of links” पर कुल “contradiction count” है। |
| **DR-188 Is Parent of Links Stated Count** | reasoning का “is parent of links stated count” reasoning से संबंधित “is parent of links” पर कुल “stated count” है। |
| **DR-189 Is Sibling of Links Conclusion Count** | reasoning का “is sibling of links conclusion count” reasoning से संबंधित “is sibling of links” पर कुल “conclusion count” है। |
| **DR-190 Is Sibling of Links Stated Count** | reasoning का “is sibling of links stated count” reasoning से संबंधित “is sibling of links” पर कुल “stated count” है। |
| **DR-191 Is Spouse of Links Conclusion Count** | reasoning का “is spouse of links conclusion count” reasoning से संबंधित “is spouse of links” पर कुल “conclusion count” है। |
| **DR-192 Is Spouse of Links Stated Count** | reasoning का “is spouse of links stated count” reasoning से संबंधित “is spouse of links” पर कुल “stated count” है। |
| **DR-193 Plays At Links Conclusion Count** | reasoning का “plays at links conclusion count” reasoning से संबंधित “plays at links” पर कुल “conclusion count” है। |
| **DR-194 Plays At Links Stated Count** | reasoning का “plays at links stated count” reasoning से संबंधित “plays at links” पर कुल “stated count” है। |
| **DR-195 Teaches Links Conclusion Count** | reasoning का “teaches links conclusion count” reasoning से संबंधित “teaches links” पर कुल “conclusion count” है। |
| **DR-196 Teaches Links Stated Count** | reasoning का “teaches links stated count” reasoning से संबंधित “teaches links” पर कुल “stated count” है। |
| **DR-197 Count of Stated Facts** | reasoning का “count of stated facts” attends links stated count जोड़ individuals stated count जोड़ is ancestor of links stated count जोड़ is classmate of links stated count जोड़ is friend of links stated count जोड़ is grandparent of links stated count जोड़ is parent of links stated count जोड़ is sibling of links stated count जोड़ is spouse of links stated count जोड़ plays at links stated count जोड़ teaches links stated count के रूप में गणना किया जाता है। |
| **DR-198 Count of Conclusions** | reasoning का “count of conclusions” attends links conclusion count जोड़ individuals conclusion count जोड़ is ancestor of links conclusion count जोड़ is classmate of links conclusion count जोड़ is friend of links conclusion count जोड़ is grandparent of links conclusion count जोड़ is parent of links conclusion count जोड़ is sibling of links conclusion count जोड़ is spouse of links conclusion count जोड़ plays at links conclusion count जोड़ teaches links conclusion count के रूप में गणना किया जाता है। |
| **DR-199 Count of Contradictions** | reasoning का “count of contradictions” उसके “is parent of links contradiction count” के समान है। |
| **DR-200 Count of Violations** | reasoning का “count of violations” 0 के रूप में गणना किया जाता है। |
| **DR-201 Is Consistent** | यदि निम्नलिखित सभी सही हैं: count of contradictions 0 है और count of violations 0 है, तो reasoning “consistent” माना जाता है। |
| **DR-202 Name** | is grandparent of paths का “name” path start label, उसके बाद “ is grandparent of ”, उसके बाद path end label, उसके बाद “ through ”, उसके बाद middle label के रूप में गणना किया जाता है। |
| **DR-203 Path Start** | is grandparent of paths का “path start” लिंक किए गए “upper” का “subject” है। |
| **DR-204 Middle** | is grandparent of paths का “middle” लिंक किए गए “upper” का “object” है। |
| **DR-205 Lower Start** | is grandparent of paths का “lower start” लिंक किए गए “lower” का “subject” है। |
| **DR-206 Path End** | is grandparent of paths का “path end” लिंक किए गए “lower” का “object” है। |
| **DR-207 Upper Holds** | is grandparent of paths का “upper holds” तब सत्य होता है, जब लिंक किए गए “upper” का “parent of holds” है। |
| **DR-208 Lower Holds** | is grandparent of paths का “lower holds” तब सत्य होता है, जब लिंक किए गए “lower” का “parent of holds” है। |
| **DR-209 Meets** | यदि निम्नलिखित सभी सही हैं: middle lower start है और path start path end नहीं है, तो is grandparent of paths “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-210 Chain is on** | is grandparent of paths का “chain is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-211 Holds** | यदि निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “lower holds” ध्वज लगा हुआ है, तो is grandparent of paths “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-212 Is Grandparent of is in** | is grandparent of paths का “is grandparent of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “grandparent of is in” है। |
| **DR-213 Is Grandparent of Holds** | यदि निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है, तो is grandparent of paths “grandparent of holds” माना जाता है। |
| **DR-214 Pair Key** | is grandparent of paths का “pair key” path start, उसके बाद “|”, उसके बाद path end के रूप में गणना किया जाता है। |
| **DR-215 Reverse Pair Key** | is grandparent of paths का “reverse pair key” path end, उसके बाद “|”, उसके बाद path start के रूप में गणना किया जाता है। |
| **DR-216 Path Start Label** | is grandparent of paths का “path start label” लिंक किए गए “upper” का “subject label” है। |
| **DR-217 Middle Label** | is grandparent of paths का “middle label” लिंक किए गए “upper” का “object label” है। |
| **DR-218 Path End Label** | is grandparent of paths का “path end label” लिंक किए गए “lower” का “object label” है। |

## 5 स्कीमा तक अनुरेखणीयता

_व्यंजक स्तंभ दस्तावेज़ीकरण संकेतन में नियम की परिभाषा है —
वही तर्क जो नियम-पुस्तिका रखती है, व्यावसायिक पाठक के लिए लिखा हुआ।_

| स्कीमा तत्व | प्रकार | व्यंजक |
|----------------|------|------------|
| **Individuals.Name** | सूत्र | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | सूत्र | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | समुच्चय | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | संदर्भ-मान | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | सूत्र | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | सूत्र | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | समुच्चय | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | सूत्र | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | सूत्र | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | संदर्भ-मान | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | समुच्चय | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | सूत्र | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | समुच्चय | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | सूत्र | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | सूत्र | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | सूत्र | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | समुच्चय | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | सूत्र | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | समुच्चय | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | सूत्र | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | सूत्र | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | सूत्र | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | सूत्र | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | सूत्र | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | सूत्र | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | सूत्र | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | सूत्र | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | सूत्र | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | सूत्र | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | सूत्र | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | सूत्र | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | संदर्भ-मान | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | सूत्र | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | सूत्र | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | सूत्र | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | सूत्र | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | सूत्र | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | सूत्र | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | सूत्र | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | समुच्चय | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | संदर्भ-मान | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | सूत्र | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | सूत्र | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | सूत्र | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | सूत्र | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | सूत्र | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | सूत्र | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | सूत्र | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | संदर्भ-मान | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | सूत्र | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | संदर्भ-मान | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | संदर्भ-मान | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | सूत्र | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | सूत्र | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | सूत्र | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | सूत्र | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | सूत्र | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | सूत्र | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | सूत्र | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | सूत्र | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | समुच्चय | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | सूत्र | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | सूत्र | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | सूत्र | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | सूत्र | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | सूत्र | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | सूत्र | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | सूत्र | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | सूत्र | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | सूत्र | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | समुच्चय | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | सूत्र | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | सूत्र | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | सूत्र | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | सूत्र | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | सूत्र | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | सूत्र | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | सूत्र | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | सूत्र | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | समुच्चय | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | सूत्र | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | सूत्र | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | सूत्र | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | सूत्र | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | सूत्र | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | सूत्र | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | सूत्र | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | सूत्र | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | सूत्र | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | समुच्चय | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | सूत्र | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | सूत्र | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | सूत्र | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | सूत्र | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | सूत्र | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | सूत्र | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | सूत्र | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | सूत्र | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | समुच्चय | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | सूत्र | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | समुच्चय | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | संदर्भ-मान | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | सूत्र | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | सूत्र | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | सूत्र | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | सूत्र | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | सूत्र | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | सूत्र | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | सूत्र | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | सूत्र | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | सूत्र | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | समुच्चय | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | सूत्र | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | सूत्र | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | सूत्र | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | सूत्र | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | सूत्र | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | सूत्र | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | संदर्भ-मान | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | सूत्र | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | सूत्र | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | सूत्र | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | सूत्र | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | सूत्र | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | सूत्र | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | संदर्भ-मान | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | सूत्र | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | सूत्र | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | सूत्र | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | सूत्र | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | सूत्र | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | समुच्चय | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | समुच्चय | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | समुच्चय | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | समुच्चय | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | समुच्चय | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | समुच्चय | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | समुच्चय | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | समुच्चय | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | समुच्चय | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | समुच्चय | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | समुच्चय | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | समुच्चय | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | समुच्चय | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | समुच्चय | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | समुच्चय | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | समुच्चय | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | समुच्चय | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | समुच्चय | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | समुच्चय | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | समुच्चय | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | समुच्चय | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | समुच्चय | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | समुच्चय | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | सूत्र | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | सूत्र | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | सूत्र | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | सूत्र | `0` |
| **Reasoning.IsConsistent** | सूत्र | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | सूत्र | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | संदर्भ-मान | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | संदर्भ-मान | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | संदर्भ-मान | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | संदर्भ-मान | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | संदर्भ-मान | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | संदर्भ-मान | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | सूत्र | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | संदर्भ-मान | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | सूत्र | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | सूत्र | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | सूत्र | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | सूत्र | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | संदर्भ-मान | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | संदर्भ-मान | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | संदर्भ-मान | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — **Ronald G. Ross** द्वारा रचित, **SBVR** के नियमों का पालन करने वाली घोषणात्मक व्यावसायिक-नियम संकेत-पद्धति — जल्द आ रही है। तब तक यह पृष्ठ सामान्य दस्तावेज़ीकरण दिखाता है। [www.RonRoss.info](https://www.RonRoss.info)
