# 📘 Effortless Towns, with a rulebook underneath — 文档

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> 由规则手册生成的声明式业务规则。以下每个语句表达业务领域中的一个真理——
> 它既不是过程,也不是命令。规则手册中的公式是唯一的真实来源;
> 本文档是它们的通俗读法。

## 1 业务词汇

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | 按优先级确定:当label为空时取 individual ID;其余情况取 label。 | _The individual's label, or its id when it has none._ |
| Label | 一个已定义的属性。 | _Its rdfs:label._ |
| Is Stated Bandstand | 当空字符串时为真。 | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | 当空字符串时为真。 | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | 当空字符串时为真。 | _Stated to be a Person (rdf:type)._ |
| Is Stated School | 当空字符串时为真。 | _Stated to be a School (rdf:type)._ |
| Is Stated Student | 当空字符串时为真。 | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | 当空字符串时为真。 | _Stated to be a Teacher (rdf:type)._ |
| See Also | 一个已定义的属性。 | _A page about it (rdfs:seeAlso)._ |
| Has Address | 一个已定义的属性。 | _hasAddress._ |
| Has Favorite Color | 一个已定义的属性。 | _hasFavoriteColor._ |
| Has Grade Level | 一个已定义的属性。 | _hasGradeLevel._ |
| Has Role | 一个已定义的属性。 | _hasRole._ |
| Is Juggler | 当空字符串时为真。 | _isJuggler._ |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | 当标志“stated bandstand”已设置时为真。 | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Individual的“attends links”中满足“Holds”的数量。 | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | 当以下全部成立:标志“domain range is on”已设置且attends as object count大于0时为真。 | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | 当以下至少一项成立:标志“stated school”已设置或标志“school by domain”已设置时为真。 | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Individual的“attends links”中满足“Holds”的数量。 | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | 当以下全部成立:标志“domain range is on”已设置且以下至少一项成立:attends as subject count大于0、has grade level有值,或has role有值时为真。 | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | 当以下至少一项成立:标志“stated student”已设置或标志“student by domain”已设置时为真。 | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | 取自所关联的“reasoning”。 | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Individual的“attends links”中满足“Holds”且是“Subject is Student”的数量。 | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | 当以下全部成立:标志“school”已设置且big school count不小于big school min size时为真。 | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Individual的“attends links”中满足“Holds”且是“Object is Big School”的数量。 | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | 当big school student count大于0时为真。 | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | 当以下全部成立:标志“subclass is on”已设置且标志“school”已设置时为真。 | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | 当以下至少一项成立:标志“stated building”已设置或标志“building by subclass”已设置时为真。 | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | Individual的“attends links”中满足“Holds”的数量。 | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | 当以下全部成立:标志“building”已设置且empty building count为0时为真。 | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | Individual的“is sibling of links”中是“Sibling of Holds”的数量。 | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | 当以下全部成立:标志“domain range is on”已设置且以下至少一项成立:is sibling of as subject count大于0、has address有值、has favorite color有值,或is juggler,接着是空字符串有值时为真。 | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | 当以下全部成立:标志“subclass is on”已设置且标志“student”已设置时为真。 | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | 当以下至少一项成立:标志“stated person”已设置、标志“person by domain”已设置,或标志“person by subclass”已设置时为真。 | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | 当标志“stated teacher”已设置时为真。 | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | 当以下全部成立:标志“bandstand”已设置且标志“stated bandstand”未设置时为真。 | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | 当以下全部成立:标志“building”已设置且标志“stated building”未设置时为真。 | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | 当以下全部成立:标志“person”已设置且标志“stated person”未设置时为真。 | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | 当以下全部成立:标志“school”已设置且标志“stated school”未设置时为真。 | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | 当以下全部成立:标志“student”已设置且标志“stated student”未设置时为真。 | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | 当以下全部成立:标志“teacher”已设置且标志“stated teacher”未设置时为真。 | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | 按 以下条件中成立的数量:标志“bandstand concluded”已设置、标志“big school”已设置、标志“big school student”已设置、标志“building concluded”已设置、标志“empty building”已设置、标志“person concluded”已设置、标志“school concluded”已设置、标志“student concluded”已设置,且标志“teacher concluded”已设置 计算。 | _How many conclusions are counted on this row._ |
| Stated Count | 按 以下条件中成立的数量:标志“stated bandstand”已设置、标志“stated building”已设置、标志“stated person”已设置、标志“stated school”已设置、标志“stated student”已设置、标志“stated teacher”已设置、has address有值、has favorite color有值、has grade level有值、has role有值,且is juggler,接着是空字符串有值 计算。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is parent of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 当空字符串时为真。 | — |
| Is Stated As Inverse | 当空字符串时为真。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | 当所关联的“reasoning”是“Child of is in”时为真。 | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | 当所关联的“reasoning”是“Parent of is in”时为真。 | _Whether isParentOf is part of the ontology._ |
| Inverse is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | 当以下至少一项成立:以下全部成立:标志“stated”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置,且subject不为object或以下全部成立:标志“stated as inverse”已设置且标志“child of is in”已设置时为真。 | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | 当以下至少一项成立:以下全部成立:标志“stated”已设置且标志“parent of is in”已设置或以下全部成立:标志“stated as inverse”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | 当所关联的“reasoning”是“Ancestor of is in”时为真。 | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | 当以下至少一项成立:以下全部成立:标志“stated”已设置、标志“ancestor of is in”已设置、标志“parent of is in”已设置、标志“subproperty is on”已设置,且subject不为object或以下全部成立:标志“stated as inverse”已设置、标志“ancestor of is in”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置、标志“subproperty is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | 按 subject,接着是“|”,接着是object 计算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 按 object,接着是“|”,接着是subject 计算。 | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | 当以下全部成立:标志“child of holds reversed”已设置且标志“stated as inverse”未设置时为真。 | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | 当以下全部成立:标志“parent of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Is parent of links的“is spouse of links”中是“Spouse of Holds”的数量。 | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | 当以下全部成立:标志“disjoint is on”已设置、标志“parent of holds”已设置,且is parent of meets is spouse of count大于0时为真。 | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | 当以下全部成立:标志“stated as inverse”已设置且标志“child of is in”已设置时为真。 | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“parent of is in”已设置时为真。 | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | 按 以下条件中成立的数量:标志“child of is concluded reversed”已设置且标志“parent of is concluded”已设置 计算。 | _How many conclusions are counted on this row._ |
| Contradiction Count | 按优先级确定:当标志“parent of clashes is spouse of”已设置时取 1;其余情况取 0。 | _How many contradictions this row shows._ |
| Stated Count | 按 以下条件中成立的数量:标志“child of is stated and in”已设置且标志“parent of is stated and in”已设置 计算。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | 按 subject label,接着是“ attends ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 当空字符串时为真。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Attends is in | 当所关联的“reasoning”是“In”时为真。 | _Whether attends is part of the ontology._ |
| Attends Holds | 当以下全部成立:标志“stated”已设置且标志“attends is in”已设置时为真。 | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | 当所关联的“subject”是“Student”时为真。 | _Whether the individual at Subject is a Student._ |
| Object is Big School | 当所关联的“object”是“Big School”时为真。 | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | 当以下全部成立:标志“attends holds”已设置且标志“stated”未设置时为真。 | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Attends is Stated and in | 当以下全部成立:标志“stated”已设置且标志“attends is in”已设置时为真。 | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“attends is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“attends is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is friend of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 当空字符串时为真。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | 当所关联的“reasoning”是“Friend of is in”时为真。 | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | 当以下全部成立:标志“stated”已设置且标志“friend of is in”已设置时为真。 | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | 当以下全部成立:标志“stated”已设置、标志“friend of is in”已设置、标志“symmetric is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | 按 subject,接着是“|”,接着是object 计算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 按 object,接着是“|”,接着是subject 计算。 | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | Is friend of links的“is friend of links”中是“Friend of Holds Reversed”的数量。 | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | 当以下至少一项成立:标志“friend of stated here”已设置或is friend of from is friend of links reversed count大于0时为真。 | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | 当以下全部成立:标志“friend of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“friend of is in”已设置时为真。 | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“friend of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“friend of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is spouse of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 当空字符串时为真。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | 当所关联的“reasoning”是“Spouse of is in”时为真。 | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | 当以下全部成立:标志“stated”已设置且标志“spouse of is in”已设置时为真。 | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | 当以下全部成立:标志“stated”已设置、标志“spouse of is in”已设置、标志“symmetric is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | 按 subject,接着是“|”,接着是object 计算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 按 object,接着是“|”,接着是subject 计算。 | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | Is spouse of links的“is spouse of links”中是“Spouse of Holds Reversed”的数量。 | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | 当以下至少一项成立:标志“spouse of stated here”已设置或is spouse of from is spouse of links reversed count大于0时为真。 | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | 当以下全部成立:标志“spouse of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“spouse of is in”已设置时为真。 | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“spouse of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“spouse of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is grandparent of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 当空字符串时为真。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | 当所关联的“reasoning”是“Grandparent of is in”时为真。 | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | 当以下全部成立:标志“stated”已设置且标志“grandparent of is in”已设置时为真。 | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | 按 subject,接着是“|”,接着是object 计算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 按 object,接着是“|”,接着是subject 计算。 | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | Is grandparent of links的“is grandparent of paths”中是“Grandparent of Holds”的数量。 | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | 当以下至少一项成立:标志“grandparent of stated here”已设置或is grandparent of from is grandparent of paths count大于0时为真。 | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | 当以下全部成立:标志“grandparent of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“grandparent of is in”已设置时为真。 | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“grandparent of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“grandparent of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is sibling of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 当空字符串时为真。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | 当所关联的“reasoning”是“Sibling of is in”时为真。 | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | 当以下全部成立:标志“stated”已设置且标志“sibling of is in”已设置时为真。 | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | 当以下全部成立:标志“stated”已设置、标志“sibling of is in”已设置、标志“symmetric is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | 按 subject,接着是“|”,接着是object 计算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 按 object,接着是“|”,接着是subject 计算。 | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | Is sibling of links的“is sibling of links”中是“Sibling of Holds Reversed”的数量。 | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | 当以下至少一项成立:标志“sibling of stated here”已设置或is sibling of from is sibling of links reversed count大于0时为真。 | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | 当以下全部成立:标志“sibling of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“sibling of is in”已设置时为真。 | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“sibling of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“sibling of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is ancestor of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 当空字符串时为真。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | 当所关联的“reasoning”是“Ancestor of is in”时为真。 | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | 当以下全部成立:标志“stated”已设置且标志“ancestor of is in”已设置时为真。 | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | 按 subject,接着是“|”,接着是object 计算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 按 object,接着是“|”,接着是subject 计算。 | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | Is ancestor of links的“is parent of links”中是“Ancestor of Holds”的数量。 | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | 当以下至少一项成立:标志“ancestor of stated here”已设置或is ancestor of from is parent of links count大于0时为真。 | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | 一个已定义的属性。 | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | 与is ancestor of links相关的“vw is ancestor of links closure where holds directly”的数量。 | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | 当以下至少一项成立:标志“holds directly”已设置或以下全部成立:标志“transitive is on”已设置且is ancestor of reach count大于0时为真。 | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | 当以下全部成立:标志“ancestor of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“ancestor of is in”已设置时为真。 | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“ancestor of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“ancestor of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is classmate of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 当空字符串时为真。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | 当所关联的“reasoning”是“Classmate of is in”时为真。 | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | 当以下全部成立:标志“stated”已设置且标志“classmate of is in”已设置时为真。 | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | 当以下全部成立:标志“stated”已设置、标志“classmate of is in”已设置、标志“symmetric is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | 按 subject,接着是“|”,接着是object 计算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 按 object,接着是“|”,接着是subject 计算。 | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | Is classmate of links的“is classmate of links”中是“Classmate of Holds Reversed”的数量。 | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | 当以下至少一项成立:标志“classmate of stated here”已设置或is classmate of from is classmate of links reversed count大于0时为真。 | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | 当以下全部成立:标志“classmate of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“classmate of is in”已设置时为真。 | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“classmate of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“classmate of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | 按 subject label,接着是“ plays at ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 当空字符串时为真。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | 当所关联的“reasoning”是“In”时为真。 | _Whether playsAt is part of the ontology._ |
| Plays At Holds | 当以下全部成立:标志“stated”已设置且标志“plays at is in”已设置时为真。 | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | 当以下全部成立:标志“plays at holds”已设置且标志“stated”未设置时为真。 | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Plays At is Stated and in | 当以下全部成立:标志“stated”已设置且标志“plays at is in”已设置时为真。 | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“plays at is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“plays at is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | 按 subject label,接着是“ teaches ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 当空字符串时为真。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | 当所关联的“reasoning”是“In”时为真。 | _Whether teaches is part of the ontology._ |
| Teaches Holds | 当以下全部成立:标志“stated”已设置且标志“teaches is in”已设置时为真。 | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | 当以下全部成立:标志“teaches holds”已设置且标志“stated”未设置时为真。 | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Teaches is Stated and in | 当以下全部成立:标志“stated”已设置且标志“teaches is in”已设置时为真。 | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“teaches is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“teaches is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Table** | ERB table 以其“table name”标识. | — |
| Table Name | 一个已定义的属性。 | — |
| Ontology Role | 一个已定义的属性。 | — |
| Ontology Label | 一个已定义的属性。 | — |
| Rdfs Label | 一个已定义的属性。 | — |
| Subject Field | 一个已定义的属性。 | — |
| Object Field | 一个已定义的属性。 | — |
| Value Field | 一个已定义的属性。 | — |
| Stated Field | 一个已定义的属性。 | — |
| Inverse Label | 一个已定义的属性。 | — |
| Inverse Rdfs Label | 一个已定义的属性。 | — |
| Inverse Stated Field | 一个已定义的属性。 | — |
| Is Symmetric | 当空字符串时为真。 | — |
| Is Transitive | 当空字符串时为真。 | — |
| Is Functional | 当空字符串时为真。 | — |
| Is Irreflexive | 当空字符串时为真。 | — |
| Is Asymmetric | 当空字符串时为真。 | — |
| Sub Property of | 一个已定义的属性。 | — |
| Disjoint With | 一个已定义的属性。 | — |
| Chain of | 一个已定义的属性。 | — |
| Domain Class | 一个已定义的属性。 | — |
| Range Class | 一个已定义的属性。 | — |

<details open>
<summary>示例数据</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Field** | ERB field 以其“ERB table”标识. | — |
| ERB Table | 一个已定义的属性。 | — |
| Field Name | 一个已定义的属性。 | — |
| Ontology Role | 一个已定义的属性。 | — |
| Ontology Label | 一个已定义的属性。 | — |
| Type of | 一个已定义的属性。 | — |
| Rdfs Label | 一个已定义的属性。 | — |
| Disjoint Classes | 一个已定义的属性。 | — |
| Rows are Distinct | 当空字符串时为真。 | — |
| Is Functional | 当空字符串时为真。 | — |
| Is Symmetric | 当空字符串时为真。 | — |
| Is Transitive | 当空字符串时为真。 | — |
| Is Irreflexive | 当空字符串时为真。 | — |
| Is Asymmetric | 当空字符串时为真。 | — |
| Sub Property of | 一个已定义的属性。 | — |
| Disjoint With | 一个已定义的属性。 | — |
| Domain Class | 一个已定义的属性。 | — |
| Range Class | 一个已定义的属性。 | — |
| Intersection of | 一个已定义的属性。 | — |
| On Property | 一个已定义的属性。 | — |
| On Inverse | 当空字符串时为真。 | — |
| Has Value | 一个已定义的属性。 | — |
| Some Values From | 一个已定义的属性。 | — |
| Min Count | 一个已定义的属性。 | — |
| On Class | 一个已定义的属性。 | — |

<details open>
<summary>示例数据</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | 一个已定义的属性。 | — |
| Predicate | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Object is Literal | 当空字符串时为真。 | — |
| Datatype | 一个已定义的属性。 | — |
| Turtle | 一个已定义的属性。 | — |

<details open>
<summary>示例数据</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary 以其“label”标识. | — |
| Label | 一个已定义的属性。 | — |
| Namespace | 一个已定义的属性。 | — |

<details open>
<summary>示例数据</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link 以其“thing”标识. | — |
| Thing | 一个已定义的属性。 | — |
| Property | 一个已定义的属性。 | — |
| Relation | 一个已定义的属性。 | — |
| Vocabulary | 一个已定义的属性。 | — |
| Local Name | 一个已定义的属性。 | — |
| Outside Label | 一个已定义的属性。 | — |

<details open>
<summary>示例数据</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | 当空字符串时为真。 | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | 当空字符串时为真。 | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | 当空字符串时为真。 | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | 当空字符串时为真。 | _Property chain: a property follows from one link then another._ |
| Transitive is on | 当空字符串时为真。 | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | 当空字符串时为真。 | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | 当空字符串时为真。 | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | 当空字符串时为真。 | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | 当空字符串时为真。 | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | 当空字符串时为真。 | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | 当空字符串时为真。 | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | 当空字符串时为真。 | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | 当空字符串时为真。 | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | 当空字符串时为真。 | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | 当空字符串时为真。 | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | 当空字符串时为真。 | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | 当空字符串时为真。 | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | 当空字符串时为真。 | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | 当空字符串时为真。 | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | 一个已定义的属性。 | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | 与reasoning相关的所有“attends links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | 与reasoning相关的所有“attends links”的“stated count”的总和。 | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | 与reasoning相关的所有“individuals”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | 与reasoning相关的所有“individuals”的“stated count”的总和。 | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | 与reasoning相关的所有“is ancestor of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | 与reasoning相关的所有“is ancestor of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | 与reasoning相关的所有“is classmate of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | 与reasoning相关的所有“is classmate of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | 与reasoning相关的所有“is friend of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | 与reasoning相关的所有“is friend of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | 与reasoning相关的所有“is grandparent of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | 与reasoning相关的所有“is grandparent of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | 与reasoning相关的所有“is parent of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | 与reasoning相关的所有“is parent of links”的“contradiction count”的总和。 | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | 与reasoning相关的所有“is parent of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | 与reasoning相关的所有“is sibling of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | 与reasoning相关的所有“is sibling of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | 与reasoning相关的所有“is spouse of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | 与reasoning相关的所有“is spouse of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | 与reasoning相关的所有“plays at links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | 与reasoning相关的所有“plays at links”的“stated count”的总和。 | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | 与reasoning相关的所有“teaches links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | 与reasoning相关的所有“teaches links”的“stated count”的总和。 | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | 按 attends links stated count加individuals stated count加is ancestor of links stated count加is classmate of links stated count加is friend of links stated count加is grandparent of links stated count加is parent of links stated count加is sibling of links stated count加is spouse of links stated count加plays at links stated count加teaches links stated count 计算。 | _How many facts are stated._ |
| Count of Conclusions | 按 attends links conclusion count加individuals conclusion count加is ancestor of links conclusion count加is classmate of links conclusion count加is friend of links conclusion count加is grandparent of links conclusion count加is parent of links conclusion count加is sibling of links conclusion count加is spouse of links conclusion count加plays at links conclusion count加teaches links conclusion count 计算。 | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | 与 is parent of links contradiction count 相同。 | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | 按 0 计算。 | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | 当以下全部成立:count of contradictions为0且count of violations为0时为真。 | _TRUE when nothing that must not hold does._ |

<details open>
<summary>示例数据</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | 按 path start label,接着是“ is grandparent of ”,接着是path end label,接着是“ through ”,接着是middle label 计算。 | _The row in words._ |
| Upper | 一个已定义的属性。 | _The row that makes isParentOf true._ |
| Lower | 一个已定义的属性。 | _The row that makes isParentOf true._ |
| Path Start | 所关联的“upper”的“subject”。 | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | 所关联的“upper”的“object”。 | _Where the isParentOf fact ends._ |
| Lower Start | 所关联的“lower”的“subject”。 | _Where the isParentOf fact begins._ |
| Path End | 所关联的“lower”的“object”。 | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | 当所关联的“upper”是“Parent of Holds”时为真。 | _Whether the isParentOf fact holds._ |
| Lower Holds | 当所关联的“lower”是“Parent of Holds”时为真。 | _Whether the isParentOf fact holds._ |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 当以下全部成立:middle为lower start且path start不为path end时为真。 | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“lower holds”已设置时为真。 | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | 当所关联的“reasoning”是“Grandparent of is in”时为真。 | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | 当以下全部成立:标志“holds”已设置且标志“grandparent of is in”已设置时为真。 | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | 按 path start,接着是“|”,接着是path end 计算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 按 path end,接着是“|”,接着是path start 计算。 | _The row's two ends the other way round._ |
| Path Start Label | 所关联的“upper”的“subject label”。 | _The name of the individual the path begins at._ |
| Middle Label | 所关联的“upper”的“object label”。 | _The name of the individual the path passes through._ |
| Path End Label | 所关联的“lower”的“object label”。 | _The name of the individual the path ends at._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | 一个已定义的属性。 | _link (a property's fact) or class (a membership)._ |
| Term | 一个已定义的属性。 | _The property or the class._ |
| Words | 一个已定义的属性。 | _The term in words: its label where the ontology gives one._ |
| Table Name | 一个已定义的属性。 | _The table whose rows are its facts: one row for each._ |
| Subject Field | 一个已定义的属性。 | _The field holding who the fact is said of._ |
| Object Field | 一个已定义的属性。 | _The field holding what it links to; none for a class._ |
| Holds Field | 一个已定义的属性。 | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | 一个已定义的属性。 | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | 一个已定义的属性。 | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | 一个已定义的属性。 | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>示例数据</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | 一个已定义的属性。 | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | 一个已定义的属性。 | _The property, the two properties or the two classes the check is about._ |
| Table Name | 一个已定义的属性。 | _The table whose rows can fail it._ |
| Subject Field | 一个已定义的属性。 | _The field holding the first individual._ |
| Object Field | 一个已定义的属性。 | _The field holding the second; none for classes._ |
| Flag Field | 一个已定义的属性。 | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>示例数据</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | 一个已定义的属性。 | _What it says._ |
| Why | 一个已定义的属性。 | _Why no formula reads it._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | 一个已定义的属性。 | _The class in words._ |
| Intersection of | 一个已定义的属性。 | _The classes a member is of, all of them (comma-separated)._ |
| On Property | 一个已定义的属性。 | _The property the definition asks about._ |
| On Inverse | 当空字符串时为真。 | _TRUE when the property is read backwards._ |
| Has Value | 一个已定义的属性。 | _The value, or the individual, the property must have._ |
| Some Values From | 一个已定义的属性。 | _The class at least one of the property's values must be of._ |
| Min Count | 一个已定义的属性。 | _The least number of the property's values._ |
| Min Count From | 一个已定义的属性。 | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | 一个已定义的属性。 | _The class the counted values must be of._ |
| Max Count | 一个已定义的属性。 | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | 当空字符串时为真。 | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>示例数据</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 事实类型

- **is parent of links**可引用一个**individual**
- **attends link**可引用一个**individual**
- **is friend of links**可引用一个**individual**
- **is spouse of links**可引用一个**individual**
- **is grandparent of links**可引用一个**individual**
- **is sibling of links**可引用一个**individual**
- **is ancestor of links**可引用一个**individual**
- **is classmate of links**可引用一个**individual**
- **plays at link**可引用一个**individual**
- **teaches link**可引用一个**individual**
- **is grandparent of paths**可引用一个**is parent of links**

## 2b 可达性规则

_可达性规则是传递闭包:该关系不仅直接成立,也经由同一关系的任意链条成立。
直接断言的边是唯一的真实来源;推断出的边是它们的必然结果。_

- **Is Ancestor of Closure** —— 一个is ancestor of links可经由关系 **is ancestor of** 从另一个is ancestor of links到达
  当第二个可以从第一个出发,沿一条或多条 **is ancestor of** 边到达时
  (从其subject到其object),无论是直接断言还是传递到达。
  - 当一条边直接存在于is ancestor of links中时,它是**断言的**;当没有直接边表述它,
    但它可由断言边的链条推出时,它是**推断的**。
  - 可达对的**跳数距离**是这类链条中最短者的长度
    (直接断言的边为 1)。
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 操作性规则

_尚无操作性规则。必填字段和外键会自动蕴含结构性的"必须"规则;要声明语义义务
(必须 / 不得 / 应当),请添加一个 **Constraints** 表,其行指向计算出的布尔字段。
详见工具的 README。_

## 4 定义性规则

_所有语句都表达业务领域中的真理;它们既不是过程,也不是命令。避免使用
"当且仅当",改用"仅当",以免把单向必要条件误当作等价关系。
**⚠︎ 机械** 标记表示某条规则的确定性措辞忠实但生硬——
这是可选改写的信号,不是缺陷。_

| ID | 声明式规则 |
|----|------------------|
| **DR-1 Name** | Individual的“name”按以下优先级确定:<br>1. 当label为空时,取 individual ID;<br>2. 其余情况取 label。 |
| **DR-2 Is Bandstand** | 仅当individual被视为“Stated Bandstand”时,individual被视为“Bandstand”。 |
| **DR-3 Attends As Object Count** | individual的“attends as object count”为 individual的“attends links”中满足“Holds”的数量。 |
| **DR-4 Domain Range is on** | individual的“domain range is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-5 Is School by Domain** | 当以下全部成立:标志“domain range is on”已设置且attends as object count大于0时,individual被视为“School by Domain”。 |
| **DR-6 Is School** | 当以下至少一项成立:标志“stated school”已设置或标志“school by domain”已设置时,individual被视为“School”。 |
| **DR-7 Attends As Subject Count** | individual的“attends as subject count”为 individual的“attends links”中满足“Holds”的数量。 |
| **DR-8 Is Student by Domain** | 当以下全部成立:标志“domain range is on”已设置且以下至少一项成立:attends as subject count大于0、has grade level有值,或has role有值时,individual被视为“Student by Domain”。 |
| **DR-9 Is Student** | 当以下至少一项成立:标志“stated student”已设置或标志“student by domain”已设置时,individual被视为“Student”。 |
| **DR-10 Big School Min Size** | individual的“big school min size”——取自所关联的“reasoning”。 |
| **DR-11 Big School Count** | individual的“big school count”为 individual的“attends links”中满足“Holds”且是“Subject is Student”的数量。 |
| **DR-12 Is Big School** | 当以下全部成立:标志“school”已设置且big school count不小于big school min size时,individual被视为“Big School”。 |
| **DR-13 Big School Student Count** | individual的“big school student count”为 individual的“attends links”中满足“Holds”且是“Object is Big School”的数量。 |
| **DR-14 Is Big School Student** | 当big school student count大于0时,individual被视为“Big School Student”。 |
| **DR-15 Subclass is on** | individual的“subclass is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-16 Is Building by Subclass** | 当以下全部成立:标志“subclass is on”已设置且标志“school”已设置时,individual被视为“Building by Subclass”。 |
| **DR-17 Is Building** | 当以下至少一项成立:标志“stated building”已设置或标志“building by subclass”已设置时,individual被视为“Building”。 |
| **DR-18 Empty Building Count** | individual的“empty building count”为 individual的“attends links”中满足“Holds”的数量。 |
| **DR-19 Is Empty Building** | 当以下全部成立:标志“building”已设置且empty building count为0时,individual被视为“Empty Building”。 |
| **DR-20 Is Sibling of As Subject Count** | individual的“is sibling of as subject count”为 individual的“is sibling of links”中是“Sibling of Holds”的数量。 |
| **DR-21 Is Person by Domain** | 当以下全部成立:标志“domain range is on”已设置且以下至少一项成立:is sibling of as subject count大于0、has address有值、has favorite color有值,或is juggler,接着是空字符串有值时,individual被视为“Person by Domain”。 |
| **DR-22 Is Person by Subclass** | 当以下全部成立:标志“subclass is on”已设置且标志“student”已设置时,individual被视为“Person by Subclass”。 |
| **DR-23 Is Person** | 当以下至少一项成立:标志“stated person”已设置、标志“person by domain”已设置,或标志“person by subclass”已设置时,individual被视为“Person”。 |
| **DR-24 Is Teacher** | 仅当individual被视为“Stated Teacher”时,individual被视为“Teacher”。 |
| **DR-25 Is Bandstand Concluded** | 当以下全部成立:标志“bandstand”已设置且标志“stated bandstand”未设置时,individual被视为“Bandstand Concluded”。 |
| **DR-26 Is Building Concluded** | 当以下全部成立:标志“building”已设置且标志“stated building”未设置时,individual被视为“Building Concluded”。 |
| **DR-27 Is Person Concluded** | 当以下全部成立:标志“person”已设置且标志“stated person”未设置时,individual被视为“Person Concluded”。 |
| **DR-28 Is School Concluded** | 当以下全部成立:标志“school”已设置且标志“stated school”未设置时,individual被视为“School Concluded”。 |
| **DR-29 Is Student Concluded** | 当以下全部成立:标志“student”已设置且标志“stated student”未设置时,individual被视为“Student Concluded”。 |
| **DR-30 Is Teacher Concluded** | 当以下全部成立:标志“teacher”已设置且标志“stated teacher”未设置时,individual被视为“Teacher Concluded”。 |
| **DR-31 Conclusion Count** | individual的“conclusion count”按 以下条件中成立的数量:标志“bandstand concluded”已设置、标志“big school”已设置、标志“big school student”已设置、标志“building concluded”已设置、标志“empty building”已设置、标志“person concluded”已设置、标志“school concluded”已设置、标志“student concluded”已设置,且标志“teacher concluded”已设置 计算。 |
| **DR-32 Stated Count** | individual的“stated count”按 以下条件中成立的数量:标志“stated bandstand”已设置、标志“stated building”已设置、标志“stated person”已设置、标志“stated school”已设置、标志“stated student”已设置、标志“stated teacher”已设置、has address有值、has favorite color有值、has grade level有值、has role有值,且is juggler,接着是空字符串有值 计算。 |
| **DR-33 Name** | is parent of links的“name”按 subject label,接着是“ is parent of ”,接着是object label 计算。 |
| **DR-34 Is Child of is in** | is parent of links的“is child of is in”在所关联的“reasoning”是“Child of is in”时为真。 |
| **DR-35 Is Parent of is in** | is parent of links的“is parent of is in”在所关联的“reasoning”是“Parent of is in”时为真。 |
| **DR-36 Inverse is on** | is parent of links的“inverse is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-37 Is Child of Holds Reversed** | 当以下至少一项成立:以下全部成立:标志“stated”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置,且subject不为object或以下全部成立:标志“stated as inverse”已设置且标志“child of is in”已设置时,is parent of links被视为“Child of Holds Reversed”。 |
| **DR-38 Is Parent of Holds** | 当以下至少一项成立:以下全部成立:标志“stated”已设置且标志“parent of is in”已设置或以下全部成立:标志“stated as inverse”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置,且subject不为object时,is parent of links被视为“Parent of Holds”。 |
| **DR-39 Is Ancestor of is in** | is parent of links的“is ancestor of is in”在所关联的“reasoning”是“Ancestor of is in”时为真。 |
| **DR-40 Subproperty is on** | is parent of links的“subproperty is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-41 Is Ancestor of Holds** | 当以下至少一项成立:以下全部成立:标志“stated”已设置、标志“ancestor of is in”已设置、标志“parent of is in”已设置、标志“subproperty is on”已设置,且subject不为object或以下全部成立:标志“stated as inverse”已设置、标志“ancestor of is in”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置、标志“subproperty is on”已设置,且subject不为object时,is parent of links被视为“Ancestor of Holds”。 |
| **DR-42 Pair Key** | is parent of links的“pair key”按 subject,接着是“|”,接着是object 计算。 |
| **DR-43 Reverse Pair Key** | is parent of links的“reverse pair key”按 object,接着是“|”,接着是subject 计算。 |
| **DR-44 Is Child of is Concluded Reversed** | 当以下全部成立:标志“child of holds reversed”已设置且标志“stated as inverse”未设置时,is parent of links被视为“Child of is Concluded Reversed”。 |
| **DR-45 Is Parent of is Concluded** | 当以下全部成立:标志“parent of holds”已设置且标志“stated”未设置时,is parent of links被视为“Parent of is Concluded”。 |
| **DR-46 Is Parent of Meets is Spouse of Count** | is parent of links的“is parent of meets is spouse of count”为 is parent of links的“is spouse of links”中是“Spouse of Holds”的数量。 |
| **DR-47 Disjoint is on** | is parent of links的“disjoint is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-48 Is Parent of Clashes is Spouse of** | 当以下全部成立:标志“disjoint is on”已设置、标志“parent of holds”已设置,且is parent of meets is spouse of count大于0时,is parent of links被视为“Parent of Clashes is Spouse of”。 |
| **DR-49 Subject Label** | is parent of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-50 Object Label** | is parent of links的“object label”是所关联的“object”的“name”。 |
| **DR-51 Is Child of is Stated and in** | 当以下全部成立:标志“stated as inverse”已设置且标志“child of is in”已设置时,is parent of links被视为“Child of is Stated and in”。 |
| **DR-52 Is Parent of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“parent of is in”已设置时,is parent of links被视为“Parent of is Stated and in”。 |
| **DR-53 Conclusion Count** | is parent of links的“conclusion count”按 以下条件中成立的数量:标志“child of is concluded reversed”已设置且标志“parent of is concluded”已设置 计算。 |
| **DR-54 Contradiction Count** | Is parent of links的“contradiction count”按以下优先级确定:<br>1. 当标志“parent of clashes is spouse of”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-55 Stated Count** | is parent of links的“stated count”按 以下条件中成立的数量:标志“child of is stated and in”已设置且标志“parent of is stated and in”已设置 计算。 |
| **DR-56 Name** | attends link的“name”按 subject label,接着是“ attends ”,接着是object label 计算。 |
| **DR-57 Attends is in** | attends link的“attends is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-58 Attends Holds** | 当以下全部成立:标志“stated”已设置且标志“attends is in”已设置时,attends link被视为满足“Holds”。 |
| **DR-59 Subject is Student** | attends link的“subject is student”在所关联的“subject”是“Student”时为真。 |
| **DR-60 Object is Big School** | attends link的“object is big school”在所关联的“object”是“Big School”时为真。 |
| **DR-61 Attends is Concluded** | 当以下全部成立:标志“attends holds”已设置且标志“stated”未设置时,attends link被视为满足“Is Concluded”。 |
| **DR-62 Subject Label** | attends link的“subject label”是所关联的“subject”的“name”。 |
| **DR-63 Object Label** | attends link的“object label”是所关联的“object”的“name”。 |
| **DR-64 Attends is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“attends is in”已设置时,attends link被视为满足“Is Stated and in”。 |
| **DR-65 Conclusion Count** | Attends link的“conclusion count”按以下优先级确定:<br>1. 当标志“attends is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-66 Stated Count** | Attends link的“stated count”按以下优先级确定:<br>1. 当标志“attends is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-67 Name** | is friend of links的“name”按 subject label,接着是“ is friend of ”,接着是object label 计算。 |
| **DR-68 Is Friend of is in** | is friend of links的“is friend of is in”在所关联的“reasoning”是“Friend of is in”时为真。 |
| **DR-69 Is Friend of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“friend of is in”已设置时,is friend of links被视为“Friend of Stated Here”。 |
| **DR-70 Symmetric is on** | is friend of links的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-71 Is Friend of Holds Reversed** | 当以下全部成立:标志“stated”已设置、标志“friend of is in”已设置、标志“symmetric is on”已设置,且subject不为object时,is friend of links被视为“Friend of Holds Reversed”。 |
| **DR-72 Pair Key** | is friend of links的“pair key”按 subject,接着是“|”,接着是object 计算。 |
| **DR-73 Reverse Pair Key** | is friend of links的“reverse pair key”按 object,接着是“|”,接着是subject 计算。 |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | is friend of links的“is friend of from is friend of links reversed count”为 is friend of links的“is friend of links”中是“Friend of Holds Reversed”的数量。 |
| **DR-75 Is Friend of Holds** | 当以下至少一项成立:标志“friend of stated here”已设置或is friend of from is friend of links reversed count大于0时,is friend of links被视为“Friend of Holds”。 |
| **DR-76 Is Friend of is Concluded** | 当以下全部成立:标志“friend of holds”已设置且标志“stated”未设置时,is friend of links被视为“Friend of is Concluded”。 |
| **DR-77 Subject Label** | is friend of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-78 Object Label** | is friend of links的“object label”是所关联的“object”的“name”。 |
| **DR-79 Is Friend of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“friend of is in”已设置时,is friend of links被视为“Friend of is Stated and in”。 |
| **DR-80 Conclusion Count** | Is friend of links的“conclusion count”按以下优先级确定:<br>1. 当标志“friend of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-81 Stated Count** | Is friend of links的“stated count”按以下优先级确定:<br>1. 当标志“friend of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-82 Name** | is spouse of links的“name”按 subject label,接着是“ is spouse of ”,接着是object label 计算。 |
| **DR-83 Is Spouse of is in** | is spouse of links的“is spouse of is in”在所关联的“reasoning”是“Spouse of is in”时为真。 |
| **DR-84 Is Spouse of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“spouse of is in”已设置时,is spouse of links被视为“Spouse of Stated Here”。 |
| **DR-85 Symmetric is on** | is spouse of links的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-86 Is Spouse of Holds Reversed** | 当以下全部成立:标志“stated”已设置、标志“spouse of is in”已设置、标志“symmetric is on”已设置,且subject不为object时,is spouse of links被视为“Spouse of Holds Reversed”。 |
| **DR-87 Pair Key** | is spouse of links的“pair key”按 subject,接着是“|”,接着是object 计算。 |
| **DR-88 Reverse Pair Key** | is spouse of links的“reverse pair key”按 object,接着是“|”,接着是subject 计算。 |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | is spouse of links的“is spouse of from is spouse of links reversed count”为 is spouse of links的“is spouse of links”中是“Spouse of Holds Reversed”的数量。 |
| **DR-90 Is Spouse of Holds** | 当以下至少一项成立:标志“spouse of stated here”已设置或is spouse of from is spouse of links reversed count大于0时,is spouse of links被视为“Spouse of Holds”。 |
| **DR-91 Is Spouse of is Concluded** | 当以下全部成立:标志“spouse of holds”已设置且标志“stated”未设置时,is spouse of links被视为“Spouse of is Concluded”。 |
| **DR-92 Subject Label** | is spouse of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-93 Object Label** | is spouse of links的“object label”是所关联的“object”的“name”。 |
| **DR-94 Is Spouse of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“spouse of is in”已设置时,is spouse of links被视为“Spouse of is Stated and in”。 |
| **DR-95 Conclusion Count** | Is spouse of links的“conclusion count”按以下优先级确定:<br>1. 当标志“spouse of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-96 Stated Count** | Is spouse of links的“stated count”按以下优先级确定:<br>1. 当标志“spouse of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-97 Name** | is grandparent of links的“name”按 subject label,接着是“ is grandparent of ”,接着是object label 计算。 |
| **DR-98 Is Grandparent of is in** | is grandparent of links的“is grandparent of is in”在所关联的“reasoning”是“Grandparent of is in”时为真。 |
| **DR-99 Is Grandparent of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“grandparent of is in”已设置时,is grandparent of links被视为“Grandparent of Stated Here”。 |
| **DR-100 Pair Key** | is grandparent of links的“pair key”按 subject,接着是“|”,接着是object 计算。 |
| **DR-101 Reverse Pair Key** | is grandparent of links的“reverse pair key”按 object,接着是“|”,接着是subject 计算。 |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | is grandparent of links的“is grandparent of from is grandparent of paths count”为 is grandparent of links的“is grandparent of paths”中是“Grandparent of Holds”的数量。 |
| **DR-103 Is Grandparent of Holds** | 当以下至少一项成立:标志“grandparent of stated here”已设置或is grandparent of from is grandparent of paths count大于0时,is grandparent of links被视为“Grandparent of Holds”。 |
| **DR-104 Is Grandparent of is Concluded** | 当以下全部成立:标志“grandparent of holds”已设置且标志“stated”未设置时,is grandparent of links被视为“Grandparent of is Concluded”。 |
| **DR-105 Subject Label** | is grandparent of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-106 Object Label** | is grandparent of links的“object label”是所关联的“object”的“name”。 |
| **DR-107 Is Grandparent of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“grandparent of is in”已设置时,is grandparent of links被视为“Grandparent of is Stated and in”。 |
| **DR-108 Conclusion Count** | Is grandparent of links的“conclusion count”按以下优先级确定:<br>1. 当标志“grandparent of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-109 Stated Count** | Is grandparent of links的“stated count”按以下优先级确定:<br>1. 当标志“grandparent of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-110 Name** | is sibling of links的“name”按 subject label,接着是“ is sibling of ”,接着是object label 计算。 |
| **DR-111 Is Sibling of is in** | is sibling of links的“is sibling of is in”在所关联的“reasoning”是“Sibling of is in”时为真。 |
| **DR-112 Is Sibling of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“sibling of is in”已设置时,is sibling of links被视为“Sibling of Stated Here”。 |
| **DR-113 Symmetric is on** | is sibling of links的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-114 Is Sibling of Holds Reversed** | 当以下全部成立:标志“stated”已设置、标志“sibling of is in”已设置、标志“symmetric is on”已设置,且subject不为object时,is sibling of links被视为“Sibling of Holds Reversed”。 |
| **DR-115 Pair Key** | is sibling of links的“pair key”按 subject,接着是“|”,接着是object 计算。 |
| **DR-116 Reverse Pair Key** | is sibling of links的“reverse pair key”按 object,接着是“|”,接着是subject 计算。 |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | is sibling of links的“is sibling of from is sibling of links reversed count”为 is sibling of links的“is sibling of links”中是“Sibling of Holds Reversed”的数量。 |
| **DR-118 Is Sibling of Holds** | 当以下至少一项成立:标志“sibling of stated here”已设置或is sibling of from is sibling of links reversed count大于0时,is sibling of links被视为“Sibling of Holds”。 |
| **DR-119 Is Sibling of is Concluded** | 当以下全部成立:标志“sibling of holds”已设置且标志“stated”未设置时,is sibling of links被视为“Sibling of is Concluded”。 |
| **DR-120 Subject Label** | is sibling of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-121 Object Label** | is sibling of links的“object label”是所关联的“object”的“name”。 |
| **DR-122 Is Sibling of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“sibling of is in”已设置时,is sibling of links被视为“Sibling of is Stated and in”。 |
| **DR-123 Conclusion Count** | Is sibling of links的“conclusion count”按以下优先级确定:<br>1. 当标志“sibling of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-124 Stated Count** | Is sibling of links的“stated count”按以下优先级确定:<br>1. 当标志“sibling of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-125 Name** | is ancestor of links的“name”按 subject label,接着是“ is ancestor of ”,接着是object label 计算。 |
| **DR-126 Is Ancestor of is in** | is ancestor of links的“is ancestor of is in”在所关联的“reasoning”是“Ancestor of is in”时为真。 |
| **DR-127 Is Ancestor of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“ancestor of is in”已设置时,is ancestor of links被视为“Ancestor of Stated Here”。 |
| **DR-128 Pair Key** | is ancestor of links的“pair key”按 subject,接着是“|”,接着是object 计算。 |
| **DR-129 Reverse Pair Key** | is ancestor of links的“reverse pair key”按 object,接着是“|”,接着是subject 计算。 |
| **DR-130 Is Ancestor of From is Parent of Links Count** | is ancestor of links的“is ancestor of from is parent of links count”为 is ancestor of links的“is parent of links”中是“Ancestor of Holds”的数量。 |
| **DR-131 Holds Directly** | 当以下至少一项成立:标志“ancestor of stated here”已设置或is ancestor of from is parent of links count大于0时,is ancestor of links被视为满足“Directly”。 |
| **DR-132 Is Ancestor of Reach Count** | is ancestor of links的“is ancestor of reach count”为 与is ancestor of links相关的“vw is ancestor of links closure where holds directly”的数量。 |
| **DR-133 Transitive is on** | is ancestor of links的“transitive is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-134 Is Ancestor of Holds** | 当以下至少一项成立:标志“holds directly”已设置或以下全部成立:标志“transitive is on”已设置且is ancestor of reach count大于0时,is ancestor of links被视为“Ancestor of Holds”。 |
| **DR-135 Is Ancestor of is Concluded** | 当以下全部成立:标志“ancestor of holds”已设置且标志“stated”未设置时,is ancestor of links被视为“Ancestor of is Concluded”。 |
| **DR-136 Subject Label** | is ancestor of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-137 Object Label** | is ancestor of links的“object label”是所关联的“object”的“name”。 |
| **DR-138 Is Ancestor of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“ancestor of is in”已设置时,is ancestor of links被视为“Ancestor of is Stated and in”。 |
| **DR-139 Conclusion Count** | Is ancestor of links的“conclusion count”按以下优先级确定:<br>1. 当标志“ancestor of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-140 Stated Count** | Is ancestor of links的“stated count”按以下优先级确定:<br>1. 当标志“ancestor of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-141 Name** | is classmate of links的“name”按 subject label,接着是“ is classmate of ”,接着是object label 计算。 |
| **DR-142 Is Classmate of is in** | is classmate of links的“is classmate of is in”在所关联的“reasoning”是“Classmate of is in”时为真。 |
| **DR-143 Is Classmate of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“classmate of is in”已设置时,is classmate of links被视为“Classmate of Stated Here”。 |
| **DR-144 Symmetric is on** | is classmate of links的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-145 Is Classmate of Holds Reversed** | 当以下全部成立:标志“stated”已设置、标志“classmate of is in”已设置、标志“symmetric is on”已设置,且subject不为object时,is classmate of links被视为“Classmate of Holds Reversed”。 |
| **DR-146 Pair Key** | is classmate of links的“pair key”按 subject,接着是“|”,接着是object 计算。 |
| **DR-147 Reverse Pair Key** | is classmate of links的“reverse pair key”按 object,接着是“|”,接着是subject 计算。 |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | is classmate of links的“is classmate of from is classmate of links reversed count”为 is classmate of links的“is classmate of links”中是“Classmate of Holds Reversed”的数量。 |
| **DR-149 Is Classmate of Holds** | 当以下至少一项成立:标志“classmate of stated here”已设置或is classmate of from is classmate of links reversed count大于0时,is classmate of links被视为“Classmate of Holds”。 |
| **DR-150 Is Classmate of is Concluded** | 当以下全部成立:标志“classmate of holds”已设置且标志“stated”未设置时,is classmate of links被视为“Classmate of is Concluded”。 |
| **DR-151 Subject Label** | is classmate of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-152 Object Label** | is classmate of links的“object label”是所关联的“object”的“name”。 |
| **DR-153 Is Classmate of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“classmate of is in”已设置时,is classmate of links被视为“Classmate of is Stated and in”。 |
| **DR-154 Conclusion Count** | Is classmate of links的“conclusion count”按以下优先级确定:<br>1. 当标志“classmate of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-155 Stated Count** | Is classmate of links的“stated count”按以下优先级确定:<br>1. 当标志“classmate of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-156 Name** | plays at link的“name”按 subject label,接着是“ plays at ”,接着是object label 计算。 |
| **DR-157 Plays At is in** | plays at link的“plays at is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-158 Plays At Holds** | 当以下全部成立:标志“stated”已设置且标志“plays at is in”已设置时,plays at link被视为满足“At Holds”。 |
| **DR-159 Plays At is Concluded** | 当以下全部成立:标志“plays at holds”已设置且标志“stated”未设置时,plays at link被视为满足“At is Concluded”。 |
| **DR-160 Subject Label** | plays at link的“subject label”是所关联的“subject”的“name”。 |
| **DR-161 Object Label** | plays at link的“object label”是所关联的“object”的“name”。 |
| **DR-162 Plays At is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“plays at is in”已设置时,plays at link被视为满足“At is Stated and in”。 |
| **DR-163 Conclusion Count** | Plays at link的“conclusion count”按以下优先级确定:<br>1. 当标志“plays at is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-164 Stated Count** | Plays at link的“stated count”按以下优先级确定:<br>1. 当标志“plays at is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-165 Name** | teaches link的“name”按 subject label,接着是“ teaches ”,接着是object label 计算。 |
| **DR-166 Teaches is in** | teaches link的“teaches is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-167 Teaches Holds** | 当以下全部成立:标志“stated”已设置且标志“teaches is in”已设置时,teaches link被视为满足“Holds”。 |
| **DR-168 Teaches is Concluded** | 当以下全部成立:标志“teaches holds”已设置且标志“stated”未设置时,teaches link被视为满足“Is Concluded”。 |
| **DR-169 Subject Label** | teaches link的“subject label”是所关联的“subject”的“name”。 |
| **DR-170 Object Label** | teaches link的“object label”是所关联的“object”的“name”。 |
| **DR-171 Teaches is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“teaches is in”已设置时,teaches link被视为满足“Is Stated and in”。 |
| **DR-172 Conclusion Count** | Teaches link的“conclusion count”按以下优先级确定:<br>1. 当标志“teaches is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-173 Stated Count** | Teaches link的“stated count”按以下优先级确定:<br>1. 当标志“teaches is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-174 Attends Links Conclusion Count** | reasoning的“attends links conclusion count”为 与reasoning相关的所有“attends links”的“conclusion count”的总和。 |
| **DR-175 Attends Links Stated Count** | reasoning的“attends links stated count”为 与reasoning相关的所有“attends links”的“stated count”的总和。 |
| **DR-176 Individuals Conclusion Count** | reasoning的“individuals conclusion count”为 与reasoning相关的所有“individuals”的“conclusion count”的总和。 |
| **DR-177 Individuals Stated Count** | reasoning的“individuals stated count”为 与reasoning相关的所有“individuals”的“stated count”的总和。 |
| **DR-178 Is Ancestor of Links Conclusion Count** | reasoning的“is ancestor of links conclusion count”为 与reasoning相关的所有“is ancestor of links”的“conclusion count”的总和。 |
| **DR-179 Is Ancestor of Links Stated Count** | reasoning的“is ancestor of links stated count”为 与reasoning相关的所有“is ancestor of links”的“stated count”的总和。 |
| **DR-180 Is Classmate of Links Conclusion Count** | reasoning的“is classmate of links conclusion count”为 与reasoning相关的所有“is classmate of links”的“conclusion count”的总和。 |
| **DR-181 Is Classmate of Links Stated Count** | reasoning的“is classmate of links stated count”为 与reasoning相关的所有“is classmate of links”的“stated count”的总和。 |
| **DR-182 Is Friend of Links Conclusion Count** | reasoning的“is friend of links conclusion count”为 与reasoning相关的所有“is friend of links”的“conclusion count”的总和。 |
| **DR-183 Is Friend of Links Stated Count** | reasoning的“is friend of links stated count”为 与reasoning相关的所有“is friend of links”的“stated count”的总和。 |
| **DR-184 Is Grandparent of Links Conclusion Count** | reasoning的“is grandparent of links conclusion count”为 与reasoning相关的所有“is grandparent of links”的“conclusion count”的总和。 |
| **DR-185 Is Grandparent of Links Stated Count** | reasoning的“is grandparent of links stated count”为 与reasoning相关的所有“is grandparent of links”的“stated count”的总和。 |
| **DR-186 Is Parent of Links Conclusion Count** | reasoning的“is parent of links conclusion count”为 与reasoning相关的所有“is parent of links”的“conclusion count”的总和。 |
| **DR-187 Is Parent of Links Contradiction Count** | reasoning的“is parent of links contradiction count”为 与reasoning相关的所有“is parent of links”的“contradiction count”的总和。 |
| **DR-188 Is Parent of Links Stated Count** | reasoning的“is parent of links stated count”为 与reasoning相关的所有“is parent of links”的“stated count”的总和。 |
| **DR-189 Is Sibling of Links Conclusion Count** | reasoning的“is sibling of links conclusion count”为 与reasoning相关的所有“is sibling of links”的“conclusion count”的总和。 |
| **DR-190 Is Sibling of Links Stated Count** | reasoning的“is sibling of links stated count”为 与reasoning相关的所有“is sibling of links”的“stated count”的总和。 |
| **DR-191 Is Spouse of Links Conclusion Count** | reasoning的“is spouse of links conclusion count”为 与reasoning相关的所有“is spouse of links”的“conclusion count”的总和。 |
| **DR-192 Is Spouse of Links Stated Count** | reasoning的“is spouse of links stated count”为 与reasoning相关的所有“is spouse of links”的“stated count”的总和。 |
| **DR-193 Plays At Links Conclusion Count** | reasoning的“plays at links conclusion count”为 与reasoning相关的所有“plays at links”的“conclusion count”的总和。 |
| **DR-194 Plays At Links Stated Count** | reasoning的“plays at links stated count”为 与reasoning相关的所有“plays at links”的“stated count”的总和。 |
| **DR-195 Teaches Links Conclusion Count** | reasoning的“teaches links conclusion count”为 与reasoning相关的所有“teaches links”的“conclusion count”的总和。 |
| **DR-196 Teaches Links Stated Count** | reasoning的“teaches links stated count”为 与reasoning相关的所有“teaches links”的“stated count”的总和。 |
| **DR-197 Count of Stated Facts** | reasoning的“count of stated facts”按 attends links stated count加individuals stated count加is ancestor of links stated count加is classmate of links stated count加is friend of links stated count加is grandparent of links stated count加is parent of links stated count加is sibling of links stated count加is spouse of links stated count加plays at links stated count加teaches links stated count 计算。 |
| **DR-198 Count of Conclusions** | reasoning的“count of conclusions”按 attends links conclusion count加individuals conclusion count加is ancestor of links conclusion count加is classmate of links conclusion count加is friend of links conclusion count加is grandparent of links conclusion count加is parent of links conclusion count加is sibling of links conclusion count加is spouse of links conclusion count加plays at links conclusion count加teaches links conclusion count 计算。 |
| **DR-199 Count of Contradictions** | reasoning的“count of contradictions”与 is parent of links contradiction count 相同。 |
| **DR-200 Count of Violations** | reasoning的“count of violations”按 0 计算。 |
| **DR-201 Is Consistent** | 当以下全部成立:count of contradictions为0且count of violations为0时,reasoning被视为“Consistent”。 |
| **DR-202 Name** | is grandparent of paths的“name”按 path start label,接着是“ is grandparent of ”,接着是path end label,接着是“ through ”,接着是middle label 计算。 |
| **DR-203 Path Start** | is grandparent of paths的“path start”是所关联的“upper”的“subject”。 |
| **DR-204 Middle** | is grandparent of paths的“middle”是所关联的“upper”的“object”。 |
| **DR-205 Lower Start** | is grandparent of paths的“lower start”是所关联的“lower”的“subject”。 |
| **DR-206 Path End** | is grandparent of paths的“path end”是所关联的“lower”的“object”。 |
| **DR-207 Upper Holds** | is grandparent of paths的“upper holds”在所关联的“upper”是“Parent of Holds”时为真。 |
| **DR-208 Lower Holds** | is grandparent of paths的“lower holds”在所关联的“lower”是“Parent of Holds”时为真。 |
| **DR-209 Meets** | 当以下全部成立:middle为lower start且path start不为path end时,is grandparent of paths被视为满足“”。 |
| **DR-210 Chain is on** | is grandparent of paths的“chain is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-211 Holds** | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“lower holds”已设置时,is grandparent of paths被视为满足“”。 |
| **DR-212 Is Grandparent of is in** | is grandparent of paths的“is grandparent of is in”在所关联的“reasoning”是“Grandparent of is in”时为真。 |
| **DR-213 Is Grandparent of Holds** | 当以下全部成立:标志“holds”已设置且标志“grandparent of is in”已设置时,is grandparent of paths被视为“Grandparent of Holds”。 |
| **DR-214 Pair Key** | is grandparent of paths的“pair key”按 path start,接着是“|”,接着是path end 计算。 |
| **DR-215 Reverse Pair Key** | is grandparent of paths的“reverse pair key”按 path end,接着是“|”,接着是path start 计算。 |
| **DR-216 Path Start Label** | is grandparent of paths的“path start label”是所关联的“upper”的“subject label”。 |
| **DR-217 Middle Label** | is grandparent of paths的“middle label”是所关联的“upper”的“object label”。 |
| **DR-218 Path End Label** | is grandparent of paths的“path end label”是所关联的“lower”的“object label”。 |

## 5 到模式的可追溯性

_表达式列是规则在 文档 记法中的定义——
与规则手册存储的逻辑相同,只是为业务读者书写。_

| 模式元素 | 类别 | 表达式 |
|----------------|------|------------|
| **Individuals.Name** | 公式 | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | 公式 | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | 汇总 | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | 查找 | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | 公式 | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | 公式 | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | 汇总 | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | 公式 | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | 公式 | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | 查找 | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | 汇总 | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | 公式 | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | 汇总 | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | 公式 | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | 查找 | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | 公式 | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | 公式 | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | 汇总 | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | 公式 | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | 汇总 | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | 公式 | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | 公式 | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | 公式 | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | 公式 | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | 公式 | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | 公式 | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | 公式 | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | 公式 | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | 公式 | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | 公式 | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | 公式 | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | 公式 | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | 查找 | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | 查找 | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | 查找 | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | 公式 | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | 公式 | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | 查找 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | 查找 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | 公式 | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | 公式 | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | 公式 | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | 公式 | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | 公式 | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | 汇总 | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | 查找 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | 公式 | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | 公式 | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | 公式 | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | 公式 | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | 公式 | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | 公式 | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | 公式 | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | 查找 | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | 公式 | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | 查找 | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | 查找 | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | 公式 | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | 公式 | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | 公式 | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | 公式 | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | 查找 | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | 公式 | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | 公式 | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | 公式 | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | 公式 | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | 汇总 | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | 公式 | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | 公式 | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | 公式 | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | 公式 | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | 公式 | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | 查找 | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | 公式 | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | 公式 | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | 公式 | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | 公式 | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | 汇总 | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | 公式 | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | 公式 | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | 公式 | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | 公式 | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | 公式 | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | 查找 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | 公式 | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | 公式 | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | 公式 | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | 汇总 | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | 公式 | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | 公式 | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | 公式 | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | 公式 | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | 公式 | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | 查找 | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | 公式 | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | 公式 | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | 公式 | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | 公式 | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | 汇总 | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | 公式 | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | 公式 | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | 公式 | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | 公式 | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | 公式 | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | 查找 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | 公式 | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | 公式 | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | 公式 | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | 汇总 | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | 公式 | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | 汇总 | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | 查找 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | 公式 | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | 公式 | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | 公式 | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | 公式 | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | 公式 | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | 查找 | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | 公式 | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | 公式 | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | 公式 | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | 公式 | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | 汇总 | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | 公式 | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | 公式 | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | 公式 | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | 公式 | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | 公式 | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | 公式 | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | 查找 | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | 公式 | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | 公式 | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | 公式 | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | 公式 | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | 公式 | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | 公式 | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | 查找 | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | 公式 | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | 公式 | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | 公式 | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | 公式 | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | 公式 | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | 汇总 | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | 汇总 | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | 汇总 | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | 汇总 | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | 汇总 | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | 汇总 | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | 汇总 | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | 汇总 | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | 汇总 | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | 汇总 | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | 汇总 | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | 汇总 | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | 汇总 | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | 汇总 | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | 汇总 | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | 汇总 | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | 汇总 | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | 汇总 | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | 汇总 | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | 汇总 | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | 汇总 | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | 汇总 | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | 汇总 | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | 公式 | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | 公式 | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | 公式 | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | 公式 | `0` |
| **Reasoning.IsConsistent** | 公式 | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | 公式 | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | 查找 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | 查找 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | 查找 | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | 查找 | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | 查找 | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | 查找 | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | 公式 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | 查找 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | 公式 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | 查找 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | 公式 | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | 公式 | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | 公式 | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | 查找 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | 查找 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | 查找 | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®**——由 **Ronald G. Ross** 创立、遵循 **SBVR** 约定的声明式业务规则表示法——即将推出。在此之前，本页显示常规文档。 [www.RonRoss.info](https://www.RonRoss.info)
