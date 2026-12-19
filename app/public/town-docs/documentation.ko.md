# 📘 Effortless Towns, with a rulebook underneath — 문서

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> 룰북에서 생성한 선언적 비즈니스 규칙입니다. 아래의 모든 문장은 비즈니스 영역에서
> 성립하는 사실을 서술하며, 절차나 명령이 아닙니다. 룰북의 수식이 단일 진실 공급원이고,
> 이 문서는 그 수식을 평이한 문장으로 풀어 쓴 것입니다.

## 1 비즈니스 용어

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | 우선순위에 따라 결정됩니다: ‘label’ 값이 비어 있는 경우에는 ‘individual ID’; 그 밖의 경우에는 ‘label’. | _The individual's label, or its id when it has none._ |
| Label | 정의된 속성입니다. | _Its rdfs:label._ |
| Is Stated Bandstand | 빈 문자열에 참입니다. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | 빈 문자열에 참입니다. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | 빈 문자열에 참입니다. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | 빈 문자열에 참입니다. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | 빈 문자열에 참입니다. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | 빈 문자열에 참입니다. | _Stated to be a Teacher (rdf:type)._ |
| See Also | 정의된 속성입니다. | _A page about it (rdfs:seeAlso)._ |
| Has Address | 정의된 속성입니다. | _hasAddress._ |
| Has Favorite Color | 정의된 속성입니다. | _hasFavoriteColor._ |
| Has Grade Level | 정의된 속성입니다. | _hasGradeLevel._ |
| Has Role | 정의된 속성입니다. | _hasRole._ |
| Is Juggler | 빈 문자열에 참입니다. | _isJuggler._ |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | ‘stated bandstand’ 플래그가 설정된 경우에 참입니다. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 ‘attends as object count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | 다음 중 하나 이상에 해당하는 경우(‘stated school’ 플래그가 설정된 경우 또는 ‘school by domain’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘attends as subject count’ 값이 0보다 큰 경우, ‘has grade level’ 값이 있는 경우 또는 ‘has role’ 값이 있는 경우))에 참입니다. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | 다음 중 하나 이상에 해당하는 경우(‘stated student’ 플래그가 설정된 경우 또는 ‘student by domain’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | 연결된 ‘reasoning’ 레코드에서 가져온 값입니다. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것이면서 ‘subject is student’에 해당하는 것의 개수. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | 다음 모두에 해당하는 경우(‘school’ 플래그가 설정된 경우 및 ‘big school count’ 값이 ‘big school min size’ 이상인 경우)에 참입니다. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것이면서 ‘object is big school’에 해당하는 것의 개수. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | ‘big school student count’ 값이 0보다 큰 경우에 참입니다. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 ‘school’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | 다음 중 하나 이상에 해당하는 경우(‘stated building’ 플래그가 설정된 경우 또는 ‘building by subclass’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | 다음 모두에 해당하는 경우(‘building’ 플래그가 설정된 경우 및 ‘empty building count’ 값이 0인 경우)에 참입니다. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | 해당 ‘individual’ 레코드에 연결된 ‘is sibling of links’ 레코드 중 ‘sibling of holds’에 해당하는 것의 개수. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘is sibling of as subject count’ 값이 0보다 큰 경우, ‘has address’ 값이 있는 경우, ‘has favorite color’ 값이 있는 경우 또는 ‘is juggler’, 이어서 빈 문자열 값이 있는 경우))에 참입니다. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 ‘student’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | 다음 중 하나 이상에 해당하는 경우(‘stated person’ 플래그가 설정된 경우, ‘person by domain’ 플래그가 설정된 경우 또는 ‘person by subclass’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | ‘stated teacher’ 플래그가 설정된 경우에 참입니다. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | 다음 모두에 해당하는 경우(‘bandstand’ 플래그가 설정된 경우 및 ‘stated bandstand’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | 다음 모두에 해당하는 경우(‘building’ 플래그가 설정된 경우 및 ‘stated building’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | 다음 모두에 해당하는 경우(‘person’ 플래그가 설정된 경우 및 ‘stated person’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | 다음 모두에 해당하는 경우(‘school’ 플래그가 설정된 경우 및 ‘stated school’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | 다음 모두에 해당하는 경우(‘student’ 플래그가 설정된 경우 및 ‘stated student’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | 다음 모두에 해당하는 경우(‘teacher’ 플래그가 설정된 경우 및 ‘stated teacher’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘bandstand concluded’ 플래그가 설정된 경우, ‘big school’ 플래그가 설정된 경우, ‘big school student’ 플래그가 설정된 경우, ‘building concluded’ 플래그가 설정된 경우, ‘empty building’ 플래그가 설정된 경우, ‘person concluded’ 플래그가 설정된 경우, ‘school concluded’ 플래그가 설정된 경우, ‘student concluded’ 플래그가 설정된 경우 및 ‘teacher concluded’ 플래그가 설정된 경우). | _How many conclusions are counted on this row._ |
| Stated Count | 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘stated bandstand’ 플래그가 설정된 경우, ‘stated building’ 플래그가 설정된 경우, ‘stated person’ 플래그가 설정된 경우, ‘stated school’ 플래그가 설정된 경우, ‘stated student’ 플래그가 설정된 경우, ‘stated teacher’ 플래그가 설정된 경우, ‘has address’ 값이 있는 경우, ‘has favorite color’ 값이 있는 경우, ‘has grade level’ 값이 있는 경우, ‘has role’ 값이 있는 경우 및 ‘is juggler’, 이어서 빈 문자열 값이 있는 경우). | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is parent of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 빈 문자열에 참입니다. | — |
| Is Stated As Inverse | 빈 문자열에 참입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | 연결된 ‘reasoning’ 레코드가 ‘child of is in’에 해당하는 경우에 참입니다. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | 연결된 ‘reasoning’ 레코드가 ‘parent of is in’에 해당하는 경우에 참입니다. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우 및 ‘child of is in’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent of is in’ 플래그가 설정된 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우))에 참입니다. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | 연결된 ‘reasoning’ 레코드가 ‘ancestor of is in’에 해당하는 경우에 참입니다. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘ancestor of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우, ‘ancestor of is in’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우))에 참입니다. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | 다음 모두에 해당하는 경우(‘child of holds reversed’ 플래그가 설정된 경우 및 ‘stated as inverse’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | 다음 모두에 해당하는 경우(‘parent of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | 해당 ‘is parent of links’ 레코드에 연결된 ‘is spouse of links’ 레코드 중 ‘spouse of holds’에 해당하는 것의 개수. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | 다음 모두에 해당하는 경우(‘disjoint is on’ 플래그가 설정된 경우, ‘parent of holds’ 플래그가 설정된 경우 및 ‘is parent of meets is spouse of count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우 및 ‘child of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘child of is concluded reversed’ 플래그가 설정된 경우 및 ‘parent of is concluded’ 플래그가 설정된 경우). | _How many conclusions are counted on this row._ |
| Contradiction Count | 우선순위에 따라 결정됩니다: ‘parent of clashes is spouse of’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many contradictions this row shows._ |
| Stated Count | 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘child of is stated and in’ 플래그가 설정된 경우 및 ‘parent of is stated and in’ 플래그가 설정된 경우). | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ attends ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 빈 문자열에 참입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether attends is part of the ontology._ |
| Attends Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘attends is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | 연결된 ‘subject’ 레코드가 ‘student’에 해당하는 경우에 참입니다. | _Whether the individual at Subject is a Student._ |
| Object is Big School | 연결된 ‘object’ 레코드가 ‘big school’에 해당하는 경우에 참입니다. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | 다음 모두에 해당하는 경우(‘attends holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Attends is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘attends is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘attends is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘attends is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is friend of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 빈 문자열에 참입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | 연결된 ‘reasoning’ 레코드가 ‘friend of is in’에 해당하는 경우에 참입니다. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘friend of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘friend of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | 해당 ‘is friend of links’ 레코드에 연결된 ‘is friend of links’ 레코드 중 ‘friend of holds reversed’에 해당하는 것의 개수. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | 다음 중 하나 이상에 해당하는 경우(‘friend of stated here’ 플래그가 설정된 경우 또는 ‘is friend of from is friend of links reversed count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | 다음 모두에 해당하는 경우(‘friend of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘friend of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘friend of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘friend of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is spouse of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 빈 문자열에 참입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | 연결된 ‘reasoning’ 레코드가 ‘spouse of is in’에 해당하는 경우에 참입니다. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘spouse of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | 해당 ‘is spouse of links’ 레코드에 연결된 ‘is spouse of links’ 레코드 중 ‘spouse of holds reversed’에 해당하는 것의 개수. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | 다음 중 하나 이상에 해당하는 경우(‘spouse of stated here’ 플래그가 설정된 경우 또는 ‘is spouse of from is spouse of links reversed count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | 다음 모두에 해당하는 경우(‘spouse of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘spouse of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘spouse of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is grandparent of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 빈 문자열에 참입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | 연결된 ‘reasoning’ 레코드가 ‘grandparent of is in’에 해당하는 경우에 참입니다. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | 해당 ‘is grandparent of links’ 레코드에 연결된 ‘is grandparent of paths’ 레코드 중 ‘grandparent of holds’에 해당하는 것의 개수. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | 다음 중 하나 이상에 해당하는 경우(‘grandparent of stated here’ 플래그가 설정된 경우 또는 ‘is grandparent of from is grandparent of paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | 다음 모두에 해당하는 경우(‘grandparent of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘grandparent of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘grandparent of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is sibling of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 빈 문자열에 참입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | 연결된 ‘reasoning’ 레코드가 ‘sibling of is in’에 해당하는 경우에 참입니다. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘sibling of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘sibling of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | 해당 ‘is sibling of links’ 레코드에 연결된 ‘is sibling of links’ 레코드 중 ‘sibling of holds reversed’에 해당하는 것의 개수. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | 다음 중 하나 이상에 해당하는 경우(‘sibling of stated here’ 플래그가 설정된 경우 또는 ‘is sibling of from is sibling of links reversed count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | 다음 모두에 해당하는 경우(‘sibling of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘sibling of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘sibling of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘sibling of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is ancestor of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 빈 문자열에 참입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | 연결된 ‘reasoning’ 레코드가 ‘ancestor of is in’에 해당하는 경우에 참입니다. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘ancestor of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | 해당 ‘is ancestor of links’ 레코드에 연결된 ‘is parent of links’ 레코드 중 ‘ancestor of holds’에 해당하는 것의 개수. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | 다음 중 하나 이상에 해당하는 경우(‘ancestor of stated here’ 플래그가 설정된 경우 또는 ‘is ancestor of from is parent of links count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | 정의된 속성입니다. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | 해당 ‘is ancestor of links’ 레코드에 연결된 ‘vw is ancestor of links closure where holds directly’ 레코드의 개수. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | 다음 중 하나 이상에 해당하는 경우(‘holds directly’ 플래그가 설정된 경우 또는 다음 모두에 해당하는 경우(‘transitive is on’ 플래그가 설정된 경우 및 ‘is ancestor of reach count’ 값이 0보다 큰 경우))에 참입니다. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | 다음 모두에 해당하는 경우(‘ancestor of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘ancestor of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘ancestor of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘ancestor of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is classmate of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 빈 문자열에 참입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | 연결된 ‘reasoning’ 레코드가 ‘classmate of is in’에 해당하는 경우에 참입니다. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘classmate of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘classmate of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | 해당 ‘is classmate of links’ 레코드에 연결된 ‘is classmate of links’ 레코드 중 ‘classmate of holds reversed’에 해당하는 것의 개수. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | 다음 중 하나 이상에 해당하는 경우(‘classmate of stated here’ 플래그가 설정된 경우 또는 ‘is classmate of from is classmate of links reversed count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | 다음 모두에 해당하는 경우(‘classmate of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘classmate of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘classmate of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘classmate of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ plays at ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 빈 문자열에 참입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘plays at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | 다음 모두에 해당하는 경우(‘plays at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘plays at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘plays at is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘plays at is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ teaches ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 빈 문자열에 참입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether teaches is part of the ontology._ |
| Teaches Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | 다음 모두에 해당하는 경우(‘teaches holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘teaches is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘teaches is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Table** | ‘ERB table’ 레코드는 ‘table name’ 값으로 식별됩니다. | — |
| Table Name | 정의된 속성입니다. | — |
| Ontology Role | 정의된 속성입니다. | — |
| Ontology Label | 정의된 속성입니다. | — |
| Rdfs Label | 정의된 속성입니다. | — |
| Subject Field | 정의된 속성입니다. | — |
| Object Field | 정의된 속성입니다. | — |
| Value Field | 정의된 속성입니다. | — |
| Stated Field | 정의된 속성입니다. | — |
| Inverse Label | 정의된 속성입니다. | — |
| Inverse Rdfs Label | 정의된 속성입니다. | — |
| Inverse Stated Field | 정의된 속성입니다. | — |
| Is Symmetric | 빈 문자열에 참입니다. | — |
| Is Transitive | 빈 문자열에 참입니다. | — |
| Is Functional | 빈 문자열에 참입니다. | — |
| Is Irreflexive | 빈 문자열에 참입니다. | — |
| Is Asymmetric | 빈 문자열에 참입니다. | — |
| Sub Property of | 정의된 속성입니다. | — |
| Disjoint With | 정의된 속성입니다. | — |
| Chain of | 정의된 속성입니다. | — |
| Domain Class | 정의된 속성입니다. | — |
| Range Class | 정의된 속성입니다. | — |

<details open>
<summary>예시 데이터</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Field** | ‘ERB field’ 레코드는 ‘ERB table’ 값으로 식별됩니다. | — |
| ERB Table | 정의된 속성입니다. | — |
| Field Name | 정의된 속성입니다. | — |
| Ontology Role | 정의된 속성입니다. | — |
| Ontology Label | 정의된 속성입니다. | — |
| Type of | 정의된 속성입니다. | — |
| Rdfs Label | 정의된 속성입니다. | — |
| Disjoint Classes | 정의된 속성입니다. | — |
| Rows are Distinct | 빈 문자열에 참입니다. | — |
| Is Functional | 빈 문자열에 참입니다. | — |
| Is Symmetric | 빈 문자열에 참입니다. | — |
| Is Transitive | 빈 문자열에 참입니다. | — |
| Is Irreflexive | 빈 문자열에 참입니다. | — |
| Is Asymmetric | 빈 문자열에 참입니다. | — |
| Sub Property of | 정의된 속성입니다. | — |
| Disjoint With | 정의된 속성입니다. | — |
| Domain Class | 정의된 속성입니다. | — |
| Range Class | 정의된 속성입니다. | — |
| Intersection of | 정의된 속성입니다. | — |
| On Property | 정의된 속성입니다. | — |
| On Inverse | 빈 문자열에 참입니다. | — |
| Has Value | 정의된 속성입니다. | — |
| Some Values From | 정의된 속성입니다. | — |
| Min Count | 정의된 속성입니다. | — |
| On Class | 정의된 속성입니다. | — |

<details open>
<summary>예시 데이터</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | 정의된 속성입니다. | — |
| Predicate | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Object is Literal | 빈 문자열에 참입니다. | — |
| Datatype | 정의된 속성입니다. | — |
| Turtle | 정의된 속성입니다. | — |

<details open>
<summary>예시 데이터</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Vocabulary** | ‘vocabulary’ 레코드는 ‘label’ 값으로 식별됩니다. | — |
| Label | 정의된 속성입니다. | — |
| Namespace | 정의된 속성입니다. | — |

<details open>
<summary>예시 데이터</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Vocabulary Link** | ‘vocabulary link’ 레코드는 ‘thing’ 값으로 식별됩니다. | — |
| Thing | 정의된 속성입니다. | — |
| Property | 정의된 속성입니다. | — |
| Relation | 정의된 속성입니다. | — |
| Vocabulary | 정의된 속성입니다. | — |
| Local Name | 정의된 속성입니다. | — |
| Outside Label | 정의된 속성입니다. | — |

<details open>
<summary>예시 데이터</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | 빈 문자열에 참입니다. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | 빈 문자열에 참입니다. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | 빈 문자열에 참입니다. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | 빈 문자열에 참입니다. | _Property chain: a property follows from one link then another._ |
| Transitive is on | 빈 문자열에 참입니다. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | 빈 문자열에 참입니다. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | 빈 문자열에 참입니다. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | 빈 문자열에 참입니다. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | 빈 문자열에 참입니다. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | 빈 문자열에 참입니다. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | 빈 문자열에 참입니다. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | 빈 문자열에 참입니다. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | 빈 문자열에 참입니다. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | 빈 문자열에 참입니다. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | 빈 문자열에 참입니다. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | 빈 문자열에 참입니다. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | 빈 문자열에 참입니다. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | 빈 문자열에 참입니다. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | 빈 문자열에 참입니다. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | 정의된 속성입니다. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘attends links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘attends links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is ancestor of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is ancestor of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is classmate of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is classmate of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is friend of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is friend of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is grandparent of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is grandparent of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘contradiction count’. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is sibling of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is sibling of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | 다음과 같이 계산됩니다: ‘attends links stated count’ 더하기 ‘individuals stated count’ 더하기 ‘is ancestor of links stated count’ 더하기 ‘is classmate of links stated count’ 더하기 ‘is friend of links stated count’ 더하기 ‘is grandparent of links stated count’ 더하기 ‘is parent of links stated count’ 더하기 ‘is sibling of links stated count’ 더하기 ‘is spouse of links stated count’ 더하기 ‘plays at links stated count’ 더하기 ‘teaches links stated count’. | _How many facts are stated._ |
| Count of Conclusions | 다음과 같이 계산됩니다: ‘attends links conclusion count’ 더하기 ‘individuals conclusion count’ 더하기 ‘is ancestor of links conclusion count’ 더하기 ‘is classmate of links conclusion count’ 더하기 ‘is friend of links conclusion count’ 더하기 ‘is grandparent of links conclusion count’ 더하기 ‘is parent of links conclusion count’ 더하기 ‘is sibling of links conclusion count’ 더하기 ‘is spouse of links conclusion count’ 더하기 ‘plays at links conclusion count’ 더하기 ‘teaches links conclusion count’. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | 같은 레코드의 ‘is parent of links contradiction count’ 값과 같습니다. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | 다음과 같이 계산됩니다: 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | 다음 모두에 해당하는 경우(‘count of contradictions’ 값이 0인 경우 및 ‘count of violations’ 값이 0인 경우)에 참입니다. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>예시 데이터</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ is grandparent of ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. | _The row in words._ |
| Upper | 정의된 속성입니다. | _The row that makes isParentOf true._ |
| Lower | 정의된 속성입니다. | _The row that makes isParentOf true._ |
| Path Start | 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. | _Where the isParentOf fact ends._ |
| Lower Start | 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. | _Where the isParentOf fact begins._ |
| Path End | 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | 연결된 ‘upper’ 레코드가 ‘parent of holds’에 해당하는 경우에 참입니다. | _Whether the isParentOf fact holds._ |
| Lower Holds | 연결된 ‘lower’ 레코드가 ‘parent of holds’에 해당하는 경우에 참입니다. | _Whether the isParentOf fact holds._ |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Meets | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘lower holds’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | 연결된 ‘reasoning’ 레코드가 ‘grandparent of is in’에 해당하는 경우에 참입니다. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | 다음과 같이 계산됩니다: ‘path start’, 이어서 “|”, 이어서 ‘path end’. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | 다음과 같이 계산됩니다: ‘path end’, 이어서 “|”, 이어서 ‘path start’. | _The row's two ends the other way round._ |
| Path Start Label | 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. | _The name of the individual the path begins at._ |
| Middle Label | 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path passes through._ |
| Path End Label | 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path ends at._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | 정의된 속성입니다. | _link (a property's fact) or class (a membership)._ |
| Term | 정의된 속성입니다. | _The property or the class._ |
| Words | 정의된 속성입니다. | _The term in words: its label where the ontology gives one._ |
| Table Name | 정의된 속성입니다. | _The table whose rows are its facts: one row for each._ |
| Subject Field | 정의된 속성입니다. | _The field holding who the fact is said of._ |
| Object Field | 정의된 속성입니다. | _The field holding what it links to; none for a class._ |
| Holds Field | 정의된 속성입니다. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | 정의된 속성입니다. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | 정의된 속성입니다. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | 정의된 속성입니다. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>예시 데이터</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | 정의된 속성입니다. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | 정의된 속성입니다. | _The property, the two properties or the two classes the check is about._ |
| Table Name | 정의된 속성입니다. | _The table whose rows can fail it._ |
| Subject Field | 정의된 속성입니다. | _The field holding the first individual._ |
| Object Field | 정의된 속성입니다. | _The field holding the second; none for classes._ |
| Flag Field | 정의된 속성입니다. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>예시 데이터</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | 정의된 속성입니다. | _What it says._ |
| Why | 정의된 속성입니다. | _Why no formula reads it._ |

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | 정의된 속성입니다. | _The class in words._ |
| Intersection of | 정의된 속성입니다. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | 정의된 속성입니다. | _The property the definition asks about._ |
| On Inverse | 빈 문자열에 참입니다. | _TRUE when the property is read backwards._ |
| Has Value | 정의된 속성입니다. | _The value, or the individual, the property must have._ |
| Some Values From | 정의된 속성입니다. | _The class at least one of the property's values must be of._ |
| Min Count | 정의된 속성입니다. | _The least number of the property's values._ |
| Min Count From | 정의된 속성입니다. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | 정의된 속성입니다. | _The class the counted values must be of._ |
| Max Count | 정의된 속성입니다. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | 빈 문자열에 참입니다. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>예시 데이터</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 사실 유형

- **is parent of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **attends link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is friend of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is spouse of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is grandparent of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is sibling of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is ancestor of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is classmate of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **plays at link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **teaches link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is grandparent of paths** 레코드는 **is parent of links** 레코드를 하나 참조할 수 있습니다

## 2b 도달 가능성 규칙

_도달 가능성 규칙은 추이적 폐포(transitive closure)입니다. 직접 맺어진 관계뿐 아니라
같은 관계가 여러 번 이어진 연쇄를 통해서도 성립하는 관계를 말합니다. 명시된 간선이
단일 진실 공급원이며, 추론된 간선은 거기에서 필연적으로 도출되는 결과입니다._

- **Is Ancestor of Closure** — 한 ‘is ancestor of links’ 레코드는 **is ancestor of** 관계를 통해 다른 ‘is ancestor of links’ 레코드에서 도달할 수 있습니다.
  첫 번째 레코드에서 **is ancestor of** 간선을 하나 이상 따라가 두 번째 레코드에 이를 수 있는 경우를 말하며
  (간선의 ‘subject’ 값에서 ‘object’ 값 방향), 직접 명시된 것이든 추이적으로 도달한 것이든 모두 해당합니다.
  - ‘is ancestor of links’ 테이블에 직접 존재하는 간선은 **명시된** 간선이며,
    직접 간선은 없지만 명시된 간선의 연쇄에서 도출되는 간선은 **추론된** 간선입니다.
  - 도달 가능한 쌍의 **홉 거리**는 그러한 연쇄 중 가장 짧은 것의 길이입니다
    (직접 명시된 간선의 경우 1).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 운영 규칙

_아직 운영 규칙이 없습니다. 필수 필드와 외래 키가 있으면 구조적 `해야 합니다` 규칙이
자동으로 도출됩니다. 의미적 의무(`해야 합니다` / `해서는 안 됩니다` / `하는 것이 좋습니다`)를 선언하려면
불리언 계산 필드를 가리키는 행으로 이루어진 **Constraints** 테이블을 추가하십시오.
열 구성은 도구의 README를 참조하십시오._

## 4 정의 규칙

_모든 문장은 비즈니스 영역에서 성립하는 사실을 서술하며, 절차나 명령이 아닙니다.
한 방향의 필요조건이 동치로 오해되지 않도록 “iff”(필요충분조건) 대신 “경우에만”이라는
표현을 사용합니다. **⚠︎ 기계적 표현** 표시는 규칙에서 그대로 생성한 문장이 정확하기는 하지만
어색한 규칙에 붙습니다. 원하면 문장을 다듬어도 좋다는 표시일 뿐, 결함이 아닙니다._

| ID | 선언적 규칙 |
|----|------------------|
| **DR-1 Name** | ‘individual’ 레코드의 ‘name’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘label’ 값이 비어 있는 경우: ‘individual ID’<br>2. 그 밖의 경우: ‘label’. |
| **DR-2 Is Bandstand** | ‘individual’ 레코드는 ‘stated bandstand’에 해당하는 것으로 간주되는 경우에만 ‘bandstand’에 해당하는 것으로 간주됩니다. |
| **DR-3 Attends As Object Count** | ‘individual’ 레코드의 ‘attends as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수입니다. |
| **DR-4 Domain Range is on** | ‘individual’ 레코드의 ‘domain range is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-5 Is School by Domain** | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 ‘attends as object count’ 값이 0보다 큰 경우), ‘individual’ 레코드는 ‘school by domain’에 해당하는 것으로 간주됩니다. |
| **DR-6 Is School** | 다음 중 하나 이상에 해당하는 경우(‘stated school’ 플래그가 설정된 경우 또는 ‘school by domain’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘school’에 해당하는 것으로 간주됩니다. |
| **DR-7 Attends As Subject Count** | ‘individual’ 레코드의 ‘attends as subject count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수입니다. |
| **DR-8 Is Student by Domain** | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘attends as subject count’ 값이 0보다 큰 경우, ‘has grade level’ 값이 있는 경우 또는 ‘has role’ 값이 있는 경우)), ‘individual’ 레코드는 ‘student by domain’에 해당하는 것으로 간주됩니다. |
| **DR-9 Is Student** | 다음 중 하나 이상에 해당하는 경우(‘stated student’ 플래그가 설정된 경우 또는 ‘student by domain’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘student’에 해당하는 것으로 간주됩니다. |
| **DR-10 Big School Min Size** | ‘individual’ 레코드의 ‘big school min size’ 값은 연결된 ‘reasoning’ 레코드에서 가져옵니다. |
| **DR-11 Big School Count** | ‘individual’ 레코드의 ‘big school count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것이면서 ‘subject is student’에 해당하는 것의 개수입니다. |
| **DR-12 Is Big School** | 다음 모두에 해당하는 경우(‘school’ 플래그가 설정된 경우 및 ‘big school count’ 값이 ‘big school min size’ 이상인 경우), ‘individual’ 레코드는 ‘big school’에 해당하는 것으로 간주됩니다. |
| **DR-13 Big School Student Count** | ‘individual’ 레코드의 ‘big school student count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것이면서 ‘object is big school’에 해당하는 것의 개수입니다. |
| **DR-14 Is Big School Student** | ‘big school student count’ 값이 0보다 큰 경우, ‘individual’ 레코드는 ‘big school student’에 해당하는 것으로 간주됩니다. |
| **DR-15 Subclass is on** | ‘individual’ 레코드의 ‘subclass is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-16 Is Building by Subclass** | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 ‘school’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘building by subclass’에 해당하는 것으로 간주됩니다. |
| **DR-17 Is Building** | 다음 중 하나 이상에 해당하는 경우(‘stated building’ 플래그가 설정된 경우 또는 ‘building by subclass’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘building’에 해당하는 것으로 간주됩니다. |
| **DR-18 Empty Building Count** | ‘individual’ 레코드의 ‘empty building count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수입니다. |
| **DR-19 Is Empty Building** | 다음 모두에 해당하는 경우(‘building’ 플래그가 설정된 경우 및 ‘empty building count’ 값이 0인 경우), ‘individual’ 레코드는 ‘empty building’에 해당하는 것으로 간주됩니다. |
| **DR-20 Is Sibling of As Subject Count** | ‘individual’ 레코드의 ‘is sibling of as subject count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘is sibling of links’ 레코드 중 ‘sibling of holds’에 해당하는 것의 개수입니다. |
| **DR-21 Is Person by Domain** | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘is sibling of as subject count’ 값이 0보다 큰 경우, ‘has address’ 값이 있는 경우, ‘has favorite color’ 값이 있는 경우 또는 ‘is juggler’, 이어서 빈 문자열 값이 있는 경우)), ‘individual’ 레코드는 ‘person by domain’에 해당하는 것으로 간주됩니다. |
| **DR-22 Is Person by Subclass** | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 ‘student’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘person by subclass’에 해당하는 것으로 간주됩니다. |
| **DR-23 Is Person** | 다음 중 하나 이상에 해당하는 경우(‘stated person’ 플래그가 설정된 경우, ‘person by domain’ 플래그가 설정된 경우 또는 ‘person by subclass’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘person’에 해당하는 것으로 간주됩니다. |
| **DR-24 Is Teacher** | ‘individual’ 레코드는 ‘stated teacher’에 해당하는 것으로 간주되는 경우에만 ‘teacher’에 해당하는 것으로 간주됩니다. |
| **DR-25 Is Bandstand Concluded** | 다음 모두에 해당하는 경우(‘bandstand’ 플래그가 설정된 경우 및 ‘stated bandstand’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘bandstand concluded’에 해당하는 것으로 간주됩니다. |
| **DR-26 Is Building Concluded** | 다음 모두에 해당하는 경우(‘building’ 플래그가 설정된 경우 및 ‘stated building’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘building concluded’에 해당하는 것으로 간주됩니다. |
| **DR-27 Is Person Concluded** | 다음 모두에 해당하는 경우(‘person’ 플래그가 설정된 경우 및 ‘stated person’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘person concluded’에 해당하는 것으로 간주됩니다. |
| **DR-28 Is School Concluded** | 다음 모두에 해당하는 경우(‘school’ 플래그가 설정된 경우 및 ‘stated school’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘school concluded’에 해당하는 것으로 간주됩니다. |
| **DR-29 Is Student Concluded** | 다음 모두에 해당하는 경우(‘student’ 플래그가 설정된 경우 및 ‘stated student’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘student concluded’에 해당하는 것으로 간주됩니다. |
| **DR-30 Is Teacher Concluded** | 다음 모두에 해당하는 경우(‘teacher’ 플래그가 설정된 경우 및 ‘stated teacher’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘teacher concluded’에 해당하는 것으로 간주됩니다. |
| **DR-31 Conclusion Count** | ‘individual’ 레코드의 ‘conclusion count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘bandstand concluded’ 플래그가 설정된 경우, ‘big school’ 플래그가 설정된 경우, ‘big school student’ 플래그가 설정된 경우, ‘building concluded’ 플래그가 설정된 경우, ‘empty building’ 플래그가 설정된 경우, ‘person concluded’ 플래그가 설정된 경우, ‘school concluded’ 플래그가 설정된 경우, ‘student concluded’ 플래그가 설정된 경우 및 ‘teacher concluded’ 플래그가 설정된 경우). |
| **DR-32 Stated Count** | ‘individual’ 레코드의 ‘stated count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘stated bandstand’ 플래그가 설정된 경우, ‘stated building’ 플래그가 설정된 경우, ‘stated person’ 플래그가 설정된 경우, ‘stated school’ 플래그가 설정된 경우, ‘stated student’ 플래그가 설정된 경우, ‘stated teacher’ 플래그가 설정된 경우, ‘has address’ 값이 있는 경우, ‘has favorite color’ 값이 있는 경우, ‘has grade level’ 값이 있는 경우, ‘has role’ 값이 있는 경우 및 ‘is juggler’, 이어서 빈 문자열 값이 있는 경우). |
| **DR-33 Name** | ‘is parent of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is parent of ”, 이어서 ‘object label’. |
| **DR-34 Is Child of is in** | ‘is parent of links’ 레코드의 ‘is child of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘child of is in’에 해당하는 경우에 참입니다. |
| **DR-35 Is Parent of is in** | ‘is parent of links’ 레코드의 ‘is parent of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘parent of is in’에 해당하는 경우에 참입니다. |
| **DR-36 Inverse is on** | ‘is parent of links’ 레코드의 ‘inverse is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-37 Is Child of Holds Reversed** | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우 및 ‘child of is in’ 플래그가 설정된 경우)), ‘is parent of links’ 레코드는 ‘child of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-38 Is Parent of Holds** | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent of is in’ 플래그가 설정된 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)), ‘is parent of links’ 레코드는 ‘parent of holds’에 해당하는 것으로 간주됩니다. |
| **DR-39 Is Ancestor of is in** | ‘is parent of links’ 레코드의 ‘is ancestor of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘ancestor of is in’에 해당하는 경우에 참입니다. |
| **DR-40 Subproperty is on** | ‘is parent of links’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-41 Is Ancestor of Holds** | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘ancestor of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우, ‘ancestor of is in’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)), ‘is parent of links’ 레코드는 ‘ancestor of holds’에 해당하는 것으로 간주됩니다. |
| **DR-42 Pair Key** | ‘is parent of links’ 레코드의 ‘pair key’ 값은 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. |
| **DR-43 Reverse Pair Key** | ‘is parent of links’ 레코드의 ‘reverse pair key’ 값은 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. |
| **DR-44 Is Child of is Concluded Reversed** | 다음 모두에 해당하는 경우(‘child of holds reversed’ 플래그가 설정된 경우 및 ‘stated as inverse’ 플래그가 설정되지 않은 경우), ‘is parent of links’ 레코드는 ‘child of is concluded reversed’에 해당하는 것으로 간주됩니다. |
| **DR-45 Is Parent of is Concluded** | 다음 모두에 해당하는 경우(‘parent of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is parent of links’ 레코드는 ‘parent of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-46 Is Parent of Meets is Spouse of Count** | ‘is parent of links’ 레코드의 ‘is parent of meets is spouse of count’ 값은 해당 ‘is parent of links’ 레코드에 연결된 ‘is spouse of links’ 레코드 중 ‘spouse of holds’에 해당하는 것의 개수입니다. |
| **DR-47 Disjoint is on** | ‘is parent of links’ 레코드의 ‘disjoint is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-48 Is Parent of Clashes is Spouse of** | 다음 모두에 해당하는 경우(‘disjoint is on’ 플래그가 설정된 경우, ‘parent of holds’ 플래그가 설정된 경우 및 ‘is parent of meets is spouse of count’ 값이 0보다 큰 경우), ‘is parent of links’ 레코드는 ‘parent of clashes is spouse of’에 해당하는 것으로 간주됩니다. |
| **DR-49 Subject Label** | ‘is parent of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-50 Object Label** | ‘is parent of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-51 Is Child of is Stated and in** | 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우 및 ‘child of is in’ 플래그가 설정된 경우), ‘is parent of links’ 레코드는 ‘child of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-52 Is Parent of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent of is in’ 플래그가 설정된 경우), ‘is parent of links’ 레코드는 ‘parent of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-53 Conclusion Count** | ‘is parent of links’ 레코드의 ‘conclusion count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘child of is concluded reversed’ 플래그가 설정된 경우 및 ‘parent of is concluded’ 플래그가 설정된 경우). |
| **DR-54 Contradiction Count** | ‘is parent of links’ 레코드의 ‘contradiction count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘parent of clashes is spouse of’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-55 Stated Count** | ‘is parent of links’ 레코드의 ‘stated count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘child of is stated and in’ 플래그가 설정된 경우 및 ‘parent of is stated and in’ 플래그가 설정된 경우). |
| **DR-56 Name** | ‘attends link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ attends ”, 이어서 ‘object label’. |
| **DR-57 Attends is in** | ‘attends link’ 레코드의 ‘attends is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-58 Attends Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘attends is in’ 플래그가 설정된 경우), ‘attends link’ 레코드는 ‘attends holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-59 Subject is Student** | ‘attends link’ 레코드의 ‘subject is student’ 값은 연결된 ‘subject’ 레코드가 ‘student’에 해당하는 경우에 참입니다. |
| **DR-60 Object is Big School** | ‘attends link’ 레코드의 ‘object is big school’ 값은 연결된 ‘object’ 레코드가 ‘big school’에 해당하는 경우에 참입니다. |
| **DR-61 Attends is Concluded** | 다음 모두에 해당하는 경우(‘attends holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘attends link’ 레코드는 ‘attends is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-62 Subject Label** | ‘attends link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-63 Object Label** | ‘attends link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-64 Attends is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘attends is in’ 플래그가 설정된 경우), ‘attends link’ 레코드는 ‘attends is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-65 Conclusion Count** | ‘attends link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘attends is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-66 Stated Count** | ‘attends link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘attends is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-67 Name** | ‘is friend of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is friend of ”, 이어서 ‘object label’. |
| **DR-68 Is Friend of is in** | ‘is friend of links’ 레코드의 ‘is friend of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘friend of is in’에 해당하는 경우에 참입니다. |
| **DR-69 Is Friend of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘friend of is in’ 플래그가 설정된 경우), ‘is friend of links’ 레코드는 ‘friend of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-70 Symmetric is on** | ‘is friend of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-71 Is Friend of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘friend of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is friend of links’ 레코드는 ‘friend of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-72 Pair Key** | ‘is friend of links’ 레코드의 ‘pair key’ 값은 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. |
| **DR-73 Reverse Pair Key** | ‘is friend of links’ 레코드의 ‘reverse pair key’ 값은 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | ‘is friend of links’ 레코드의 ‘is friend of from is friend of links reversed count’ 값은 해당 ‘is friend of links’ 레코드에 연결된 ‘is friend of links’ 레코드 중 ‘friend of holds reversed’에 해당하는 것의 개수입니다. |
| **DR-75 Is Friend of Holds** | 다음 중 하나 이상에 해당하는 경우(‘friend of stated here’ 플래그가 설정된 경우 또는 ‘is friend of from is friend of links reversed count’ 값이 0보다 큰 경우), ‘is friend of links’ 레코드는 ‘friend of holds’에 해당하는 것으로 간주됩니다. |
| **DR-76 Is Friend of is Concluded** | 다음 모두에 해당하는 경우(‘friend of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is friend of links’ 레코드는 ‘friend of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-77 Subject Label** | ‘is friend of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-78 Object Label** | ‘is friend of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-79 Is Friend of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘friend of is in’ 플래그가 설정된 경우), ‘is friend of links’ 레코드는 ‘friend of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-80 Conclusion Count** | ‘is friend of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘friend of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-81 Stated Count** | ‘is friend of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘friend of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-82 Name** | ‘is spouse of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is spouse of ”, 이어서 ‘object label’. |
| **DR-83 Is Spouse of is in** | ‘is spouse of links’ 레코드의 ‘is spouse of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘spouse of is in’에 해당하는 경우에 참입니다. |
| **DR-84 Is Spouse of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse of is in’ 플래그가 설정된 경우), ‘is spouse of links’ 레코드는 ‘spouse of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-85 Symmetric is on** | ‘is spouse of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-86 Is Spouse of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘spouse of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is spouse of links’ 레코드는 ‘spouse of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-87 Pair Key** | ‘is spouse of links’ 레코드의 ‘pair key’ 값은 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. |
| **DR-88 Reverse Pair Key** | ‘is spouse of links’ 레코드의 ‘reverse pair key’ 값은 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | ‘is spouse of links’ 레코드의 ‘is spouse of from is spouse of links reversed count’ 값은 해당 ‘is spouse of links’ 레코드에 연결된 ‘is spouse of links’ 레코드 중 ‘spouse of holds reversed’에 해당하는 것의 개수입니다. |
| **DR-90 Is Spouse of Holds** | 다음 중 하나 이상에 해당하는 경우(‘spouse of stated here’ 플래그가 설정된 경우 또는 ‘is spouse of from is spouse of links reversed count’ 값이 0보다 큰 경우), ‘is spouse of links’ 레코드는 ‘spouse of holds’에 해당하는 것으로 간주됩니다. |
| **DR-91 Is Spouse of is Concluded** | 다음 모두에 해당하는 경우(‘spouse of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is spouse of links’ 레코드는 ‘spouse of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-92 Subject Label** | ‘is spouse of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-93 Object Label** | ‘is spouse of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-94 Is Spouse of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse of is in’ 플래그가 설정된 경우), ‘is spouse of links’ 레코드는 ‘spouse of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-95 Conclusion Count** | ‘is spouse of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘spouse of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-96 Stated Count** | ‘is spouse of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘spouse of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-97 Name** | ‘is grandparent of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is grandparent of ”, 이어서 ‘object label’. |
| **DR-98 Is Grandparent of is in** | ‘is grandparent of links’ 레코드의 ‘is grandparent of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘grandparent of is in’에 해당하는 경우에 참입니다. |
| **DR-99 Is Grandparent of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-100 Pair Key** | ‘is grandparent of links’ 레코드의 ‘pair key’ 값은 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. |
| **DR-101 Reverse Pair Key** | ‘is grandparent of links’ 레코드의 ‘reverse pair key’ 값은 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | ‘is grandparent of links’ 레코드의 ‘is grandparent of from is grandparent of paths count’ 값은 해당 ‘is grandparent of links’ 레코드에 연결된 ‘is grandparent of paths’ 레코드 중 ‘grandparent of holds’에 해당하는 것의 개수입니다. |
| **DR-103 Is Grandparent of Holds** | 다음 중 하나 이상에 해당하는 경우(‘grandparent of stated here’ 플래그가 설정된 경우 또는 ‘is grandparent of from is grandparent of paths count’ 값이 0보다 큰 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of holds’에 해당하는 것으로 간주됩니다. |
| **DR-104 Is Grandparent of is Concluded** | 다음 모두에 해당하는 경우(‘grandparent of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-105 Subject Label** | ‘is grandparent of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-106 Object Label** | ‘is grandparent of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-107 Is Grandparent of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-108 Conclusion Count** | ‘is grandparent of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘grandparent of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-109 Stated Count** | ‘is grandparent of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘grandparent of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-110 Name** | ‘is sibling of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is sibling of ”, 이어서 ‘object label’. |
| **DR-111 Is Sibling of is in** | ‘is sibling of links’ 레코드의 ‘is sibling of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘sibling of is in’에 해당하는 경우에 참입니다. |
| **DR-112 Is Sibling of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘sibling of is in’ 플래그가 설정된 경우), ‘is sibling of links’ 레코드는 ‘sibling of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-113 Symmetric is on** | ‘is sibling of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-114 Is Sibling of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘sibling of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is sibling of links’ 레코드는 ‘sibling of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-115 Pair Key** | ‘is sibling of links’ 레코드의 ‘pair key’ 값은 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. |
| **DR-116 Reverse Pair Key** | ‘is sibling of links’ 레코드의 ‘reverse pair key’ 값은 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | ‘is sibling of links’ 레코드의 ‘is sibling of from is sibling of links reversed count’ 값은 해당 ‘is sibling of links’ 레코드에 연결된 ‘is sibling of links’ 레코드 중 ‘sibling of holds reversed’에 해당하는 것의 개수입니다. |
| **DR-118 Is Sibling of Holds** | 다음 중 하나 이상에 해당하는 경우(‘sibling of stated here’ 플래그가 설정된 경우 또는 ‘is sibling of from is sibling of links reversed count’ 값이 0보다 큰 경우), ‘is sibling of links’ 레코드는 ‘sibling of holds’에 해당하는 것으로 간주됩니다. |
| **DR-119 Is Sibling of is Concluded** | 다음 모두에 해당하는 경우(‘sibling of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is sibling of links’ 레코드는 ‘sibling of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-120 Subject Label** | ‘is sibling of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-121 Object Label** | ‘is sibling of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-122 Is Sibling of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘sibling of is in’ 플래그가 설정된 경우), ‘is sibling of links’ 레코드는 ‘sibling of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-123 Conclusion Count** | ‘is sibling of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘sibling of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-124 Stated Count** | ‘is sibling of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘sibling of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-125 Name** | ‘is ancestor of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is ancestor of ”, 이어서 ‘object label’. |
| **DR-126 Is Ancestor of is in** | ‘is ancestor of links’ 레코드의 ‘is ancestor of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘ancestor of is in’에 해당하는 경우에 참입니다. |
| **DR-127 Is Ancestor of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘ancestor of is in’ 플래그가 설정된 경우), ‘is ancestor of links’ 레코드는 ‘ancestor of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-128 Pair Key** | ‘is ancestor of links’ 레코드의 ‘pair key’ 값은 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. |
| **DR-129 Reverse Pair Key** | ‘is ancestor of links’ 레코드의 ‘reverse pair key’ 값은 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. |
| **DR-130 Is Ancestor of From is Parent of Links Count** | ‘is ancestor of links’ 레코드의 ‘is ancestor of from is parent of links count’ 값은 해당 ‘is ancestor of links’ 레코드에 연결된 ‘is parent of links’ 레코드 중 ‘ancestor of holds’에 해당하는 것의 개수입니다. |
| **DR-131 Holds Directly** | 다음 중 하나 이상에 해당하는 경우(‘ancestor of stated here’ 플래그가 설정된 경우 또는 ‘is ancestor of from is parent of links count’ 값이 0보다 큰 경우), ‘is ancestor of links’ 레코드는 ‘holds directly’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-132 Is Ancestor of Reach Count** | ‘is ancestor of links’ 레코드의 ‘is ancestor of reach count’ 값은 해당 ‘is ancestor of links’ 레코드에 연결된 ‘vw is ancestor of links closure where holds directly’ 레코드의 개수입니다. |
| **DR-133 Transitive is on** | ‘is ancestor of links’ 레코드의 ‘transitive is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-134 Is Ancestor of Holds** | 다음 중 하나 이상에 해당하는 경우(‘holds directly’ 플래그가 설정된 경우 또는 다음 모두에 해당하는 경우(‘transitive is on’ 플래그가 설정된 경우 및 ‘is ancestor of reach count’ 값이 0보다 큰 경우)), ‘is ancestor of links’ 레코드는 ‘ancestor of holds’에 해당하는 것으로 간주됩니다. |
| **DR-135 Is Ancestor of is Concluded** | 다음 모두에 해당하는 경우(‘ancestor of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is ancestor of links’ 레코드는 ‘ancestor of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-136 Subject Label** | ‘is ancestor of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-137 Object Label** | ‘is ancestor of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-138 Is Ancestor of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘ancestor of is in’ 플래그가 설정된 경우), ‘is ancestor of links’ 레코드는 ‘ancestor of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-139 Conclusion Count** | ‘is ancestor of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘ancestor of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-140 Stated Count** | ‘is ancestor of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘ancestor of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-141 Name** | ‘is classmate of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is classmate of ”, 이어서 ‘object label’. |
| **DR-142 Is Classmate of is in** | ‘is classmate of links’ 레코드의 ‘is classmate of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘classmate of is in’에 해당하는 경우에 참입니다. |
| **DR-143 Is Classmate of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘classmate of is in’ 플래그가 설정된 경우), ‘is classmate of links’ 레코드는 ‘classmate of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-144 Symmetric is on** | ‘is classmate of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-145 Is Classmate of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘classmate of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is classmate of links’ 레코드는 ‘classmate of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-146 Pair Key** | ‘is classmate of links’ 레코드의 ‘pair key’ 값은 다음과 같이 계산됩니다: ‘subject’, 이어서 “|”, 이어서 ‘object’. |
| **DR-147 Reverse Pair Key** | ‘is classmate of links’ 레코드의 ‘reverse pair key’ 값은 다음과 같이 계산됩니다: ‘object’, 이어서 “|”, 이어서 ‘subject’. |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | ‘is classmate of links’ 레코드의 ‘is classmate of from is classmate of links reversed count’ 값은 해당 ‘is classmate of links’ 레코드에 연결된 ‘is classmate of links’ 레코드 중 ‘classmate of holds reversed’에 해당하는 것의 개수입니다. |
| **DR-149 Is Classmate of Holds** | 다음 중 하나 이상에 해당하는 경우(‘classmate of stated here’ 플래그가 설정된 경우 또는 ‘is classmate of from is classmate of links reversed count’ 값이 0보다 큰 경우), ‘is classmate of links’ 레코드는 ‘classmate of holds’에 해당하는 것으로 간주됩니다. |
| **DR-150 Is Classmate of is Concluded** | 다음 모두에 해당하는 경우(‘classmate of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is classmate of links’ 레코드는 ‘classmate of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-151 Subject Label** | ‘is classmate of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-152 Object Label** | ‘is classmate of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-153 Is Classmate of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘classmate of is in’ 플래그가 설정된 경우), ‘is classmate of links’ 레코드는 ‘classmate of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-154 Conclusion Count** | ‘is classmate of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘classmate of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-155 Stated Count** | ‘is classmate of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘classmate of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-156 Name** | ‘plays at link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ plays at ”, 이어서 ‘object label’. |
| **DR-157 Plays At is in** | ‘plays at link’ 레코드의 ‘plays at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-158 Plays At Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘plays at is in’ 플래그가 설정된 경우), ‘plays at link’ 레코드는 ‘plays at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-159 Plays At is Concluded** | 다음 모두에 해당하는 경우(‘plays at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘plays at link’ 레코드는 ‘plays at is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-160 Subject Label** | ‘plays at link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-161 Object Label** | ‘plays at link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-162 Plays At is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘plays at is in’ 플래그가 설정된 경우), ‘plays at link’ 레코드는 ‘plays at is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-163 Conclusion Count** | ‘plays at link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘plays at is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-164 Stated Count** | ‘plays at link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘plays at is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-165 Name** | ‘teaches link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ teaches ”, 이어서 ‘object label’. |
| **DR-166 Teaches is in** | ‘teaches link’ 레코드의 ‘teaches is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-167 Teaches Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches is in’ 플래그가 설정된 경우), ‘teaches link’ 레코드는 ‘teaches holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-168 Teaches is Concluded** | 다음 모두에 해당하는 경우(‘teaches holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘teaches link’ 레코드는 ‘teaches is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-169 Subject Label** | ‘teaches link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-170 Object Label** | ‘teaches link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-171 Teaches is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches is in’ 플래그가 설정된 경우), ‘teaches link’ 레코드는 ‘teaches is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-172 Conclusion Count** | ‘teaches link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘teaches is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-173 Stated Count** | ‘teaches link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘teaches is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-174 Attends Links Conclusion Count** | ‘reasoning’ 레코드의 ‘attends links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘attends links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-175 Attends Links Stated Count** | ‘reasoning’ 레코드의 ‘attends links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘attends links’ 레코드의 총 ‘stated count’입니다. |
| **DR-176 Individuals Conclusion Count** | ‘reasoning’ 레코드의 ‘individuals conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-177 Individuals Stated Count** | ‘reasoning’ 레코드의 ‘individuals stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘stated count’입니다. |
| **DR-178 Is Ancestor of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is ancestor of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is ancestor of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-179 Is Ancestor of Links Stated Count** | ‘reasoning’ 레코드의 ‘is ancestor of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is ancestor of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-180 Is Classmate of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is classmate of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is classmate of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-181 Is Classmate of Links Stated Count** | ‘reasoning’ 레코드의 ‘is classmate of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is classmate of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-182 Is Friend of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is friend of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is friend of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-183 Is Friend of Links Stated Count** | ‘reasoning’ 레코드의 ‘is friend of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is friend of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-184 Is Grandparent of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is grandparent of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is grandparent of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-185 Is Grandparent of Links Stated Count** | ‘reasoning’ 레코드의 ‘is grandparent of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is grandparent of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-186 Is Parent of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is parent of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-187 Is Parent of Links Contradiction Count** | ‘reasoning’ 레코드의 ‘is parent of links contradiction count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘contradiction count’입니다. |
| **DR-188 Is Parent of Links Stated Count** | ‘reasoning’ 레코드의 ‘is parent of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-189 Is Sibling of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is sibling of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is sibling of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-190 Is Sibling of Links Stated Count** | ‘reasoning’ 레코드의 ‘is sibling of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is sibling of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-191 Is Spouse of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is spouse of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-192 Is Spouse of Links Stated Count** | ‘reasoning’ 레코드의 ‘is spouse of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-193 Plays At Links Conclusion Count** | ‘reasoning’ 레코드의 ‘plays at links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-194 Plays At Links Stated Count** | ‘reasoning’ 레코드의 ‘plays at links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘stated count’입니다. |
| **DR-195 Teaches Links Conclusion Count** | ‘reasoning’ 레코드의 ‘teaches links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-196 Teaches Links Stated Count** | ‘reasoning’ 레코드의 ‘teaches links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches links’ 레코드의 총 ‘stated count’입니다. |
| **DR-197 Count of Stated Facts** | ‘reasoning’ 레코드의 ‘count of stated facts’ 값은 다음과 같이 계산됩니다: ‘attends links stated count’ 더하기 ‘individuals stated count’ 더하기 ‘is ancestor of links stated count’ 더하기 ‘is classmate of links stated count’ 더하기 ‘is friend of links stated count’ 더하기 ‘is grandparent of links stated count’ 더하기 ‘is parent of links stated count’ 더하기 ‘is sibling of links stated count’ 더하기 ‘is spouse of links stated count’ 더하기 ‘plays at links stated count’ 더하기 ‘teaches links stated count’. |
| **DR-198 Count of Conclusions** | ‘reasoning’ 레코드의 ‘count of conclusions’ 값은 다음과 같이 계산됩니다: ‘attends links conclusion count’ 더하기 ‘individuals conclusion count’ 더하기 ‘is ancestor of links conclusion count’ 더하기 ‘is classmate of links conclusion count’ 더하기 ‘is friend of links conclusion count’ 더하기 ‘is grandparent of links conclusion count’ 더하기 ‘is parent of links conclusion count’ 더하기 ‘is sibling of links conclusion count’ 더하기 ‘is spouse of links conclusion count’ 더하기 ‘plays at links conclusion count’ 더하기 ‘teaches links conclusion count’. |
| **DR-199 Count of Contradictions** | ‘reasoning’ 레코드의 ‘count of contradictions’ 값은 같은 레코드의 ‘is parent of links contradiction count’ 값과 같습니다. |
| **DR-200 Count of Violations** | ‘reasoning’ 레코드의 ‘count of violations’ 값은 다음과 같이 계산됩니다: 0. |
| **DR-201 Is Consistent** | 다음 모두에 해당하는 경우(‘count of contradictions’ 값이 0인 경우 및 ‘count of violations’ 값이 0인 경우), ‘reasoning’ 레코드는 ‘consistent’에 해당하는 것으로 간주됩니다. |
| **DR-202 Name** | ‘is grandparent of paths’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ is grandparent of ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. |
| **DR-203 Path Start** | ‘is grandparent of paths’ 레코드의 ‘path start’ 값은 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. |
| **DR-204 Middle** | ‘is grandparent of paths’ 레코드의 ‘middle’ 값은 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. |
| **DR-205 Lower Start** | ‘is grandparent of paths’ 레코드의 ‘lower start’ 값은 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. |
| **DR-206 Path End** | ‘is grandparent of paths’ 레코드의 ‘path end’ 값은 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. |
| **DR-207 Upper Holds** | ‘is grandparent of paths’ 레코드의 ‘upper holds’ 값은 연결된 ‘upper’ 레코드가 ‘parent of holds’에 해당하는 경우에 참입니다. |
| **DR-208 Lower Holds** | ‘is grandparent of paths’ 레코드의 ‘lower holds’ 값은 연결된 ‘lower’ 레코드가 ‘parent of holds’에 해당하는 경우에 참입니다. |
| **DR-209 Meets** | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘is grandparent of paths’ 레코드는 ‘meets’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-210 Chain is on** | ‘is grandparent of paths’ 레코드의 ‘chain is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-211 Holds** | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘lower holds’ 플래그가 설정된 경우), ‘is grandparent of paths’ 레코드는 ‘holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-212 Is Grandparent of is in** | ‘is grandparent of paths’ 레코드의 ‘is grandparent of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘grandparent of is in’에 해당하는 경우에 참입니다. |
| **DR-213 Is Grandparent of Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우), ‘is grandparent of paths’ 레코드는 ‘grandparent of holds’에 해당하는 것으로 간주됩니다. |
| **DR-214 Pair Key** | ‘is grandparent of paths’ 레코드의 ‘pair key’ 값은 다음과 같이 계산됩니다: ‘path start’, 이어서 “|”, 이어서 ‘path end’. |
| **DR-215 Reverse Pair Key** | ‘is grandparent of paths’ 레코드의 ‘reverse pair key’ 값은 다음과 같이 계산됩니다: ‘path end’, 이어서 “|”, 이어서 ‘path start’. |
| **DR-216 Path Start Label** | ‘is grandparent of paths’ 레코드의 ‘path start label’ 값은 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. |
| **DR-217 Middle Label** | ‘is grandparent of paths’ 레코드의 ‘middle label’ 값은 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. |
| **DR-218 Path End Label** | ‘is grandparent of paths’ 레코드의 ‘path end label’ 값은 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. |

## 5 스키마 추적성

_표현식 열은 문서 표기법으로 적은 규칙의 정의입니다.
룰북에 저장된 것과 같은 논리를 비즈니스 독자를 위해 풀어 쓴 것입니다._

| 스키마 요소 | 종류 | 표현식 |
|----------------|------|------------|
| **Individuals.Name** | 수식 | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | 수식 | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | 집계 | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | 조회 | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | 수식 | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | 수식 | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | 집계 | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | 수식 | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | 수식 | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | 조회 | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | 집계 | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | 수식 | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | 집계 | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | 수식 | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | 조회 | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | 수식 | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | 수식 | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | 집계 | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | 수식 | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | 집계 | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | 수식 | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | 수식 | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | 수식 | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | 수식 | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | 수식 | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | 수식 | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | 수식 | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | 수식 | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | 수식 | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | 수식 | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | 수식 | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | 수식 | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | 조회 | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | 조회 | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | 조회 | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | 수식 | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | 수식 | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | 조회 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | 수식 | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | 수식 | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | 수식 | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | 수식 | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | 수식 | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | 집계 | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | 조회 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | 수식 | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | 수식 | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | 수식 | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | 수식 | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | 수식 | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | 수식 | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | 수식 | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | 조회 | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | 수식 | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | 조회 | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | 조회 | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | 수식 | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | 수식 | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | 수식 | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | 수식 | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | 조회 | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | 수식 | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | 조회 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | 수식 | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | 수식 | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | 수식 | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | 집계 | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | 수식 | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | 수식 | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | 수식 | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | 수식 | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | 수식 | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | 조회 | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | 수식 | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | 조회 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | 수식 | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | 수식 | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | 수식 | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | 집계 | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | 수식 | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | 수식 | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | 수식 | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | 수식 | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | 수식 | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | 조회 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | 수식 | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | 수식 | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | 수식 | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | 집계 | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | 수식 | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | 수식 | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | 수식 | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | 수식 | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | 수식 | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | 조회 | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | 수식 | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | 조회 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | 수식 | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | 수식 | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | 수식 | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | 집계 | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | 수식 | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | 수식 | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | 수식 | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | 수식 | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | 수식 | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | 조회 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | 수식 | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | 수식 | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | 수식 | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | 집계 | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | 수식 | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | 집계 | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | 조회 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | 수식 | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | 수식 | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | 수식 | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | 수식 | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | 수식 | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | 조회 | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | 수식 | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | 조회 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | 수식 | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | 수식 | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | 수식 | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | 집계 | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | 수식 | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | 수식 | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | 수식 | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | 수식 | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | 수식 | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | 수식 | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | 조회 | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | 수식 | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | 수식 | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | 수식 | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | 수식 | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | 수식 | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | 수식 | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | 조회 | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | 수식 | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | 수식 | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | 수식 | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | 수식 | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | 수식 | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | 집계 | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | 집계 | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | 집계 | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | 집계 | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | 집계 | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | 집계 | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | 집계 | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | 집계 | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | 집계 | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | 집계 | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | 집계 | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | 집계 | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | 집계 | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | 집계 | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | 집계 | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | 집계 | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | 집계 | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | 집계 | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | 집계 | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | 집계 | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | 집계 | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | 집계 | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | 집계 | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | 수식 | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | 수식 | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | 수식 | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | 수식 | `0` |
| **Reasoning.IsConsistent** | 수식 | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | 수식 | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | 조회 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | 조회 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | 조회 | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | 조회 | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | 조회 | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | 조회 | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | 수식 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | 조회 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | 수식 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | 조회 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | 수식 | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | 수식 | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | 수식 | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | 조회 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | 조회 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | 조회 | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — **Ronald G. Ross**가 만든, **SBVR** 관례를 따르는 선언형 비즈니스 규칙 표기법 — 은(는) 곧 제공됩니다. 그때까지 이 페이지는 일반 문서를 보여 줍니다. [www.RonRoss.info](https://www.RonRoss.info)
