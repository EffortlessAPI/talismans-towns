# Test Results: effortless-typescript

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 140304 |
| Passed | 140304 |
| Failed | 0 |
| Score | 100.0% |
| Duration | 4s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 54446 | 54446 | 100.0% |
| Lookup (INDEX/MATCH) | 78577 | 78577 | 100.0% |
| Aggregation (COUNTIFS/SUMIFS) | 7281 | 7281 | 100.0% |

## Results by Entity

### graphs

- Fields: 17/17 (100.0%)
- Computed columns: name, count_of_stated_facts, count_of_conclusions, count_of_violations, is_consistent, count_of_pending_conclusions, is_complete, conclusions_message, count_of_facts_to_add, has_facts_to_add, next_fact_sort_order, max_activation_seq, next_activation_seq, max_listed_sort_order, next_listed_sort_order, max_sort_order, next_candidate_sort_order

### rules

- Fields: 8/8 (100.0%)
- Computed columns: name

### firing_kinds

- Fields: 18/18 (100.0%)
- Computed columns: name, rule_enabled

### things

- Fields: 195/195 (100.0%)
- Computed columns: portrait_name, portrait_page, portrait_image, name, node_key, count_of_children, count_of_grandchildren, count_of_descendants, count_as_place, count_as_subject, count_as_object, is_in_graph, node_kind

### portraits

- Fields: 18/18 (100.0%)
- Computed columns: name

### portrait_aliases

- Fields: 37/37 (100.0%)
- Computed columns: name

### properties

- Fields: 18/18 (100.0%)
- Computed columns: name

### property_axioms

- Fields: 5/5 (100.0%)
- Computed columns: name

### class_definitions

- Fields: 3/3 (100.0%)
- Computed columns: name

### pick_groups

- Fields: 4/4 (100.0%)
- Computed columns: name

### pick_links

- Fields: 13/13 (100.0%)
- Computed columns: name

### statements

- Fields: 42294/42294 (100.0%)
- Computed columns: subject_label, property_label, object_label, property_datatype, property_has_one_current_value, property_is_out_of_ontology, property_domain_class, property_range_class, literal_quote, literal_type_marker, built_in_source_text, user_source_text, next_fact_sort_order, is_literal, object_text, name, words, source, subject_property_key, latest_sibling_activation_seq, is_in_effect_when_stated, is_in_effect, listed_unit, in_effect_unit, listed_off_unit, is_next_to_add, count_of_firings_in_round1, holds_after_round1, count_of_firings_in_round2, holds_after_round2, count_of_firings_in_round3, holds, is_conclusion, holds_unit, conclusion_unit, concluded_round, ancestor_unit, parent_unit, grandparent_unit, place_unit, first_round_one_order_key, snap_position, first_fired_order_key, subject_node_key, object_node_key, object_thing_node_kind, object_node_kind, object_value_node_label, count_of_violations_as_first, count_of_violations_as_second, is_in_contradiction, count_of_pending_firings, pending_unit

### firings

- Fields: 95676/95676 (100.0%)
- Computed columns: rule_enabled, kind_wording, kind_sort_order, target_subject_label, target_property_label, target_object_text, target_is_conclusion, target_subject_node_key, target_object_node_key, target_first_fired_order_key, first_words, second_words, first_is_in_effect, first_property, first_property_domain_class, first_property_range_class, first_sort_order, second_is_in_effect, first_holds_after_round1, second_holds_after_round1, first_holds_after_round2, second_holds_after_round2, first_holds, second_holds, target_holds, target_property, target_property_is_out_of_ontology, applies, first_snap_position, second_snap_position, fired_in_round1_unit, fired_in_round2_unit, fired_in_round3_unit, round_one_single_fired_unit, round_one_order_key, pending_unit, fired_unit, round, order_key, is_chosen, card_text, name

### disjoint_checks

- Fields: 720/720 (100.0%)
- Computed columns: rule_enabled, first_holds, second_holds, subject_label, object_label, violation_unit, alarm_text, name

### vocabularies

- Fields: 3/3 (100.0%)
- Computed columns: name

### vocabulary_links

- Fields: 60/60 (100.0%)
- Computed columns: namespace, thing_label, property_label, curie, term_label, name

### scenarios

- Fields: 33/33 (100.0%)
- Computed columns: name, graph_has_facts_to_add, is_available

### scenario_fact_changes

- Fields: 6/6 (100.0%)
- Computed columns: name

### scenario_rule_settings

- Fields: 24/24 (100.0%)
- Computed columns: name

### scenario_picks

- Fields: 14/14 (100.0%)
- Computed columns: name

### scenario_departures

- Fields: 1/1 (100.0%)
- Computed columns: name

### node_layouts

- Fields: 28/28 (100.0%)
- Computed columns: name

### layout_slots

- Fields: 8/8 (100.0%)
- Computed columns: name

### page_texts

- Fields: 672/672 (100.0%)
- Computed columns: name

### town_texts

- Fields: 365/365 (100.0%)
- Computed columns: name

### engines

- Fields: 3/3 (100.0%)
- Computed columns: name

### rulebook_tools

- Fields: 28/28 (100.0%)
- Computed columns: name

### stops

- Fields: 10/10 (100.0%)
- Computed columns: name

### street_feature_groups

- Fields: 3/3 (100.0%)
- Computed columns: name

### street_features

- Fields: 10/10 (100.0%)
- Computed columns: name

### town_templates

- Fields: 5/5 (100.0%)
- Computed columns: name

### app_users

- Fields: 3/3 (100.0%)
- Computed columns: name

### app_roles

- Fields: 2/2 (100.0%)
- Computed columns: name
