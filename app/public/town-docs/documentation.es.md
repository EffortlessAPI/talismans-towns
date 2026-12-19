# 📘 Effortless Towns, with a rulebook underneath — Documentación

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Reglas de negocio declarativas generadas a partir del libro de reglas. Cada
> enunciado expresa una verdad del dominio de negocio — no es un procedimiento
> ni un imperativo. Las fórmulas del libro de reglas son la única fuente de la
> verdad; este documento es su lectura en lenguaje claro.

## 1 Vocabulario de negocio

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Determinado por prioridad: el individual ID si el label está vacío; en todos los demás casos, el label. | _The individual's label, or its id when it has none._ |
| Label | Un atributo definido. | _Its rdfs:label._ |
| Is Stated Bandstand | Verdadero cuando una cadena vacía. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Verdadero cuando una cadena vacía. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Verdadero cuando una cadena vacía. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Verdadero cuando una cadena vacía. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Verdadero cuando una cadena vacía. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Verdadero cuando una cadena vacía. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Un atributo definido. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Un atributo definido. | _hasAddress._ |
| Has Favorite Color | Un atributo definido. | _hasFavoriteColor._ |
| Has Grade Level | Un atributo definido. | _hasGradeLevel._ |
| Has Role | Un atributo definido. | _hasRole._ |
| Is Juggler | Verdadero cuando una cadena vacía. | _isJuggler._ |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Bandstand | Verdadero cuando el indicador «stated bandstand» está activado. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | El número de attends links del individual que cumplen: holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Verdadero cuando se cumple todo lo siguiente: el indicador «domain range is on» está activado y el attends as object count es mayor que 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is School | Verdadero cuando se cumple al menos una de las siguientes: el indicador «stated school» está activado o el indicador «school by domain» está activado. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | El número de attends links del individual que cumplen: holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Verdadero cuando se cumple todo lo siguiente: el indicador «domain range is on» está activado y se cumple al menos una de las siguientes: el attends as subject count es mayor que 0; el has grade level tiene valor; o el has role tiene valor. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Student | Verdadero cuando se cumple al menos una de las siguientes: el indicador «stated student» está activado o el indicador «student by domain» está activado. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Tomado del reasoning vinculado. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | El número de attends links del individual que cumplen: holds y son subject is student. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Is Big School | Verdadero cuando se cumple todo lo siguiente: el indicador «school» está activado y el big school count es al menos el big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | El número de attends links del individual que cumplen: holds y son object is big school. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Is Big School Student | Verdadero cuando el big school student count es mayor que 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Verdadero cuando se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «school» está activado. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Is Building | Verdadero cuando se cumple al menos una de las siguientes: el indicador «stated building» está activado o el indicador «building by subclass» está activado. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | El número de attends links del individual que cumplen: holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Is Empty Building | Verdadero cuando se cumple todo lo siguiente: el indicador «building» está activado y el empty building count es 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Sibling of As Subject Count | El número de is sibling of links del individual que son sibling of holds. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Person by Domain | Verdadero cuando se cumple todo lo siguiente: el indicador «domain range is on» está activado y se cumple al menos una de las siguientes: el is sibling of as subject count es mayor que 0; el has address tiene valor; el has favorite color tiene valor; o el is juggler, seguido de una cadena vacía tiene valor. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Verdadero cuando se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «student» está activado. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Is Person | Verdadero cuando se cumple al menos una de las siguientes: el indicador «stated person» está activado; el indicador «person by domain» está activado; o el indicador «person by subclass» está activado. | _TRUE when this individual is a Person: stated, or concluded._ |
| Is Teacher | Verdadero cuando el indicador «stated teacher» está activado. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «bandstand» está activado y el indicador «stated bandstand» no está activado. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «building» está activado y el indicador «stated building» no está activado. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «person» está activado y el indicador «stated person» no está activado. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «school» está activado y el indicador «stated school» no está activado. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «student» está activado y el indicador «stated student» no está activado. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «teacher» está activado y el indicador «stated teacher» no está activado. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Conclusion Count | Calculado como el número de las siguientes condiciones que se cumplen: el indicador «bandstand concluded» está activado; el indicador «big school» está activado; el indicador «big school student» está activado; el indicador «building concluded» está activado; el indicador «empty building» está activado; el indicador «person concluded» está activado; el indicador «school concluded» está activado; el indicador «student concluded» está activado; y el indicador «teacher concluded» está activado. | _How many conclusions are counted on this row._ |
| Stated Count | Calculado como el número de las siguientes condiciones que se cumplen: el indicador «stated bandstand» está activado; el indicador «stated building» está activado; el indicador «stated person» está activado; el indicador «stated school» está activado; el indicador «stated student» está activado; el indicador «stated teacher» está activado; el has address tiene valor; el has favorite color tiene valor; el has grade level tiene valor; el has role tiene valor; y el is juggler, seguido de una cadena vacía tiene valor. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Is Big School ƒ | Big School Student Count ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Is Building ƒ | Empty Building Count ƒ | Is Empty Building ƒ | Is Sibling of As Subject Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Is Person ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | town:bremen-musician-town | — | — | — | — | — | — | 4 | true | true | true | 0 | false | — | 3 | 4 | true | 0 | — | true | true | true | 4 | — | 0 | false | false | — | — | — | true | — | true | — | — | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | town:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | — | 0 | true | false | — | 0 | false | — | 3 | 0 | — | 0 | — | true | false | — | 0 | — | 0 | true | false | true | — | — | — | true | — | — | — | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | town:bremen-musician-town | 3 Market Sq | orange | 3 | — | — | — | 0 | true | false | — | 1 | true | true | 3 | 0 | — | 1 | true | true | false | — | 0 | — | 1 | true | true | true | — | — | — | true | — | true | — | 3 | 3 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is parent of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Verdadero cuando una cadena vacía. | — |
| Is Stated As Inverse | Verdadero cuando una cadena vacía. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Verdadero cuando el reasoning vinculado es un child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Verdadero cuando el reasoning vinculado es un parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Verdadero cuando se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; y el subject no es el object o se cumple todo lo siguiente: el indicador «stated as inverse» está activado y el indicador «child of is in» está activado. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Verdadero cuando se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «parent of is in» está activado o se cumple todo lo siguiente: el indicador «stated as inverse» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; y el subject no es el object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Verdadero cuando el reasoning vinculado es un ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Verdadero cuando se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «ancestor of is in» está activado; el indicador «parent of is in» está activado; el indicador «subproperty is on» está activado; y el subject no es el object o se cumple todo lo siguiente: el indicador «stated as inverse» está activado; el indicador «ancestor of is in» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; el indicador «subproperty is on» está activado; y el subject no es el object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Pair Key | Calculado como el subject, seguido de «|», seguido de el object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como el object, seguido de «|», seguido de el subject. | _The row's two ends the other way round._ |
| Is Child of is Concluded Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «child of holds reversed» está activado y el indicador «stated as inverse» no está activado. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «parent of holds» está activado y el indicador «stated» no está activado. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | El número de is spouse of links del is parent of links que son spouse of holds. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Verdadero cuando se cumple todo lo siguiente: el indicador «disjoint is on» está activado; el indicador «parent of holds» está activado; y el is parent of meets is spouse of count es mayor que 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | El name del subject vinculado del is parent of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is parent of links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated as inverse» está activado y el indicador «child of is in» está activado. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «parent of is in» está activado. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Calculado como el número de las siguientes condiciones que se cumplen: el indicador «child of is concluded reversed» está activado y el indicador «parent of is concluded» está activado. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determinado por prioridad: 1 si el indicador «parent of clashes is spouse of» está activado; en todos los demás casos, 0. | _How many contradictions this row shows._ |
| Stated Count | Calculado como el número de las siguientes condiciones que se cumplen: el indicador «child of is stated and in» está activado y el indicador «parent of is stated and in» está activado. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | true | true | true | Martin\|Donny | Donny\|Martin | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | true | true | true | MsCarter\|Cleo | Cleo\|MsCarter | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | true | true | true | MsCarter\|Rory | Rory\|MsCarter | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « attends », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Verdadero cuando una cadena vacía. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Verdadero cuando el reasoning vinculado es in. | _Whether attends is part of the ontology._ |
| Attends Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «attends is in» está activado. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Verdadero cuando el subject vinculado es un student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Verdadero cuando el object vinculado es un big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «attends holds» está activado y el indicador «stated» no está activado. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del attends link. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del attends link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «attends is in» está activado. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «attends is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «attends is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is friend of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Verdadero cuando una cadena vacía. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Verdadero cuando el reasoning vinculado es un friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «friend of is in» está activado. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «friend of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Calculado como el subject, seguido de «|», seguido de el object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como el object, seguido de «|», seguido de el subject. | _The row's two ends the other way round._ |
| Is Friend of From is Friend of Links Reversed Count | El número de is friend of links del is friend of links que son friend of holds reversed. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «friend of stated here» está activado o el is friend of from is friend of links reversed count es mayor que 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «friend of holds» está activado y el indicador «stated» no está activado. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is friend of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is friend of links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «friend of is in» está activado. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «friend of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «friend of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | Donny\|Cleo | Cleo\|Donny | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | Donny\|Dax | Dax\|Donny | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is spouse of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Verdadero cuando una cadena vacía. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Verdadero cuando el reasoning vinculado es un spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse of is in» está activado. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «spouse of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Calculado como el subject, seguido de «|», seguido de el object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como el object, seguido de «|», seguido de el subject. | _The row's two ends the other way round._ |
| Is Spouse of From is Spouse of Links Reversed Count | El número de is spouse of links del is spouse of links que son spouse of holds reversed. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «spouse of stated here» está activado o el is spouse of from is spouse of links reversed count es mayor que 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «spouse of holds» está activado y el indicador «stated» no está activado. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is spouse of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is spouse of links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse of is in» está activado. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «spouse of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «spouse of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | Martin\|Clara | Clara\|Martin | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | Clara\|Martin | Martin\|Clara | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is grandparent of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Verdadero cuando una cadena vacía. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Verdadero cuando el reasoning vinculado es un grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «grandparent of is in» está activado. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Pair Key | Calculado como el subject, seguido de «|», seguido de el object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como el object, seguido de «|», seguido de el subject. | _The row's two ends the other way round._ |
| Is Grandparent of From is Grandparent of Paths Count | El número de is grandparent of paths del is grandparent of links que son grandparent of holds. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «grandparent of stated here» está activado o el is grandparent of from is grandparent of paths count es mayor que 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «grandparent of holds» está activado y el indicador «stated» no está activado. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is grandparent of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is grandparent of links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «grandparent of is in» está activado. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «grandparent of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «grandparent of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | true | — | Otto\|Donny | Donny\|Otto | 1 | true | true | Otto | Donny | false | 1 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is sibling of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Verdadero cuando una cadena vacía. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Verdadero cuando el reasoning vinculado es un sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «sibling of is in» está activado. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «sibling of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Calculado como el subject, seguido de «|», seguido de el object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como el object, seguido de «|», seguido de el subject. | _The row's two ends the other way round._ |
| Is Sibling of From is Sibling of Links Reversed Count | El número de is sibling of links del is sibling of links que son sibling of holds reversed. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «sibling of stated here» está activado o el is sibling of from is sibling of links reversed count es mayor que 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «sibling of holds» está activado y el indicador «stated» no está activado. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is sibling of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is sibling of links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «sibling of is in» está activado. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «sibling of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «sibling of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | Cleo\|Rory | Rory\|Cleo | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | Rory\|Cleo | Cleo\|Rory | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is ancestor of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Verdadero cuando una cadena vacía. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Verdadero cuando el reasoning vinculado es un ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «ancestor of is in» está activado. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Pair Key | Calculado como el subject, seguido de «|», seguido de el object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como el object, seguido de «|», seguido de el subject. | _The row's two ends the other way round._ |
| Is Ancestor of From is Parent of Links Count | El número de is parent of links del is ancestor of links que son ancestor of holds. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Verdadero cuando se cumple al menos una de las siguientes: el indicador «ancestor of stated here» está activado o el is ancestor of from is parent of links count es mayor que 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Un atributo definido. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | El número de vw is ancestor of links closure where holds directly relacionados con el is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «holds directly» está activado o se cumple todo lo siguiente: el indicador «transitive is on» está activado y el is ancestor of reach count es mayor que 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «ancestor of holds» está activado y el indicador «stated» no está activado. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is ancestor of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is ancestor of links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «ancestor of is in» está activado. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «ancestor of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «ancestor of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary is ancestor of Clara | false | true | — | BremenElementary\|Clara | Clara\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Clara | false | 0 | 0 |
| Bremen Elementary is ancestor of Cleo | false | true | — | BremenElementary\|Cleo | Cleo\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Cleo | false | 0 | 0 |
| Bremen Elementary is ancestor of Dax | false | true | — | BremenElementary\|Dax | Dax\|BremenElementary | 0 | — | 0 | true | — | — | Bremen Elementary | Dax | false | 0 | 0 |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « is classmate of », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Verdadero cuando una cadena vacía. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Verdadero cuando el reasoning vinculado es un classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «classmate of is in» está activado. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «classmate of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Pair Key | Calculado como el subject, seguido de «|», seguido de el object. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como el object, seguido de «|», seguido de el subject. | _The row's two ends the other way round._ |
| Is Classmate of From is Classmate of Links Reversed Count | El número de is classmate of links del is classmate of links que son classmate of holds reversed. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Verdadero cuando se cumple al menos una de las siguientes: el indicador «classmate of stated here» está activado o el is classmate of from is classmate of links reversed count es mayor que 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «classmate of holds» está activado y el indicador «stated» no está activado. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del is classmate of links. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del is classmate of links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «classmate of is in» está activado. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «classmate of is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «classmate of is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « plays at », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Verdadero cuando una cadena vacía. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Verdadero cuando el reasoning vinculado es in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «plays at is in» está activado. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «plays at holds» está activado y el indicador «stated» no está activado. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del plays at link. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del plays at link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «plays at is in» está activado. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «plays at is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «plays at is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Calculado como el subject label, seguido de « teaches », seguido de el object label. | _The row in words._ |
| Subject | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Is Stated | Verdadero cuando una cadena vacía. | — |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Verdadero cuando el reasoning vinculado es in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches is in» está activado. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Verdadero cuando se cumple todo lo siguiente: el indicador «teaches holds» está activado y el indicador «stated» no está activado. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | El name del subject vinculado del teaches link. | _The name of the individual the row begins at._ |
| Object Label | El name del object vinculado del teaches link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Verdadero cuando se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches is in» está activado. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Determinado por prioridad: 1 si el indicador «teaches is concluded» está activado; en todos los demás casos, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinado por prioridad: 1 si el indicador «teaches is stated and in» está activado; en todos los demás casos, 0. | _How many facts this row states._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Table** | Un ERB table se identifica por su table name. | — |
| Table Name | Un atributo definido. | — |
| Ontology Role | Un atributo definido. | — |
| Ontology Label | Un atributo definido. | — |
| Rdfs Label | Un atributo definido. | — |
| Subject Field | Un atributo definido. | — |
| Object Field | Un atributo definido. | — |
| Value Field | Un atributo definido. | — |
| Stated Field | Un atributo definido. | — |
| Inverse Label | Un atributo definido. | — |
| Inverse Rdfs Label | Un atributo definido. | — |
| Inverse Stated Field | Un atributo definido. | — |
| Is Symmetric | Verdadero cuando una cadena vacía. | — |
| Is Transitive | Verdadero cuando una cadena vacía. | — |
| Is Functional | Verdadero cuando una cadena vacía. | — |
| Is Irreflexive | Verdadero cuando una cadena vacía. | — |
| Is Asymmetric | Verdadero cuando una cadena vacía. | — |
| Sub Property of | Un atributo definido. | — |
| Disjoint With | Un atributo definido. | — |
| Chain of | Un atributo definido. | — |
| Domain Class | Un atributo definido. | — |
| Range Class | Un atributo definido. | — |

<details open>
<summary>Datos de ejemplo</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | — |
| AttendsLinks | relationship | attends | attends | Subject | Object | — | IsStated | — | — | — | — | — | — | — | — | — | — | — | Student | School |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Field** | Un ERB field se identifica por su ERB table. | — |
| ERB Table | Un atributo definido. | — |
| Field Name | Un atributo definido. | — |
| Ontology Role | Un atributo definido. | — |
| Ontology Label | Un atributo definido. | — |
| Type of | Un atributo definido. | — |
| Rdfs Label | Un atributo definido. | — |
| Disjoint Classes | Un atributo definido. | — |
| Rows are Distinct | Verdadero cuando una cadena vacía. | — |
| Is Functional | Verdadero cuando una cadena vacía. | — |
| Is Symmetric | Verdadero cuando una cadena vacía. | — |
| Is Transitive | Verdadero cuando una cadena vacía. | — |
| Is Irreflexive | Verdadero cuando una cadena vacía. | — |
| Is Asymmetric | Verdadero cuando una cadena vacía. | — |
| Sub Property of | Un atributo definido. | — |
| Disjoint With | Un atributo definido. | — |
| Domain Class | Un atributo definido. | — |
| Range Class | Un atributo definido. | — |
| Intersection of | Un atributo definido. | — |
| On Property | Un atributo definido. | — |
| On Inverse | Verdadero cuando una cadena vacía. | — |
| Has Value | Un atributo definido. | — |
| Some Values From | Un atributo definido. | — |
| Min Count | Un atributo definido. | — |
| On Class | Un atributo definido. | — |

<details open>
<summary>Datos de ejemplo</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Un atributo definido. | — |
| Predicate | Un atributo definido. | — |
| Object | Un atributo definido. | — |
| Object is Literal | Verdadero cuando una cadena vacía. | — |
| Datatype | Un atributo definido. | — |
| Turtle | Un atributo definido. | — |

<details open>
<summary>Datos de ejemplo</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Vocabulary** | Un vocabulary se identifica por su label. | — |
| Label | Un atributo definido. | — |
| Namespace | Un atributo definido. | — |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | Un vocabulary link se identifica por su thing. | — |
| Thing | Un atributo definido. | — |
| Property | Un atributo definido. | — |
| Relation | Un atributo definido. | — |
| Vocabulary | Un atributo definido. | — |
| Local Name | Un atributo definido. | — |
| Outside Label | Un atributo definido. | — |

<details open>
<summary>Datos de ejemplo</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Verdadero cuando una cadena vacía. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Verdadero cuando una cadena vacía. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Verdadero cuando una cadena vacía. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Verdadero cuando una cadena vacía. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Verdadero cuando una cadena vacía. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Verdadero cuando una cadena vacía. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Verdadero cuando una cadena vacía. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Verdadero cuando una cadena vacía. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Verdadero cuando una cadena vacía. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Verdadero cuando una cadena vacía. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Verdadero cuando una cadena vacía. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Verdadero cuando una cadena vacía. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Verdadero cuando una cadena vacía. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Verdadero cuando una cadena vacía. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Verdadero cuando una cadena vacía. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Verdadero cuando una cadena vacía. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Verdadero cuando una cadena vacía. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Verdadero cuando una cadena vacía. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Verdadero cuando una cadena vacía. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Big School Min Size | Un atributo definido. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | El total de conclusion count entre los attends links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | El total de stated count entre los attends links relacionados con el reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | El total de conclusion count entre los individuals relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | El total de stated count entre los individuals relacionados con el reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | El total de conclusion count entre los is ancestor of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | El total de stated count entre los is ancestor of links relacionados con el reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | El total de conclusion count entre los is classmate of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | El total de stated count entre los is classmate of links relacionados con el reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | El total de conclusion count entre los is friend of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | El total de stated count entre los is friend of links relacionados con el reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | El total de conclusion count entre los is grandparent of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | El total de stated count entre los is grandparent of links relacionados con el reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | El total de conclusion count entre los is parent of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | El total de contradiction count entre los is parent of links relacionados con el reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | El total de stated count entre los is parent of links relacionados con el reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | El total de conclusion count entre los is sibling of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | El total de stated count entre los is sibling of links relacionados con el reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | El total de conclusion count entre los is spouse of links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | El total de stated count entre los is spouse of links relacionados con el reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | El total de conclusion count entre los plays at links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | El total de stated count entre los plays at links relacionados con el reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | El total de conclusion count entre los teaches links relacionados con el reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | El total de stated count entre los teaches links relacionados con el reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Count of Stated Facts | Calculado como el attends links stated count más el individuals stated count más el is ancestor of links stated count más el is classmate of links stated count más el is friend of links stated count más el is grandparent of links stated count más el is parent of links stated count más el is sibling of links stated count más el is spouse of links stated count más el plays at links stated count más el teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Calculado como el attends links conclusion count más el individuals conclusion count más el is ancestor of links conclusion count más el is classmate of links conclusion count más el is friend of links conclusion count más el is grandparent of links conclusion count más el is parent of links conclusion count más el is sibling of links conclusion count más el is spouse of links conclusion count más el plays at links conclusion count más el teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Igual a is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Calculado como 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Verdadero cuando se cumple todo lo siguiente: el count of contradictions es 0 y el count of violations es 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Datos de ejemplo</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | true | false | true | true | true | true | true | false | false | 3 | 0 | 4 | 18 | 21 | 5 | 0 | 0 | 0 | 3 | 3 | 1 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 34 | 33 | 0 | 0 | true |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Calculado como el path start label, seguido de « is grandparent of », seguido de el path end label, seguido de « through », seguido de el middle label. | _The row in words._ |
| Upper | Un atributo definido. | _The row that makes isParentOf true._ |
| Lower | Un atributo definido. | _The row that makes isParentOf true._ |
| Path Start | El subject del upper vinculado del is grandparent of paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | El object del upper vinculado del is grandparent of paths. | _Where the isParentOf fact ends._ |
| Lower Start | El subject del lower vinculado del is grandparent of paths. | _Where the isParentOf fact begins._ |
| Path End | El object del lower vinculado del is grandparent of paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Verdadero cuando el upper vinculado es un parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Verdadero cuando el lower vinculado es un parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Un atributo definido. | _The row of Reasoning this row reads its switches from._ |
| Meets | Verdadero cuando se cumple todo lo siguiente: el middle es el lower start y el path start no es el path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Verdadero cuando el reasoning vinculado es on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «lower holds» está activado. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Verdadero cuando el reasoning vinculado es un grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Verdadero cuando se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «grandparent of is in» está activado. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Pair Key | Calculado como el path start, seguido de «|», seguido de el path end. | _The row's two ends, as one value other rows are matched on._ |
| Reverse Pair Key | Calculado como el path end, seguido de «|», seguido de el path start. | _The row's two ends the other way round._ |
| Path Start Label | El subject label del upper vinculado del is grandparent of paths. | _The name of the individual the path begins at._ |
| Middle Label | El object label del upper vinculado del is grandparent of paths. | _The name of the individual the path passes through._ |
| Path End Label | El object label del lower vinculado del is grandparent of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Datos de ejemplo</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Pair Key ƒ | Reverse Pair Key ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | true | true | Otto\|Donny | Donny\|Otto | Otto | Martin | Donny |

_ƒ indica una columna calculada._

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Un atributo definido. | _link (a property's fact) or class (a membership)._ |
| Term | Un atributo definido. | _The property or the class._ |
| Words | Un atributo definido. | _The term in words: its label where the ontology gives one._ |
| Table Name | Un atributo definido. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Un atributo definido. | _The field holding who the fact is said of._ |
| Object Field | Un atributo definido. | _The field holding what it links to; none for a class._ |
| Holds Field | Un atributo definido. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Un atributo definido. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Un atributo definido. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Un atributo definido. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Datos de ejemplo</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Un atributo definido. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Un atributo definido. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Un atributo definido. | _The table whose rows can fail it._ |
| Subject Field | Un atributo definido. | _The field holding the first individual._ |
| Object Field | Un atributo definido. | _The field holding the second; none for classes._ |
| Flag Field | Un atributo definido. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Datos de ejemplo</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Un atributo definido. | _What it says._ |
| Why | Un atributo definido. | _Why no formula reads it._ |

| Término | Descripción | Comentario narrativo |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Un atributo definido. | _The class in words._ |
| Intersection of | Un atributo definido. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Un atributo definido. | _The property the definition asks about._ |
| On Inverse | Verdadero cuando una cadena vacía. | _TRUE when the property is read backwards._ |
| Has Value | Un atributo definido. | _The value, or the individual, the property must have._ |
| Some Values From | Un atributo definido. | _The class at least one of the property's values must be of._ |
| Min Count | Un atributo definido. | _The least number of the property's values._ |
| Min Count From | Un atributo definido. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Un atributo definido. | _The class the counted values must be of._ |
| Max Count | Un atributo definido. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Verdadero cuando una cadena vacía. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |

<details open>
<summary>Datos de ejemplo</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World |
|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true |

</details>

## 2 Tipos de hechos

- un **is parent of links** puede referenciar un **individual**
- un **attends link** puede referenciar un **individual**
- un **is friend of links** puede referenciar un **individual**
- un **is spouse of links** puede referenciar un **individual**
- un **is grandparent of links** puede referenciar un **individual**
- un **is sibling of links** puede referenciar un **individual**
- un **is ancestor of links** puede referenciar un **individual**
- un **is classmate of links** puede referenciar un **individual**
- un **plays at link** puede referenciar un **individual**
- un **teaches link** puede referenciar un **individual**
- un **is grandparent of paths** puede referenciar un **is parent of links**

## 2b Reglas de alcanzabilidad

_Una regla de alcanzabilidad es un cierre transitivo: relaciones que se cumplen no solo
directamente sino a través de cualquier cadena de la misma relación. Las aristas afirmadas
son la única fuente de la verdad; las inferidas son sus consecuencias necesarias._

- **Is Ancestor of Closure** — un is ancestor of links es alcanzable desde otro por la relación **is ancestor of**
  cuando el segundo puede alcanzarse desde el primero siguiendo una o más aristas **is ancestor of**
  (de su subject a su object), ya sea afirmada directamente o alcanzada transitivamente.
  - Una arista es **afirmada** cuando existe directamente en is ancestor of links; es **inferida**
    cuando ninguna arista directa la enuncia pero se sigue de una cadena de aristas afirmadas.
  - La **distancia en saltos** de un par alcanzable es la longitud de la cadena más corta
    (1 para una arista afirmada directamente).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Reglas operativas

_Aún no hay reglas operativas. Los campos obligatorios y las claves foráneas implican
automáticamente reglas `debe` estructurales; para declarar obligaciones semánticas
(`debe` / `no debe` / `debería`), añada una tabla **Constraints** cuyas filas apunten a
campos booleanos calculados. Consulte el README de la herramienta._

## 4 Reglas definitorias

_Todos los enunciados expresan verdades del dominio de negocio; no son procedimientos
ni imperativos. Se evita «si y solo si» en favor de «solo si» para que una necesidad
unidireccional no se confunda con una equivalencia. Una marca
**⚠︎ mecánica** señala una regla cuya redacción determinista es fiel pero
tosca — una señal para una reescritura opcional, no un defecto._

| ID | Regla declarativa |
|----|------------------|
| **DR-1 Name** | El campo «name» del individual se determina según la siguiente prioridad:<br>1. el individual ID, si el label está vacío;<br>2. en todos los demás casos, el label. |
| **DR-2 Is Bandstand** | Un individual se considera un bandstand solo si el individual se considera un stated bandstand. |
| **DR-3 Attends As Object Count** | Un individual: attends as object count es el número de attends links del individual que cumplen: holds. |
| **DR-4 Domain Range is on** | Un individual: domain range is on es verdadero cuando el reasoning vinculado es on. |
| **DR-5 Is School by Domain** | Un individual se considera un school by domain si se cumple todo lo siguiente: el indicador «domain range is on» está activado y el attends as object count es mayor que 0. |
| **DR-6 Is School** | Un individual se considera un school si se cumple al menos una de las siguientes: el indicador «stated school» está activado o el indicador «school by domain» está activado. |
| **DR-7 Attends As Subject Count** | Un individual: attends as subject count es el número de attends links del individual que cumplen: holds. |
| **DR-8 Is Student by Domain** | Un individual se considera un student by domain si se cumple todo lo siguiente: el indicador «domain range is on» está activado y se cumple al menos una de las siguientes: el attends as subject count es mayor que 0; el has grade level tiene valor; o el has role tiene valor. |
| **DR-9 Is Student** | Un individual se considera un student si se cumple al menos una de las siguientes: el indicador «stated student» está activado o el indicador «student by domain» está activado. |
| **DR-10 Big School Min Size** | Un individual: big school min size — tomado del reasoning vinculado. |
| **DR-11 Big School Count** | Un individual: big school count es el número de attends links del individual que cumplen: holds y son subject is student. |
| **DR-12 Is Big School** | Un individual se considera un big school si se cumple todo lo siguiente: el indicador «school» está activado y el big school count es al menos el big school min size. |
| **DR-13 Big School Student Count** | Un individual: big school student count es el número de attends links del individual que cumplen: holds y son object is big school. |
| **DR-14 Is Big School Student** | Un individual se considera un big school student si el big school student count es mayor que 0. |
| **DR-15 Subclass is on** | Un individual: subclass is on es verdadero cuando el reasoning vinculado es on. |
| **DR-16 Is Building by Subclass** | Un individual se considera un building by subclass si se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «school» está activado. |
| **DR-17 Is Building** | Un individual se considera building si se cumple al menos una de las siguientes: el indicador «stated building» está activado o el indicador «building by subclass» está activado. |
| **DR-18 Empty Building Count** | Un individual: empty building count es el número de attends links del individual que cumplen: holds. |
| **DR-19 Is Empty Building** | Un individual se considera empty building si se cumple todo lo siguiente: el indicador «building» está activado y el empty building count es 0. |
| **DR-20 Is Sibling of As Subject Count** | Un individual: is sibling of as subject count es el número de is sibling of links del individual que son sibling of holds. |
| **DR-21 Is Person by Domain** | Un individual se considera un person by domain si se cumple todo lo siguiente: el indicador «domain range is on» está activado y se cumple al menos una de las siguientes: el is sibling of as subject count es mayor que 0; el has address tiene valor; el has favorite color tiene valor; o el is juggler, seguido de una cadena vacía tiene valor. |
| **DR-22 Is Person by Subclass** | Un individual se considera un person by subclass si se cumple todo lo siguiente: el indicador «subclass is on» está activado y el indicador «student» está activado. |
| **DR-23 Is Person** | Un individual se considera un person si se cumple al menos una de las siguientes: el indicador «stated person» está activado; el indicador «person by domain» está activado; o el indicador «person by subclass» está activado. |
| **DR-24 Is Teacher** | Un individual se considera un teacher solo si el individual se considera un stated teacher. |
| **DR-25 Is Bandstand Concluded** | Un individual se considera bandstand concluded si se cumple todo lo siguiente: el indicador «bandstand» está activado y el indicador «stated bandstand» no está activado. |
| **DR-26 Is Building Concluded** | Un individual se considera building concluded si se cumple todo lo siguiente: el indicador «building» está activado y el indicador «stated building» no está activado. |
| **DR-27 Is Person Concluded** | Un individual se considera person concluded si se cumple todo lo siguiente: el indicador «person» está activado y el indicador «stated person» no está activado. |
| **DR-28 Is School Concluded** | Un individual se considera school concluded si se cumple todo lo siguiente: el indicador «school» está activado y el indicador «stated school» no está activado. |
| **DR-29 Is Student Concluded** | Un individual se considera student concluded si se cumple todo lo siguiente: el indicador «student» está activado y el indicador «stated student» no está activado. |
| **DR-30 Is Teacher Concluded** | Un individual se considera teacher concluded si se cumple todo lo siguiente: el indicador «teacher» está activado y el indicador «stated teacher» no está activado. |
| **DR-31 Conclusion Count** | Un individual: conclusion count se calcula como el número de las siguientes condiciones que se cumplen: el indicador «bandstand concluded» está activado; el indicador «big school» está activado; el indicador «big school student» está activado; el indicador «building concluded» está activado; el indicador «empty building» está activado; el indicador «person concluded» está activado; el indicador «school concluded» está activado; el indicador «student concluded» está activado; y el indicador «teacher concluded» está activado. |
| **DR-32 Stated Count** | Un individual: stated count se calcula como el número de las siguientes condiciones que se cumplen: el indicador «stated bandstand» está activado; el indicador «stated building» está activado; el indicador «stated person» está activado; el indicador «stated school» está activado; el indicador «stated student» está activado; el indicador «stated teacher» está activado; el has address tiene valor; el has favorite color tiene valor; el has grade level tiene valor; el has role tiene valor; y el is juggler, seguido de una cadena vacía tiene valor. |
| **DR-33 Name** | Un is parent of links: name se calcula como el subject label, seguido de « is parent of », seguido de el object label. |
| **DR-34 Is Child of is in** | Un is parent of links: is child of is in es verdadero cuando el reasoning vinculado es un child of is in. |
| **DR-35 Is Parent of is in** | Un is parent of links: is parent of is in es verdadero cuando el reasoning vinculado es un parent of is in. |
| **DR-36 Inverse is on** | Un is parent of links: inverse is on es verdadero cuando el reasoning vinculado es on. |
| **DR-37 Is Child of Holds Reversed** | Un is parent of links se considera child of holds reversed si se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; y el subject no es el object o se cumple todo lo siguiente: el indicador «stated as inverse» está activado y el indicador «child of is in» está activado. |
| **DR-38 Is Parent of Holds** | Un is parent of links se considera un parent of holds si se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «parent of is in» está activado o se cumple todo lo siguiente: el indicador «stated as inverse» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; y el subject no es el object. |
| **DR-39 Is Ancestor of is in** | Un is parent of links: is ancestor of is in es verdadero cuando el reasoning vinculado es un ancestor of is in. |
| **DR-40 Subproperty is on** | Un is parent of links: subproperty is on es verdadero cuando el reasoning vinculado es on. |
| **DR-41 Is Ancestor of Holds** | Un is parent of links se considera un ancestor of holds si se cumple al menos una de las siguientes: se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «ancestor of is in» está activado; el indicador «parent of is in» está activado; el indicador «subproperty is on» está activado; y el subject no es el object o se cumple todo lo siguiente: el indicador «stated as inverse» está activado; el indicador «ancestor of is in» está activado; el indicador «child of is in» está activado; el indicador «parent of is in» está activado; el indicador «inverse is on» está activado; el indicador «subproperty is on» está activado; y el subject no es el object. |
| **DR-42 Pair Key** | Un is parent of links: pair key se calcula como el subject, seguido de «|», seguido de el object. |
| **DR-43 Reverse Pair Key** | Un is parent of links: reverse pair key se calcula como el object, seguido de «|», seguido de el subject. |
| **DR-44 Is Child of is Concluded Reversed** | Un is parent of links se considera child of is concluded reversed si se cumple todo lo siguiente: el indicador «child of holds reversed» está activado y el indicador «stated as inverse» no está activado. |
| **DR-45 Is Parent of is Concluded** | Un is parent of links se considera parent of is concluded si se cumple todo lo siguiente: el indicador «parent of holds» está activado y el indicador «stated» no está activado. |
| **DR-46 Is Parent of Meets is Spouse of Count** | Un is parent of links: is parent of meets is spouse of count es el número de is spouse of links del is parent of links que son spouse of holds. |
| **DR-47 Disjoint is on** | Un is parent of links: disjoint is on es verdadero cuando el reasoning vinculado es on. |
| **DR-48 Is Parent of Clashes is Spouse of** | Un is parent of links se considera un parent of clashes is spouse of si se cumple todo lo siguiente: el indicador «disjoint is on» está activado; el indicador «parent of holds» está activado; y el is parent of meets is spouse of count es mayor que 0. |
| **DR-49 Subject Label** | Un is parent of links: subject label es el name del subject vinculado. |
| **DR-50 Object Label** | Un is parent of links: object label es el name del object vinculado. |
| **DR-51 Is Child of is Stated and in** | Un is parent of links se considera un child of is stated and in si se cumple todo lo siguiente: el indicador «stated as inverse» está activado y el indicador «child of is in» está activado. |
| **DR-52 Is Parent of is Stated and in** | Un is parent of links se considera un parent of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «parent of is in» está activado. |
| **DR-53 Conclusion Count** | Un is parent of links: conclusion count se calcula como el número de las siguientes condiciones que se cumplen: el indicador «child of is concluded reversed» está activado y el indicador «parent of is concluded» está activado. |
| **DR-54 Contradiction Count** | El campo «contradiction count» del is parent of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «parent of clashes is spouse of» está activado;<br>2. en todos los demás casos, 0. |
| **DR-55 Stated Count** | Un is parent of links: stated count se calcula como el número de las siguientes condiciones que se cumplen: el indicador «child of is stated and in» está activado y el indicador «parent of is stated and in» está activado. |
| **DR-56 Name** | Un attends link: name se calcula como el subject label, seguido de « attends », seguido de el object label. |
| **DR-57 Attends is in** | Un attends link: attends is in es verdadero cuando el reasoning vinculado es in. |
| **DR-58 Attends Holds** | Un attends link se considera que cumple: holds si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «attends is in» está activado. |
| **DR-59 Subject is Student** | Un attends link: subject is student es verdadero cuando el subject vinculado es un student. |
| **DR-60 Object is Big School** | Un attends link: object is big school es verdadero cuando el object vinculado es un big school. |
| **DR-61 Attends is Concluded** | Un attends link se considera que cumple: is concluded si se cumple todo lo siguiente: el indicador «attends holds» está activado y el indicador «stated» no está activado. |
| **DR-62 Subject Label** | Un attends link: subject label es el name del subject vinculado. |
| **DR-63 Object Label** | Un attends link: object label es el name del object vinculado. |
| **DR-64 Attends is Stated and in** | Un attends link se considera que cumple: is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «attends is in» está activado. |
| **DR-65 Conclusion Count** | El campo «conclusion count» del attends link se determina según la siguiente prioridad:<br>1. 1, si el indicador «attends is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-66 Stated Count** | El campo «stated count» del attends link se determina según la siguiente prioridad:<br>1. 1, si el indicador «attends is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-67 Name** | Un is friend of links: name se calcula como el subject label, seguido de « is friend of », seguido de el object label. |
| **DR-68 Is Friend of is in** | Un is friend of links: is friend of is in es verdadero cuando el reasoning vinculado es un friend of is in. |
| **DR-69 Is Friend of Stated Here** | Un is friend of links se considera un friend of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «friend of is in» está activado. |
| **DR-70 Symmetric is on** | Un is friend of links: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-71 Is Friend of Holds Reversed** | Un is friend of links se considera friend of holds reversed si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «friend of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. |
| **DR-72 Pair Key** | Un is friend of links: pair key se calcula como el subject, seguido de «|», seguido de el object. |
| **DR-73 Reverse Pair Key** | Un is friend of links: reverse pair key se calcula como el object, seguido de «|», seguido de el subject. |
| **DR-74 Is Friend of From is Friend of Links Reversed Count** | Un is friend of links: is friend of from is friend of links reversed count es el número de is friend of links del is friend of links que son friend of holds reversed. |
| **DR-75 Is Friend of Holds** | Un is friend of links se considera un friend of holds si se cumple al menos una de las siguientes: el indicador «friend of stated here» está activado o el is friend of from is friend of links reversed count es mayor que 0. |
| **DR-76 Is Friend of is Concluded** | Un is friend of links se considera friend of is concluded si se cumple todo lo siguiente: el indicador «friend of holds» está activado y el indicador «stated» no está activado. |
| **DR-77 Subject Label** | Un is friend of links: subject label es el name del subject vinculado. |
| **DR-78 Object Label** | Un is friend of links: object label es el name del object vinculado. |
| **DR-79 Is Friend of is Stated and in** | Un is friend of links se considera un friend of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «friend of is in» está activado. |
| **DR-80 Conclusion Count** | El campo «conclusion count» del is friend of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «friend of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-81 Stated Count** | El campo «stated count» del is friend of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «friend of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-82 Name** | Un is spouse of links: name se calcula como el subject label, seguido de « is spouse of », seguido de el object label. |
| **DR-83 Is Spouse of is in** | Un is spouse of links: is spouse of is in es verdadero cuando el reasoning vinculado es un spouse of is in. |
| **DR-84 Is Spouse of Stated Here** | Un is spouse of links se considera un spouse of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse of is in» está activado. |
| **DR-85 Symmetric is on** | Un is spouse of links: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-86 Is Spouse of Holds Reversed** | Un is spouse of links se considera spouse of holds reversed si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «spouse of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. |
| **DR-87 Pair Key** | Un is spouse of links: pair key se calcula como el subject, seguido de «|», seguido de el object. |
| **DR-88 Reverse Pair Key** | Un is spouse of links: reverse pair key se calcula como el object, seguido de «|», seguido de el subject. |
| **DR-89 Is Spouse of From is Spouse of Links Reversed Count** | Un is spouse of links: is spouse of from is spouse of links reversed count es el número de is spouse of links del is spouse of links que son spouse of holds reversed. |
| **DR-90 Is Spouse of Holds** | Un is spouse of links se considera un spouse of holds si se cumple al menos una de las siguientes: el indicador «spouse of stated here» está activado o el is spouse of from is spouse of links reversed count es mayor que 0. |
| **DR-91 Is Spouse of is Concluded** | Un is spouse of links se considera spouse of is concluded si se cumple todo lo siguiente: el indicador «spouse of holds» está activado y el indicador «stated» no está activado. |
| **DR-92 Subject Label** | Un is spouse of links: subject label es el name del subject vinculado. |
| **DR-93 Object Label** | Un is spouse of links: object label es el name del object vinculado. |
| **DR-94 Is Spouse of is Stated and in** | Un is spouse of links se considera un spouse of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «spouse of is in» está activado. |
| **DR-95 Conclusion Count** | El campo «conclusion count» del is spouse of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «spouse of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-96 Stated Count** | El campo «stated count» del is spouse of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «spouse of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-97 Name** | Un is grandparent of links: name se calcula como el subject label, seguido de « is grandparent of », seguido de el object label. |
| **DR-98 Is Grandparent of is in** | Un is grandparent of links: is grandparent of is in es verdadero cuando el reasoning vinculado es un grandparent of is in. |
| **DR-99 Is Grandparent of Stated Here** | Un is grandparent of links se considera un grandparent of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «grandparent of is in» está activado. |
| **DR-100 Pair Key** | Un is grandparent of links: pair key se calcula como el subject, seguido de «|», seguido de el object. |
| **DR-101 Reverse Pair Key** | Un is grandparent of links: reverse pair key se calcula como el object, seguido de «|», seguido de el subject. |
| **DR-102 Is Grandparent of From is Grandparent of Paths Count** | Un is grandparent of links: is grandparent of from is grandparent of paths count es el número de is grandparent of paths del is grandparent of links que son grandparent of holds. |
| **DR-103 Is Grandparent of Holds** | Un is grandparent of links se considera un grandparent of holds si se cumple al menos una de las siguientes: el indicador «grandparent of stated here» está activado o el is grandparent of from is grandparent of paths count es mayor que 0. |
| **DR-104 Is Grandparent of is Concluded** | Un is grandparent of links se considera grandparent of is concluded si se cumple todo lo siguiente: el indicador «grandparent of holds» está activado y el indicador «stated» no está activado. |
| **DR-105 Subject Label** | Un is grandparent of links: subject label es el name del subject vinculado. |
| **DR-106 Object Label** | Un is grandparent of links: object label es el name del object vinculado. |
| **DR-107 Is Grandparent of is Stated and in** | Un is grandparent of links se considera un grandparent of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «grandparent of is in» está activado. |
| **DR-108 Conclusion Count** | El campo «conclusion count» del is grandparent of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «grandparent of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-109 Stated Count** | El campo «stated count» del is grandparent of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «grandparent of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-110 Name** | Un is sibling of links: name se calcula como el subject label, seguido de « is sibling of », seguido de el object label. |
| **DR-111 Is Sibling of is in** | Un is sibling of links: is sibling of is in es verdadero cuando el reasoning vinculado es un sibling of is in. |
| **DR-112 Is Sibling of Stated Here** | Un is sibling of links se considera un sibling of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «sibling of is in» está activado. |
| **DR-113 Symmetric is on** | Un is sibling of links: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-114 Is Sibling of Holds Reversed** | Un is sibling of links se considera sibling of holds reversed si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «sibling of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. |
| **DR-115 Pair Key** | Un is sibling of links: pair key se calcula como el subject, seguido de «|», seguido de el object. |
| **DR-116 Reverse Pair Key** | Un is sibling of links: reverse pair key se calcula como el object, seguido de «|», seguido de el subject. |
| **DR-117 Is Sibling of From is Sibling of Links Reversed Count** | Un is sibling of links: is sibling of from is sibling of links reversed count es el número de is sibling of links del is sibling of links que son sibling of holds reversed. |
| **DR-118 Is Sibling of Holds** | Un is sibling of links se considera un sibling of holds si se cumple al menos una de las siguientes: el indicador «sibling of stated here» está activado o el is sibling of from is sibling of links reversed count es mayor que 0. |
| **DR-119 Is Sibling of is Concluded** | Un is sibling of links se considera sibling of is concluded si se cumple todo lo siguiente: el indicador «sibling of holds» está activado y el indicador «stated» no está activado. |
| **DR-120 Subject Label** | Un is sibling of links: subject label es el name del subject vinculado. |
| **DR-121 Object Label** | Un is sibling of links: object label es el name del object vinculado. |
| **DR-122 Is Sibling of is Stated and in** | Un is sibling of links se considera un sibling of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «sibling of is in» está activado. |
| **DR-123 Conclusion Count** | El campo «conclusion count» del is sibling of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «sibling of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-124 Stated Count** | El campo «stated count» del is sibling of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «sibling of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-125 Name** | Un is ancestor of links: name se calcula como el subject label, seguido de « is ancestor of », seguido de el object label. |
| **DR-126 Is Ancestor of is in** | Un is ancestor of links: is ancestor of is in es verdadero cuando el reasoning vinculado es un ancestor of is in. |
| **DR-127 Is Ancestor of Stated Here** | Un is ancestor of links se considera un ancestor of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «ancestor of is in» está activado. |
| **DR-128 Pair Key** | Un is ancestor of links: pair key se calcula como el subject, seguido de «|», seguido de el object. |
| **DR-129 Reverse Pair Key** | Un is ancestor of links: reverse pair key se calcula como el object, seguido de «|», seguido de el subject. |
| **DR-130 Is Ancestor of From is Parent of Links Count** | Un is ancestor of links: is ancestor of from is parent of links count es el número de is parent of links del is ancestor of links que son ancestor of holds. |
| **DR-131 Holds Directly** | Un is ancestor of links se considera que cumple: directly si se cumple al menos una de las siguientes: el indicador «ancestor of stated here» está activado o el is ancestor of from is parent of links count es mayor que 0. |
| **DR-132 Is Ancestor of Reach Count** | Un is ancestor of links: is ancestor of reach count es el número de vw is ancestor of links closure where holds directly relacionados con el is ancestor of links. |
| **DR-133 Transitive is on** | Un is ancestor of links: transitive is on es verdadero cuando el reasoning vinculado es on. |
| **DR-134 Is Ancestor of Holds** | Un is ancestor of links se considera un ancestor of holds si se cumple al menos una de las siguientes: el indicador «holds directly» está activado o se cumple todo lo siguiente: el indicador «transitive is on» está activado y el is ancestor of reach count es mayor que 0. |
| **DR-135 Is Ancestor of is Concluded** | Un is ancestor of links se considera ancestor of is concluded si se cumple todo lo siguiente: el indicador «ancestor of holds» está activado y el indicador «stated» no está activado. |
| **DR-136 Subject Label** | Un is ancestor of links: subject label es el name del subject vinculado. |
| **DR-137 Object Label** | Un is ancestor of links: object label es el name del object vinculado. |
| **DR-138 Is Ancestor of is Stated and in** | Un is ancestor of links se considera un ancestor of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «ancestor of is in» está activado. |
| **DR-139 Conclusion Count** | El campo «conclusion count» del is ancestor of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «ancestor of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-140 Stated Count** | El campo «stated count» del is ancestor of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «ancestor of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-141 Name** | Un is classmate of links: name se calcula como el subject label, seguido de « is classmate of », seguido de el object label. |
| **DR-142 Is Classmate of is in** | Un is classmate of links: is classmate of is in es verdadero cuando el reasoning vinculado es un classmate of is in. |
| **DR-143 Is Classmate of Stated Here** | Un is classmate of links se considera un classmate of stated here si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «classmate of is in» está activado. |
| **DR-144 Symmetric is on** | Un is classmate of links: symmetric is on es verdadero cuando el reasoning vinculado es on. |
| **DR-145 Is Classmate of Holds Reversed** | Un is classmate of links se considera classmate of holds reversed si se cumple todo lo siguiente: el indicador «stated» está activado; el indicador «classmate of is in» está activado; el indicador «symmetric is on» está activado; y el subject no es el object. |
| **DR-146 Pair Key** | Un is classmate of links: pair key se calcula como el subject, seguido de «|», seguido de el object. |
| **DR-147 Reverse Pair Key** | Un is classmate of links: reverse pair key se calcula como el object, seguido de «|», seguido de el subject. |
| **DR-148 Is Classmate of From is Classmate of Links Reversed Count** | Un is classmate of links: is classmate of from is classmate of links reversed count es el número de is classmate of links del is classmate of links que son classmate of holds reversed. |
| **DR-149 Is Classmate of Holds** | Un is classmate of links se considera un classmate of holds si se cumple al menos una de las siguientes: el indicador «classmate of stated here» está activado o el is classmate of from is classmate of links reversed count es mayor que 0. |
| **DR-150 Is Classmate of is Concluded** | Un is classmate of links se considera classmate of is concluded si se cumple todo lo siguiente: el indicador «classmate of holds» está activado y el indicador «stated» no está activado. |
| **DR-151 Subject Label** | Un is classmate of links: subject label es el name del subject vinculado. |
| **DR-152 Object Label** | Un is classmate of links: object label es el name del object vinculado. |
| **DR-153 Is Classmate of is Stated and in** | Un is classmate of links se considera un classmate of is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «classmate of is in» está activado. |
| **DR-154 Conclusion Count** | El campo «conclusion count» del is classmate of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «classmate of is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-155 Stated Count** | El campo «stated count» del is classmate of links se determina según la siguiente prioridad:<br>1. 1, si el indicador «classmate of is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-156 Name** | Un plays at link: name se calcula como el subject label, seguido de « plays at », seguido de el object label. |
| **DR-157 Plays At is in** | Un plays at link: plays at is in es verdadero cuando el reasoning vinculado es in. |
| **DR-158 Plays At Holds** | Un plays at link se considera que cumple: at holds si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «plays at is in» está activado. |
| **DR-159 Plays At is Concluded** | Un plays at link se considera que cumple: at is concluded si se cumple todo lo siguiente: el indicador «plays at holds» está activado y el indicador «stated» no está activado. |
| **DR-160 Subject Label** | Un plays at link: subject label es el name del subject vinculado. |
| **DR-161 Object Label** | Un plays at link: object label es el name del object vinculado. |
| **DR-162 Plays At is Stated and in** | Un plays at link se considera que cumple: at is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «plays at is in» está activado. |
| **DR-163 Conclusion Count** | El campo «conclusion count» del plays at link se determina según la siguiente prioridad:<br>1. 1, si el indicador «plays at is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-164 Stated Count** | El campo «stated count» del plays at link se determina según la siguiente prioridad:<br>1. 1, si el indicador «plays at is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-165 Name** | Un teaches link: name se calcula como el subject label, seguido de « teaches », seguido de el object label. |
| **DR-166 Teaches is in** | Un teaches link: teaches is in es verdadero cuando el reasoning vinculado es in. |
| **DR-167 Teaches Holds** | Un teaches link se considera que cumple: holds si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches is in» está activado. |
| **DR-168 Teaches is Concluded** | Un teaches link se considera que cumple: is concluded si se cumple todo lo siguiente: el indicador «teaches holds» está activado y el indicador «stated» no está activado. |
| **DR-169 Subject Label** | Un teaches link: subject label es el name del subject vinculado. |
| **DR-170 Object Label** | Un teaches link: object label es el name del object vinculado. |
| **DR-171 Teaches is Stated and in** | Un teaches link se considera que cumple: is stated and in si se cumple todo lo siguiente: el indicador «stated» está activado y el indicador «teaches is in» está activado. |
| **DR-172 Conclusion Count** | El campo «conclusion count» del teaches link se determina según la siguiente prioridad:<br>1. 1, si el indicador «teaches is concluded» está activado;<br>2. en todos los demás casos, 0. |
| **DR-173 Stated Count** | El campo «stated count» del teaches link se determina según la siguiente prioridad:<br>1. 1, si el indicador «teaches is stated and in» está activado;<br>2. en todos los demás casos, 0. |
| **DR-174 Attends Links Conclusion Count** | Un reasoning: attends links conclusion count es el total de conclusion count entre los attends links relacionados con el reasoning. |
| **DR-175 Attends Links Stated Count** | Un reasoning: attends links stated count es el total de stated count entre los attends links relacionados con el reasoning. |
| **DR-176 Individuals Conclusion Count** | Un reasoning: individuals conclusion count es el total de conclusion count entre los individuals relacionados con el reasoning. |
| **DR-177 Individuals Stated Count** | Un reasoning: individuals stated count es el total de stated count entre los individuals relacionados con el reasoning. |
| **DR-178 Is Ancestor of Links Conclusion Count** | Un reasoning: is ancestor of links conclusion count es el total de conclusion count entre los is ancestor of links relacionados con el reasoning. |
| **DR-179 Is Ancestor of Links Stated Count** | Un reasoning: is ancestor of links stated count es el total de stated count entre los is ancestor of links relacionados con el reasoning. |
| **DR-180 Is Classmate of Links Conclusion Count** | Un reasoning: is classmate of links conclusion count es el total de conclusion count entre los is classmate of links relacionados con el reasoning. |
| **DR-181 Is Classmate of Links Stated Count** | Un reasoning: is classmate of links stated count es el total de stated count entre los is classmate of links relacionados con el reasoning. |
| **DR-182 Is Friend of Links Conclusion Count** | Un reasoning: is friend of links conclusion count es el total de conclusion count entre los is friend of links relacionados con el reasoning. |
| **DR-183 Is Friend of Links Stated Count** | Un reasoning: is friend of links stated count es el total de stated count entre los is friend of links relacionados con el reasoning. |
| **DR-184 Is Grandparent of Links Conclusion Count** | Un reasoning: is grandparent of links conclusion count es el total de conclusion count entre los is grandparent of links relacionados con el reasoning. |
| **DR-185 Is Grandparent of Links Stated Count** | Un reasoning: is grandparent of links stated count es el total de stated count entre los is grandparent of links relacionados con el reasoning. |
| **DR-186 Is Parent of Links Conclusion Count** | Un reasoning: is parent of links conclusion count es el total de conclusion count entre los is parent of links relacionados con el reasoning. |
| **DR-187 Is Parent of Links Contradiction Count** | Un reasoning: is parent of links contradiction count es el total de contradiction count entre los is parent of links relacionados con el reasoning. |
| **DR-188 Is Parent of Links Stated Count** | Un reasoning: is parent of links stated count es el total de stated count entre los is parent of links relacionados con el reasoning. |
| **DR-189 Is Sibling of Links Conclusion Count** | Un reasoning: is sibling of links conclusion count es el total de conclusion count entre los is sibling of links relacionados con el reasoning. |
| **DR-190 Is Sibling of Links Stated Count** | Un reasoning: is sibling of links stated count es el total de stated count entre los is sibling of links relacionados con el reasoning. |
| **DR-191 Is Spouse of Links Conclusion Count** | Un reasoning: is spouse of links conclusion count es el total de conclusion count entre los is spouse of links relacionados con el reasoning. |
| **DR-192 Is Spouse of Links Stated Count** | Un reasoning: is spouse of links stated count es el total de stated count entre los is spouse of links relacionados con el reasoning. |
| **DR-193 Plays At Links Conclusion Count** | Un reasoning: plays at links conclusion count es el total de conclusion count entre los plays at links relacionados con el reasoning. |
| **DR-194 Plays At Links Stated Count** | Un reasoning: plays at links stated count es el total de stated count entre los plays at links relacionados con el reasoning. |
| **DR-195 Teaches Links Conclusion Count** | Un reasoning: teaches links conclusion count es el total de conclusion count entre los teaches links relacionados con el reasoning. |
| **DR-196 Teaches Links Stated Count** | Un reasoning: teaches links stated count es el total de stated count entre los teaches links relacionados con el reasoning. |
| **DR-197 Count of Stated Facts** | Un reasoning: count of stated facts se calcula como el attends links stated count más el individuals stated count más el is ancestor of links stated count más el is classmate of links stated count más el is friend of links stated count más el is grandparent of links stated count más el is parent of links stated count más el is sibling of links stated count más el is spouse of links stated count más el plays at links stated count más el teaches links stated count. |
| **DR-198 Count of Conclusions** | Un reasoning: count of conclusions se calcula como el attends links conclusion count más el individuals conclusion count más el is ancestor of links conclusion count más el is classmate of links conclusion count más el is friend of links conclusion count más el is grandparent of links conclusion count más el is parent of links conclusion count más el is sibling of links conclusion count más el is spouse of links conclusion count más el plays at links conclusion count más el teaches links conclusion count. |
| **DR-199 Count of Contradictions** | Un reasoning: count of contradictions es igual a is parent of links contradiction count. |
| **DR-200 Count of Violations** | Un reasoning: count of violations se calcula como 0. |
| **DR-201 Is Consistent** | Un reasoning se considera consistent si se cumple todo lo siguiente: el count of contradictions es 0 y el count of violations es 0. |
| **DR-202 Name** | Un is grandparent of paths: name se calcula como el path start label, seguido de « is grandparent of », seguido de el path end label, seguido de « through », seguido de el middle label. |
| **DR-203 Path Start** | Un is grandparent of paths: path start es el subject del upper vinculado. |
| **DR-204 Middle** | Un is grandparent of paths: middle es el object del upper vinculado. |
| **DR-205 Lower Start** | Un is grandparent of paths: lower start es el subject del lower vinculado. |
| **DR-206 Path End** | Un is grandparent of paths: path end es el object del lower vinculado. |
| **DR-207 Upper Holds** | Un is grandparent of paths: upper holds es verdadero cuando el upper vinculado es un parent of holds. |
| **DR-208 Lower Holds** | Un is grandparent of paths: lower holds es verdadero cuando el lower vinculado es un parent of holds. |
| **DR-209 Meets** | Un is grandparent of paths se considera que cumple: si se cumple todo lo siguiente: el middle es el lower start y el path start no es el path end. |
| **DR-210 Chain is on** | Un is grandparent of paths: chain is on es verdadero cuando el reasoning vinculado es on. |
| **DR-211 Holds** | Un is grandparent of paths se considera que cumple: si se cumple todo lo siguiente: el indicador «meets» está activado; el indicador «chain is on» está activado; el indicador «upper holds» está activado; y el indicador «lower holds» está activado. |
| **DR-212 Is Grandparent of is in** | Un is grandparent of paths: is grandparent of is in es verdadero cuando el reasoning vinculado es un grandparent of is in. |
| **DR-213 Is Grandparent of Holds** | Un is grandparent of paths se considera un grandparent of holds si se cumple todo lo siguiente: el indicador «holds» está activado y el indicador «grandparent of is in» está activado. |
| **DR-214 Pair Key** | Un is grandparent of paths: pair key se calcula como el path start, seguido de «|», seguido de el path end. |
| **DR-215 Reverse Pair Key** | Un is grandparent of paths: reverse pair key se calcula como el path end, seguido de «|», seguido de el path start. |
| **DR-216 Path Start Label** | Un is grandparent of paths: path start label es el subject label del upper vinculado. |
| **DR-217 Middle Label** | Un is grandparent of paths: middle label es el object label del upper vinculado. |
| **DR-218 Path End Label** | Un is grandparent of paths: path end label es el object label del lower vinculado. |

## 5 Trazabilidad al esquema

_La columna de expresión es la definición de la regla en notación Documentación —
la misma lógica que almacena el libro de reglas, escrita para un lector de negocio._

| Elemento del esquema | Tipo | Expresión |
|----------------|------|------------|
| **Individuals.Name** | fórmula | `If(Label = "", IndividualId, Label)` |
| **Individuals.IsBandstand** | fórmula | `If(IsStatedBandstand, True())` |
| **Individuals.AttendsAsObjectCount** | agregado | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | búsqueda | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | fórmula | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.IsSchool** | fórmula | `If(Or(IsStatedSchool, IsSchoolByDomain), True())` |
| **Individuals.AttendsAsSubjectCount** | agregado | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | fórmula | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.IsStudent** | fórmula | `If(Or(IsStatedStudent, IsStudentByDomain), True())` |
| **Individuals.BigSchoolMinSize** | búsqueda | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | agregado | `Count(AttendsLinks via Object)` |
| **Individuals.IsBigSchool** | fórmula | `If(And(IsSchool, BigSchoolCount >= BigSchoolMinSize), True())` |
| **Individuals.BigSchoolStudentCount** | agregado | `Count(AttendsLinks via Subject)` |
| **Individuals.IsBigSchoolStudent** | fórmula | `If(BigSchoolStudentCount > 0, True())` |
| **Individuals.SubclassIsOn** | búsqueda | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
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
| **IsParentOfLinks.IsChildOfIsIn** | búsqueda | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | búsqueda | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | búsqueda | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | fórmula | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | fórmula | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | búsqueda | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | búsqueda | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | fórmula | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsParentOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | fórmula | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | fórmula | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | agregado | `Count(IsSpouseOfLinks via PairKey)` |
| **IsParentOfLinks.DisjointIsOn** | búsqueda | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | fórmula | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | fórmula | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | fórmula | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | fórmula | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | fórmula | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | fórmula | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | fórmula | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | búsqueda | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | fórmula | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | búsqueda | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | búsqueda | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | fórmula | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | fórmula | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | fórmula | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | fórmula | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | búsqueda | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | fórmula | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | fórmula | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsFriendOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | agregado | `Count(IsFriendOfLinks via ReversePairKey)` |
| **IsFriendOfLinks.IsFriendOfHolds** | fórmula | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | fórmula | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | fórmula | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | fórmula | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | fórmula | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | búsqueda | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | fórmula | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | fórmula | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsSpouseOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | agregado | `Count(IsSpouseOfLinks via ReversePairKey)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | fórmula | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | fórmula | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | fórmula | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | fórmula | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | fórmula | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | búsqueda | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | fórmula | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsGrandparentOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | agregado | `Count(IsGrandparentOfPaths via PairKey)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | fórmula | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | fórmula | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | fórmula | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | fórmula | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | fórmula | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | búsqueda | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | fórmula | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | fórmula | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsSiblingOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | agregado | `Count(IsSiblingOfLinks via ReversePairKey)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | fórmula | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | fórmula | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | fórmula | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | fórmula | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | fórmula | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | búsqueda | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | fórmula | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsAncestorOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | agregado | `Count(IsParentOfLinks via PairKey)` |
| **IsAncestorOfLinks.HoldsDirectly** | fórmula | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | agregado | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | búsqueda | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | fórmula | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | fórmula | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | fórmula | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | fórmula | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | fórmula | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | fórmula | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | búsqueda | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | fórmula | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | búsqueda | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | fórmula | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.PairKey** | fórmula | `Concat(Subject, "\|", Object)` |
| **IsClassmateOfLinks.ReversePairKey** | fórmula | `Concat(Object, "\|", Subject)` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | agregado | `Count(IsClassmateOfLinks via ReversePairKey)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | fórmula | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | fórmula | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | fórmula | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | fórmula | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | fórmula | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | fórmula | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | búsqueda | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | fórmula | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | fórmula | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | fórmula | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | fórmula | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | fórmula | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | fórmula | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | búsqueda | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | fórmula | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | fórmula | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | búsqueda | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | búsqueda | `Lookup(Individuals.Name via Object)` |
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
| **IsGrandparentOfPaths.PathStart** | búsqueda | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | búsqueda | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | búsqueda | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | búsqueda | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | búsqueda | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | búsqueda | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | fórmula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | búsqueda | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | fórmula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | búsqueda | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | fórmula | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PairKey** | fórmula | `Concat(PathStart, "\|", PathEnd)` |
| **IsGrandparentOfPaths.ReversePairKey** | fórmula | `Concat(PathEnd, "\|", PathStart)` |
| **IsGrandparentOfPaths.PathStartLabel** | búsqueda | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | búsqueda | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | búsqueda | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — la notación declarativa de reglas de negocio creada por **Ronald G. Ross**, conforme a las convenciones de **SBVR** — llegará pronto. Mientras tanto, esta página muestra la documentación habitual. [www.RonRoss.info](https://www.RonRoss.info)
