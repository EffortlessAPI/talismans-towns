# Rulebook to PostgreSQL Script Generation Report

**Schema:** `public`
**Database:** `erb_town_tables`
**Timestamp:** 2026-12-18 18:09:07 UTC

## Parsing Rulebook

Found **21** tables in rulebook


  - **Individuals** (44 fields, 10 records)
  - **IsParentOfLinks** (29 fields, 4 records)
  - **AttendsLinks** (16 fields, 4 records)
  - **IsFriendOfLinks** (20 fields, 6 records)
  - **IsSpouseOfLinks** (20 fields, 2 records)
  - **IsGrandparentOfLinks** (18 fields, 1 records)
  - **IsSiblingOfLinks** (20 fields, 2 records)
  - **IsAncestorOfLinks** (22 fields, 90 records)
  - **IsClassmateOfLinks** (20 fields, 0 records)
  - **PlaysAtLinks** (14 fields, 0 records)
  - **TeachesLinks** (14 fields, 0 records)
  - **ERBTables** (22 fields, 13 records)
  - **ERBFields** (25 fields, 195 records)
  - **ERBOntologyAxioms** (7 fields, 1 records)
  - **Vocabularies** (3 fields, 3 records)
  - **VocabularyLinks** (7 fields, 10 records)
  - **Reasoning** (49 fields, 1 records)
  - **IsGrandparentOfPaths** (21 fields, 1 records)
  - **ERBFactSources** (11 fields, 19 records)
  - **ERBCheckSources** (7 fields, 1 records)
  - **ERBReasoningGaps** (3 fields, 0 records)

Generated **21** table definitions with **142** raw fields (mode=check-add)
Generated **250** calculation functions
Generated **21** views
Generated **1** transitive-closure view(s)
Generated **5** vw_*_inferred views (declared by ERBTables)
Enabled RLS on **21** tables
Generated insert statements for **363** records
Generated **21** table definitions with **142** raw fields (mode=check-add)
Generated **250** calculation functions
Generated **21** views
Generated **1** transitive-closure view(s)
Generated **5** vw_*_inferred views (declared by ERBTables)
## Script Generation Complete

Generated files:
- `00-bootstrap.sql` - Bootstrap (overwrite Never); includes commented-out drop-all script
- `01-drop-and-create-tables.sql` - Drop and recreate tables with raw fields and FK indexes
- `02-create-functions.sql` - Create calculation functions
- `03-create-views.sql` - Create views with calculated fields
- `04-create-policies.sql` - Create RLS policies
- `05-insert-data.sql` - Insert data from rulebook
- `99-fk-constraints.sql` - FK constraints (skipped unless EFFORTLESS_ENFORCE_FKS=true)
- `reset-rulebook-db.sh` - DESTRUCTIVE localhost reset: rebuild the dev DB from the rulebook
- `init-db.sh` - Legacy compatibility entry point that delegates to reset-rulebook-db.sh
- `update-effortless-schema.sql` - Rebuild the derived layer (views / calc_* / RLS). Safe in production.

## Where things are defined

The rulebook is the source of truth. Everything above is derived from it.
Tables and columns are **migrated** (additive, forever). Views, `calc_*`
functions and RLS policies are **derived** — they hold no data, so they are
dropped and recreated from the rulebook rather than migrated. Never
hand-write a migration that recreates a view or a calc function.


