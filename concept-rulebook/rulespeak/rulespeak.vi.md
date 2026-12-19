# 📘 Effortless Towns: the concept form — Tài liệu

_This ontology in the concept form: a table of individuals, a table per class, a table or a column per property, and ERBTables and ERBFields for what the structure cannot say. orchestration/ontology_form.py wrote it; injecting it over the ontology brings the ontology's things, properties, axioms and facts in line with these tables._

> Các quy tắc nghiệp vụ dạng khai báo, được sinh ra từ bộ quy tắc. Mỗi phát biểu
> dưới đây diễn đạt một sự thật trong lĩnh vực nghiệp vụ — không phải là một thủ tục,
> cũng không phải là một mệnh lệnh. Các công thức của bộ quy tắc là nguồn sự thật duy nhất;
> tài liệu này là cách đọc các công thức đó bằng lời thông thường.

## 1 Từ vựng nghiệp vụ

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Thing** | Every individual of the ontology (owl:Thing). A class's table lists the individuals that belong to it. | — |
| Label | Thuộc tính đã được định nghĩa. | _The name the page shows._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the cast._ |
| Portrait | Thuộc tính đã được định nghĩa. | _The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Thuộc tính đã được định nghĩa. | _For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Is Carried | Đúng khi chuỗi rỗng. | _For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals._ |
| Badge | Thuộc tính đã được định nghĩa. | _For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Sort Order | Sub Class of | Is Carried | Badge |
|---|---|---|---|---|
| Otto | 1 | — | false | — |
| Martin | 2 | — | false | — |
| Clara | 3 | — | false | — |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Person** | The class Person: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Thuộc tính đã được định nghĩa. | _The individual's row in Things._ |
| Is Asserted | Đúng khi chuỗi rỗng. | _True when a fact states it is a Person. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |
| has Favorite Color | Thuộc tính đã được định nghĩa. | _has favorite color: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |
| has Address | Thuộc tính đã được định nghĩa. | _has address: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |
| is Juggler | Đúng khi chuỗi rỗng. | _is juggler: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Is Asserted | has Favorite Color | has Address | is Juggler |
|---|---|---|---|
| false | — | 14 Old Mill Rd | — |
| false | — | 12 Old Mill Rd | — |
| false | — | 12 Old Mill Rd | — |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Building** | The class Building: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Thuộc tính đã được định nghĩa. | _The individual's row in Things._ |
| Is Asserted | Đúng khi chuỗi rỗng. | _True when a fact states it is a Building. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **School** | The class School: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Thuộc tính đã được định nghĩa. | _The individual's row in Things._ |
| Is Asserted | Đúng khi chuỗi rỗng. | _True when a fact states it is a School. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Is Asserted |
|---|
| false |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Student** | The class Student: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Thuộc tính đã được định nghĩa. | _The individual's row in Things._ |
| Is Asserted | Đúng khi chuỗi rỗng. | _True when a fact states it is a Student. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |
| has Grade Level | Thuộc tính đã được định nghĩa. | _has grade level: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |
| has Role | Thuộc tính đã được định nghĩa. | _has role: the one current value. A property of the ontology; its other attributes are its ERBFields row._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Is Asserted | has Grade Level | has Role |
|---|---|---|
| false | 3 | Band leader |
| false | 3 | — |
| false | 3 | — |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Teacher** | The class Teacher: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Thuộc tính đã được định nghĩa. | _The individual's row in Things._ |
| Is Asserted | Đúng khi chuỗi rỗng. | _True when a fact states it is a Teacher. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Is Asserted |
|---|
| true |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Bandstand** | The class Bandstand: one row per individual that belongs to it. Its label and place are its ERBTables row. | — |
| Thing | Thuộc tính đã được định nghĩa. | _The individual's row in Things._ |
| Is Asserted | Đúng khi chuỗi rỗng. | _True when a fact states it is a Bandstand. False when only a property's domain or range implies it: such a row follows from the facts and is not added by hand._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Is Asserted |
|---|
| true |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **is Parent of** | is parent of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **is Child of** | is child of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **is Spouse of** | is spouse of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **is Friend of** | is friend of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **attend** | attends: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **is Grandparent of** | is grandparent of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **is Ancestor of** | is ancestor of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **is Sibling of** | is sibling of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **teach** | teaches: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **is Classmate of** | is classmate of: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **plays At** | plays at: one row per fact in effect. A property of the ontology; its attributes are its ERBTables row. | — |
| Subject | Thuộc tính đã được định nghĩa. | _Who the fact is about. The table it links to is the property's domain: a class's table, or Things for any thing._ |
| Object | Thuộc tính đã được định nghĩa. | _What it links to. The table it links to is the property's range: a class's table, or Things for any thing._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Portrait** | The pictures of the town's people and places, including those of people a reader may add. | — |
| Display Name | Thuộc tính đã được định nghĩa. | _The name the portrait goes by._ |
| Page | Thuộc tính đã được định nghĩa. | _Where the portrait comes from: the town it was drawn for (town:<id>), or a page credited for it._ |
| Image | Thuộc tính đã được định nghĩa. | _The picture itself: the drawing the app made from the town's description of it, or an image's address._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Position in the credits._ |
| Name | Có cùng giá trị với trường “display name” của chính portrait đó. | _Order 1. The portrait's name._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Display Name | Page | Image | Sort Order | Name ƒ |
|---|---|---|---|---|
| Otto Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Belder%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bbald%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f2c7a5%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%236b7a5a%26quot%3B%2C%26quot%3Bglasses%26quot%3B%3Atrue%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23f6e7db%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%236b7a5a%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Cpath%20d%3D%22M15.5%2029%20Q12.5%2021%2018.5%2019%20L18.5%2031%20Z%20M48.5%2029%20Q51.5%2021%2045.5%2019%20L45.5%2031%20Z%22%20fill%3D%22%23c9c9cf%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M21%2024.5%20h8%20M35%2024.5%20h8%22%20stroke%3D%22%23c9c9cf%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%2F%3E%3Cpath%20d%3D%22M22%2034.5%20q2%201.4%204%200%20M38%2034.5%20q2%201.4%204%200%22%20stroke%3D%22%2300000033%22%20stroke-width%3D%221%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3Cg%20fill%3D%22none%22%20stroke%3D%22%232b2b33%22%20stroke-width%3D%221.3%22%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%224.6%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%224.6%22%2F%3E%3Cpath%20d%3D%22M30.1%2030%20h3.8%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E | 1 | Otto Miller |
| Martin Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Badult%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bshort%26quot%3B%2C%26quot%3BhairColor%26quot%3B%3A%26quot%3B%235a3a22%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f2c7a5%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%233b6fb6%26quot%3B%2C%26quot%3Bbeard%26quot%3B%3Atrue%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23e2f1df%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%233b6fb6%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f2c7a5%22%2F%3E%3Cpath%20d%3D%22M15.5%2026%20Q15.5%209.5%2032%2010.5%20Q48.5%209.5%2048.5%2026%20Q44.5%2018.5%2032%2018.5%20Q19.5%2018.5%2015.5%2026%20Z%22%20fill%3D%22%235a3a22%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M18.5%2033%20Q32%2054.5%2045.5%2033%20Q32%2043%2018.5%2033%20Z%22%20fill%3D%22%235a3a22%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E | 2 | Martin Miller |
| Clara Miller | town:bremen-musician-town | data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cmetadata%20id%3D%22effortless-town-portrait%22%3E%7B%26quot%3Bface%26quot%3B%3A%7B%26quot%3Bage%26quot%3B%3A%26quot%3Badult%26quot%3B%2C%26quot%3Bhair%26quot%3B%3A%26quot%3Bbun%26quot%3B%2C%26quot%3BhairColor%26quot%3B%3A%26quot%3B%238a5a2b%26quot%3B%2C%26quot%3Bskin%26quot%3B%3A%26quot%3B%23f6d3b3%26quot%3B%2C%26quot%3Bshirt%26quot%3B%3A%26quot%3B%23b65b8a%26quot%3B%7D%7D%3C%2Fmetadata%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%23e2f1df%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2210.5%22%20r%3D%226%22%20fill%3D%22%238a5a2b%22%2F%3E%3Cpath%20d%3D%22M6%2064%20Q8%2050.5%2026%2047.5%20L38%2047.5%20Q56%2050.5%2058%2064%20Z%22%20fill%3D%22%23b65b8a%22%2F%3E%3Crect%20x%3D%2227.5%22%20y%3D%2240.5%22%20width%3D%229%22%20height%3D%229%22%20rx%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2215.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2248.5%22%20cy%3D%2230%22%20r%3D%223%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2229%22%20r%3D%2216.5%22%20fill%3D%22%23f6d3b3%22%2F%3E%3Cpath%20d%3D%22M15.5%2026%20Q15.5%209.5%2032%2010.5%20Q48.5%209.5%2048.5%2026%20Q44.5%2018.5%2032%2018.5%20Q19.5%2018.5%2015.5%2026%20Z%22%20fill%3D%22%238a5a2b%22%2F%3E%3Ccircle%20cx%3D%2225.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2230%22%20r%3D%222%22%20fill%3D%22%2322201f%22%2F%3E%3Cpath%20d%3D%22M27%2038%20Q32%2042.5%2037%2038%22%20stroke%3D%22%237a2e2e%22%20stroke-width%3D%221.7%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E | 3 | Clara Miller |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Table** | One row per table of this rulebook (the platform's Schema module), and on it what the table's structure does not say. A class: its label and its place in the cast. A property that is a table: its label, its wording on the page, whether it is symmetric or transitive, and its inverse, subproperty, chain and disjoint axioms. What a table IS is read from its fields: Thing and IsAsserted make a class; Subject with Object or Value make a property, whose domain and range are the tables they link to. | — |
| Table Name | Thuộc tính đã được định nghĩa. | _The table's name again, as a plain column._ |
| Description | Thuộc tính đã được định nghĩa. | _What the table holds. Follows the table._ |
| Is Meta Table | Đúng khi chuỗi rỗng. | _True for a table that serves the rulebook itself (ERBTables, ERBFields) and not the ontology._ |
| Is Tenant Scoped | Đúng khi chuỗi rỗng. | _The Schema module's: rows belong to one tenant. Not used by the ontology._ |
| Tenant Parent Table | Thuộc tính đã được định nghĩa. | _The Schema module's: the table tenancy is reached through. Not used by the ontology._ |
| Tenant Parent Field | Thuộc tính đã được định nghĩa. | _The Schema module's: the field that points at TenantParentTable. Not used by the ontology._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _Display order. For a class: Position in the cast. For a property: Position in the Add fact form's property list._ |
| Label | Thuộc tính đã được định nghĩa. | _For a class: The name the page shows. For a property: The property's wording on the page._ |
| Portrait | Thuộc tính đã được định nghĩa. | _For a class: The portrait drawn for this thing; set when its name matches a portrait alias._ |
| Sub Class of | Thuộc tính đã được định nghĩa. | _For a class: For a class: the ThingId of the broader class it is a kind of (rdfs:subClassOf). With the Subclass rule on, a member of this class is concluded to be a member of that one. Blank for an individual, and for a class that is a kind of nothing named here._ |
| Is Carried | Đúng khi chuỗi rỗng. | _For a class: For a class: a town brought it with it and the platform does not model it (a Teacher, a Courthouse). What is stated to be one is kept and shown as that; no rule but Subclass reads it and the street draws nothing for it. It goes out again with the town when the town is exported. Blank or false for the platform's own classes and for individuals. For a property: A kind of fact a town brought with it that the platform does not model: no rule, no table of the town model and no drawing of the street is about it. It arrives out of the town's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the town when the town is exported. Blank or false for a kind of fact the platform has._ |
| Badge | Thuộc tính đã được định nghĩa. | _For a class: For a class: the marker whoever is one wears on the graph and on the street (student: a graduation cap); blank for none, and for individuals._ |
| Is User Addable | Đúng khi chuỗi rỗng. | _For a property: Offered in the page's Add fact form._ |
| Is Symmetric | Đúng khi chuỗi rỗng. | _For a property: The symmetric rule makes this link true in both directions._ |
| Is Transitive | Đúng khi chuỗi rỗng. | _For a property: The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Đúng khi chuỗi rỗng. | _For a property: The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Pick Group | Thuộc tính đã được định nghĩa. | _For a property: The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Thuộc tính đã được định nghĩa. | _For a property: How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Thuộc tính đã được định nghĩa. | _For a property: For the town's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Value Node Label | Thuộc tính đã được định nghĩa. | _For a property: The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Thuộc tính đã được định nghĩa. | _For a property: How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Thuộc tính đã được định nghĩa. | _For a property: How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Thuộc tính đã được định nghĩa. | _For a property: The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Thuộc tính đã được định nghĩa. | _For a property: Position of this property in the current-record summary._ |
| Inverse of | Thuộc tính đã được định nghĩa. | _The property that reads this one backwards (OWL inverseOf): when A has this link to B, the inverse rule concludes that B has that one to A. Names a property: a property's table, or a column that is a property._ |
| Sub Property of | Thuộc tính đã được định nghĩa. | _The broader properties this one implies (RDFS subPropertyOf): when A has this link to B, the subproperty rule concludes that A has each of those to B. Several are separated by ', '._ |
| Chain First | Thuộc tính đã được định nghĩa. | _With ChainSecond, the property chain that concludes this property (OWL propertyChainAxiom): a ChainFirst link followed by a ChainSecond link._ |
| Chain Second | Thuộc tính đã được định nghĩa. | _The chain's second link. Set together with ChainFirst._ |
| Disjoint With | Thuộc tính đã được định nghĩa. | _Properties that never both hold between the same two things (OWL propertyDisjointWith). Several are separated by ', '._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Table Name | Description | Is Meta Table | Is Tenant Scoped | Tenant Parent Field | Sort Order | Label | Sub Class of | Is Carried | Badge | Is User Addable | Is Symmetric | Is Transitive | Is Out of Ontology | Pick Group | Inverse Wording | Lineage | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Inverse of | Sub Property of | Chain First | Chain Second | Disjoint With |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Things | Every individual of the ontology (owl:Thing). A class's table lists the individuals that belong to it. | false | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Person | The class Person: one row per individual that belongs to it. Its label and place are its ERBTables row. | false | — | — | 8 | Person | — | false | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Building | The class Building: one row per individual that belongs to it. Its label and place are its ERBTables row. | false | — | — | 9 | Building | — | false | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table (the platform's Schema module), and on it the same attributes for a property that is a column: a property with one current value, on its domain's class table (on Things when it has no domain class). | — |
| ERB Table | Thuộc tính đã được định nghĩa. | _The table the field is on._ |
| Field Name | Thuộc tính đã được định nghĩa. | _The field's name. For a column that is a property: the property's id._ |
| Field Type | Thuộc tính đã được định nghĩa. | _raw or relationship. Follows the field._ |
| Datatype | Thuộc tính đã được định nghĩa. | _The rulebook datatype. Follows the field._ |
| Is Primary Key | Đúng khi chuỗi rỗng. | _True for the field that identifies a row of its table._ |
| Description | Thuộc tính đã được định nghĩa. | _What the field means. Follows the field._ |
| Label | Thuộc tính đã được định nghĩa. | _For a property: The property's wording on the page._ |
| Is User Addable | Đúng khi chuỗi rỗng. | _For a property: Offered in the page's Add fact form._ |
| Is Symmetric | Đúng khi chuỗi rỗng. | _For a property: The symmetric rule makes this link true in both directions._ |
| Is Transitive | Đúng khi chuỗi rỗng. | _For a property: The transitive rule carries this link along itself: when A has it to B and B has it to C, A has it to C (owl:TransitiveProperty)._ |
| Is Out of Ontology | Đúng khi chuỗi rỗng. | _For a property: The property has been taken out of this town's ontology. Its stated facts are kept but none is in effect: no rule reads them and the pages do not offer it. Blank (as a property added anywhere is) means it is in._ |
| Is Carried | Đúng khi chuỗi rỗng. | _For a property: A kind of fact a town brought with it that the platform does not model: no rule, no table of the town model and no drawing of the street is about it. It arrives out of the town's ontology (IsOutOfOntology) with its facts kept, can be switched in like any other, and goes out again with the town when the town is exported. Blank or false for a kind of fact the platform has._ |
| Pick Group | Thuộc tính đã được định nghĩa. | _For a property: The group of the town's pop-up this property is listed under (the town's PickGroups table; a property an AI adds leaves it blank and is listed under Other)._ |
| Inverse Wording | Thuộc tính đã được định nghĩa. | _For a property: How a fact of this property reads from its object's side (attends: is attended by), for a card that lists who points at it; blank when the page does not list it from that side._ |
| Lineage | Thuộc tính đã được định nghĩa. | _For a property: For the town's graph: above when the subject of a stated fact of this property stands a generation above its object (is parent of), below when it stands a generation under it (is child of); blank for a property that says nothing about generations._ |
| Sort Order | Thuộc tính đã được định nghĩa. | _For a property: Position in the Add fact form's property list._ |
| Value Node Label | Thuộc tính đã được định nghĩa. | _For a property: The small label under a value node for this property: 'role value' or 'number value'._ |
| Current Value Wording | Thuộc tính đã được định nghĩa. | _For a property: How the Add fact form names a replaced value, as in 'Donny now has grade level 5'._ |
| Input Name | Thuộc tính đã được định nghĩa. | _For a property: How the integer check names this property's value, as in 'for grade level'._ |
| Record Kind | Thuộc tính đã được định nghĩa. | _For a property: The word the current-record summary uses for this property's values: role, grade or school._ |
| Record Order | Thuộc tính đã được định nghĩa. | _For a property: Position of this property in the current-record summary._ |
| Inverse of | Thuộc tính đã được định nghĩa. | _The property that reads this one backwards (OWL inverseOf): when A has this link to B, the inverse rule concludes that B has that one to A. Names a property: a property's table, or a column that is a property._ |
| Sub Property of | Thuộc tính đã được định nghĩa. | _The broader properties this one implies (RDFS subPropertyOf): when A has this link to B, the subproperty rule concludes that A has each of those to B. Several are separated by ', '._ |
| Chain First | Thuộc tính đã được định nghĩa. | _With ChainSecond, the property chain that concludes this property (OWL propertyChainAxiom): a ChainFirst link followed by a ChainSecond link._ |
| Chain Second | Thuộc tính đã được định nghĩa. | _The chain's second link. Set together with ChainFirst._ |
| Disjoint With | Thuộc tính đã được định nghĩa. | _Properties that never both hold between the same two things (OWL propertyDisjointWith). Several are separated by ', '._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Field Name | Field Type | Datatype | Is Primary Key | Description | Label | Is User Addable | Is Symmetric | Is Transitive | Is Out of Ontology | Is Carried | Pick Group | Inverse Wording | Lineage | Sort Order | Value Node Label | Current Value Wording | Input Name | Record Kind | Record Order | Inverse of | Sub Property of | Chain First | Chain Second | Disjoint With |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ThingId | raw | string | true | Key of the thing; also its local name in the model namespace. | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Label | raw | string | false | The name the page shows. | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| SortOrder | raw | integer | false | Position in the cast. | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

## 2 Kiểu dữ kiện

- Mỗi **thing** có thể tham chiếu đến một **portrait**
- Mỗi **person** tham chiếu đến đúng một **thing**
- Mỗi **building** tham chiếu đến đúng một **thing**
- Mỗi **school** tham chiếu đến đúng một **thing**
- Mỗi **student** tham chiếu đến đúng một **thing**
- Mỗi **teacher** tham chiếu đến đúng một **thing**
- Mỗi **bandstand** tham chiếu đến đúng một **thing**
- Mỗi **is parent of** tham chiếu đến đúng một **thing**
- Mỗi **is child of** tham chiếu đến đúng một **thing**
- Mỗi **is spouse of** tham chiếu đến đúng một **thing**
- Mỗi **is friend of** tham chiếu đến đúng một **thing**
- Mỗi **attend** tham chiếu đến đúng một **student**
- Mỗi **attend** tham chiếu đến đúng một **school**
- Mỗi **is grandparent of** tham chiếu đến đúng một **thing**
- Mỗi **is ancestor of** tham chiếu đến đúng một **thing**
- Mỗi **is sibling of** tham chiếu đến đúng một **person**
- Mỗi **is sibling of** tham chiếu đến đúng một **thing**
- Mỗi **teach** tham chiếu đến đúng một **thing**
- Mỗi **is classmate of** tham chiếu đến đúng một **thing**
- Mỗi **plays at** tham chiếu đến đúng một **thing**
- Mỗi **ERB table** có thể tham chiếu đến một **ERB table**
- Mỗi **ERB table** có thể tham chiếu đến một **portrait**
- Mỗi **ERB field** có thể tham chiếu đến một **ERB table**

## 3 Quy tắc tác nghiệp

_Quy tắc tác nghiệp nêu những điều mà doanh nghiệp **bắt buộc**, **nghiêm cấm** hoặc
khuyến nghị (**nên**). Quy tắc cấu trúc bắt nguồn từ các trường bắt buộc và khóa ngoại;
quy tắc ngữ nghĩa bắt nguồn từ bảng Constraints, mỗi quy tắc căn cứ vào một giá trị logic mà bộ quy tắc
đã tính sẵn (được tham chiếu chéo dưới dạng DR-N trong phần Quy tắc định nghĩa bên dưới)._

### Ràng buộc cấu trúc (từ lược đồ)

- Mỗi thing **phải** có label và sort order.
- Mỗi person **phải** tham chiếu đến đúng một thing.
- Mỗi person **phải** được ghi nhận rõ là “asserted” hay không.
- Mỗi building **phải** tham chiếu đến đúng một thing.
- Mỗi building **phải** được ghi nhận rõ là “asserted” hay không.
- Mỗi school **phải** tham chiếu đến đúng một thing.
- Mỗi school **phải** được ghi nhận rõ là “asserted” hay không.
- Mỗi student **phải** tham chiếu đến đúng một thing.
- Mỗi student **phải** được ghi nhận rõ là “asserted” hay không.
- Mỗi teacher **phải** tham chiếu đến đúng một thing.
- Mỗi teacher **phải** được ghi nhận rõ là “asserted” hay không.
- Mỗi bandstand **phải** tham chiếu đến đúng một thing.
- Mỗi bandstand **phải** được ghi nhận rõ là “asserted” hay không.
- Mỗi is parent of **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi is parent of **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi is child of **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi is child of **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi is spouse of **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi is spouse of **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi is friend of **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi is friend of **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi attend **phải** tham chiếu đến đúng một student với vai trò subject.
- Mỗi attend **phải** tham chiếu đến đúng một school với vai trò object.
- Mỗi is grandparent of **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi is grandparent of **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi is ancestor of **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi is ancestor of **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi is sibling of **phải** tham chiếu đến đúng một person với vai trò subject.
- Mỗi is sibling of **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi teach **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi teach **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi is classmate of **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi is classmate of **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi plays at **phải** tham chiếu đến đúng một thing với vai trò subject.
- Mỗi plays at **phải** tham chiếu đến đúng một thing với vai trò object.
- Mỗi portrait **phải** có display name, page, image và sort order.

## 4 Quy tắc định nghĩa

_Mọi phát biểu đều diễn đạt sự thật trong lĩnh vực nghiệp vụ; chúng không phải là
thủ tục, cũng không phải là mệnh lệnh. Tài liệu dùng “chỉ khi” thay cho “khi và chỉ khi” để một
điều kiện cần một chiều không bị hiểu nhầm thành một quan hệ tương đương. Nhãn
**⚠︎ máy móc** đánh dấu quy tắc có cách diễn đạt tất định, trung thành với công thức
nhưng còn vụng — đó là gợi ý cho một lượt biên tập lại (không bắt buộc) về sau, không phải là lỗi._

| ID | Quy tắc khai báo |
|----|------------------|
| **DR-1 Name** | Trường “name” của mỗi portrait có cùng giá trị với trường “display name” của chính portrait đó. |

## 5 Truy vết đến lược đồ

_Cột biểu thức là định nghĩa của quy tắc theo ký pháp Tài liệu —
cùng một logic mà bộ quy tắc lưu trữ, được viết cho người đọc nghiệp vụ._

| Phần tử lược đồ | Loại | Biểu thức |
|----------------|------|------------|
| **Portraits.Name** | công thức | `DisplayName` |

---

> **RuleSpeak®** — ký pháp quy tắc nghiệp vụ khai báo do **Ronald G. Ross** sáng tạo, theo quy ước **SBVR** — sắp ra mắt. Trong lúc đó, trang này hiển thị tài liệu thông thường. [www.RonRoss.info](https://www.RonRoss.info)
