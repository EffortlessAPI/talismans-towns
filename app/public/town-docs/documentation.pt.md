# 📘 Effortless Towns, with a rulebook underneath — Documentação

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Regras de negócio declarativas geradas a partir do livro de regras. Cada
> enunciado expressa uma verdade do domínio de negócio — não é um procedimento
> nem um imperativo. As fórmulas do livro de regras são a única fonte da verdade;
> este documento é a sua leitura em linguagem clara.

## 1 Vocabulário de negócio

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Determinado por prioridade: o individual ID se o label está vazio; em todos os outros casos, o label. | _The individual's label, or its id when it has none._ |
| Label | Um atributo definido. | _Its rdfs:label._ |
| Is Stated Bandstand | Verdadeiro quando uma cadeia vazia. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Verdadeiro quando uma cadeia vazia. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Verdadeiro quando uma cadeia vazia. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Verdadeiro quando uma cadeia vazia. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Verdadeiro quando uma cadeia vazia. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Verdadeiro quando uma cadeia vazia. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Um atributo definido. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Um atributo definido. | _hasAddress._ |
| Has Favorite Color | Um atributo definido. | _hasFavoriteColor._ |
| Has Grade Level | Um atributo definido. | _hasGradeLevel._ |
| Has Role | Um atributo definido. | _hasRole._ |
| Is Juggler | Verdadeiro quando uma cadeia vazia. | _isJuggler._ |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | Verdadeiro quando o indicador “stated bandstand” está ativado. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | O número de attends links do individual que satisfazem: holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e o attends as object count é maior que 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “stated school” está ativado ou o indicador “school by domain” está ativado. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | O número de attends links do individual que satisfazem: holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e pelo menos uma das seguintes é verdadeira: o attends as subject count é maior que 0; o has grade level tem valor; ou o has role tem valor. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “stated student” está ativado ou o indicador “student by domain” está ativado. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Obtido do reasoning vinculado. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | O número de attends links do individual que satisfazem: holds e são subject is student. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “school” está ativado e o big school count é pelo menos o big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | O número de attends links do individual que satisfazem: holds e são object is big school. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | Verdadeiro quando o big school student count é maior que 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “school” está ativado. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “stated building” está ativado ou o indicador “building by subclass” está ativado. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | O número de attends links do individual que satisfazem: holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “building” está ativado e o empty building count é 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | O número de is sibling of links do individual que são sibling of holds. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e pelo menos uma das seguintes é verdadeira: o is sibling of as subject count é maior que 0; o has address tem valor; o has favorite color tem valor; ou o is juggler, seguido de uma cadeia vazia tem valor. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “student” está ativado. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “stated person” está ativado; o indicador “person by domain” está ativado; ou o indicador “person by subclass” está ativado. | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | Verdadeiro quando o indicador “stated teacher” está ativado. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “bandstand” está ativado e o indicador “stated bandstand” não está ativado. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “building” está ativado e o indicador “stated building” não está ativado. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “person” está ativado e o indicador “stated person” não está ativado. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “school” está ativado e o indicador “stated school” não está ativado. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “student” está ativado e o indicador “stated student” não está ativado. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “teacher” está ativado e o indicador “stated teacher” não está ativado. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | Calculado como o número das seguintes condições que se verificam: o indicador “bandstand concluded” está ativado; o indicador “big school” está ativado; o indicador “big school student” está ativado; o indicador “building concluded” está ativado; o indicador “empty building” está ativado; o indicador “person concluded” está ativado; o indicador “school concluded” está ativado; o indicador “student concluded” está ativado; e o indicador “teacher concluded” está ativado. | _How many conclusions are counted on this row._ |
| Stated Count | Calculado como o número das seguintes condições que se verificam: o indicador “stated bandstand” está ativado; o indicador “stated building” está ativado; o indicador “stated person” está ativado; o indicador “stated school” está ativado; o indicador “stated student” está ativado; o indicador “stated teacher” está ativado; o has address tem valor; o has favorite color tem valor; o has grade level tem valor; o has role tem valor; e o is juggler, seguido de uma cadeia vazia tem valor. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is parent of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Verdadeiro quando uma cadeia vazia. | — |
| Is Stated As Inverse | Verdadeiro quando uma cadeia vazia. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Verdadeiro quando o reasoning vinculado é um child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Verdadeiro quando o reasoning vinculado é um parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Verdadeiro quando pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; e o subject não é o object ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado e o indicador “child of is in” está ativado. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent of is in” está ativado ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; e o subject não é o object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Verdadeiro quando o reasoning vinculado é um ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “ancestor of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado; o indicador “ancestor of is in” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | Calculado como o subject, seguido de “|”, seguido de o object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como o object, seguido de “|”, seguido de o subject. | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “child of holds reversed” está ativado e o indicador “stated as inverse” não está ativado. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “parent of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | O número de is spouse of links do is parent of links que são spouse of holds. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “disjoint is on” está ativado; o indicador “parent of holds” está ativado; e o is parent of meets is spouse of count é maior que 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | O name do subject vinculado do is parent of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is parent of links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado e o indicador “child of is in” está ativado. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent of is in” está ativado. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Calculado como o número das seguintes condições que se verificam: o indicador “child of is concluded reversed” está ativado e o indicador “parent of is concluded” está ativado. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determinado por prioridade: 1 se o indicador “parent of clashes is spouse of” está ativado; em todos os outros casos, 0. | _How many contradictions this row shows._ |
| Stated Count | Calculado como o número das seguintes condições que se verificam: o indicador “child of is stated and in” está ativado e o indicador “parent of is stated and in” está ativado. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ attends ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Verdadeiro quando uma cadeia vazia. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Verdadeiro quando o reasoning vinculado é in. | _Whether attends is part of the ontology._ |
| Attends Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “attends is in” está ativado. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Verdadeiro quando o subject vinculado é um student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Verdadeiro quando o object vinculado é um big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “attends holds” está ativado e o indicador “stated” não está ativado. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do attends link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do attends link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “attends is in” está ativado. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “attends is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “attends is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is friend of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Verdadeiro quando uma cadeia vazia. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Verdadeiro quando o reasoning vinculado é um friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “friend of is in” está ativado. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “friend of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Calculado como o subject, seguido de “|”, seguido de o object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como o object, seguido de “|”, seguido de o subject. | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | O número de is friend of links do is friend of links que são friend of holds reversed. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “friend of stated here” está ativado ou o is friend of from is friend of links reversed count é maior que 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “friend of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is friend of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is friend of links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “friend of is in” está ativado. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “friend of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “friend of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is spouse of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Verdadeiro quando uma cadeia vazia. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Verdadeiro quando o reasoning vinculado é um spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse of is in” está ativado. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “spouse of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Calculado como o subject, seguido de “|”, seguido de o object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como o object, seguido de “|”, seguido de o subject. | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | O número de is spouse of links do is spouse of links que são spouse of holds reversed. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “spouse of stated here” está ativado ou o is spouse of from is spouse of links reversed count é maior que 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “spouse of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is spouse of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is spouse of links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse of is in” está ativado. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “spouse of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “spouse of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is grandparent of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Verdadeiro quando uma cadeia vazia. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Verdadeiro quando o reasoning vinculado é um grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “grandparent of is in” está ativado. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | Calculado como o subject, seguido de “|”, seguido de o object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como o object, seguido de “|”, seguido de o subject. | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | O número de is grandparent of paths do is grandparent of links que são grandparent of holds. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “grandparent of stated here” está ativado ou o is grandparent of from is grandparent of paths count é maior que 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “grandparent of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is grandparent of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is grandparent of links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “grandparent of is in” está ativado. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “grandparent of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “grandparent of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is sibling of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Verdadeiro quando uma cadeia vazia. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Verdadeiro quando o reasoning vinculado é um sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “sibling of is in” está ativado. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “sibling of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Calculado como o subject, seguido de “|”, seguido de o object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como o object, seguido de “|”, seguido de o subject. | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | O número de is sibling of links do is sibling of links que são sibling of holds reversed. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “sibling of stated here” está ativado ou o is sibling of from is sibling of links reversed count é maior que 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “sibling of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is sibling of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is sibling of links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “sibling of is in” está ativado. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “sibling of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “sibling of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is ancestor of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Verdadeiro quando uma cadeia vazia. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Verdadeiro quando o reasoning vinculado é um ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “ancestor of is in” está ativado. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | Calculado como o subject, seguido de “|”, seguido de o object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como o object, seguido de “|”, seguido de o subject. | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | O número de is parent of links do is ancestor of links que são ancestor of holds. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “ancestor of stated here” está ativado ou o is ancestor of from is parent of links count é maior que 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Um atributo definido. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | O número de vw is ancestor of links closure where holds directly relacionados a o is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “holds directly” está ativado ou tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado e o is ancestor of reach count é maior que 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “ancestor of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is ancestor of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is ancestor of links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “ancestor of is in” está ativado. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “ancestor of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “ancestor of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ is classmate of ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Verdadeiro quando uma cadeia vazia. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Verdadeiro quando o reasoning vinculado é um classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “classmate of is in” está ativado. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “classmate of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Calculado como o subject, seguido de “|”, seguido de o object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como o object, seguido de “|”, seguido de o subject. | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | O número de is classmate of links do is classmate of links que são classmate of holds reversed. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Verdadeiro quando pelo menos uma das seguintes é verdadeira: o indicador “classmate of stated here” está ativado ou o is classmate of from is classmate of links reversed count é maior que 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “classmate of holds” está ativado e o indicador “stated” não está ativado. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do is classmate of links. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do is classmate of links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “classmate of is in” está ativado. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “classmate of is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “classmate of is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ plays at ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Verdadeiro quando uma cadeia vazia. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Verdadeiro quando o reasoning vinculado é in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “plays at is in” está ativado. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “plays at holds” está ativado e o indicador “stated” não está ativado. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do plays at link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do plays at link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “plays at is in” está ativado. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “plays at is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “plays at is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Calculado como o subject label, seguido de “ teaches ”, seguido de o object label. | _The row in words._ |
| Subject | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Is Stated | Verdadeiro quando uma cadeia vazia. | — |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Verdadeiro quando o reasoning vinculado é in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches is in” está ativado. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “teaches holds” está ativado e o indicador “stated” não está ativado. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | O name do subject vinculado do teaches link. | _The name of the individual the row begins at._ |
| Object Label | O name do object vinculado do teaches link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches is in” está ativado. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Determinado por prioridade: 1 se o indicador “teaches is concluded” está ativado; em todos os outros casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridade: 1 se o indicador “teaches is stated and in” está ativado; em todos os outros casos, 0. | _How many facts this row states._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Table** | Um ERB table é identificado pelo seu table name. | — |
| Table Name | Um atributo definido. | — |
| Ontology Role | Um atributo definido. | — |
| Ontology Label | Um atributo definido. | — |
| Rdfs Label | Um atributo definido. | — |
| Subject Field | Um atributo definido. | — |
| Object Field | Um atributo definido. | — |
| Value Field | Um atributo definido. | — |
| Stated Field | Um atributo definido. | — |
| Inverse Label | Um atributo definido. | — |
| Inverse Rdfs Label | Um atributo definido. | — |
| Inverse Stated Field | Um atributo definido. | — |
| Is Symmetric | Verdadeiro quando uma cadeia vazia. | — |
| Is Transitive | Verdadeiro quando uma cadeia vazia. | — |
| Is Functional | Verdadeiro quando uma cadeia vazia. | — |
| Is Irreflexive | Verdadeiro quando uma cadeia vazia. | — |
| Is Asymmetric | Verdadeiro quando uma cadeia vazia. | — |
| Sub Property of | Um atributo definido. | — |
| Disjoint With | Um atributo definido. | — |
| Chain of | Um atributo definido. | — |
| Domain Class | Um atributo definido. | — |
| Range Class | Um atributo definido. | — |

<details open>
<summary>Dados de exemplo</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Field** | Um ERB field é identificado pelo seu ERB table. | — |
| ERB Table | Um atributo definido. | — |
| Field Name | Um atributo definido. | — |
| Ontology Role | Um atributo definido. | — |
| Ontology Label | Um atributo definido. | — |
| Type of | Um atributo definido. | — |
| Rdfs Label | Um atributo definido. | — |
| Disjoint Classes | Um atributo definido. | — |
| Rows are Distinct | Verdadeiro quando uma cadeia vazia. | — |
| Is Functional | Verdadeiro quando uma cadeia vazia. | — |
| Is Symmetric | Verdadeiro quando uma cadeia vazia. | — |
| Is Transitive | Verdadeiro quando uma cadeia vazia. | — |
| Is Irreflexive | Verdadeiro quando uma cadeia vazia. | — |
| Is Asymmetric | Verdadeiro quando uma cadeia vazia. | — |
| Sub Property of | Um atributo definido. | — |
| Disjoint With | Um atributo definido. | — |
| Domain Class | Um atributo definido. | — |
| Range Class | Um atributo definido. | — |
| Intersection of | Um atributo definido. | — |
| On Property | Um atributo definido. | — |
| On Inverse | Verdadeiro quando uma cadeia vazia. | — |
| Has Value | Um atributo definido. | — |
| Some Values From | Um atributo definido. | — |
| Min Count | Um atributo definido. | — |
| On Class | Um atributo definido. | — |

<details open>
<summary>Dados de exemplo</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Um atributo definido. | — |
| Predicate | Um atributo definido. | — |
| Object | Um atributo definido. | — |
| Object is Literal | Verdadeiro quando uma cadeia vazia. | — |
| Datatype | Um atributo definido. | — |
| Turtle | Um atributo definido. | — |

<details open>
<summary>Dados de exemplo</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Vocabulary** | Um vocabulary é identificado pelo seu label. | — |
| Label | Um atributo definido. | — |
| Namespace | Um atributo definido. | — |

<details open>
<summary>Dados de exemplo</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | Um vocabulary link é identificado pelo seu thing. | — |
| Thing | Um atributo definido. | — |
| Property | Um atributo definido. | — |
| Relation | Um atributo definido. | — |
| Vocabulary | Um atributo definido. | — |
| Local Name | Um atributo definido. | — |
| Outside Label | Um atributo definido. | — |

<details open>
<summary>Dados de exemplo</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Verdadeiro quando uma cadeia vazia. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Verdadeiro quando uma cadeia vazia. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Verdadeiro quando uma cadeia vazia. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Verdadeiro quando uma cadeia vazia. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Verdadeiro quando uma cadeia vazia. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Verdadeiro quando uma cadeia vazia. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Verdadeiro quando uma cadeia vazia. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Verdadeiro quando uma cadeia vazia. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Verdadeiro quando uma cadeia vazia. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Verdadeiro quando uma cadeia vazia. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Verdadeiro quando uma cadeia vazia. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Verdadeiro quando uma cadeia vazia. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Verdadeiro quando uma cadeia vazia. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Verdadeiro quando uma cadeia vazia. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Verdadeiro quando uma cadeia vazia. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Verdadeiro quando uma cadeia vazia. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Verdadeiro quando uma cadeia vazia. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Verdadeiro quando uma cadeia vazia. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Verdadeiro quando uma cadeia vazia. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | Um atributo definido. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | O total de conclusion count entre os attends links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | O total de stated count entre os attends links relacionados a o reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | O total de conclusion count entre os individuals relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | O total de stated count entre os individuals relacionados a o reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | O total de conclusion count entre os is ancestor of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | O total de stated count entre os is ancestor of links relacionados a o reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | O total de conclusion count entre os is classmate of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | O total de stated count entre os is classmate of links relacionados a o reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | O total de conclusion count entre os is friend of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | O total de stated count entre os is friend of links relacionados a o reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | O total de conclusion count entre os is grandparent of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | O total de stated count entre os is grandparent of links relacionados a o reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | O total de conclusion count entre os is parent of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | O total de contradiction count entre os is parent of links relacionados a o reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | O total de stated count entre os is parent of links relacionados a o reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | O total de conclusion count entre os is sibling of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | O total de stated count entre os is sibling of links relacionados a o reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | O total de conclusion count entre os is spouse of links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | O total de stated count entre os is spouse of links relacionados a o reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | O total de conclusion count entre os plays at links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | O total de stated count entre os plays at links relacionados a o reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | O total de conclusion count entre os teaches links relacionados a o reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | O total de stated count entre os teaches links relacionados a o reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | Calculado como o attends links stated count mais o individuals stated count mais o is ancestor of links stated count mais o is classmate of links stated count mais o is friend of links stated count mais o is grandparent of links stated count mais o is parent of links stated count mais o is sibling of links stated count mais o is spouse of links stated count mais o plays at links stated count mais o teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Calculado como o attends links conclusion count mais o individuals conclusion count mais o is ancestor of links conclusion count mais o is classmate of links conclusion count mais o is friend of links conclusion count mais o is grandparent of links conclusion count mais o is parent of links conclusion count mais o is sibling of links conclusion count mais o is spouse of links conclusion count mais o plays at links conclusion count mais o teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Igual a is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Calculado como 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Verdadeiro quando tudo o que segue é verdadeiro: o count of contradictions é 0 e o count of violations é 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Dados de exemplo</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Calculado como o path start label, seguido de “ is grandparent of ”, seguido de o path end label, seguido de “ through ”, seguido de o middle label. | _The row in words._ |
| Upper | Um atributo definido. | _The row that makes isParentOf true._ |
| Lower | Um atributo definido. | _The row that makes isParentOf true._ |
| Path Start | O subject do upper vinculado do is grandparent of paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | O object do upper vinculado do is grandparent of paths. | _Where the isParentOf fact ends._ |
| Lower Start | O subject do lower vinculado do is grandparent of paths. | _Where the isParentOf fact begins._ |
| Path End | O object do lower vinculado do is grandparent of paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Verdadeiro quando o upper vinculado é um parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Verdadeiro quando o lower vinculado é um parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Um atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadeiro quando tudo o que segue é verdadeiro: o middle é o lower start e o path start não é o path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Verdadeiro quando o reasoning vinculado é on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “meets” está ativado; o indicador “chain is on” está ativado; o indicador “upper holds” está ativado; e o indicador “lower holds” está ativado. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Verdadeiro quando o reasoning vinculado é um grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Verdadeiro quando tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “grandparent of is in” está ativado. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | Calculado como o path start, seguido de “|”, seguido de o path end. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como o path end, seguido de “|”, seguido de o path start. | _The row's two ends the other way round._ |
| Path Start Label | O subject label do upper vinculado do is grandparent of paths. | _The name of the individual the path begins at._ |
| Middle Label | O object label do upper vinculado do is grandparent of paths. | _The name of the individual the path passes through._ |
| Path End Label | O object label do lower vinculado do is grandparent of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Dados de exemplo</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ marca uma coluna calculada._

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Um atributo definido. | _link (a property's fact) or class (a membership)._ |
| Term | Um atributo definido. | _The property or the class._ |
| Words | Um atributo definido. | _The term in words: its label where the ontology gives one._ |
| Table Name | Um atributo definido. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Um atributo definido. | _The field holding who the fact is said of._ |
| Object Field | Um atributo definido. | _The field holding what it links to; none for a class._ |
| Holds Field | Um atributo definido. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Um atributo definido. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Um atributo definido. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Um atributo definido. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Dados de exemplo</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Um atributo definido. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Um atributo definido. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Um atributo definido. | _The table whose rows can fail it._ |
| Subject Field | Um atributo definido. | _The field holding the first individual._ |
| Object Field | Um atributo definido. | _The field holding the second; none for classes._ |
| Flag Field | Um atributo definido. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Dados de exemplo</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Um atributo definido. | _What it says._ |
| Why | Um atributo definido. | _Why no formula reads it._ |

| Termo | Descrição | Comentário narrativo |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Um atributo definido. | _The class in words._ |
| Intersection of | Um atributo definido. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Um atributo definido. | _The property the definition asks about._ |
| On Inverse | Verdadeiro quando uma cadeia vazia. | _TRUE when the property is read backwards._ |
| Has Value | Um atributo definido. | _The value, or the individual, the property must have._ |
| Some Values From | Um atributo definido. | _The class at least one of the property's values must be of._ |
| Min Count | Um atributo definido. | _The least number of the property's values._ |
| Min Count From | Um atributo definido. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Um atributo definido. | _The class the counted values must be of._ |
| Max Count | Um atributo definido. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Verdadeiro quando uma cadeia vazia. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>Dados de exemplo</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 Tipos de fatos

- um **is parent of links** pode referenciar um **individual**
- um **attends link** pode referenciar um **individual**
- um **is friend of links** pode referenciar um **individual**
- um **is spouse of links** pode referenciar um **individual**
- um **is grandparent of links** pode referenciar um **individual**
- um **is sibling of links** pode referenciar um **individual**
- um **is ancestor of links** pode referenciar um **individual**
- um **is classmate of links** pode referenciar um **individual**
- um **plays at link** pode referenciar um **individual**
- um **teaches link** pode referenciar um **individual**
- um **is grandparent of paths** pode referenciar um **is parent of links**

## 2b Regras de alcançabilidade

_Uma regra de alcançabilidade é um fecho transitivo: relações que valem não só
diretamente, mas por qualquer cadeia da mesma relação. As arestas afirmadas são a
única fonte da verdade; as inferidas são suas consequências necessárias._

- **Is Ancestor of Closure** — um is ancestor of links é alcançável a partir de outro pela relação **is ancestor of**
  quando o segundo pode ser alcançado a partir do primeiro seguindo uma ou mais arestas **is ancestor of**
  (do seu subject para o seu object), seja afirmada diretamente ou alcançada transitivamente.
  - Uma aresta é **afirmada** quando existe diretamente em is ancestor of links; é **inferida**
    quando nenhuma aresta direta a enuncia, mas ela decorre de uma cadeia de arestas afirmadas.
  - A **distância em saltos** de um par alcançável é o comprimento da cadeia mais curta
    (1 para uma aresta afirmada diretamente).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Regras operativas

_Ainda não há regras operativas. Campos obrigatórios e chaves estrangeiras implicam
automaticamente regras `deve` estruturais; para declarar obrigações semânticas
(`deve` / `não deve` / `deveria`), adicione uma tabela **Constraints** cujas linhas
apontem para campos booleanos calculados. Consulte o README da ferramenta._

## 4 Regras definidoras

_Todos os enunciados expressam verdades do domínio de negócio; não são procedimentos
nem imperativos. Evita-se «se e somente se» em favor de «somente se», para que uma
necessidade unidirecional não seja confundida com uma equivalência. Uma marca
**⚠︎ mecânica** sinaliza uma regra cuja redação determinista é fiel mas
dura — um sinal para uma reescrita opcional, não um defeito._

| ID | Regra declarativa |
|----|------------------|
| **DR-1 Name** | O campo “name” do individual é determinado pela seguinte prioridade:<br>1. o individual ID, se o label está vazio;<br>2. em todos os outros casos, o label. |
| **DR-2 Is Bandstand** | Um individual é considerado um bandstand somente se o individual é considerado um stated bandstand. |
| **DR-3 Attends As Object Count** | Um individual: attends as object count é o número de attends links do individual que satisfazem: holds. |
| **DR-4 Domain Range is on** | Um individual: domain range is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-5 Is School by Domain** | Um individual é considerado um school by domain se tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e o attends as object count é maior que 0. |
| **DR-6 Is School** | Um individual é considerado um school se pelo menos uma das seguintes é verdadeira: o indicador “stated school” está ativado ou o indicador “school by domain” está ativado. |
| **DR-7 Attends As Subject Count** | Um individual: attends as subject count é o número de attends links do individual que satisfazem: holds. |
| **DR-8 Is Student by Domain** | Um individual é considerado um student by domain se tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e pelo menos uma das seguintes é verdadeira: o attends as subject count é maior que 0; o has grade level tem valor; ou o has role tem valor. |
| **DR-9 Is Student** | Um individual é considerado um student se pelo menos uma das seguintes é verdadeira: o indicador “stated student” está ativado ou o indicador “student by domain” está ativado. |
| **DR-10 Big School Min Size** | Um individual: big school min size — obtido do reasoning vinculado. |
| **DR-11 Big School Count** | Um individual: big school count é o número de attends links do individual que satisfazem: holds e são subject is student. |
| **DR-12 Is Big School** | Um individual é considerado um big school se tudo o que segue é verdadeiro: o indicador “school” está ativado e o big school count é pelo menos o big school min size. |
| **DR-13 Big School Student Count** | Um individual: big school student count é o número de attends links do individual que satisfazem: holds e são object is big school. |
| **DR-14 Is Big School Student** | Um individual é considerado um big school student se o big school student count é maior que 0. |
| **DR-15 Subclass is on** | Um individual: subclass is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-16 Is Building by Subclass** | Um individual é considerado um building by subclass se tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “school” está ativado. |
| **DR-17 Is Building** | Um individual é considerado building se pelo menos uma das seguintes é verdadeira: o indicador “stated building” está ativado ou o indicador “building by subclass” está ativado. |
| **DR-18 Empty Building Count** | Um individual: empty building count é o número de attends links do individual que satisfazem: holds. |
| **DR-19 Is Empty Building** | Um individual é considerado empty building se tudo o que segue é verdadeiro: o indicador “building” está ativado e o empty building count é 0. |
| **DR-20 Is Sibling of As Subject Count** | Um individual: is sibling of as subject count é o número de is sibling of links do individual que são sibling of holds. |
| **DR-21 Is Person by Domain** | Um individual é considerado um person by domain se tudo o que segue é verdadeiro: o indicador “domain range is on” está ativado e pelo menos uma das seguintes é verdadeira: o is sibling of as subject count é maior que 0; o has address tem valor; o has favorite color tem valor; ou o is juggler, seguido de uma cadeia vazia tem valor. |
| **DR-22 Is Person by Subclass** | Um individual é considerado um person by subclass se tudo o que segue é verdadeiro: o indicador “subclass is on” está ativado e o indicador “student” está ativado. |
| **DR-23 Is Person** | Um individual é considerado um person se pelo menos uma das seguintes é verdadeira: o indicador “stated person” está ativado; o indicador “person by domain” está ativado; ou o indicador “person by subclass” está ativado. |
| **DR-24 Is Teacher** | Um individual é considerado um teacher somente se o individual é considerado um stated teacher. |
| **DR-25 Is Bandstand Concluded** | Um individual é considerado bandstand concluded se tudo o que segue é verdadeiro: o indicador “bandstand” está ativado e o indicador “stated bandstand” não está ativado. |
| **DR-26 Is Building Concluded** | Um individual é considerado building concluded se tudo o que segue é verdadeiro: o indicador “building” está ativado e o indicador “stated building” não está ativado. |
| **DR-27 Is Person Concluded** | Um individual é considerado person concluded se tudo o que segue é verdadeiro: o indicador “person” está ativado e o indicador “stated person” não está ativado. |
| **DR-28 Is School Concluded** | Um individual é considerado school concluded se tudo o que segue é verdadeiro: o indicador “school” está ativado e o indicador “stated school” não está ativado. |
| **DR-29 Is Student Concluded** | Um individual é considerado student concluded se tudo o que segue é verdadeiro: o indicador “student” está ativado e o indicador “stated student” não está ativado. |
| **DR-30 Is Teacher Concluded** | Um individual é considerado teacher concluded se tudo o que segue é verdadeiro: o indicador “teacher” está ativado e o indicador “stated teacher” não está ativado. |
| **DR-31 Conclusion Count** | Um individual: conclusion count é calculado como o número das seguintes condições que se verificam: o indicador “bandstand concluded” está ativado; o indicador “big school” está ativado; o indicador “big school student” está ativado; o indicador “building concluded” está ativado; o indicador “empty building” está ativado; o indicador “person concluded” está ativado; o indicador “school concluded” está ativado; o indicador “student concluded” está ativado; e o indicador “teacher concluded” está ativado. |
| **DR-32 Stated Count** | Um individual: stated count é calculado como o número das seguintes condições que se verificam: o indicador “stated bandstand” está ativado; o indicador “stated building” está ativado; o indicador “stated person” está ativado; o indicador “stated school” está ativado; o indicador “stated student” está ativado; o indicador “stated teacher” está ativado; o has address tem valor; o has favorite color tem valor; o has grade level tem valor; o has role tem valor; e o is juggler, seguido de uma cadeia vazia tem valor. |
| **DR-33 Name** | Um is parent of links: name é calculado como o subject label, seguido de “ is parent of ”, seguido de o object label. |
| **DR-34 Is Child of is in** | Um is parent of links: is child of is in é verdadeiro quando o reasoning vinculado é um child of is in. |
| **DR-35 Is Parent of is in** | Um is parent of links: is parent of is in é verdadeiro quando o reasoning vinculado é um parent of is in. |
| **DR-36 Inverse is on** | Um is parent of links: inverse is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-37 Is Child of Holds Reversed** | Um is parent of links é considerado child of holds reversed se pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; e o subject não é o object ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado e o indicador “child of is in” está ativado. |
| **DR-38 Is Parent of Holds** | Um is parent of links é considerado um parent of holds se pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent of is in” está ativado ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; e o subject não é o object. |
| **DR-39 Is Ancestor of is in** | Um is parent of links: is ancestor of is in é verdadeiro quando o reasoning vinculado é um ancestor of is in. |
| **DR-40 Subproperty is on** | Um is parent of links: subproperty is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-41 Is Ancestor of Holds** | Um is parent of links é considerado um ancestor of holds se pelo menos uma das seguintes é verdadeira: tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “ancestor of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object ou tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado; o indicador “ancestor of is in” está ativado; o indicador “child of is in” está ativado; o indicador “parent of is in” está ativado; o indicador “inverse is on” está ativado; o indicador “subproperty is on” está ativado; e o subject não é o object. |
| **DR-42 Pair Key** | Um is parent of links: pair key é calculado como o subject, seguido de “|”, seguido de o object. |
| **DR-43 Reverse Pair Key** | Um is parent of links: reverse pair key é calculado como o object, seguido de “|”, seguido de o subject. |
| **DR-44 Is Child of is Concluded Reversed** | Um is parent of links é considerado child of is concluded reversed se tudo o que segue é verdadeiro: o indicador “child of holds reversed” está ativado e o indicador “stated as inverse” não está ativado. |
| **DR-45 Is Parent of is Concluded** | Um is parent of links é considerado parent of is concluded se tudo o que segue é verdadeiro: o indicador “parent of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-46 Is Parent of Meets is Spouse of Count** | Um is parent of links: is parent of meets is spouse of count é o número de is spouse of links do is parent of links que são spouse of holds. |
| **DR-47 Disjoint is on** | Um is parent of links: disjoint is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-48 Is Parent of Clashes is Spouse of** | Um is parent of links é considerado um parent of clashes is spouse of se tudo o que segue é verdadeiro: o indicador “disjoint is on” está ativado; o indicador “parent of holds” está ativado; e o is parent of meets is spouse of count é maior que 0. |
| **DR-49 Subject Label** | Um is parent of links: subject label é o name do subject vinculado. |
| **DR-50 Object Label** | Um is parent of links: object label é o name do object vinculado. |
| **DR-51 Is Child of is Stated and in** | Um is parent of links é considerado um child of is stated and in se tudo o que segue é verdadeiro: o indicador “stated as inverse” está ativado e o indicador “child of is in” está ativado. |
| **DR-52 Is Parent of is Stated and in** | Um is parent of links é considerado um parent of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “parent of is in” está ativado. |
| **DR-53 Conclusion Count** | Um is parent of links: conclusion count é calculado como o número das seguintes condições que se verificam: o indicador “child of is concluded reversed” está ativado e o indicador “parent of is concluded” está ativado. |
| **DR-54 Contradiction Count** | O campo “contradiction count” do is parent of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “parent of clashes is spouse of” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-55 Stated Count** | Um is parent of links: stated count é calculado como o número das seguintes condições que se verificam: o indicador “child of is stated and in” está ativado e o indicador “parent of is stated and in” está ativado. |
| **DR-56 Name** | Um attends link: name é calculado como o subject label, seguido de “ attends ”, seguido de o object label. |
| **DR-57 Attends is in** | Um attends link: attends is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-58 Attends Holds** | Um attends link é considerado como satisfazendo: holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “attends is in” está ativado. |
| **DR-59 Subject is Student** | Um attends link: subject is student é verdadeiro quando o subject vinculado é um student. |
| **DR-60 Object is Big School** | Um attends link: object is big school é verdadeiro quando o object vinculado é um big school. |
| **DR-61 Attends is Concluded** | Um attends link é considerado como satisfazendo: is concluded se tudo o que segue é verdadeiro: o indicador “attends holds” está ativado e o indicador “stated” não está ativado. |
| **DR-62 Subject Label** | Um attends link: subject label é o name do subject vinculado. |
| **DR-63 Object Label** | Um attends link: object label é o name do object vinculado. |
| **DR-64 Attends is Stated and in** | Um attends link é considerado como satisfazendo: is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “attends is in” está ativado. |
| **DR-65 Conclusion Count** | O campo “conclusion count” do attends link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “attends is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-66 Stated Count** | O campo “stated count” do attends link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “attends is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-67 Name** | Um is friend of links: name é calculado como o subject label, seguido de “ is friend of ”, seguido de o object label. |
| **DR-68 Is Friend of is in** | Um is friend of links: is friend of is in é verdadeiro quando o reasoning vinculado é um friend of is in. |
| **DR-69 Is Friend of Stated Here** | Um is friend of links é considerado um friend of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “friend of is in” está ativado. |
| **DR-70 Symmetric is on** | Um is friend of links: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-71 Is Friend of Holds Reversed** | Um is friend of links é considerado friend of holds reversed se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “friend of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. |
| **DR-72 Pair Key** | Um is friend of links: pair key é calculado como o subject, seguido de “|”, seguido de o object. |
| **DR-73 Reverse Pair Key** | Um is friend of links: reverse pair key é calculado como o object, seguido de “|”, seguido de o subject. |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | Um is friend of links: is friend of from is friend of links reversed count é o número de is friend of links do is friend of links que são friend of holds reversed. |
| **DR-75 Is Friend of Holds** | Um is friend of links é considerado um friend of holds se pelo menos uma das seguintes é verdadeira: o indicador “friend of stated here” está ativado ou o is friend of from is friend of links reversed count é maior que 0. |
| **DR-76 Is Friend of is Concluded** | Um is friend of links é considerado friend of is concluded se tudo o que segue é verdadeiro: o indicador “friend of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-77 Subject Label** | Um is friend of links: subject label é o name do subject vinculado. |
| **DR-78 Object Label** | Um is friend of links: object label é o name do object vinculado. |
| **DR-79 Is Friend of is Stated and in** | Um is friend of links é considerado um friend of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “friend of is in” está ativado. |
| **DR-80 Conclusion Count** | O campo “conclusion count” do is friend of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “friend of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-81 Stated Count** | O campo “stated count” do is friend of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “friend of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-82 Name** | Um is spouse of links: name é calculado como o subject label, seguido de “ is spouse of ”, seguido de o object label. |
| **DR-83 Is Spouse of is in** | Um is spouse of links: is spouse of is in é verdadeiro quando o reasoning vinculado é um spouse of is in. |
| **DR-84 Is Spouse of Stated Here** | Um is spouse of links é considerado um spouse of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse of is in” está ativado. |
| **DR-85 Symmetric is on** | Um is spouse of links: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-86 Is Spouse of Holds Reversed** | Um is spouse of links é considerado spouse of holds reversed se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “spouse of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. |
| **DR-87 Pair Key** | Um is spouse of links: pair key é calculado como o subject, seguido de “|”, seguido de o object. |
| **DR-88 Reverse Pair Key** | Um is spouse of links: reverse pair key é calculado como o object, seguido de “|”, seguido de o subject. |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | Um is spouse of links: is spouse of from is spouse of links reversed count é o número de is spouse of links do is spouse of links que são spouse of holds reversed. |
| **DR-90 Is Spouse of Holds** | Um is spouse of links é considerado um spouse of holds se pelo menos uma das seguintes é verdadeira: o indicador “spouse of stated here” está ativado ou o is spouse of from is spouse of links reversed count é maior que 0. |
| **DR-91 Is Spouse of is Concluded** | Um is spouse of links é considerado spouse of is concluded se tudo o que segue é verdadeiro: o indicador “spouse of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-92 Subject Label** | Um is spouse of links: subject label é o name do subject vinculado. |
| **DR-93 Object Label** | Um is spouse of links: object label é o name do object vinculado. |
| **DR-94 Is Spouse of is Stated and in** | Um is spouse of links é considerado um spouse of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “spouse of is in” está ativado. |
| **DR-95 Conclusion Count** | O campo “conclusion count” do is spouse of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “spouse of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-96 Stated Count** | O campo “stated count” do is spouse of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “spouse of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-97 Name** | Um is grandparent of links: name é calculado como o subject label, seguido de “ is grandparent of ”, seguido de o object label. |
| **DR-98 Is Grandparent of is in** | Um is grandparent of links: is grandparent of is in é verdadeiro quando o reasoning vinculado é um grandparent of is in. |
| **DR-99 Is Grandparent of Stated Here** | Um is grandparent of links é considerado um grandparent of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “grandparent of is in” está ativado. |
| **DR-100 Pair Key** | Um is grandparent of links: pair key é calculado como o subject, seguido de “|”, seguido de o object. |
| **DR-101 Reverse Pair Key** | Um is grandparent of links: reverse pair key é calculado como o object, seguido de “|”, seguido de o subject. |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | Um is grandparent of links: is grandparent of from is grandparent of paths count é o número de is grandparent of paths do is grandparent of links que são grandparent of holds. |
| **DR-103 Is Grandparent of Holds** | Um is grandparent of links é considerado um grandparent of holds se pelo menos uma das seguintes é verdadeira: o indicador “grandparent of stated here” está ativado ou o is grandparent of from is grandparent of paths count é maior que 0. |
| **DR-104 Is Grandparent of is Concluded** | Um is grandparent of links é considerado grandparent of is concluded se tudo o que segue é verdadeiro: o indicador “grandparent of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-105 Subject Label** | Um is grandparent of links: subject label é o name do subject vinculado. |
| **DR-106 Object Label** | Um is grandparent of links: object label é o name do object vinculado. |
| **DR-107 Is Grandparent of is Stated and in** | Um is grandparent of links é considerado um grandparent of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “grandparent of is in” está ativado. |
| **DR-108 Conclusion Count** | O campo “conclusion count” do is grandparent of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “grandparent of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-109 Stated Count** | O campo “stated count” do is grandparent of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “grandparent of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-110 Name** | Um is sibling of links: name é calculado como o subject label, seguido de “ is sibling of ”, seguido de o object label. |
| **DR-111 Is Sibling of is in** | Um is sibling of links: is sibling of is in é verdadeiro quando o reasoning vinculado é um sibling of is in. |
| **DR-112 Is Sibling of Stated Here** | Um is sibling of links é considerado um sibling of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “sibling of is in” está ativado. |
| **DR-113 Symmetric is on** | Um is sibling of links: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-114 Is Sibling of Holds Reversed** | Um is sibling of links é considerado sibling of holds reversed se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “sibling of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. |
| **DR-115 Pair Key** | Um is sibling of links: pair key é calculado como o subject, seguido de “|”, seguido de o object. |
| **DR-116 Reverse Pair Key** | Um is sibling of links: reverse pair key é calculado como o object, seguido de “|”, seguido de o subject. |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | Um is sibling of links: is sibling of from is sibling of links reversed count é o número de is sibling of links do is sibling of links que são sibling of holds reversed. |
| **DR-118 Is Sibling of Holds** | Um is sibling of links é considerado um sibling of holds se pelo menos uma das seguintes é verdadeira: o indicador “sibling of stated here” está ativado ou o is sibling of from is sibling of links reversed count é maior que 0. |
| **DR-119 Is Sibling of is Concluded** | Um is sibling of links é considerado sibling of is concluded se tudo o que segue é verdadeiro: o indicador “sibling of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-120 Subject Label** | Um is sibling of links: subject label é o name do subject vinculado. |
| **DR-121 Object Label** | Um is sibling of links: object label é o name do object vinculado. |
| **DR-122 Is Sibling of is Stated and in** | Um is sibling of links é considerado um sibling of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “sibling of is in” está ativado. |
| **DR-123 Conclusion Count** | O campo “conclusion count” do is sibling of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “sibling of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-124 Stated Count** | O campo “stated count” do is sibling of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “sibling of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-125 Name** | Um is ancestor of links: name é calculado como o subject label, seguido de “ is ancestor of ”, seguido de o object label. |
| **DR-126 Is Ancestor of is in** | Um is ancestor of links: is ancestor of is in é verdadeiro quando o reasoning vinculado é um ancestor of is in. |
| **DR-127 Is Ancestor of Stated Here** | Um is ancestor of links é considerado um ancestor of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “ancestor of is in” está ativado. |
| **DR-128 Pair Key** | Um is ancestor of links: pair key é calculado como o subject, seguido de “|”, seguido de o object. |
| **DR-129 Reverse Pair Key** | Um is ancestor of links: reverse pair key é calculado como o object, seguido de “|”, seguido de o subject. |
| **DR-130 Is Ancestor of From is Parent of Links Count** | Um is ancestor of links: is ancestor of from is parent of links count é o número de is parent of links do is ancestor of links que são ancestor of holds. |
| **DR-131 Holds Directly** | Um is ancestor of links é considerado como satisfazendo: directly se pelo menos uma das seguintes é verdadeira: o indicador “ancestor of stated here” está ativado ou o is ancestor of from is parent of links count é maior que 0. |
| **DR-132 Is Ancestor of Reach Count** | Um is ancestor of links: is ancestor of reach count é o número de vw is ancestor of links closure where holds directly relacionados a o is ancestor of links. |
| **DR-133 Transitive is on** | Um is ancestor of links: transitive is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-134 Is Ancestor of Holds** | Um is ancestor of links é considerado um ancestor of holds se pelo menos uma das seguintes é verdadeira: o indicador “holds directly” está ativado ou tudo o que segue é verdadeiro: o indicador “transitive is on” está ativado e o is ancestor of reach count é maior que 0. |
| **DR-135 Is Ancestor of is Concluded** | Um is ancestor of links é considerado ancestor of is concluded se tudo o que segue é verdadeiro: o indicador “ancestor of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-136 Subject Label** | Um is ancestor of links: subject label é o name do subject vinculado. |
| **DR-137 Object Label** | Um is ancestor of links: object label é o name do object vinculado. |
| **DR-138 Is Ancestor of is Stated and in** | Um is ancestor of links é considerado um ancestor of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “ancestor of is in” está ativado. |
| **DR-139 Conclusion Count** | O campo “conclusion count” do is ancestor of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “ancestor of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-140 Stated Count** | O campo “stated count” do is ancestor of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “ancestor of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-141 Name** | Um is classmate of links: name é calculado como o subject label, seguido de “ is classmate of ”, seguido de o object label. |
| **DR-142 Is Classmate of is in** | Um is classmate of links: is classmate of is in é verdadeiro quando o reasoning vinculado é um classmate of is in. |
| **DR-143 Is Classmate of Stated Here** | Um is classmate of links é considerado um classmate of stated here se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “classmate of is in” está ativado. |
| **DR-144 Symmetric is on** | Um is classmate of links: symmetric is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-145 Is Classmate of Holds Reversed** | Um is classmate of links é considerado classmate of holds reversed se tudo o que segue é verdadeiro: o indicador “stated” está ativado; o indicador “classmate of is in” está ativado; o indicador “symmetric is on” está ativado; e o subject não é o object. |
| **DR-146 Pair Key** | Um is classmate of links: pair key é calculado como o subject, seguido de “|”, seguido de o object. |
| **DR-147 Reverse Pair Key** | Um is classmate of links: reverse pair key é calculado como o object, seguido de “|”, seguido de o subject. |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | Um is classmate of links: is classmate of from is classmate of links reversed count é o número de is classmate of links do is classmate of links que são classmate of holds reversed. |
| **DR-149 Is Classmate of Holds** | Um is classmate of links é considerado um classmate of holds se pelo menos uma das seguintes é verdadeira: o indicador “classmate of stated here” está ativado ou o is classmate of from is classmate of links reversed count é maior que 0. |
| **DR-150 Is Classmate of is Concluded** | Um is classmate of links é considerado classmate of is concluded se tudo o que segue é verdadeiro: o indicador “classmate of holds” está ativado e o indicador “stated” não está ativado. |
| **DR-151 Subject Label** | Um is classmate of links: subject label é o name do subject vinculado. |
| **DR-152 Object Label** | Um is classmate of links: object label é o name do object vinculado. |
| **DR-153 Is Classmate of is Stated and in** | Um is classmate of links é considerado um classmate of is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “classmate of is in” está ativado. |
| **DR-154 Conclusion Count** | O campo “conclusion count” do is classmate of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “classmate of is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-155 Stated Count** | O campo “stated count” do is classmate of links é determinado pela seguinte prioridade:<br>1. 1, se o indicador “classmate of is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-156 Name** | Um plays at link: name é calculado como o subject label, seguido de “ plays at ”, seguido de o object label. |
| **DR-157 Plays At is in** | Um plays at link: plays at is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-158 Plays At Holds** | Um plays at link é considerado como satisfazendo: at holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “plays at is in” está ativado. |
| **DR-159 Plays At is Concluded** | Um plays at link é considerado como satisfazendo: at is concluded se tudo o que segue é verdadeiro: o indicador “plays at holds” está ativado e o indicador “stated” não está ativado. |
| **DR-160 Subject Label** | Um plays at link: subject label é o name do subject vinculado. |
| **DR-161 Object Label** | Um plays at link: object label é o name do object vinculado. |
| **DR-162 Plays At is Stated and in** | Um plays at link é considerado como satisfazendo: at is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “plays at is in” está ativado. |
| **DR-163 Conclusion Count** | O campo “conclusion count” do plays at link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “plays at is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-164 Stated Count** | O campo “stated count” do plays at link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “plays at is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-165 Name** | Um teaches link: name é calculado como o subject label, seguido de “ teaches ”, seguido de o object label. |
| **DR-166 Teaches is in** | Um teaches link: teaches is in é verdadeiro quando o reasoning vinculado é in. |
| **DR-167 Teaches Holds** | Um teaches link é considerado como satisfazendo: holds se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches is in” está ativado. |
| **DR-168 Teaches is Concluded** | Um teaches link é considerado como satisfazendo: is concluded se tudo o que segue é verdadeiro: o indicador “teaches holds” está ativado e o indicador “stated” não está ativado. |
| **DR-169 Subject Label** | Um teaches link: subject label é o name do subject vinculado. |
| **DR-170 Object Label** | Um teaches link: object label é o name do object vinculado. |
| **DR-171 Teaches is Stated and in** | Um teaches link é considerado como satisfazendo: is stated and in se tudo o que segue é verdadeiro: o indicador “stated” está ativado e o indicador “teaches is in” está ativado. |
| **DR-172 Conclusion Count** | O campo “conclusion count” do teaches link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “teaches is concluded” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-173 Stated Count** | O campo “stated count” do teaches link é determinado pela seguinte prioridade:<br>1. 1, se o indicador “teaches is stated and in” está ativado;<br>2. em todos os outros casos, 0. |
| **DR-174 Attends Links Conclusion Count** | Um reasoning: attends links conclusion count é o total de conclusion count entre os attends links relacionados a o reasoning. |
| **DR-175 Attends Links Stated Count** | Um reasoning: attends links stated count é o total de stated count entre os attends links relacionados a o reasoning. |
| **DR-176 Individuals Conclusion Count** | Um reasoning: individuals conclusion count é o total de conclusion count entre os individuals relacionados a o reasoning. |
| **DR-177 Individuals Stated Count** | Um reasoning: individuals stated count é o total de stated count entre os individuals relacionados a o reasoning. |
| **DR-178 Is Ancestor of Links Conclusion Count** | Um reasoning: is ancestor of links conclusion count é o total de conclusion count entre os is ancestor of links relacionados a o reasoning. |
| **DR-179 Is Ancestor of Links Stated Count** | Um reasoning: is ancestor of links stated count é o total de stated count entre os is ancestor of links relacionados a o reasoning. |
| **DR-180 Is Classmate of Links Conclusion Count** | Um reasoning: is classmate of links conclusion count é o total de conclusion count entre os is classmate of links relacionados a o reasoning. |
| **DR-181 Is Classmate of Links Stated Count** | Um reasoning: is classmate of links stated count é o total de stated count entre os is classmate of links relacionados a o reasoning. |
| **DR-182 Is Friend of Links Conclusion Count** | Um reasoning: is friend of links conclusion count é o total de conclusion count entre os is friend of links relacionados a o reasoning. |
| **DR-183 Is Friend of Links Stated Count** | Um reasoning: is friend of links stated count é o total de stated count entre os is friend of links relacionados a o reasoning. |
| **DR-184 Is Grandparent of Links Conclusion Count** | Um reasoning: is grandparent of links conclusion count é o total de conclusion count entre os is grandparent of links relacionados a o reasoning. |
| **DR-185 Is Grandparent of Links Stated Count** | Um reasoning: is grandparent of links stated count é o total de stated count entre os is grandparent of links relacionados a o reasoning. |
| **DR-186 Is Parent of Links Conclusion Count** | Um reasoning: is parent of links conclusion count é o total de conclusion count entre os is parent of links relacionados a o reasoning. |
| **DR-187 Is Parent of Links Contradiction Count** | Um reasoning: is parent of links contradiction count é o total de contradiction count entre os is parent of links relacionados a o reasoning. |
| **DR-188 Is Parent of Links Stated Count** | Um reasoning: is parent of links stated count é o total de stated count entre os is parent of links relacionados a o reasoning. |
| **DR-189 Is Sibling of Links Conclusion Count** | Um reasoning: is sibling of links conclusion count é o total de conclusion count entre os is sibling of links relacionados a o reasoning. |
| **DR-190 Is Sibling of Links Stated Count** | Um reasoning: is sibling of links stated count é o total de stated count entre os is sibling of links relacionados a o reasoning. |
| **DR-191 Is Spouse of Links Conclusion Count** | Um reasoning: is spouse of links conclusion count é o total de conclusion count entre os is spouse of links relacionados a o reasoning. |
| **DR-192 Is Spouse of Links Stated Count** | Um reasoning: is spouse of links stated count é o total de stated count entre os is spouse of links relacionados a o reasoning. |
| **DR-193 Plays At Links Conclusion Count** | Um reasoning: plays at links conclusion count é o total de conclusion count entre os plays at links relacionados a o reasoning. |
| **DR-194 Plays At Links Stated Count** | Um reasoning: plays at links stated count é o total de stated count entre os plays at links relacionados a o reasoning. |
| **DR-195 Teaches Links Conclusion Count** | Um reasoning: teaches links conclusion count é o total de conclusion count entre os teaches links relacionados a o reasoning. |
| **DR-196 Teaches Links Stated Count** | Um reasoning: teaches links stated count é o total de stated count entre os teaches links relacionados a o reasoning. |
| **DR-197 Count of Stated Facts** | Um reasoning: count of stated facts é calculado como o attends links stated count mais o individuals stated count mais o is ancestor of links stated count mais o is classmate of links stated count mais o is friend of links stated count mais o is grandparent of links stated count mais o is parent of links stated count mais o is sibling of links stated count mais o is spouse of links stated count mais o plays at links stated count mais o teaches links stated count. |
| **DR-198 Count of Conclusions** | Um reasoning: count of conclusions é calculado como o attends links conclusion count mais o individuals conclusion count mais o is ancestor of links conclusion count mais o is classmate of links conclusion count mais o is friend of links conclusion count mais o is grandparent of links conclusion count mais o is parent of links conclusion count mais o is sibling of links conclusion count mais o is spouse of links conclusion count mais o plays at links conclusion count mais o teaches links conclusion count. |
| **DR-199 Count of Contradictions** | Um reasoning: count of contradictions é igual a is parent of links contradiction count. |
| **DR-200 Count of Violations** | Um reasoning: count of violations é calculado como 0. |
| **DR-201 Is Consistent** | Um reasoning é considerado consistent se tudo o que segue é verdadeiro: o count of contradictions é 0 e o count of violations é 0. |
| **DR-202 Name** | Um is grandparent of paths: name é calculado como o path start label, seguido de “ is grandparent of ”, seguido de o path end label, seguido de “ through ”, seguido de o middle label. |
| **DR-203 Path Start** | Um is grandparent of paths: path start é o subject do upper vinculado. |
| **DR-204 Middle** | Um is grandparent of paths: middle é o object do upper vinculado. |
| **DR-205 Lower Start** | Um is grandparent of paths: lower start é o subject do lower vinculado. |
| **DR-206 Path End** | Um is grandparent of paths: path end é o object do lower vinculado. |
| **DR-207 Upper Holds** | Um is grandparent of paths: upper holds é verdadeiro quando o upper vinculado é um parent of holds. |
| **DR-208 Lower Holds** | Um is grandparent of paths: lower holds é verdadeiro quando o lower vinculado é um parent of holds. |
| **DR-209 Meets** | Um is grandparent of paths é considerado como satisfazendo: se tudo o que segue é verdadeiro: o middle é o lower start e o path start não é o path end. |
| **DR-210 Chain is on** | Um is grandparent of paths: chain is on é verdadeiro quando o reasoning vinculado é on. |
| **DR-211 Holds** | Um is grandparent of paths é considerado como satisfazendo: se tudo o que segue é verdadeiro: o indicador “meets” está ativado; o indicador “chain is on” está ativado; o indicador “upper holds” está ativado; e o indicador “lower holds” está ativado. |
| **DR-212 Is Grandparent of is in** | Um is grandparent of paths: is grandparent of is in é verdadeiro quando o reasoning vinculado é um grandparent of is in. |
| **DR-213 Is Grandparent of Holds** | Um is grandparent of paths é considerado um grandparent of holds se tudo o que segue é verdadeiro: o indicador “holds” está ativado e o indicador “grandparent of is in” está ativado. |
| **DR-214 Pair Key** | Um is grandparent of paths: pair key é calculado como o path start, seguido de “|”, seguido de o path end. |
| **DR-215 Reverse Pair Key** | Um is grandparent of paths: reverse pair key é calculado como o path end, seguido de “|”, seguido de o path start. |
| **DR-216 Path Start Label** | Um is grandparent of paths: path start label é o subject label do upper vinculado. |
| **DR-217 Middle Label** | Um is grandparent of paths: middle label é o object label do upper vinculado. |
| **DR-218 Path End Label** | Um is grandparent of paths: path end label é o object label do lower vinculado. |

## 5 Rastreabilidade ao esquema

_A coluna de expressão é a definição da regra em notação Documentação —
a mesma lógica que o livro de regras armazena, escrita para um leitor de negócio._

| Elemento do esquema | Tipo | Expressão |
|----------------|------|------------|
| **Individuals.Name** | fórmula | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | fórmula | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | agregado | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | consulta | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | fórmula | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | fórmula | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | agregado | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | fórmula | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | fórmula | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | consulta | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | agregado | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | fórmula | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | agregado | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | fórmula | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | consulta | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | fórmula | `And(SubclassIsOn, IsSchool)` |
| **Individuals.IsBuilding** | fórmula | `If(Or(IsStatedBuilding, IsBuildingBySubclass), True())` |
| **Individuals.EmptyBuildingCount** | agregado | `Count(AttendsLinks via Object)` |
| **Individuals.IsEmptyBuilding** | fórmula | `If(And(IsBuilding, EmptyBuildingCount = 0), True())` |
| **Individuals.IsSiblingOfAsSubjectCount** | agregado | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsPersonByDomain** | fórmula | `And(DomainRangeIsOn, Or(IsSiblingOfAsSubjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | fórmula | `And(SubclassIsOn, IsStudent)` |
| **Individuals.IsPerson** | fórmula | `If(Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass), True())` |
| **Individuals.IsTeacher** | fórmula | `If(IsStatedTeacher, True())` |
| **Individuals.IsBandstandConcluded** | fórmula | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | fórmula | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | fórmula | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | fórmula | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | fórmula | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | fórmula | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.ConclusionCount** | fórmula | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | fórmula | `If(IsStatedBandstand, 1, 0) + If(IsStatedBuilding, 1, 0) + If(IsStatedPerson, 1, 0) + If(IsStatedSchool, 1, 0) + If(IsStatedStudent, 1, 0) + If(IsStatedTeacher, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | consulta | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | consulta | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | consulta | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | fórmula | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | fórmula | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | consulta | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | consulta | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | fórmula | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | fórmula | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | fórmula | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | agregado | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | consulta | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | fórmula | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | fórmula | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | fórmula | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | fórmula | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | fórmula | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | fórmula | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | fórmula | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | consulta | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | fórmula | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | consulta | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | consulta | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | fórmula | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | fórmula | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | fórmula | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | fórmula | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | consulta | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | fórmula | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | fórmula | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | agregado | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | fórmula | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | fórmula | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | fórmula | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | fórmula | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | fórmula | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | consulta | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | fórmula | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | fórmula | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | agregado | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | fórmula | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | fórmula | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | fórmula | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | fórmula | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | fórmula | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | consulta | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | fórmula | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | agregado | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | fórmula | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | fórmula | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | fórmula | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | fórmula | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | fórmula | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | consulta | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | fórmula | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | fórmula | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | agregado | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | fórmula | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | fórmula | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | fórmula | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | fórmula | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | fórmula | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | consulta | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | fórmula | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | agregado | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | fórmula | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | agregado | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | consulta | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | fórmula | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | fórmula | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | fórmula | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | fórmula | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | fórmula | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | consulta | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | fórmula | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | consulta | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | fórmula | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | agregado | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | fórmula | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | fórmula | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | fórmula | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | fórmula | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | fórmula | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | fórmula | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | consulta | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | fórmula | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | fórmula | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | fórmula | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | fórmula | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | fórmula | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | fórmula | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | consulta | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | fórmula | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | fórmula | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | consulta | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | consulta | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | fórmula | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | fórmula | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | fórmula | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.AttendsLinksConclusionCount** | agregado | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | agregado | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | agregado | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | agregado | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | agregado | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | agregado | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | agregado | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | agregado | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | agregado | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | agregado | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | agregado | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | agregado | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | agregado | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | agregado | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | agregado | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | agregado | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | agregado | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | agregado | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | agregado | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | agregado | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | agregado | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | agregado | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | agregado | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | fórmula | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | fórmula | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | fórmula | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | fórmula | `0` |
| **Reasoning.IsConsistent** | fórmula | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | fórmula | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | consulta | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | consulta | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | consulta | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | consulta | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | consulta | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | consulta | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | fórmula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | consulta | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | consulta | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | fórmula | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | fórmula | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | fórmula | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | consulta | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | consulta | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | consulta | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — a notação declarativa de regras de negócio criada por **Ronald G. Ross**, seguindo as convenções do **SBVR** — chegará em breve. Até lá, esta página mostra a documentação comum. [www.RonRoss.info](https://www.RonRoss.info)
