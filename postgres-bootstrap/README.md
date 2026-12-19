# Rulebook to PostgreSQL Script Generation Report

**Schema:** `public`
**Database:** `erb_talismans_towns`
**Timestamp:** 2026-12-18 05:58:30 UTC

## Parsing Rulebook

Found **52** tables in rulebook

Skipped emitting **ERBCustomizations** (emit_erb_internals=false; bases-only).

  - **Graphs** (44 fields, 1 records)
  - **Rules** (7 fields, 8 records)
  - **FiringKinds** (6 fields, 9 records)
  - **Things** (20 fields, 15 records)
  - **Portraits** (6 fields, 18 records)
  - **PortraitAliases** (3 fields, 37 records)
  - **Properties** (20 fields, 18 records)
  - **PropertyAxioms** (6 fields, 5 records)
  - **Statements** (65 fields, 798 records)
  - **Firings** (48 fields, 2278 records)
  - **DisjointChecks** (13 fields, 90 records)
  - **Vocabularies** (6 fields, 3 records)
  - **VocabularyLinks** (13 fields, 10 records)
  - **CompetencyQuestions** (9 fields, 7 records)
  - **Scenarios** (16 fields, 11 records)
  - **ScenarioFactChanges** (9 fields, 6 records)
  - **ScenarioRuleSettings** (5 fields, 24 records)
  - **ScenarioPicks** (6 fields, 14 records)
  - **ScenarioDepartures** (4 fields, 1 records)
  - **NodeLayouts** (6 fields, 28 records)
  - **LayoutSlots** (5 fields, 8 records)
  - **PageTexts** (3 fields, 675 records)
  - **Engines** (7 fields, 3 records)
  - **RulebookTools** (8 fields, 28 records)
  - **Stops** (11 fields, 10 records)
  - **TownTemplates** (8 fields, 5 records)
  - **RulebookVersions** (12 fields, 0 records)
  - **RulebookEdits** (12 fields, 0 records)
  - **ERBTables** (8 fields, 0 records)
  - **ERBFields** (7 fields, 0 records)
  - **ERBRoles** (8 fields, 4 records)
  - **ERBUsers** (6 fields, 1 records)
  - **ERBRoleTablePermissions** (5 fields, 0 records)
  - **ERBRoleFieldPermissions** (4 fields, 0 records)
  - **ERBContextVariables** (6 fields, 3 records)
  - **ERBPackages** (5 fields, 0 records)
  - **ERBEpics** (8 fields, 7 records)
  - **ERBFeatures** (5 fields, 0 records)
  - **ERBEffortClasses** (4 fields, 3 records)
  - **ERBDeliveryDisciplines** (6 fields, 2 records)
  - **ERBBuildPhases** (11 fields, 1 records)
  - **ERBUserStories** (22 fields, 32 records)
  - **ERBAcceptanceCriteria** (8 fields, 83 records)
  - **ERBProposalSections** (7 fields, 2 records)
  - **ERBStatusSnapshots** (10 fields, 0 records)
  - **ERBStoryDependencies** (4 fields, 3 records)
  - **ERBProposalLines** (16 fields, 0 records)
  - **ERBDiscountTiers** (5 fields, 0 records)
  - **AppUsers** (6 fields, 3 records)
  - **AppRoles** (4 fields, 2 records)
  - **Towns** (6 fields, 0 records)

## ERB Customizations

  - **02b-customize-functions.sql** (13892 bytes)
  - **04b-customize-policies.sql** (5518 bytes)

Generated **51** table definitions with **322** raw fields (mode=check-add)
Generated **319** calculation functions
Generated **51** views
Enabled RLS on **51** tables
Generated insert statements for **4256** records
Generated **51** table definitions with **322** raw fields (mode=check-add)
Generated **319** calculation functions
Generated **51** views
## Self-referencing lookups

  - **firings** cached on request (memo_fields): calc_firings_rule_enabled
  - **statements** cached on request (memo_fields): calc_statements_is_in_effect, calc_statements_count_of_firings_in_round1, calc_statements_count_of_firings_in_round2, calc_statements_count_of_firings_in_round3, calc_statements_count_of_pending_firings, calc_statements_first_round_one_order_key, calc_statements_first_fired_order_key
  - **things** cached on request (memo_fields): calc_things_count_as_place, calc_things_count_of_children, calc_things_count_of_grandchildren, calc_things_count_of_descendants, calc_things_count_as_subject, calc_things_count_as_object
  - **graphs** cached on request (memo_fields): calc_graphs_count_of_stated_facts, calc_graphs_count_of_conclusions, calc_graphs_count_of_violations, calc_graphs_count_of_pending_conclusions, calc_graphs_count_of_facts_to_add, calc_graphs_next_fact_sort_order, calc_graphs_max_activation_seq, calc_graphs_max_listed_sort_order, calc_graphs_max_sort_order

## Script Generation Complete

Generated files:
- `00-bootstrap.sql` - Bootstrap (overwrite Never); includes commented-out drop-all script
- `01-drop-and-create-tables.sql` - Drop and recreate tables with raw fields and FK indexes
- `02-create-functions.sql` - Create calculation functions
- `02b-customize-functions.sql` - User customizations for functions
- `03-create-views.sql` - Create views with calculated fields
- `04-create-policies.sql` - Create RLS policies
- `04b-customize-policies.sql` - User customizations for RLS policies
- `05-insert-data.sql` - Insert data from rulebook
- `06-refresh-memos.sql` - Fill the memo tables of self-referencing lookups in row-dependency order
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


