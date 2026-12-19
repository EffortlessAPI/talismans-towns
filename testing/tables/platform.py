"""What the generated tables are held to, asked of the platform's own runtime (app/platform).

    python3 platform.py tables <stored-rulebook.json> <out.json>
        The town as tables with their reasoning, as the build step `towntables` writes it: the same call, with the same
        options (no rule concludes a self link; a switch for each property).

    python3 platform.py reasoner <stored-rulebook.json> <tables.json>
        Prints JSON: what an OWL 2 RL reasoner (owlrl, which knows nothing of rulebooks) concludes from the stored
        rulebook written as OWL, in the tables' names; and whether the tables, written back as OWL, are the ontology
        the stored rulebook is (graph for graph, the tool's own notes aside).

    python3 platform.py defined <stored-rulebook.json> [--also-without-distinct]
        Prints JSON: who HermiT (through the platform's owl_reasoner) says is of each class the stored rulebook DEFINES
        as rows (ClassDefinitions), from the rulebook written as OWL with those definitions (the tool's to_owl
        ``definitions``: the number a definition takes from a setting pinned at its value, the individuals declared
        distinct); which definitions were left out (a closed-world count, which OWL cannot say); and, when asked, the
        same without the individuals declared distinct. ``ran`` is false, with the reason, when HermiT cannot be asked.

Nothing here decides what follows from what: the first is the platform's writer, the second a reasoner and a graph
comparison, the third a reasoner.
"""
import json
import sys
from pathlib import Path

RUNTIME = Path(__file__).resolve().parents[2] / "app" / "platform" / "orchestration" / "rulebook-to-ontology" / "runtime"
sys.path.insert(0, str(RUNTIME))
import ontology_owl as oo  # noqa: E402
import ontology_to_rulebook as otr  # noqa: E402
import rulebook_layout  # noqa: E402
import rulebook_to_ontology as rto  # noqa: E402

ERB = "https://effortlessapi.com/ns/erb#"


def local(node) -> str:
    text = str(node)
    return text[max(text.rfind("#"), text.rfind("/")) + 1:]


def without_notes(turtle: str):
    """The ontology without the tool's notes about it (its erb: annotations, the provenance, the version, which is
    the hash of the rest): what two writings of one ontology must share."""
    from rdflib import Graph, Literal, OWL, XSD
    g = Graph().parse(data=turtle, format="turtle")
    notes = oo.notes_of_the_tool(g)
    out = Graph()
    for s, p, o in g:
        if str(s).startswith(ERB) or str(p).startswith(ERB) or (s, p, o) in notes:
            continue
        if isinstance(o, Literal) and o.datatype is None and o.language is None:
            o = Literal(str(o), datatype=XSD.string)
        out.add((s, p, o))
    for s, o in list(out.subject_objects(OWL.inverseOf)):       # "P inverse of Q" and "Q inverse of P" say one thing
        out.add((o, OWL.inverseOf, s))
    return out


def reasoner(stored: Path, tables: Path) -> dict:
    import owlrl
    from rdflib import Graph, OWL, RDF, URIRef
    from rdflib.compare import graph_diff, isomorphic, to_isomorphic
    first = rto.forms(json.loads(stored.read_text(encoding="utf-8")), "town")["town.ttl"]
    model = json.loads(tables.read_text(encoding="utf-8"))
    back = rto.forms(json.loads(json.dumps(model)), "town")["town.ttl"]
    a, b = without_notes(first), without_notes(back)
    same = isomorphic(a, b)
    differences = []
    if not same:
        _, only_stored, only_tables = graph_diff(to_isomorphic(a), to_isomorphic(b))
        differences = [f"only the stored rulebook's: {' '.join(local(x) for x in t)}" for t in sorted(only_stored)[:8]] \
            + [f"only the tables': {' '.join(local(x) for x in t)}" for t in sorted(only_tables)[:8]]
    g = Graph().parse(data=first, format="turtle")
    owlrl.DeductiveClosure(owlrl.OWLRL_Semantics).expand(g)
    ids = {r["IndividualId"] for r in model["Individuals"]["data"]}
    sources = model["ERBFactSources"]["data"]
    props = {r["Term"] for r in sources if r["Kind"] == "link"}
    classes = {r["Term"] for r in sources if r["Kind"] == "class"}
    links = sorted({(local(p), local(s), local(o)) for s, p, o in g
                    if isinstance(o, URIRef) and p != RDF.type and local(p) in props and local(s) in ids and local(o) in ids})
    members = sorted({(local(c), local(i)) for i, c in g.subject_objects(RDF.type) if local(c) in classes and local(i) in ids})
    # (how many classes the tables' file defines: the comparison above is of two files that say the definitions)
    defined_in_the_tables = sorted({local(c) for c in b.subjects(OWL.equivalentClass, None) if isinstance(c, URIRef)})
    return {"links": links, "classes": members, "sameOntology": same, "differences": differences, "triples": len(a), "defined": defined_in_the_tables}


def defined(stored: Path, without_distinct: bool) -> dict:
    import re
    sys.path.insert(0, str(RUNTIME.parents[1]))
    import owl_reasoner
    doc = json.loads(stored.read_text(encoding="utf-8"))
    _, _, left_out = oo.defined_by_rows(doc)
    names = [r["ClassDefinitionId"] for r in doc["ClassDefinitions"]["data"]]
    turtle = oo.to_owl(doc, definitions=True)

    def members(text: str):
        answer = owl_reasoner.reason(text)
        if not answer["ran"]:
            return answer
        if not answer["consistent"]:
            raise SystemExit("HermiT says the town with its definitions is inconsistent")
        return {name: sorted({local(s) for s, p, o in answer["assertions"] if local(o) == name and p.endswith("#type")}) for name in names}

    classes = members(turtle)
    if isinstance(classes, dict) and classes.get("ran") is False:
        return classes
    out = {"ran": True, "classes": classes, "leftOut": left_out, "distinct": "owl:AllDifferent" in turtle}
    if without_distinct:
        plain, cut = re.subn(r"\[\] a owl:AllDifferent ;\n\s+owl:distinctMembers \([^)]*\) \.\n", "", turtle)
        if cut != 1:
            raise SystemExit("the town's OWL with its definitions declares no individuals distinct: nothing to take away")
        out["withoutDistinct"] = members(plain)
    return out


def main(argv: list) -> int:
    if len(argv) in (2, 3) and argv[0] == "defined":
        print(json.dumps(defined(Path(argv[1]), "--also-without-distinct" in argv[2:])))
        return 0
    if len(argv) == 3 and argv[0] == "tables":
        model = otr.to_rulebook(Path(argv[1]), reasoning=True, self_links=False, property_switches=True)
        Path(argv[2]).write_text(rulebook_layout.format_document(model), encoding="utf-8")
        return 0
    if len(argv) == 3 and argv[0] == "reasoner":
        print(json.dumps(reasoner(Path(argv[1]), Path(argv[2]))))
        return 0
    raise SystemExit(__doc__)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
