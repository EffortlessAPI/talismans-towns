# 📘 Effortless Towns, with a rulebook underneath — ドキュメント

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> ルールブックから生成された宣言的ビジネスルールです。以下の各文はビジネス
> ドメインにおける真実を表し、手続きでも命令でもありません。ルールブックの
> 数式が唯一の真実の源であり、本書はその平易な読み下しです。

## 1 ビジネス語彙

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | 優先順位で決定: label が空である場合は individual ID; それ以外の場合は label。 | _The individual's label, or its id when it has none._ |
| Label | 定義済みの属性。 | _Its rdfs:label._ |
| Is Stated Bandstand | 空文字列とき真。 | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | 空文字列とき真。 | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | 空文字列とき真。 | _Stated to be a Person (rdf:type)._ |
| Is Stated School | 空文字列とき真。 | _Stated to be a School (rdf:type)._ |
| Is Stated Student | 空文字列とき真。 | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | 空文字列とき真。 | _Stated to be a Teacher (rdf:type)._ |
| See Also | 定義済みの属性。 | _A page about it (rdfs:seeAlso)._ |
| Has Address | 定義済みの属性。 | _hasAddress._ |
| Has Favorite Color | 定義済みの属性。 | _hasFavoriteColor._ |
| Has Grade Level | 定義済みの属性。 | _hasGradeLevel._ |
| Has Role | 定義済みの属性。 | _hasRole._ |
| Is Juggler | 空文字列とき真。 | _isJuggler._ |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | フラグ「stated bandstand」が設定されているとき真。 | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Individualの「attends links」のうち、「Holds」を満たすものの件数。 | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよびattends as object count が 0 より大きいとき真。 | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | 次のいずれかが成り立つ: フラグ「stated school」が設定されているまたはフラグ「school by domain」が設定されているとき真。 | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Individualの「attends links」のうち、「Holds」を満たすものの件数。 | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: attends as subject count が 0 より大きい、has grade level に値がある、またはhas role に値があるとき真。 | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | 次のいずれかが成り立つ: フラグ「stated student」が設定されているまたはフラグ「student by domain」が設定されているとき真。 | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | リンクされた「reasoning」から取得。 | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Individualの「attends links」のうち、「Holds」を満たすおよび「Subject is Student」であるものの件数。 | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | 次のすべてが成り立つ: フラグ「school」が設定されているおよびbig school count が big school min size 以上であるとき真。 | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Individualの「attends links」のうち、「Holds」を満たすおよび「Object is Big School」であるものの件数。 | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | big school student count が 0 より大きいとき真。 | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「school」が設定されているとき真。 | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | 次のいずれかが成り立つ: フラグ「stated building」が設定されているまたはフラグ「building by subclass」が設定されているとき真。 | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | Individualの「attends links」のうち、「Holds」を満たすものの件数。 | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | 次のすべてが成り立つ: フラグ「building」が設定されているおよびempty building count が 0 であるとき真。 | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | Individualの「is sibling of links」のうち、「Sibling of Holds」であるものの件数。 | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: is sibling of as subject count が 0 より大きい、has address に値がある、has favorite color に値がある、またはis juggler、続いて 空文字列 に値があるとき真。 | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「student」が設定されているとき真。 | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | 次のいずれかが成り立つ: フラグ「stated person」が設定されている、フラグ「person by domain」が設定されている、またはフラグ「person by subclass」が設定されているとき真。 | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | フラグ「stated teacher」が設定されているとき真。 | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | 次のすべてが成り立つ: フラグ「bandstand」が設定されているおよびフラグ「stated bandstand」が設定されていないとき真。 | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | 次のすべてが成り立つ: フラグ「building」が設定されているおよびフラグ「stated building」が設定されていないとき真。 | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | 次のすべてが成り立つ: フラグ「person」が設定されているおよびフラグ「stated person」が設定されていないとき真。 | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | 次のすべてが成り立つ: フラグ「school」が設定されているおよびフラグ「stated school」が設定されていないとき真。 | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | 次のすべてが成り立つ: フラグ「student」が設定されているおよびフラグ「stated student」が設定されていないとき真。 | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | 次のすべてが成り立つ: フラグ「teacher」が設定されているおよびフラグ「stated teacher」が設定されていないとき真。 | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | 次の条件のうち成り立つものの数: フラグ「bandstand concluded」が設定されている、フラグ「big school」が設定されている、フラグ「big school student」が設定されている、フラグ「building concluded」が設定されている、フラグ「empty building」が設定されている、フラグ「person concluded」が設定されている、フラグ「school concluded」が設定されている、フラグ「student concluded」が設定されている、およびフラグ「teacher concluded」が設定されている として計算。 | _How many conclusions are counted on this row._ |
| Stated Count | 次の条件のうち成り立つものの数: フラグ「stated bandstand」が設定されている、フラグ「stated building」が設定されている、フラグ「stated person」が設定されている、フラグ「stated school」が設定されている、フラグ「stated student」が設定されている、フラグ「stated teacher」が設定されている、has address に値がある、has favorite color に値がある、has grade level に値がある、has role に値がある、およびis juggler、続いて 空文字列 に値がある として計算。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is parent of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 空文字列とき真。 | — |
| Is Stated As Inverse | 空文字列とき真。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | リンクされた「reasoning」が「Child of is in」であるとき真。 | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | リンクされた「reasoning」が「Parent of is in」であるとき真。 | _Whether isParentOf is part of the ontology._ |
| Inverse is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、およびsubject が object でないまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されているおよびフラグ「child of is in」が設定されているとき真。 | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent of is in」が設定されているまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | リンクされた「reasoning」が「Ancestor of is in」であるとき真。 | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「ancestor of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されている、フラグ「ancestor of is in」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | subject、続いて 「|」、続いて object として計算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object、続いて 「|」、続いて subject として計算。 | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | 次のすべてが成り立つ: フラグ「child of holds reversed」が設定されているおよびフラグ「stated as inverse」が設定されていないとき真。 | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | 次のすべてが成り立つ: フラグ「parent of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Is parent of linksの「is spouse of links」のうち、「Spouse of Holds」であるものの件数。 | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | 次のすべてが成り立つ: フラグ「disjoint is on」が設定されている、フラグ「parent of holds」が設定されている、およびis parent of meets is spouse of count が 0 より大きいとき真。 | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | 次のすべてが成り立つ: フラグ「stated as inverse」が設定されているおよびフラグ「child of is in」が設定されているとき真。 | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent of is in」が設定されているとき真。 | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | 次の条件のうち成り立つものの数: フラグ「child of is concluded reversed」が設定されているおよびフラグ「parent of is concluded」が設定されている として計算。 | _How many conclusions are counted on this row._ |
| Contradiction Count | 優先順位で決定: フラグ「parent of clashes is spouse of」が設定されている場合は 1; それ以外の場合は 0。 | _How many contradictions this row shows._ |
| Stated Count | 次の条件のうち成り立つものの数: フラグ「child of is stated and in」が設定されているおよびフラグ「parent of is stated and in」が設定されている として計算。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | subject label、続いて 「 attends 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 空文字列とき真。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Attends is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether attends is part of the ontology._ |
| Attends Holds | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「attends is in」が設定されているとき真。 | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | リンクされた「subject」が「Student」であるとき真。 | _Whether the individual at Subject is a Student._ |
| Object is Big School | リンクされた「object」が「Big School」であるとき真。 | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | 次のすべてが成り立つ: フラグ「attends holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Attends is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「attends is in」が設定されているとき真。 | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「attends is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「attends is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is friend of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 空文字列とき真。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | リンクされた「reasoning」が「Friend of is in」であるとき真。 | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「friend of is in」が設定されているとき真。 | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「friend of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | subject、続いて 「|」、続いて object として計算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object、続いて 「|」、続いて subject として計算。 | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | Is friend of linksの「is friend of links」のうち、「Friend of Holds Reversed」であるものの件数。 | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | 次のいずれかが成り立つ: フラグ「friend of stated here」が設定されているまたはis friend of from is friend of links reversed count が 0 より大きいとき真。 | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | 次のすべてが成り立つ: フラグ「friend of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「friend of is in」が設定されているとき真。 | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「friend of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「friend of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is spouse of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 空文字列とき真。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | リンクされた「reasoning」が「Spouse of is in」であるとき真。 | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse of is in」が設定されているとき真。 | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「spouse of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | subject、続いて 「|」、続いて object として計算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object、続いて 「|」、続いて subject として計算。 | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | Is spouse of linksの「is spouse of links」のうち、「Spouse of Holds Reversed」であるものの件数。 | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | 次のいずれかが成り立つ: フラグ「spouse of stated here」が設定されているまたはis spouse of from is spouse of links reversed count が 0 より大きいとき真。 | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | 次のすべてが成り立つ: フラグ「spouse of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse of is in」が設定されているとき真。 | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「spouse of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「spouse of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is grandparent of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 空文字列とき真。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | リンクされた「reasoning」が「Grandparent of is in」であるとき真。 | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「grandparent of is in」が設定されているとき真。 | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | subject、続いて 「|」、続いて object として計算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object、続いて 「|」、続いて subject として計算。 | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | Is grandparent of linksの「is grandparent of paths」のうち、「Grandparent of Holds」であるものの件数。 | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | 次のいずれかが成り立つ: フラグ「grandparent of stated here」が設定されているまたはis grandparent of from is grandparent of paths count が 0 より大きいとき真。 | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | 次のすべてが成り立つ: フラグ「grandparent of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「grandparent of is in」が設定されているとき真。 | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「grandparent of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「grandparent of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is sibling of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 空文字列とき真。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | リンクされた「reasoning」が「Sibling of is in」であるとき真。 | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「sibling of is in」が設定されているとき真。 | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「sibling of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | subject、続いて 「|」、続いて object として計算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object、続いて 「|」、続いて subject として計算。 | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | Is sibling of linksの「is sibling of links」のうち、「Sibling of Holds Reversed」であるものの件数。 | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | 次のいずれかが成り立つ: フラグ「sibling of stated here」が設定されているまたはis sibling of from is sibling of links reversed count が 0 より大きいとき真。 | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | 次のすべてが成り立つ: フラグ「sibling of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「sibling of is in」が設定されているとき真。 | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「sibling of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「sibling of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is ancestor of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 空文字列とき真。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | リンクされた「reasoning」が「Ancestor of is in」であるとき真。 | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「ancestor of is in」が設定されているとき真。 | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | subject、続いて 「|」、続いて object として計算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object、続いて 「|」、続いて subject として計算。 | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | Is ancestor of linksの「is parent of links」のうち、「Ancestor of Holds」であるものの件数。 | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | 次のいずれかが成り立つ: フラグ「ancestor of stated here」が設定されているまたはis ancestor of from is parent of links count が 0 より大きいとき真。 | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | 定義済みの属性。 | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Is ancestor of linksに関連する「vw is ancestor of links closure where holds directly」の件数。 | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | 次のいずれかが成り立つ: フラグ「holds directly」が設定されているまたは次のすべてが成り立つ: フラグ「transitive is on」が設定されているおよびis ancestor of reach count が 0 より大きいとき真。 | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | 次のすべてが成り立つ: フラグ「ancestor of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「ancestor of is in」が設定されているとき真。 | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「ancestor of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「ancestor of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is classmate of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 空文字列とき真。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | リンクされた「reasoning」が「Classmate of is in」であるとき真。 | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「classmate of is in」が設定されているとき真。 | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「classmate of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | subject、続いて 「|」、続いて object として計算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | object、続いて 「|」、続いて subject として計算。 | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | Is classmate of linksの「is classmate of links」のうち、「Classmate of Holds Reversed」であるものの件数。 | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | 次のいずれかが成り立つ: フラグ「classmate of stated here」が設定されているまたはis classmate of from is classmate of links reversed count が 0 より大きいとき真。 | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | 次のすべてが成り立つ: フラグ「classmate of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「classmate of is in」が設定されているとき真。 | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「classmate of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「classmate of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | subject label、続いて 「 plays at 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 空文字列とき真。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether playsAt is part of the ontology._ |
| Plays At Holds | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「plays at is in」が設定されているとき真。 | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | 次のすべてが成り立つ: フラグ「plays at holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Plays At is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「plays at is in」が設定されているとき真。 | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「plays at is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「plays at is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | subject label、続いて 「 teaches 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 空文字列とき真。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether teaches is part of the ontology._ |
| Teaches Holds | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches is in」が設定されているとき真。 | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | 次のすべてが成り立つ: フラグ「teaches holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Teaches is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches is in」が設定されているとき真。 | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「teaches is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「teaches is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Table** | ERB table 「table name」で識別されます. | — |
| Table Name | 定義済みの属性。 | — |
| Ontology Role | 定義済みの属性。 | — |
| Ontology Label | 定義済みの属性。 | — |
| Rdfs Label | 定義済みの属性。 | — |
| Subject Field | 定義済みの属性。 | — |
| Object Field | 定義済みの属性。 | — |
| Value Field | 定義済みの属性。 | — |
| Stated Field | 定義済みの属性。 | — |
| Inverse Label | 定義済みの属性。 | — |
| Inverse Rdfs Label | 定義済みの属性。 | — |
| Inverse Stated Field | 定義済みの属性。 | — |
| Is Symmetric | 空文字列とき真。 | — |
| Is Transitive | 空文字列とき真。 | — |
| Is Functional | 空文字列とき真。 | — |
| Is Irreflexive | 空文字列とき真。 | — |
| Is Asymmetric | 空文字列とき真。 | — |
| Sub Property of | 定義済みの属性。 | — |
| Disjoint With | 定義済みの属性。 | — |
| Chain of | 定義済みの属性。 | — |
| Domain Class | 定義済みの属性。 | — |
| Range Class | 定義済みの属性。 | — |

<details open>
<summary>サンプルデータ</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Field** | ERB field 「ERB table」で識別されます. | — |
| ERB Table | 定義済みの属性。 | — |
| Field Name | 定義済みの属性。 | — |
| Ontology Role | 定義済みの属性。 | — |
| Ontology Label | 定義済みの属性。 | — |
| Type of | 定義済みの属性。 | — |
| Rdfs Label | 定義済みの属性。 | — |
| Disjoint Classes | 定義済みの属性。 | — |
| Rows are Distinct | 空文字列とき真。 | — |
| Is Functional | 空文字列とき真。 | — |
| Is Symmetric | 空文字列とき真。 | — |
| Is Transitive | 空文字列とき真。 | — |
| Is Irreflexive | 空文字列とき真。 | — |
| Is Asymmetric | 空文字列とき真。 | — |
| Sub Property of | 定義済みの属性。 | — |
| Disjoint With | 定義済みの属性。 | — |
| Domain Class | 定義済みの属性。 | — |
| Range Class | 定義済みの属性。 | — |
| Intersection of | 定義済みの属性。 | — |
| On Property | 定義済みの属性。 | — |
| On Inverse | 空文字列とき真。 | — |
| Has Value | 定義済みの属性。 | — |
| Some Values From | 定義済みの属性。 | — |
| Min Count | 定義済みの属性。 | — |
| On Class | 定義済みの属性。 | — |

<details open>
<summary>サンプルデータ</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | 定義済みの属性。 | — |
| Predicate | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Object is Literal | 空文字列とき真。 | — |
| Datatype | 定義済みの属性。 | — |
| Turtle | 定義済みの属性。 | — |

<details open>
<summary>サンプルデータ</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary 「label」で識別されます. | — |
| Label | 定義済みの属性。 | — |
| Namespace | 定義済みの属性。 | — |

<details open>
<summary>サンプルデータ</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link 「thing」で識別されます. | — |
| Thing | 定義済みの属性。 | — |
| Property | 定義済みの属性。 | — |
| Relation | 定義済みの属性。 | — |
| Vocabulary | 定義済みの属性。 | — |
| Local Name | 定義済みの属性。 | — |
| Outside Label | 定義済みの属性。 | — |

<details open>
<summary>サンプルデータ</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | 空文字列とき真。 | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | 空文字列とき真。 | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | 空文字列とき真。 | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | 空文字列とき真。 | _Property chain: a property follows from one link then another._ |
| Transitive is on | 空文字列とき真。 | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | 空文字列とき真。 | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | 空文字列とき真。 | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | 空文字列とき真。 | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | 空文字列とき真。 | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | 空文字列とき真。 | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | 空文字列とき真。 | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | 空文字列とき真。 | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | 空文字列とき真。 | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | 空文字列とき真。 | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | 空文字列とき真。 | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | 空文字列とき真。 | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | 空文字列とき真。 | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | 空文字列とき真。 | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | 空文字列とき真。 | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | 定義済みの属性。 | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Reasoningに関連する「attends links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Reasoningに関連する「attends links」全体での「stated count」の合計。 | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | Reasoningに関連する「individuals」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | Reasoningに関連する「individuals」全体での「stated count」の合計。 | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Reasoningに関連する「is ancestor of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Reasoningに関連する「is ancestor of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Reasoningに関連する「is classmate of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Reasoningに関連する「is classmate of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Reasoningに関連する「is friend of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Reasoningに関連する「is friend of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Reasoningに関連する「is grandparent of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Reasoningに関連する「is grandparent of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Reasoningに関連する「is parent of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Reasoningに関連する「is parent of links」全体での「contradiction count」の合計。 | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Reasoningに関連する「is parent of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Reasoningに関連する「is sibling of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Reasoningに関連する「is sibling of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Reasoningに関連する「is spouse of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Reasoningに関連する「is spouse of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | Reasoningに関連する「plays at links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Reasoningに関連する「plays at links」全体での「stated count」の合計。 | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | Reasoningに関連する「teaches links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Reasoningに関連する「teaches links」全体での「stated count」の合計。 | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | attends links stated count たす individuals stated count たす is ancestor of links stated count たす is classmate of links stated count たす is friend of links stated count たす is grandparent of links stated count たす is parent of links stated count たす is sibling of links stated count たす is spouse of links stated count たす plays at links stated count たす teaches links stated count として計算。 | _How many facts are stated._ |
| Count of Conclusions | attends links conclusion count たす individuals conclusion count たす is ancestor of links conclusion count たす is classmate of links conclusion count たす is friend of links conclusion count たす is grandparent of links conclusion count たす is parent of links conclusion count たす is sibling of links conclusion count たす is spouse of links conclusion count たす plays at links conclusion count たす teaches links conclusion count として計算。 | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | is parent of links contradiction count と同じ。 | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | 0 として計算。 | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | 次のすべてが成り立つ: count of contradictions が 0 であるおよびcount of violations が 0 であるとき真。 | _TRUE when nothing that must not hold does._ |

<details open>
<summary>サンプルデータ</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | path start label、続いて 「 is grandparent of 」、続いて path end label、続いて 「 through 」、続いて middle label として計算。 | _The row in words._ |
| Upper | 定義済みの属性。 | _The row that makes isParentOf true._ |
| Lower | 定義済みの属性。 | _The row that makes isParentOf true._ |
| Path Start | リンクされた「upper」の「subject」。 | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | リンクされた「upper」の「object」。 | _Where the isParentOf fact ends._ |
| Lower Start | リンクされた「lower」の「subject」。 | _Where the isParentOf fact begins._ |
| Path End | リンクされた「lower」の「object」。 | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | リンクされた「upper」が「Parent of Holds」であるとき真。 | _Whether the isParentOf fact holds._ |
| Lower Holds | リンクされた「lower」が「Parent of Holds」であるとき真。 | _Whether the isParentOf fact holds._ |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でないとき真。 | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されているとき真。 | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | リンクされた「reasoning」が「Grandparent of is in」であるとき真。 | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「grandparent of is in」が設定されているとき真。 | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | path start、続いて 「|」、続いて path end として計算。 | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | path end、続いて 「|」、続いて path start として計算。 | _The row's two ends the other way round._ |
| Path Start Label | リンクされた「upper」の「subject label」。 | _The name of the individual the path begins at._ |
| Middle Label | リンクされた「upper」の「object label」。 | _The name of the individual the path passes through._ |
| Path End Label | リンクされた「lower」の「object label」。 | _The name of the individual the path ends at._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | 定義済みの属性。 | _link (a property's fact) or class (a membership)._ |
| Term | 定義済みの属性。 | _The property or the class._ |
| Words | 定義済みの属性。 | _The term in words: its label where the ontology gives one._ |
| Table Name | 定義済みの属性。 | _The table whose rows are its facts: one row for each._ |
| Subject Field | 定義済みの属性。 | _The field holding who the fact is said of._ |
| Object Field | 定義済みの属性。 | _The field holding what it links to; none for a class._ |
| Holds Field | 定義済みの属性。 | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | 定義済みの属性。 | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | 定義済みの属性。 | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | 定義済みの属性。 | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>サンプルデータ</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | 定義済みの属性。 | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | 定義済みの属性。 | _The property, the two properties or the two classes the check is about._ |
| Table Name | 定義済みの属性。 | _The table whose rows can fail it._ |
| Subject Field | 定義済みの属性。 | _The field holding the first individual._ |
| Object Field | 定義済みの属性。 | _The field holding the second; none for classes._ |
| Flag Field | 定義済みの属性。 | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>サンプルデータ</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | 定義済みの属性。 | _What it says._ |
| Why | 定義済みの属性。 | _Why no formula reads it._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | 定義済みの属性。 | _The class in words._ |
| Intersection of | 定義済みの属性。 | _The classes a member is of, all of them (comma-separated)._ |
| On Property | 定義済みの属性。 | _The property the definition asks about._ |
| On Inverse | 空文字列とき真。 | _TRUE when the property is read backwards._ |
| Has Value | 定義済みの属性。 | _The value, or the individual, the property must have._ |
| Some Values From | 定義済みの属性。 | _The class at least one of the property's values must be of._ |
| Min Count | 定義済みの属性。 | _The least number of the property's values._ |
| Min Count From | 定義済みの属性。 | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | 定義済みの属性。 | _The class the counted values must be of._ |
| Max Count | 定義済みの属性。 | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | 空文字列とき真。 | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 ファクトタイプ

- **is parent of links**は**individual**を 1 件参照できます
- **attends link**は**individual**を 1 件参照できます
- **is friend of links**は**individual**を 1 件参照できます
- **is spouse of links**は**individual**を 1 件参照できます
- **is grandparent of links**は**individual**を 1 件参照できます
- **is sibling of links**は**individual**を 1 件参照できます
- **is ancestor of links**は**individual**を 1 件参照できます
- **is classmate of links**は**individual**を 1 件参照できます
- **plays at link**は**individual**を 1 件参照できます
- **teaches link**は**individual**を 1 件参照できます
- **is grandparent of paths**は**is parent of links**を 1 件参照できます

## 2b 到達可能性ルール

_到達可能性ルールは推移閉包です。同じ関係の任意の連鎖を通じて成り立つ関係を
指します。直接主張された辺だけが真実の源であり、推論された辺はその必然的帰結です。_

- **Is Ancestor of Closure** — あるis ancestor of linksは関係 **is ancestor of** によって別のis ancestor of linksから到達可能です
  2 番目のものが 1 番目から 1 本以上の **is ancestor of** の辺をたどって到達できるとき
  (その subject から object へ)、直接主張されたか推移的に到達したかを問いません。
  - 辺は is ancestor of links に直接存在するとき**主張済み**であり、直接の辺がなくても
    主張済みの辺の連鎖から導かれるとき**推論済み**です。
  - 到達可能な組の**ホップ距離**は、そのような最短連鎖の長さです
    (直接主張された辺は 1)。
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 運用ルール

_運用ルールはまだありません。必須フィールドと外部キーは自動的に構造的な
「なければならない」ルールを与えます。意味的義務(必須/禁止/推奨)を宣言するには、
計算済みブールフィールドを指す行を持つ **Constraints** テーブルを追加してください。
詳細はツールの README を参照してください。_

## 4 定義ルール

_すべての文はビジネスドメインの真実を表し、手続きでも命令でもありません。
一方向の必要条件を同値と取り違えないよう、「〜の場合に限り」を用います。
**⚠︎ 機械的** マークは、決定的な文言が忠実ながらぎこちないルールを示します —
任意の書き直しの合図であり、欠陥ではありません。_

| ID | 宣言的ルール |
|----|------------------|
| **DR-1 Name** | Individualの「name」は、次の優先順位で決まります:<br>1. label が空である場合は individual ID;<br>2. それ以外の場合は label。 |
| **DR-2 Is Bandstand** | individualがは「Stated Bandstand」と見なされます場合に限り、individualは「Bandstand」と見なされます。 |
| **DR-3 Attends As Object Count** | individualの「attends as object count」は individualの「attends links」のうち、「Holds」を満たすものの件数 です。 |
| **DR-4 Domain Range is on** | individualの「domain range is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-5 Is School by Domain** | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよびattends as object count が 0 より大きい場合、individualは「School by Domain」と見なされます。 |
| **DR-6 Is School** | 次のいずれかが成り立つ: フラグ「stated school」が設定されているまたはフラグ「school by domain」が設定されている場合、individualは「School」と見なされます。 |
| **DR-7 Attends As Subject Count** | individualの「attends as subject count」は individualの「attends links」のうち、「Holds」を満たすものの件数 です。 |
| **DR-8 Is Student by Domain** | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: attends as subject count が 0 より大きい、has grade level に値がある、またはhas role に値がある場合、individualは「Student by Domain」と見なされます。 |
| **DR-9 Is Student** | 次のいずれかが成り立つ: フラグ「stated student」が設定されているまたはフラグ「student by domain」が設定されている場合、individualは「Student」と見なされます。 |
| **DR-10 Big School Min Size** | individualの「big school min size」— リンクされた「reasoning」から取得されます。 |
| **DR-11 Big School Count** | individualの「big school count」は individualの「attends links」のうち、「Holds」を満たすおよび「Subject is Student」であるものの件数 です。 |
| **DR-12 Is Big School** | 次のすべてが成り立つ: フラグ「school」が設定されているおよびbig school count が big school min size 以上である場合、individualは「Big School」と見なされます。 |
| **DR-13 Big School Student Count** | individualの「big school student count」は individualの「attends links」のうち、「Holds」を満たすおよび「Object is Big School」であるものの件数 です。 |
| **DR-14 Is Big School Student** | big school student count が 0 より大きい場合、individualは「Big School Student」と見なされます。 |
| **DR-15 Subclass is on** | individualの「subclass is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-16 Is Building by Subclass** | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「school」が設定されている場合、individualは「Building by Subclass」と見なされます。 |
| **DR-17 Is Building** | 次のいずれかが成り立つ: フラグ「stated building」が設定されているまたはフラグ「building by subclass」が設定されている場合、individualは「Building」と見なされます。 |
| **DR-18 Empty Building Count** | individualの「empty building count」は individualの「attends links」のうち、「Holds」を満たすものの件数 です。 |
| **DR-19 Is Empty Building** | 次のすべてが成り立つ: フラグ「building」が設定されているおよびempty building count が 0 である場合、individualは「Empty Building」と見なされます。 |
| **DR-20 Is Sibling of As Subject Count** | individualの「is sibling of as subject count」は individualの「is sibling of links」のうち、「Sibling of Holds」であるものの件数 です。 |
| **DR-21 Is Person by Domain** | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: is sibling of as subject count が 0 より大きい、has address に値がある、has favorite color に値がある、またはis juggler、続いて 空文字列 に値がある場合、individualは「Person by Domain」と見なされます。 |
| **DR-22 Is Person by Subclass** | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「student」が設定されている場合、individualは「Person by Subclass」と見なされます。 |
| **DR-23 Is Person** | 次のいずれかが成り立つ: フラグ「stated person」が設定されている、フラグ「person by domain」が設定されている、またはフラグ「person by subclass」が設定されている場合、individualは「Person」と見なされます。 |
| **DR-24 Is Teacher** | individualがは「Stated Teacher」と見なされます場合に限り、individualは「Teacher」と見なされます。 |
| **DR-25 Is Bandstand Concluded** | 次のすべてが成り立つ: フラグ「bandstand」が設定されているおよびフラグ「stated bandstand」が設定されていない場合、individualは「Bandstand Concluded」と見なされます。 |
| **DR-26 Is Building Concluded** | 次のすべてが成り立つ: フラグ「building」が設定されているおよびフラグ「stated building」が設定されていない場合、individualは「Building Concluded」と見なされます。 |
| **DR-27 Is Person Concluded** | 次のすべてが成り立つ: フラグ「person」が設定されているおよびフラグ「stated person」が設定されていない場合、individualは「Person Concluded」と見なされます。 |
| **DR-28 Is School Concluded** | 次のすべてが成り立つ: フラグ「school」が設定されているおよびフラグ「stated school」が設定されていない場合、individualは「School Concluded」と見なされます。 |
| **DR-29 Is Student Concluded** | 次のすべてが成り立つ: フラグ「student」が設定されているおよびフラグ「stated student」が設定されていない場合、individualは「Student Concluded」と見なされます。 |
| **DR-30 Is Teacher Concluded** | 次のすべてが成り立つ: フラグ「teacher」が設定されているおよびフラグ「stated teacher」が設定されていない場合、individualは「Teacher Concluded」と見なされます。 |
| **DR-31 Conclusion Count** | individualの「conclusion count」は 次の条件のうち成り立つものの数: フラグ「bandstand concluded」が設定されている、フラグ「big school」が設定されている、フラグ「big school student」が設定されている、フラグ「building concluded」が設定されている、フラグ「empty building」が設定されている、フラグ「person concluded」が設定されている、フラグ「school concluded」が設定されている、フラグ「student concluded」が設定されている、およびフラグ「teacher concluded」が設定されている として計算されます。 |
| **DR-32 Stated Count** | individualの「stated count」は 次の条件のうち成り立つものの数: フラグ「stated bandstand」が設定されている、フラグ「stated building」が設定されている、フラグ「stated person」が設定されている、フラグ「stated school」が設定されている、フラグ「stated student」が設定されている、フラグ「stated teacher」が設定されている、has address に値がある、has favorite color に値がある、has grade level に値がある、has role に値がある、およびis juggler、続いて 空文字列 に値がある として計算されます。 |
| **DR-33 Name** | is parent of linksの「name」は subject label、続いて 「 is parent of 」、続いて object label として計算されます。 |
| **DR-34 Is Child of is in** | is parent of linksの「is child of is in」は、リンクされた「reasoning」が「Child of is in」であるとき真になります。 |
| **DR-35 Is Parent of is in** | is parent of linksの「is parent of is in」は、リンクされた「reasoning」が「Parent of is in」であるとき真になります。 |
| **DR-36 Inverse is on** | is parent of linksの「inverse is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-37 Is Child of Holds Reversed** | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、およびsubject が object でないまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されているおよびフラグ「child of is in」が設定されている場合、is parent of linksは「Child of Holds Reversed」と見なされます。 |
| **DR-38 Is Parent of Holds** | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent of is in」が設定されているまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、およびsubject が object でない場合、is parent of linksは「Parent of Holds」と見なされます。 |
| **DR-39 Is Ancestor of is in** | is parent of linksの「is ancestor of is in」は、リンクされた「reasoning」が「Ancestor of is in」であるとき真になります。 |
| **DR-40 Subproperty is on** | is parent of linksの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-41 Is Ancestor of Holds** | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「ancestor of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されている、フラグ「ancestor of is in」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、is parent of linksは「Ancestor of Holds」と見なされます。 |
| **DR-42 Pair Key** | is parent of linksの「pair key」は subject、続いて 「|」、続いて object として計算されます。 |
| **DR-43 Reverse Pair Key** | is parent of linksの「reverse pair key」は object、続いて 「|」、続いて subject として計算されます。 |
| **DR-44 Is Child of is Concluded Reversed** | 次のすべてが成り立つ: フラグ「child of holds reversed」が設定されているおよびフラグ「stated as inverse」が設定されていない場合、is parent of linksは「Child of is Concluded Reversed」と見なされます。 |
| **DR-45 Is Parent of is Concluded** | 次のすべてが成り立つ: フラグ「parent of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is parent of linksは「Parent of is Concluded」と見なされます。 |
| **DR-46 Is Parent of Meets is Spouse of Count** | is parent of linksの「is parent of meets is spouse of count」は is parent of linksの「is spouse of links」のうち、「Spouse of Holds」であるものの件数 です。 |
| **DR-47 Disjoint is on** | is parent of linksの「disjoint is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-48 Is Parent of Clashes is Spouse of** | 次のすべてが成り立つ: フラグ「disjoint is on」が設定されている、フラグ「parent of holds」が設定されている、およびis parent of meets is spouse of count が 0 より大きい場合、is parent of linksは「Parent of Clashes is Spouse of」と見なされます。 |
| **DR-49 Subject Label** | is parent of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-50 Object Label** | is parent of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-51 Is Child of is Stated and in** | 次のすべてが成り立つ: フラグ「stated as inverse」が設定されているおよびフラグ「child of is in」が設定されている場合、is parent of linksは「Child of is Stated and in」と見なされます。 |
| **DR-52 Is Parent of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent of is in」が設定されている場合、is parent of linksは「Parent of is Stated and in」と見なされます。 |
| **DR-53 Conclusion Count** | is parent of linksの「conclusion count」は 次の条件のうち成り立つものの数: フラグ「child of is concluded reversed」が設定されているおよびフラグ「parent of is concluded」が設定されている として計算されます。 |
| **DR-54 Contradiction Count** | Is parent of linksの「contradiction count」は、次の優先順位で決まります:<br>1. フラグ「parent of clashes is spouse of」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-55 Stated Count** | is parent of linksの「stated count」は 次の条件のうち成り立つものの数: フラグ「child of is stated and in」が設定されているおよびフラグ「parent of is stated and in」が設定されている として計算されます。 |
| **DR-56 Name** | attends linkの「name」は subject label、続いて 「 attends 」、続いて object label として計算されます。 |
| **DR-57 Attends is in** | attends linkの「attends is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-58 Attends Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「attends is in」が設定されている場合、attends linkは「Holds」を満たすと見なされます。 |
| **DR-59 Subject is Student** | attends linkの「subject is student」は、リンクされた「subject」が「Student」であるとき真になります。 |
| **DR-60 Object is Big School** | attends linkの「object is big school」は、リンクされた「object」が「Big School」であるとき真になります。 |
| **DR-61 Attends is Concluded** | 次のすべてが成り立つ: フラグ「attends holds」が設定されているおよびフラグ「stated」が設定されていない場合、attends linkは「Is Concluded」を満たすと見なされます。 |
| **DR-62 Subject Label** | attends linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-63 Object Label** | attends linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-64 Attends is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「attends is in」が設定されている場合、attends linkは「Is Stated and in」を満たすと見なされます。 |
| **DR-65 Conclusion Count** | Attends linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「attends is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-66 Stated Count** | Attends linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「attends is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-67 Name** | is friend of linksの「name」は subject label、続いて 「 is friend of 」、続いて object label として計算されます。 |
| **DR-68 Is Friend of is in** | is friend of linksの「is friend of is in」は、リンクされた「reasoning」が「Friend of is in」であるとき真になります。 |
| **DR-69 Is Friend of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「friend of is in」が設定されている場合、is friend of linksは「Friend of Stated Here」と見なされます。 |
| **DR-70 Symmetric is on** | is friend of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-71 Is Friend of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「friend of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is friend of linksは「Friend of Holds Reversed」と見なされます。 |
| **DR-72 Pair Key** | is friend of linksの「pair key」は subject、続いて 「|」、続いて object として計算されます。 |
| **DR-73 Reverse Pair Key** | is friend of linksの「reverse pair key」は object、続いて 「|」、続いて subject として計算されます。 |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | is friend of linksの「is friend of from is friend of links reversed count」は is friend of linksの「is friend of links」のうち、「Friend of Holds Reversed」であるものの件数 です。 |
| **DR-75 Is Friend of Holds** | 次のいずれかが成り立つ: フラグ「friend of stated here」が設定されているまたはis friend of from is friend of links reversed count が 0 より大きい場合、is friend of linksは「Friend of Holds」と見なされます。 |
| **DR-76 Is Friend of is Concluded** | 次のすべてが成り立つ: フラグ「friend of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is friend of linksは「Friend of is Concluded」と見なされます。 |
| **DR-77 Subject Label** | is friend of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-78 Object Label** | is friend of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-79 Is Friend of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「friend of is in」が設定されている場合、is friend of linksは「Friend of is Stated and in」と見なされます。 |
| **DR-80 Conclusion Count** | Is friend of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「friend of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-81 Stated Count** | Is friend of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「friend of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-82 Name** | is spouse of linksの「name」は subject label、続いて 「 is spouse of 」、続いて object label として計算されます。 |
| **DR-83 Is Spouse of is in** | is spouse of linksの「is spouse of is in」は、リンクされた「reasoning」が「Spouse of is in」であるとき真になります。 |
| **DR-84 Is Spouse of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse of is in」が設定されている場合、is spouse of linksは「Spouse of Stated Here」と見なされます。 |
| **DR-85 Symmetric is on** | is spouse of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-86 Is Spouse of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「spouse of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is spouse of linksは「Spouse of Holds Reversed」と見なされます。 |
| **DR-87 Pair Key** | is spouse of linksの「pair key」は subject、続いて 「|」、続いて object として計算されます。 |
| **DR-88 Reverse Pair Key** | is spouse of linksの「reverse pair key」は object、続いて 「|」、続いて subject として計算されます。 |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | is spouse of linksの「is spouse of from is spouse of links reversed count」は is spouse of linksの「is spouse of links」のうち、「Spouse of Holds Reversed」であるものの件数 です。 |
| **DR-90 Is Spouse of Holds** | 次のいずれかが成り立つ: フラグ「spouse of stated here」が設定されているまたはis spouse of from is spouse of links reversed count が 0 より大きい場合、is spouse of linksは「Spouse of Holds」と見なされます。 |
| **DR-91 Is Spouse of is Concluded** | 次のすべてが成り立つ: フラグ「spouse of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is spouse of linksは「Spouse of is Concluded」と見なされます。 |
| **DR-92 Subject Label** | is spouse of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-93 Object Label** | is spouse of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-94 Is Spouse of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse of is in」が設定されている場合、is spouse of linksは「Spouse of is Stated and in」と見なされます。 |
| **DR-95 Conclusion Count** | Is spouse of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「spouse of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-96 Stated Count** | Is spouse of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「spouse of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-97 Name** | is grandparent of linksの「name」は subject label、続いて 「 is grandparent of 」、続いて object label として計算されます。 |
| **DR-98 Is Grandparent of is in** | is grandparent of linksの「is grandparent of is in」は、リンクされた「reasoning」が「Grandparent of is in」であるとき真になります。 |
| **DR-99 Is Grandparent of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「grandparent of is in」が設定されている場合、is grandparent of linksは「Grandparent of Stated Here」と見なされます。 |
| **DR-100 Pair Key** | is grandparent of linksの「pair key」は subject、続いて 「|」、続いて object として計算されます。 |
| **DR-101 Reverse Pair Key** | is grandparent of linksの「reverse pair key」は object、続いて 「|」、続いて subject として計算されます。 |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | is grandparent of linksの「is grandparent of from is grandparent of paths count」は is grandparent of linksの「is grandparent of paths」のうち、「Grandparent of Holds」であるものの件数 です。 |
| **DR-103 Is Grandparent of Holds** | 次のいずれかが成り立つ: フラグ「grandparent of stated here」が設定されているまたはis grandparent of from is grandparent of paths count が 0 より大きい場合、is grandparent of linksは「Grandparent of Holds」と見なされます。 |
| **DR-104 Is Grandparent of is Concluded** | 次のすべてが成り立つ: フラグ「grandparent of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is grandparent of linksは「Grandparent of is Concluded」と見なされます。 |
| **DR-105 Subject Label** | is grandparent of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-106 Object Label** | is grandparent of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-107 Is Grandparent of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「grandparent of is in」が設定されている場合、is grandparent of linksは「Grandparent of is Stated and in」と見なされます。 |
| **DR-108 Conclusion Count** | Is grandparent of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「grandparent of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-109 Stated Count** | Is grandparent of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「grandparent of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-110 Name** | is sibling of linksの「name」は subject label、続いて 「 is sibling of 」、続いて object label として計算されます。 |
| **DR-111 Is Sibling of is in** | is sibling of linksの「is sibling of is in」は、リンクされた「reasoning」が「Sibling of is in」であるとき真になります。 |
| **DR-112 Is Sibling of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「sibling of is in」が設定されている場合、is sibling of linksは「Sibling of Stated Here」と見なされます。 |
| **DR-113 Symmetric is on** | is sibling of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-114 Is Sibling of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「sibling of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is sibling of linksは「Sibling of Holds Reversed」と見なされます。 |
| **DR-115 Pair Key** | is sibling of linksの「pair key」は subject、続いて 「|」、続いて object として計算されます。 |
| **DR-116 Reverse Pair Key** | is sibling of linksの「reverse pair key」は object、続いて 「|」、続いて subject として計算されます。 |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | is sibling of linksの「is sibling of from is sibling of links reversed count」は is sibling of linksの「is sibling of links」のうち、「Sibling of Holds Reversed」であるものの件数 です。 |
| **DR-118 Is Sibling of Holds** | 次のいずれかが成り立つ: フラグ「sibling of stated here」が設定されているまたはis sibling of from is sibling of links reversed count が 0 より大きい場合、is sibling of linksは「Sibling of Holds」と見なされます。 |
| **DR-119 Is Sibling of is Concluded** | 次のすべてが成り立つ: フラグ「sibling of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is sibling of linksは「Sibling of is Concluded」と見なされます。 |
| **DR-120 Subject Label** | is sibling of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-121 Object Label** | is sibling of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-122 Is Sibling of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「sibling of is in」が設定されている場合、is sibling of linksは「Sibling of is Stated and in」と見なされます。 |
| **DR-123 Conclusion Count** | Is sibling of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「sibling of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-124 Stated Count** | Is sibling of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「sibling of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-125 Name** | is ancestor of linksの「name」は subject label、続いて 「 is ancestor of 」、続いて object label として計算されます。 |
| **DR-126 Is Ancestor of is in** | is ancestor of linksの「is ancestor of is in」は、リンクされた「reasoning」が「Ancestor of is in」であるとき真になります。 |
| **DR-127 Is Ancestor of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「ancestor of is in」が設定されている場合、is ancestor of linksは「Ancestor of Stated Here」と見なされます。 |
| **DR-128 Pair Key** | is ancestor of linksの「pair key」は subject、続いて 「|」、続いて object として計算されます。 |
| **DR-129 Reverse Pair Key** | is ancestor of linksの「reverse pair key」は object、続いて 「|」、続いて subject として計算されます。 |
| **DR-130 Is Ancestor of From is Parent of Links Count** | is ancestor of linksの「is ancestor of from is parent of links count」は is ancestor of linksの「is parent of links」のうち、「Ancestor of Holds」であるものの件数 です。 |
| **DR-131 Holds Directly** | 次のいずれかが成り立つ: フラグ「ancestor of stated here」が設定されているまたはis ancestor of from is parent of links count が 0 より大きい場合、is ancestor of linksは「Directly」を満たすと見なされます。 |
| **DR-132 Is Ancestor of Reach Count** | is ancestor of linksの「is ancestor of reach count」は is ancestor of linksに関連する「vw is ancestor of links closure where holds directly」の件数 です。 |
| **DR-133 Transitive is on** | is ancestor of linksの「transitive is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-134 Is Ancestor of Holds** | 次のいずれかが成り立つ: フラグ「holds directly」が設定されているまたは次のすべてが成り立つ: フラグ「transitive is on」が設定されているおよびis ancestor of reach count が 0 より大きい場合、is ancestor of linksは「Ancestor of Holds」と見なされます。 |
| **DR-135 Is Ancestor of is Concluded** | 次のすべてが成り立つ: フラグ「ancestor of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is ancestor of linksは「Ancestor of is Concluded」と見なされます。 |
| **DR-136 Subject Label** | is ancestor of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-137 Object Label** | is ancestor of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-138 Is Ancestor of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「ancestor of is in」が設定されている場合、is ancestor of linksは「Ancestor of is Stated and in」と見なされます。 |
| **DR-139 Conclusion Count** | Is ancestor of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「ancestor of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-140 Stated Count** | Is ancestor of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「ancestor of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-141 Name** | is classmate of linksの「name」は subject label、続いて 「 is classmate of 」、続いて object label として計算されます。 |
| **DR-142 Is Classmate of is in** | is classmate of linksの「is classmate of is in」は、リンクされた「reasoning」が「Classmate of is in」であるとき真になります。 |
| **DR-143 Is Classmate of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「classmate of is in」が設定されている場合、is classmate of linksは「Classmate of Stated Here」と見なされます。 |
| **DR-144 Symmetric is on** | is classmate of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-145 Is Classmate of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「classmate of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is classmate of linksは「Classmate of Holds Reversed」と見なされます。 |
| **DR-146 Pair Key** | is classmate of linksの「pair key」は subject、続いて 「|」、続いて object として計算されます。 |
| **DR-147 Reverse Pair Key** | is classmate of linksの「reverse pair key」は object、続いて 「|」、続いて subject として計算されます。 |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | is classmate of linksの「is classmate of from is classmate of links reversed count」は is classmate of linksの「is classmate of links」のうち、「Classmate of Holds Reversed」であるものの件数 です。 |
| **DR-149 Is Classmate of Holds** | 次のいずれかが成り立つ: フラグ「classmate of stated here」が設定されているまたはis classmate of from is classmate of links reversed count が 0 より大きい場合、is classmate of linksは「Classmate of Holds」と見なされます。 |
| **DR-150 Is Classmate of is Concluded** | 次のすべてが成り立つ: フラグ「classmate of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is classmate of linksは「Classmate of is Concluded」と見なされます。 |
| **DR-151 Subject Label** | is classmate of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-152 Object Label** | is classmate of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-153 Is Classmate of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「classmate of is in」が設定されている場合、is classmate of linksは「Classmate of is Stated and in」と見なされます。 |
| **DR-154 Conclusion Count** | Is classmate of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「classmate of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-155 Stated Count** | Is classmate of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「classmate of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-156 Name** | plays at linkの「name」は subject label、続いて 「 plays at 」、続いて object label として計算されます。 |
| **DR-157 Plays At is in** | plays at linkの「plays at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-158 Plays At Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「plays at is in」が設定されている場合、plays at linkは「At Holds」を満たすと見なされます。 |
| **DR-159 Plays At is Concluded** | 次のすべてが成り立つ: フラグ「plays at holds」が設定されているおよびフラグ「stated」が設定されていない場合、plays at linkは「At is Concluded」を満たすと見なされます。 |
| **DR-160 Subject Label** | plays at linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-161 Object Label** | plays at linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-162 Plays At is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「plays at is in」が設定されている場合、plays at linkは「At is Stated and in」を満たすと見なされます。 |
| **DR-163 Conclusion Count** | Plays at linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「plays at is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-164 Stated Count** | Plays at linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「plays at is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-165 Name** | teaches linkの「name」は subject label、続いて 「 teaches 」、続いて object label として計算されます。 |
| **DR-166 Teaches is in** | teaches linkの「teaches is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-167 Teaches Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches is in」が設定されている場合、teaches linkは「Holds」を満たすと見なされます。 |
| **DR-168 Teaches is Concluded** | 次のすべてが成り立つ: フラグ「teaches holds」が設定されているおよびフラグ「stated」が設定されていない場合、teaches linkは「Is Concluded」を満たすと見なされます。 |
| **DR-169 Subject Label** | teaches linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-170 Object Label** | teaches linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-171 Teaches is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches is in」が設定されている場合、teaches linkは「Is Stated and in」を満たすと見なされます。 |
| **DR-172 Conclusion Count** | Teaches linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「teaches is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-173 Stated Count** | Teaches linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「teaches is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-174 Attends Links Conclusion Count** | reasoningの「attends links conclusion count」は reasoningに関連する「attends links」全体での「conclusion count」の合計 です。 |
| **DR-175 Attends Links Stated Count** | reasoningの「attends links stated count」は reasoningに関連する「attends links」全体での「stated count」の合計 です。 |
| **DR-176 Individuals Conclusion Count** | reasoningの「individuals conclusion count」は reasoningに関連する「individuals」全体での「conclusion count」の合計 です。 |
| **DR-177 Individuals Stated Count** | reasoningの「individuals stated count」は reasoningに関連する「individuals」全体での「stated count」の合計 です。 |
| **DR-178 Is Ancestor of Links Conclusion Count** | reasoningの「is ancestor of links conclusion count」は reasoningに関連する「is ancestor of links」全体での「conclusion count」の合計 です。 |
| **DR-179 Is Ancestor of Links Stated Count** | reasoningの「is ancestor of links stated count」は reasoningに関連する「is ancestor of links」全体での「stated count」の合計 です。 |
| **DR-180 Is Classmate of Links Conclusion Count** | reasoningの「is classmate of links conclusion count」は reasoningに関連する「is classmate of links」全体での「conclusion count」の合計 です。 |
| **DR-181 Is Classmate of Links Stated Count** | reasoningの「is classmate of links stated count」は reasoningに関連する「is classmate of links」全体での「stated count」の合計 です。 |
| **DR-182 Is Friend of Links Conclusion Count** | reasoningの「is friend of links conclusion count」は reasoningに関連する「is friend of links」全体での「conclusion count」の合計 です。 |
| **DR-183 Is Friend of Links Stated Count** | reasoningの「is friend of links stated count」は reasoningに関連する「is friend of links」全体での「stated count」の合計 です。 |
| **DR-184 Is Grandparent of Links Conclusion Count** | reasoningの「is grandparent of links conclusion count」は reasoningに関連する「is grandparent of links」全体での「conclusion count」の合計 です。 |
| **DR-185 Is Grandparent of Links Stated Count** | reasoningの「is grandparent of links stated count」は reasoningに関連する「is grandparent of links」全体での「stated count」の合計 です。 |
| **DR-186 Is Parent of Links Conclusion Count** | reasoningの「is parent of links conclusion count」は reasoningに関連する「is parent of links」全体での「conclusion count」の合計 です。 |
| **DR-187 Is Parent of Links Contradiction Count** | reasoningの「is parent of links contradiction count」は reasoningに関連する「is parent of links」全体での「contradiction count」の合計 です。 |
| **DR-188 Is Parent of Links Stated Count** | reasoningの「is parent of links stated count」は reasoningに関連する「is parent of links」全体での「stated count」の合計 です。 |
| **DR-189 Is Sibling of Links Conclusion Count** | reasoningの「is sibling of links conclusion count」は reasoningに関連する「is sibling of links」全体での「conclusion count」の合計 です。 |
| **DR-190 Is Sibling of Links Stated Count** | reasoningの「is sibling of links stated count」は reasoningに関連する「is sibling of links」全体での「stated count」の合計 です。 |
| **DR-191 Is Spouse of Links Conclusion Count** | reasoningの「is spouse of links conclusion count」は reasoningに関連する「is spouse of links」全体での「conclusion count」の合計 です。 |
| **DR-192 Is Spouse of Links Stated Count** | reasoningの「is spouse of links stated count」は reasoningに関連する「is spouse of links」全体での「stated count」の合計 です。 |
| **DR-193 Plays At Links Conclusion Count** | reasoningの「plays at links conclusion count」は reasoningに関連する「plays at links」全体での「conclusion count」の合計 です。 |
| **DR-194 Plays At Links Stated Count** | reasoningの「plays at links stated count」は reasoningに関連する「plays at links」全体での「stated count」の合計 です。 |
| **DR-195 Teaches Links Conclusion Count** | reasoningの「teaches links conclusion count」は reasoningに関連する「teaches links」全体での「conclusion count」の合計 です。 |
| **DR-196 Teaches Links Stated Count** | reasoningの「teaches links stated count」は reasoningに関連する「teaches links」全体での「stated count」の合計 です。 |
| **DR-197 Count of Stated Facts** | reasoningの「count of stated facts」は attends links stated count たす individuals stated count たす is ancestor of links stated count たす is classmate of links stated count たす is friend of links stated count たす is grandparent of links stated count たす is parent of links stated count たす is sibling of links stated count たす is spouse of links stated count たす plays at links stated count たす teaches links stated count として計算されます。 |
| **DR-198 Count of Conclusions** | reasoningの「count of conclusions」は attends links conclusion count たす individuals conclusion count たす is ancestor of links conclusion count たす is classmate of links conclusion count たす is friend of links conclusion count たす is grandparent of links conclusion count たす is parent of links conclusion count たす is sibling of links conclusion count たす is spouse of links conclusion count たす plays at links conclusion count たす teaches links conclusion count として計算されます。 |
| **DR-199 Count of Contradictions** | reasoningの「count of contradictions」は is parent of links contradiction count と同じです。 |
| **DR-200 Count of Violations** | reasoningの「count of violations」は 0 として計算されます。 |
| **DR-201 Is Consistent** | 次のすべてが成り立つ: count of contradictions が 0 であるおよびcount of violations が 0 である場合、reasoningは「Consistent」と見なされます。 |
| **DR-202 Name** | is grandparent of pathsの「name」は path start label、続いて 「 is grandparent of 」、続いて path end label、続いて 「 through 」、続いて middle label として計算されます。 |
| **DR-203 Path Start** | is grandparent of pathsの「path start」は、リンクされた「upper」の「subject」です。 |
| **DR-204 Middle** | is grandparent of pathsの「middle」は、リンクされた「upper」の「object」です。 |
| **DR-205 Lower Start** | is grandparent of pathsの「lower start」は、リンクされた「lower」の「subject」です。 |
| **DR-206 Path End** | is grandparent of pathsの「path end」は、リンクされた「lower」の「object」です。 |
| **DR-207 Upper Holds** | is grandparent of pathsの「upper holds」は、リンクされた「upper」が「Parent of Holds」であるとき真になります。 |
| **DR-208 Lower Holds** | is grandparent of pathsの「lower holds」は、リンクされた「lower」が「Parent of Holds」であるとき真になります。 |
| **DR-209 Meets** | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でない場合、is grandparent of pathsは「」を満たすと見なされます。 |
| **DR-210 Chain is on** | is grandparent of pathsの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-211 Holds** | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されている場合、is grandparent of pathsは「」を満たすと見なされます。 |
| **DR-212 Is Grandparent of is in** | is grandparent of pathsの「is grandparent of is in」は、リンクされた「reasoning」が「Grandparent of is in」であるとき真になります。 |
| **DR-213 Is Grandparent of Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「grandparent of is in」が設定されている場合、is grandparent of pathsは「Grandparent of Holds」と見なされます。 |
| **DR-214 Pair Key** | is grandparent of pathsの「pair key」は path start、続いて 「|」、続いて path end として計算されます。 |
| **DR-215 Reverse Pair Key** | is grandparent of pathsの「reverse pair key」は path end、続いて 「|」、続いて path start として計算されます。 |
| **DR-216 Path Start Label** | is grandparent of pathsの「path start label」は、リンクされた「upper」の「subject label」です。 |
| **DR-217 Middle Label** | is grandparent of pathsの「middle label」は、リンクされた「upper」の「object label」です。 |
| **DR-218 Path End Label** | is grandparent of pathsの「path end label」は、リンクされた「lower」の「object label」です。 |

## 5 スキーマへのトレーサビリティ

_式の列は ドキュメント 記法によるルールの定義です —
ルールブックが保持するのと同じロジックを、ビジネス読者向けに記したものです。_

| スキーマ要素 | 種別 | 式 |
|----------------|------|------------|
| **Individuals.Name** | 数式 | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | 数式 | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | 集計 | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | 参照 | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | 数式 | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | 数式 | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | 集計 | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | 数式 | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | 数式 | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | 参照 | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | 集計 | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | 数式 | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | 集計 | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | 数式 | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | 参照 | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | 数式 | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | 数式 | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | 集計 | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | 数式 | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | 集計 | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | 数式 | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | 数式 | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | 数式 | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | 数式 | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | 数式 | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | 数式 | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | 数式 | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | 数式 | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | 数式 | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | 数式 | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | 数式 | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | 数式 | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | 参照 | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | 参照 | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | 参照 | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | 数式 | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | 数式 | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | 参照 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | 数式 | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | 数式 | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | 数式 | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | 数式 | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | 数式 | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | 集計 | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | 参照 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | 数式 | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | 数式 | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | 数式 | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | 数式 | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | 数式 | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | 数式 | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | 数式 | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | 参照 | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | 数式 | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | 参照 | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | 参照 | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | 数式 | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | 数式 | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | 数式 | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | 数式 | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | 参照 | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | 数式 | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | 数式 | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | 数式 | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | 数式 | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | 集計 | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | 数式 | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | 数式 | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | 数式 | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | 数式 | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | 数式 | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | 参照 | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | 数式 | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | 数式 | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | 数式 | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | 数式 | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | 集計 | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | 数式 | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | 数式 | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | 数式 | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | 数式 | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | 数式 | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | 参照 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | 数式 | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | 数式 | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | 数式 | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | 集計 | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | 数式 | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | 数式 | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | 数式 | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | 数式 | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | 数式 | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | 参照 | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | 数式 | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | 数式 | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | 数式 | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | 数式 | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | 集計 | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | 数式 | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | 数式 | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | 数式 | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | 数式 | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | 数式 | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | 参照 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | 数式 | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | 数式 | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | 数式 | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | 集計 | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | 数式 | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | 集計 | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | 参照 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | 数式 | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | 数式 | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | 数式 | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | 数式 | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | 数式 | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | 参照 | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | 数式 | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | 数式 | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | 数式 | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | 数式 | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | 集計 | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | 数式 | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | 数式 | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | 数式 | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | 数式 | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | 数式 | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | 数式 | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | 参照 | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | 数式 | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | 数式 | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | 数式 | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | 数式 | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | 数式 | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | 数式 | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | 参照 | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | 数式 | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | 数式 | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | 数式 | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | 数式 | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | 数式 | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | 集計 | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | 集計 | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | 集計 | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | 集計 | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | 集計 | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | 集計 | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | 集計 | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | 集計 | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | 集計 | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | 集計 | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | 集計 | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | 集計 | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | 集計 | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | 集計 | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | 集計 | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | 集計 | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | 集計 | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | 集計 | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | 集計 | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | 集計 | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | 集計 | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | 集計 | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | 集計 | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | 数式 | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | 数式 | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | 数式 | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | 数式 | `0` |
| **Reasoning.IsConsistent** | 数式 | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | 数式 | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | 参照 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | 参照 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | 参照 | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | 参照 | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | 参照 | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | 参照 | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | 数式 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | 参照 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | 数式 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | 参照 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | 数式 | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | 数式 | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | 数式 | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | 参照 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | 参照 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | 参照 | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — **Ronald G. Ross** が考案し、**SBVR** の慣例に従う宣言的なビジネスルール表記 — は近日対応予定です。それまでは、このページに通常のドキュメントを表示します。 [www.RonRoss.info](https://www.RonRoss.info)
