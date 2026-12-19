// ERB SDK (GENERATED - DO NOT EDIT)
// ===================================
// Generated from: effortless-rulebook/effortless-towns-with-a-rulebook-underneath-rulebook.json
//
// One interface per table, a calc<Table><Field>() function per calculated field,
// the table registry main.ts runs, and evaluate(rows) for an app that computes
// in-process. Formulas compute through erb_runtime.ts; nothing here parses a
// formula, reads the rulebook, or calls a database.

/* eslint-disable */
import {
  Null,
  Value,
  vB,
  vS,
  vI,
  vF,
  vStr,
  vStrPlain,
  vBool,
  vBoolPlain,
  vInt,
  vIntPlain,
  vNum,
  vNumPlain,
  vAny,
  toStringPtr,
  strPlain,
  toBoolPtr,
  boolPlain,
  toIntPtr,
  intPlain,
  toFloatPtr,
  floatPlain,
  anyPlain,
  erbTextOr,
  erbTextNotNull,
  erbDatetimeText,
  erbText,
  erbConcat,
  erbConfigure,
  erbNeg,
  erbAdd,
  erbSub,
  erbMul,
  erbDiv,
  erbInteger,
  erbRound,
  erbRoundup,
  erbAbs,
  erbPower,
  erbSqrt,
  erbTan,
  erbLog,
  erbLog10,
  erbMaxMin,
  erbSum,
  erbPi,
  erbBool3,
  erbIsTrue,
  erbHasValue,
  erbAnd,
  erbOr,
  erbNot,
  erbIf,
  erbSwitch,
  erbIsBlank,
  erbIsNotBlank,
  erbNullif,
  erbEq,
  erbNe,
  erbCmp,
  erbCoalesce,
  erbTry,
  erbIsError,
  erbNotFound,
  erbWhen,
  erbDatevalue,
  erbDate,
  erbLower,
  erbUpper,
  erbTrim,
  erbLen,
  erbLeft,
  erbRight,
  erbMid,
  erbSubstitute,
  erbFind,
  erbCast,
  erbTextDate,
  erbTextNumber,
  erbDatetimeDiff,
  erbNow,
  calcGuard,
  loadRows,
  erbEvaluate,
} from "./erb_runtime.js";
import type { ClosureSpec, FieldType, TableSpec } from "./erb_runtime.js";

/** The ERB build parameters this SDK was generated under
 *  (docs/ERB-BUILD-PARAMETERS.md). The runtime refuses to run unconfigured. */
export const erbBuildParameters: Record<string, string> = { "erbDateDiff": "calendar", "erbTimezone": "UTC", "erbDateTimeText": "iso8601", "erbBlankLogic": "coerce", "erbWholeNumber": "by-field-type" };
erbConfigure(erbBuildParameters);

// =============================================================================
// __META__ TABLE
// =============================================================================

/** A row in the __meta__ table. */
export interface __meta__Row {
  meta_key: string | null;
  value_type: string | null;
  string_value: string | null;
  _erb_errors?: Record<string, string>;
}

const __meta__FieldTypes: Record<string, FieldType> = {
  meta_key: "*string",
  value_type: "*string",
  string_value: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function compute__meta__(tc: __meta__Row): __meta__Row {
  return tc;
}

/** Reads __meta__ rows from a JSON array file. */
export function load__meta__Rows(file: string): __meta__Row[] {
  return loadRows(file, { fields: __meta__FieldTypes }) as unknown as __meta__Row[];
}

// =============================================================================
// INDIVIDUALS TABLE
// Every individual of the ontology.
// =============================================================================

/** A row in the Individuals table. */
export interface IndividualsRow {
  /** The individual. */
  individual_id: string | null;
  /** The individual's label, or its id when it has none. */
  name: string | null;
  /** Its rdfs:label. */
  label: string | null;
  /** Stated to be a Bandstand (rdf:type). */
  is_stated_bandstand: boolean | null;
  /** Stated to be a Building (rdf:type). */
  is_stated_building: boolean | null;
  /** Stated to be a Person (rdf:type). */
  is_stated_person: boolean | null;
  /** Stated to be a School (rdf:type). */
  is_stated_school: boolean | null;
  /** Stated to be a Student (rdf:type). */
  is_stated_student: boolean | null;
  /** Stated to be a Teacher (rdf:type). */
  is_stated_teacher: boolean | null;
  /** A page about it (rdfs:seeAlso). */
  see_also: string | null;
  /** hasAddress. */
  has_address: string | null;
  /** hasFavoriteColor. */
  has_favorite_color: string | null;
  /** hasGradeLevel. */
  has_grade_level: number | null;
  /** hasRole. */
  has_role: string | null;
  /** isJuggler. */
  is_juggler: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** TRUE when this individual is a Bandstand: stated, or concluded. */
  is_bandstand: boolean | null;
  /** How many attends facts hold with this individual as their object. */
  attends_as_object_count: number | null;
  /** Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes. */
  domain_range_is_on: boolean | null;
  /** TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on. */
  is_school_by_domain: boolean | null;
  /** TRUE when this individual is a School: stated, or concluded. */
  is_school: boolean | null;
  /** How many attends facts hold with this individual as their subject. */
  attends_as_subject_count: number | null;
  /** TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on. */
  is_student_by_domain: boolean | null;
  /** TRUE when this individual is a Student: stated, or concluded. */
  is_student: boolean | null;
  /** The setting BigSchoolMinSize, from the one row of Reasoning. */
  big_school_min_size: number | null;
  /** How many attends facts to it whose other end is a Student hold: what BigSchool is defined by. */
  big_school_count: number | null;
  /** TRUE when this individual is what BigSchool is defined as. */
  is_big_school: boolean | null;
  /** How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by. */
  big_school_student_count: number | null;
  /** TRUE when this individual is what BigSchoolStudent is defined as. */
  is_big_school_student: boolean | null;
  /** Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of. */
  subclass_is_on: boolean | null;
  /** TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on. */
  is_building_by_subclass: boolean | null;
  /** TRUE when this individual is a Building: stated, or concluded. */
  is_building: boolean | null;
  /** How many attends facts to it hold: what EmptyBuilding is defined by. */
  empty_building_count: number | null;
  /** TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand). */
  is_empty_building: boolean | null;
  /** How many isSiblingOf facts hold with this individual as their subject. */
  is_sibling_of_as_subject_count: number | null;
  /** TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on. */
  is_person_by_domain: boolean | null;
  /** TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on. */
  is_person_by_subclass: boolean | null;
  /** TRUE when this individual is a Person: stated, or concluded. */
  is_person: boolean | null;
  /** TRUE when this individual is a Teacher: stated, or concluded. */
  is_teacher: boolean | null;
  /** TRUE when this individual is a Bandstand and nobody stated it: a conclusion. */
  is_bandstand_concluded: boolean | null;
  /** TRUE when this individual is a Building and nobody stated it: a conclusion. */
  is_building_concluded: boolean | null;
  /** TRUE when this individual is a Person and nobody stated it: a conclusion. */
  is_person_concluded: boolean | null;
  /** TRUE when this individual is a School and nobody stated it: a conclusion. */
  is_school_concluded: boolean | null;
  /** TRUE when this individual is a Student and nobody stated it: a conclusion. */
  is_student_concluded: boolean | null;
  /** TRUE when this individual is a Teacher and nobody stated it: a conclusion. */
  is_teacher_concluded: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const individualsFieldTypes: Record<string, FieldType> = {
  individual_id: "*string",
  name: "*string",
  label: "*string",
  is_stated_bandstand: "*bool",
  is_stated_building: "*bool",
  is_stated_person: "*bool",
  is_stated_school: "*bool",
  is_stated_student: "*bool",
  is_stated_teacher: "*bool",
  see_also: "*string",
  has_address: "*string",
  has_favorite_color: "*string",
  has_grade_level: "*int",
  has_role: "*string",
  is_juggler: "*bool",
  reasoning: "*string",
  is_bandstand: "*bool",
  attends_as_object_count: "*int",
  domain_range_is_on: "*bool",
  is_school_by_domain: "*bool",
  is_school: "*bool",
  attends_as_subject_count: "*int",
  is_student_by_domain: "*bool",
  is_student: "*bool",
  big_school_min_size: "*int",
  big_school_count: "*int",
  is_big_school: "*bool",
  big_school_student_count: "*int",
  is_big_school_student: "*bool",
  subclass_is_on: "*bool",
  is_building_by_subclass: "*bool",
  is_building: "*bool",
  empty_building_count: "*int",
  is_empty_building: "*bool",
  is_sibling_of_as_subject_count: "*int",
  is_person_by_domain: "*bool",
  is_person_by_subclass: "*bool",
  is_person: "*bool",
  is_teacher: "*bool",
  is_bandstand_concluded: "*bool",
  is_building_concluded: "*bool",
  is_person_concluded: "*bool",
  is_school_concluded: "*bool",
  is_student_concluded: "*bool",
  is_teacher_concluded: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The individual's label, or its id when it has none.
 *  Formula: =IF({{Label}} = "", {{IndividualId}}, {{Label}}) */
export function calcIndividualsName(tc: IndividualsRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbIsBlank(vStr(tc.label))), () => vStr(tc.individual_id), () => vStr(tc.label)));
}

/** Computes the IsBandstand calculated field.
 *  TRUE when this individual is a Bandstand: stated, or concluded.
 *  Formula: =IF({{IsStatedBandstand}}, TRUE()) */
export function calcIndividualsIsBandstand(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbIsTrue(vBool(tc.is_stated_bandstand)), () => vB(true), () => Null));
}

/** Computes the IsSchoolByDomain calculated field.
 *  TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on.
 *  Formula: =AND({{DomainRangeIsOn}}, {{AttendsAsObjectCount}} > 0) */
export function calcIndividualsIsSchoolByDomain(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.domain_range_is_on)), erbBool3(erbCmp(vInt(tc.attends_as_object_count), ">", vI(0)))));
}

/** Computes the IsSchool calculated field.
 *  TRUE when this individual is a School: stated, or concluded.
 *  Formula: =IF(OR({{IsStatedSchool}}, {{IsSchoolByDomain}}), TRUE()) */
export function calcIndividualsIsSchool(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbIsTrue(vBool(tc.is_stated_school)), erbBool3(vBool(tc.is_school_by_domain)))), () => vB(true), () => Null));
}

/** Computes the IsStudentByDomain calculated field.
 *  TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on.
 *  Formula: =AND({{DomainRangeIsOn}}, OR({{AttendsAsSubjectCount}} > 0, {{HasGradeLevel}} <> "", {{HasRole}} <> "")) */
export function calcIndividualsIsStudentByDomain(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.domain_range_is_on)), erbBool3(erbOr(erbBool3(erbCmp(vInt(tc.attends_as_subject_count), ">", vI(0))), erbBool3(erbIsNotBlank(vInt(tc.has_grade_level))), erbBool3(erbIsNotBlank(vStr(tc.has_role)))))));
}

/** Computes the IsStudent calculated field.
 *  TRUE when this individual is a Student: stated, or concluded.
 *  Formula: =IF(OR({{IsStatedStudent}}, {{IsStudentByDomain}}), TRUE()) */
export function calcIndividualsIsStudent(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbIsTrue(vBool(tc.is_stated_student)), erbBool3(vBool(tc.is_student_by_domain)))), () => vB(true), () => Null));
}

/** Computes the IsBigSchool calculated field.
 *  TRUE when this individual is what BigSchool is defined as.
 *  Formula: =IF(AND({{IsSchool}}, {{BigSchoolCount}} >= {{BigSchoolMinSize}}), TRUE()) */
export function calcIndividualsIsBigSchool(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_school)), erbBool3(erbCmp(vInt(tc.big_school_count), ">=", vInt(tc.big_school_min_size))))), () => vB(true), () => Null));
}

/** Computes the IsBigSchoolStudent calculated field.
 *  TRUE when this individual is what BigSchoolStudent is defined as.
 *  Formula: =IF({{BigSchoolStudentCount}} > 0, TRUE()) */
export function calcIndividualsIsBigSchoolStudent(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbCmp(vInt(tc.big_school_student_count), ">", vI(0))), () => vB(true), () => Null));
}

/** Computes the IsBuildingBySubclass calculated field.
 *  TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on.
 *  Formula: =AND({{SubclassIsOn}}, {{IsSchool}}) */
export function calcIndividualsIsBuildingBySubclass(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.subclass_is_on)), erbBool3(vBool(tc.is_school))));
}

/** Computes the IsBuilding calculated field.
 *  TRUE when this individual is a Building: stated, or concluded.
 *  Formula: =IF(OR({{IsStatedBuilding}}, {{IsBuildingBySubclass}}), TRUE()) */
export function calcIndividualsIsBuilding(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbIsTrue(vBool(tc.is_stated_building)), erbBool3(vBool(tc.is_building_by_subclass)))), () => vB(true), () => Null));
}

/** Computes the IsEmptyBuilding calculated field.
 *  TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand).
 *  Formula: =IF(AND({{IsBuilding}}, {{EmptyBuildingCount}} = 0), TRUE()) */
export function calcIndividualsIsEmptyBuilding(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_building)), erbBool3(erbEq(vInt(tc.empty_building_count), vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsPersonByDomain calculated field.
 *  TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on.
 *  Formula: =AND({{DomainRangeIsOn}}, OR({{IsSiblingOfAsSubjectCount}} > 0, {{HasAddress}} <> "", {{HasFavoriteColor}} <> "", CONCAT({{IsJuggler}}, "") <> "")) */
export function calcIndividualsIsPersonByDomain(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.domain_range_is_on)), erbBool3(erbOr(erbBool3(erbCmp(vInt(tc.is_sibling_of_as_subject_count), ">", vI(0))), erbBool3(erbIsNotBlank(vStr(tc.has_address))), erbBool3(erbIsNotBlank(vStr(tc.has_favorite_color))), erbBool3(erbIsNotBlank(erbConcat(erbText(vBool(tc.is_juggler)), vS(""))))))));
}

/** Computes the IsPersonBySubclass calculated field.
 *  TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on.
 *  Formula: =AND({{SubclassIsOn}}, {{IsStudent}}) */
export function calcIndividualsIsPersonBySubclass(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.subclass_is_on)), erbBool3(vBool(tc.is_student))));
}

/** Computes the IsPerson calculated field.
 *  TRUE when this individual is a Person: stated, or concluded.
 *  Formula: =IF(OR({{IsStatedPerson}}, {{IsPersonByDomain}}, {{IsPersonBySubclass}}), TRUE()) */
export function calcIndividualsIsPerson(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbIsTrue(vBool(tc.is_stated_person)), erbBool3(vBool(tc.is_person_by_domain)), erbBool3(vBool(tc.is_person_by_subclass)))), () => vB(true), () => Null));
}

/** Computes the IsTeacher calculated field.
 *  TRUE when this individual is a Teacher: stated, or concluded.
 *  Formula: =IF({{IsStatedTeacher}}, TRUE()) */
export function calcIndividualsIsTeacher(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbIsTrue(vBool(tc.is_stated_teacher)), () => vB(true), () => Null));
}

/** Computes the IsBandstandConcluded calculated field.
 *  TRUE when this individual is a Bandstand and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsBandstand}}, NOT({{IsStatedBandstand}})), TRUE()) */
export function calcIndividualsIsBandstandConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_bandstand)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_bandstand)))))), () => vB(true), () => Null));
}

/** Computes the IsBuildingConcluded calculated field.
 *  TRUE when this individual is a Building and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsBuilding}}, NOT({{IsStatedBuilding}})), TRUE()) */
export function calcIndividualsIsBuildingConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_building)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_building)))))), () => vB(true), () => Null));
}

/** Computes the IsPersonConcluded calculated field.
 *  TRUE when this individual is a Person and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsPerson}}, NOT({{IsStatedPerson}})), TRUE()) */
export function calcIndividualsIsPersonConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_person)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_person)))))), () => vB(true), () => Null));
}

/** Computes the IsSchoolConcluded calculated field.
 *  TRUE when this individual is a School and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsSchool}}, NOT({{IsStatedSchool}})), TRUE()) */
export function calcIndividualsIsSchoolConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_school)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_school)))))), () => vB(true), () => Null));
}

/** Computes the IsStudentConcluded calculated field.
 *  TRUE when this individual is a Student and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsStudent}}, NOT({{IsStatedStudent}})), TRUE()) */
export function calcIndividualsIsStudentConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_student)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_student)))))), () => vB(true), () => Null));
}

/** Computes the IsTeacherConcluded calculated field.
 *  TRUE when this individual is a Teacher and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsTeacher}}, NOT({{IsStatedTeacher}})), TRUE()) */
export function calcIndividualsIsTeacherConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_teacher)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_teacher)))))), () => vB(true), () => Null));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsBandstandConcluded}}, 1, 0) + IF({{IsBigSchool}}, 1, 0) + IF({{IsBigSchoolStudent}}, 1, 0) + IF({{IsBuildingConcluded}}, 1, 0) + IF({{IsEmptyBuilding}}, 1, 0) + IF({{IsPersonConcluded}}, 1, 0) + IF({{IsSchoolConcluded}}, 1, 0) + IF({{IsStudentConcluded}}, 1, 0) + IF({{IsTeacherConcluded}}, 1, 0) */
export function calcIndividualsConclusionCount(tc: IndividualsRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbIf(erbBool3(vBool(tc.is_bandstand_concluded)), () => vI(1), () => vI(0)), erbIf(erbBool3(vBool(tc.is_big_school)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_big_school_student)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_building_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_empty_building)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_person_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_school_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_student_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_teacher_concluded)), () => vI(1), () => vI(0)))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsStatedBandstand}}, 1, 0) + IF({{IsStatedBuilding}}, 1, 0) + IF({{IsStatedPerson}}, 1, 0) + IF({{IsStatedSchool}}, 1, 0) + IF({{IsStatedStudent}}, 1, 0) + IF({{IsStatedTeacher}}, 1, 0) + IF({{HasAddress}} <> "", 1, 0) + IF({{HasFavoriteColor}} <> "", 1, 0) + IF({{HasGradeLevel}} <> "", 1, 0) + IF({{HasRole}} <> "", 1, 0) + IF(CONCAT({{IsJuggler}}, "") <> "", 1, 0) */
export function calcIndividualsStatedCount(tc: IndividualsRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbIf(erbIsTrue(vBool(tc.is_stated_bandstand)), () => vI(1), () => vI(0)), erbIf(erbIsTrue(vBool(tc.is_stated_building)), () => vI(1), () => vI(0))), erbIf(erbIsTrue(vBool(tc.is_stated_person)), () => vI(1), () => vI(0))), erbIf(erbIsTrue(vBool(tc.is_stated_school)), () => vI(1), () => vI(0))), erbIf(erbIsTrue(vBool(tc.is_stated_student)), () => vI(1), () => vI(0))), erbIf(erbIsTrue(vBool(tc.is_stated_teacher)), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(vStr(tc.has_address))), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(vStr(tc.has_favorite_color))), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(vInt(tc.has_grade_level))), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(vStr(tc.has_role))), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(erbConcat(erbText(vBool(tc.is_juggler)), vS("")))), () => vI(1), () => vI(0)))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIndividuals(tc: IndividualsRow): IndividualsRow {
  // Level 1
  calcGuard(tc, individualsFieldTypes, "name", () => { tc.name = calcIndividualsName(tc); });
  calcGuard(tc, individualsFieldTypes, "is_bandstand", () => { tc.is_bandstand = calcIndividualsIsBandstand(tc); });
  calcGuard(tc, individualsFieldTypes, "is_school_by_domain", () => { tc.is_school_by_domain = calcIndividualsIsSchoolByDomain(tc); });
  calcGuard(tc, individualsFieldTypes, "is_student_by_domain", () => { tc.is_student_by_domain = calcIndividualsIsStudentByDomain(tc); });
  calcGuard(tc, individualsFieldTypes, "is_big_school_student", () => { tc.is_big_school_student = calcIndividualsIsBigSchoolStudent(tc); });
  calcGuard(tc, individualsFieldTypes, "is_person_by_domain", () => { tc.is_person_by_domain = calcIndividualsIsPersonByDomain(tc); });
  calcGuard(tc, individualsFieldTypes, "is_teacher", () => { tc.is_teacher = calcIndividualsIsTeacher(tc); });
  calcGuard(tc, individualsFieldTypes, "stated_count", () => { tc.stated_count = calcIndividualsStatedCount(tc); });
  // Level 2
  calcGuard(tc, individualsFieldTypes, "is_school", () => { tc.is_school = calcIndividualsIsSchool(tc); });
  calcGuard(tc, individualsFieldTypes, "is_student", () => { tc.is_student = calcIndividualsIsStudent(tc); });
  calcGuard(tc, individualsFieldTypes, "is_bandstand_concluded", () => { tc.is_bandstand_concluded = calcIndividualsIsBandstandConcluded(tc); });
  calcGuard(tc, individualsFieldTypes, "is_teacher_concluded", () => { tc.is_teacher_concluded = calcIndividualsIsTeacherConcluded(tc); });
  // Level 3
  calcGuard(tc, individualsFieldTypes, "is_big_school", () => { tc.is_big_school = calcIndividualsIsBigSchool(tc); });
  calcGuard(tc, individualsFieldTypes, "is_building_by_subclass", () => { tc.is_building_by_subclass = calcIndividualsIsBuildingBySubclass(tc); });
  calcGuard(tc, individualsFieldTypes, "is_person_by_subclass", () => { tc.is_person_by_subclass = calcIndividualsIsPersonBySubclass(tc); });
  calcGuard(tc, individualsFieldTypes, "is_school_concluded", () => { tc.is_school_concluded = calcIndividualsIsSchoolConcluded(tc); });
  calcGuard(tc, individualsFieldTypes, "is_student_concluded", () => { tc.is_student_concluded = calcIndividualsIsStudentConcluded(tc); });
  // Level 4
  calcGuard(tc, individualsFieldTypes, "is_building", () => { tc.is_building = calcIndividualsIsBuilding(tc); });
  calcGuard(tc, individualsFieldTypes, "is_person", () => { tc.is_person = calcIndividualsIsPerson(tc); });
  // Level 5
  calcGuard(tc, individualsFieldTypes, "is_empty_building", () => { tc.is_empty_building = calcIndividualsIsEmptyBuilding(tc); });
  calcGuard(tc, individualsFieldTypes, "is_building_concluded", () => { tc.is_building_concluded = calcIndividualsIsBuildingConcluded(tc); });
  calcGuard(tc, individualsFieldTypes, "is_person_concluded", () => { tc.is_person_concluded = calcIndividualsIsPersonConcluded(tc); });
  // Level 6
  calcGuard(tc, individualsFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIndividualsConclusionCount(tc); });
  return tc;
}

/** Reads Individuals rows from a JSON array file. */
export function loadIndividualsRows(file: string): IndividualsRow[] {
  return loadRows(file, { fields: individualsFieldTypes }) as unknown as IndividualsRow[];
}

// =============================================================================
// ISPARENTOFLINKS TABLE
// isParentOf: one row per pair it links.
// =============================================================================

/** A row in the IsParentOfLinks table. */
export interface IsParentOfLinksRow {
  is_parent_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  is_stated_as_inverse: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isChildOf is part of the ontology. */
  is_child_of_is_in: boolean | null;
  /** Whether isParentOf is part of the ontology. */
  is_parent_of_is_in: boolean | null;
  /** Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way. */
  inverse_is_on: boolean | null;
  /** TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse. */
  is_child_of_holds_reversed: boolean | null;
  /** TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse. */
  is_parent_of_holds: boolean | null;
  /** Whether isAncestorOf is part of the ontology. */
  is_ancestor_of_is_in: boolean | null;
  /** Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of. */
  subproperty_is_on: boolean | null;
  /** TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty. */
  is_ancestor_of_holds: boolean | null;
  /** The row's two ends, as one value other rows are matched on. */
  pair_key: string | null;
  /** The row's two ends the other way round. */
  reverse_pair_key: string | null;
  /** TRUE when isChildOf holds on this row and nobody stated it: a conclusion. */
  is_child_of_is_concluded_reversed: boolean | null;
  /** TRUE when isParentOf holds on this row and nobody stated it: a conclusion. */
  is_parent_of_is_concluded: boolean | null;
  /** How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads. */
  is_parent_of_meets_is_spouse_of_count: number | null;
  /** Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction. */
  disjoint_is_on: boolean | null;
  /** TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction. */
  is_parent_of_clashes_is_spouse_of: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isChildOf and isChildOf is part of the ontology. */
  is_child_of_is_stated_and_in: boolean | null;
  /** TRUE when this row states isParentOf and isParentOf is part of the ontology. */
  is_parent_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many contradictions this row shows. */
  contradiction_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isParentOfLinksFieldTypes: Record<string, FieldType> = {
  is_parent_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  is_stated_as_inverse: "*bool",
  reasoning: "*string",
  is_child_of_is_in: "*bool",
  is_parent_of_is_in: "*bool",
  inverse_is_on: "*bool",
  is_child_of_holds_reversed: "*bool",
  is_parent_of_holds: "*bool",
  is_ancestor_of_is_in: "*bool",
  subproperty_is_on: "*bool",
  is_ancestor_of_holds: "*bool",
  pair_key: "*string",
  reverse_pair_key: "*string",
  is_child_of_is_concluded_reversed: "*bool",
  is_parent_of_is_concluded: "*bool",
  is_parent_of_meets_is_spouse_of_count: "*int",
  disjoint_is_on: "*bool",
  is_parent_of_clashes_is_spouse_of: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_child_of_is_stated_and_in: "*bool",
  is_parent_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  contradiction_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is parent of ", {{ObjectLabel}}) */
export function calcIsParentOfLinksName(tc: IsParentOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is parent of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsChildOfHoldsReversed calculated field.
 *  TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse.
 *  Formula: =IF(OR(AND({{IsStated}}, {{IsChildOfIsIn}}, {{IsParentOfIsIn}}, {{InverseIsOn}}, {{Subject}} <> {{Object}}), AND({{IsStatedAsInverse}}, {{IsChildOfIsIn}})), TRUE()) */
export function calcIsParentOfLinksIsChildOfHoldsReversed(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_child_of_is_in)), erbBool3(vBool(tc.is_parent_of_is_in)), erbBool3(vBool(tc.inverse_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated_as_inverse)), erbBool3(vBool(tc.is_child_of_is_in)))))), () => vB(true), () => Null));
}

/** Computes the IsParentOfHolds calculated field.
 *  TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse.
 *  Formula: =IF(OR(AND({{IsStated}}, {{IsParentOfIsIn}}), AND({{IsStatedAsInverse}}, {{IsChildOfIsIn}}, {{IsParentOfIsIn}}, {{InverseIsOn}}, {{Subject}} <> {{Object}})), TRUE()) */
export function calcIsParentOfLinksIsParentOfHolds(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_parent_of_is_in)))), erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated_as_inverse)), erbBool3(vBool(tc.is_child_of_is_in)), erbBool3(vBool(tc.is_parent_of_is_in)), erbBool3(vBool(tc.inverse_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))))), () => vB(true), () => Null));
}

/** Computes the IsAncestorOfHolds calculated field.
 *  TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty.
 *  Formula: =IF(OR(AND({{IsStated}}, {{IsAncestorOfIsIn}}, {{IsParentOfIsIn}}, {{SubpropertyIsOn}}, {{Subject}} <> {{Object}}), AND({{IsStatedAsInverse}}, {{IsAncestorOfIsIn}}, {{IsChildOfIsIn}}, {{IsParentOfIsIn}}, {{InverseIsOn}}, {{SubpropertyIsOn}}, {{Subject}} <> {{Object}})), TRUE()) */
export function calcIsParentOfLinksIsAncestorOfHolds(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_ancestor_of_is_in)), erbBool3(vBool(tc.is_parent_of_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated_as_inverse)), erbBool3(vBool(tc.is_ancestor_of_is_in)), erbBool3(vBool(tc.is_child_of_is_in)), erbBool3(vBool(tc.is_parent_of_is_in)), erbBool3(vBool(tc.inverse_is_on)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))))), () => vB(true), () => Null));
}

/** Computes the PairKey calculated field.
 *  The row's two ends, as one value other rows are matched on.
 *  Formula: =CONCAT({{Subject}}, "|", {{Object}}) */
export function calcIsParentOfLinksPairKey(tc: IsParentOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject)), vS("|"), erbText(vStr(tc.object))));
}

/** Computes the ReversePairKey calculated field.
 *  The row's two ends the other way round.
 *  Formula: =CONCAT({{Object}}, "|", {{Subject}}) */
export function calcIsParentOfLinksReversePairKey(tc: IsParentOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.object)), vS("|"), erbText(vStr(tc.subject))));
}

/** Computes the IsChildOfIsConcludedReversed calculated field.
 *  TRUE when isChildOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsChildOfHoldsReversed}}, NOT({{IsStatedAsInverse}})), TRUE()) */
export function calcIsParentOfLinksIsChildOfIsConcludedReversed(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_child_of_holds_reversed)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_as_inverse)))))), () => vB(true), () => Null));
}

/** Computes the IsParentOfIsConcluded calculated field.
 *  TRUE when isParentOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsParentOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsParentOfLinksIsParentOfIsConcluded(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_parent_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsParentOfClashesIsSpouseOf calculated field.
 *  TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction.
 *  Formula: =IF(AND({{DisjointIsOn}}, {{IsParentOfHolds}}, {{IsParentOfMeetsIsSpouseOfCount}} > 0), TRUE()) */
export function calcIsParentOfLinksIsParentOfClashesIsSpouseOf(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.disjoint_is_on)), erbBool3(vBool(tc.is_parent_of_holds)), erbBool3(erbCmp(vInt(tc.is_parent_of_meets_is_spouse_of_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsChildOfIsStatedAndIn calculated field.
 *  TRUE when this row states isChildOf and isChildOf is part of the ontology.
 *  Formula: =AND({{IsStatedAsInverse}}, {{IsChildOfIsIn}}) */
export function calcIsParentOfLinksIsChildOfIsStatedAndIn(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_as_inverse)), erbBool3(vBool(tc.is_child_of_is_in))));
}

/** Computes the IsParentOfIsStatedAndIn calculated field.
 *  TRUE when this row states isParentOf and isParentOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsParentOfIsIn}}) */
export function calcIsParentOfLinksIsParentOfIsStatedAndIn(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_parent_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsChildOfIsConcludedReversed}}, 1, 0) + IF({{IsParentOfIsConcluded}}, 1, 0) */
export function calcIsParentOfLinksConclusionCount(tc: IsParentOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbIf(erbBool3(vBool(tc.is_child_of_is_concluded_reversed)), () => vI(1), () => vI(0)), erbIf(erbBool3(vBool(tc.is_parent_of_is_concluded)), () => vI(1), () => vI(0)))));
}

/** Computes the ContradictionCount calculated field.
 *  How many contradictions this row shows.
 *  Formula: =IF({{IsParentOfClashesIsSpouseOf}}, 1, 0) */
export function calcIsParentOfLinksContradictionCount(tc: IsParentOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_parent_of_clashes_is_spouse_of)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsChildOfIsStatedAndIn}}, 1, 0) + IF({{IsParentOfIsStatedAndIn}}, 1, 0) */
export function calcIsParentOfLinksStatedCount(tc: IsParentOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbIf(erbBool3(vBool(tc.is_child_of_is_stated_and_in)), () => vI(1), () => vI(0)), erbIf(erbBool3(vBool(tc.is_parent_of_is_stated_and_in)), () => vI(1), () => vI(0)))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsParentOfLinks(tc: IsParentOfLinksRow): IsParentOfLinksRow {
  // Level 1
  calcGuard(tc, isParentOfLinksFieldTypes, "name", () => { tc.name = calcIsParentOfLinksName(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_holds_reversed", () => { tc.is_child_of_holds_reversed = calcIsParentOfLinksIsChildOfHoldsReversed(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_holds", () => { tc.is_parent_of_holds = calcIsParentOfLinksIsParentOfHolds(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_ancestor_of_holds", () => { tc.is_ancestor_of_holds = calcIsParentOfLinksIsAncestorOfHolds(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsParentOfLinksPairKey(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsParentOfLinksReversePairKey(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_is_stated_and_in", () => { tc.is_child_of_is_stated_and_in = calcIsParentOfLinksIsChildOfIsStatedAndIn(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_is_stated_and_in", () => { tc.is_parent_of_is_stated_and_in = calcIsParentOfLinksIsParentOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_is_concluded_reversed", () => { tc.is_child_of_is_concluded_reversed = calcIsParentOfLinksIsChildOfIsConcludedReversed(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_is_concluded", () => { tc.is_parent_of_is_concluded = calcIsParentOfLinksIsParentOfIsConcluded(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_clashes_is_spouse_of", () => { tc.is_parent_of_clashes_is_spouse_of = calcIsParentOfLinksIsParentOfClashesIsSpouseOf(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsParentOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isParentOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsParentOfLinksConclusionCount(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "contradiction_count", () => { tc.contradiction_count = calcIsParentOfLinksContradictionCount(tc); });
  return tc;
}

/** Reads IsParentOfLinks rows from a JSON array file. */
export function loadIsParentOfLinksRows(file: string): IsParentOfLinksRow[] {
  return loadRows(file, { fields: isParentOfLinksFieldTypes }) as unknown as IsParentOfLinksRow[];
}

// =============================================================================
// ATTENDSLINKS TABLE
// attends: one row per pair it links.
// =============================================================================

/** A row in the AttendsLinks table. */
export interface AttendsLinksRow {
  attends_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether attends is part of the ontology. */
  attends_is_in: boolean | null;
  /** TRUE when this row states attends from Subject to Object. */
  attends_holds: boolean | null;
  /** Whether the individual at Subject is a Student. */
  subject_is_student: boolean | null;
  /** Whether the individual at Object is a BigSchool. */
  object_is_big_school: boolean | null;
  /** TRUE when attends holds on this row and nobody stated it: a conclusion. */
  attends_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states attends and attends is part of the ontology. */
  attends_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const attendsLinksFieldTypes: Record<string, FieldType> = {
  attends_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  attends_is_in: "*bool",
  attends_holds: "*bool",
  subject_is_student: "*bool",
  object_is_big_school: "*bool",
  attends_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  attends_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " attends ", {{ObjectLabel}}) */
export function calcAttendsLinksName(tc: AttendsLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" attends "), erbText(vStr(tc.object_label))));
}

/** Computes the AttendsHolds calculated field.
 *  TRUE when this row states attends from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{AttendsIsIn}}), TRUE()) */
export function calcAttendsLinksAttendsHolds(tc: AttendsLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.attends_is_in)))), () => vB(true), () => Null));
}

/** Computes the AttendsIsConcluded calculated field.
 *  TRUE when attends holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{AttendsHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcAttendsLinksAttendsIsConcluded(tc: AttendsLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.attends_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the AttendsIsStatedAndIn calculated field.
 *  TRUE when this row states attends and attends is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{AttendsIsIn}}) */
export function calcAttendsLinksAttendsIsStatedAndIn(tc: AttendsLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.attends_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{AttendsIsConcluded}}, 1, 0) */
export function calcAttendsLinksConclusionCount(tc: AttendsLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.attends_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{AttendsIsStatedAndIn}}, 1, 0) */
export function calcAttendsLinksStatedCount(tc: AttendsLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.attends_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeAttendsLinks(tc: AttendsLinksRow): AttendsLinksRow {
  // Level 1
  calcGuard(tc, attendsLinksFieldTypes, "name", () => { tc.name = calcAttendsLinksName(tc); });
  calcGuard(tc, attendsLinksFieldTypes, "attends_holds", () => { tc.attends_holds = calcAttendsLinksAttendsHolds(tc); });
  calcGuard(tc, attendsLinksFieldTypes, "attends_is_stated_and_in", () => { tc.attends_is_stated_and_in = calcAttendsLinksAttendsIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, attendsLinksFieldTypes, "attends_is_concluded", () => { tc.attends_is_concluded = calcAttendsLinksAttendsIsConcluded(tc); });
  calcGuard(tc, attendsLinksFieldTypes, "stated_count", () => { tc.stated_count = calcAttendsLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, attendsLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcAttendsLinksConclusionCount(tc); });
  return tc;
}

/** Reads AttendsLinks rows from a JSON array file. */
export function loadAttendsLinksRows(file: string): AttendsLinksRow[] {
  return loadRows(file, { fields: attendsLinksFieldTypes }) as unknown as AttendsLinksRow[];
}

// =============================================================================
// ISFRIENDOFLINKS TABLE
// isFriendOf: one row per pair it links.
// =============================================================================

/** A row in the IsFriendOfLinks table. */
export interface IsFriendOfLinksRow {
  is_friend_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isFriendOf is part of the ontology. */
  is_friend_of_is_in: boolean | null;
  /** TRUE when this row states isFriendOf from Subject to Object. */
  is_friend_of_stated_here: boolean | null;
  /** Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways. */
  symmetric_is_on: boolean | null;
  /** TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric. */
  is_friend_of_holds_reversed: boolean | null;
  /** The row's two ends, as one value other rows are matched on. */
  pair_key: string | null;
  /** The row's two ends the other way round. */
  reverse_pair_key: string | null;
  /** How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends. */
  is_friend_of_from_is_friend_of_links_reversed_count: number | null;
  /** TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table. */
  is_friend_of_holds: boolean | null;
  /** TRUE when isFriendOf holds on this row and nobody stated it: a conclusion. */
  is_friend_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isFriendOf and isFriendOf is part of the ontology. */
  is_friend_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isFriendOfLinksFieldTypes: Record<string, FieldType> = {
  is_friend_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_friend_of_is_in: "*bool",
  is_friend_of_stated_here: "*bool",
  symmetric_is_on: "*bool",
  is_friend_of_holds_reversed: "*bool",
  pair_key: "*string",
  reverse_pair_key: "*string",
  is_friend_of_from_is_friend_of_links_reversed_count: "*int",
  is_friend_of_holds: "*bool",
  is_friend_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_friend_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is friend of ", {{ObjectLabel}}) */
export function calcIsFriendOfLinksName(tc: IsFriendOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is friend of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsFriendOfStatedHere calculated field.
 *  TRUE when this row states isFriendOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsFriendOfIsIn}}), TRUE()) */
export function calcIsFriendOfLinksIsFriendOfStatedHere(tc: IsFriendOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_friend_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the IsFriendOfHoldsReversed calculated field.
 *  TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric.
 *  Formula: =IF(AND({{IsStated}}, {{IsFriendOfIsIn}}, {{SymmetricIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcIsFriendOfLinksIsFriendOfHoldsReversed(tc: IsFriendOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_friend_of_is_in)), erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the PairKey calculated field.
 *  The row's two ends, as one value other rows are matched on.
 *  Formula: =CONCAT({{Subject}}, "|", {{Object}}) */
export function calcIsFriendOfLinksPairKey(tc: IsFriendOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject)), vS("|"), erbText(vStr(tc.object))));
}

/** Computes the ReversePairKey calculated field.
 *  The row's two ends the other way round.
 *  Formula: =CONCAT({{Object}}, "|", {{Subject}}) */
export function calcIsFriendOfLinksReversePairKey(tc: IsFriendOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.object)), vS("|"), erbText(vStr(tc.subject))));
}

/** Computes the IsFriendOfHolds calculated field.
 *  TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{IsFriendOfStatedHere}}, {{IsFriendOfFromIsFriendOfLinksReversedCount}} > 0), TRUE()) */
export function calcIsFriendOfLinksIsFriendOfHolds(tc: IsFriendOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_friend_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_friend_of_from_is_friend_of_links_reversed_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsFriendOfIsConcluded calculated field.
 *  TRUE when isFriendOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsFriendOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsFriendOfLinksIsFriendOfIsConcluded(tc: IsFriendOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_friend_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsFriendOfIsStatedAndIn calculated field.
 *  TRUE when this row states isFriendOf and isFriendOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsFriendOfIsIn}}) */
export function calcIsFriendOfLinksIsFriendOfIsStatedAndIn(tc: IsFriendOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_friend_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsFriendOfIsConcluded}}, 1, 0) */
export function calcIsFriendOfLinksConclusionCount(tc: IsFriendOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_friend_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsFriendOfIsStatedAndIn}}, 1, 0) */
export function calcIsFriendOfLinksStatedCount(tc: IsFriendOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_friend_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsFriendOfLinks(tc: IsFriendOfLinksRow): IsFriendOfLinksRow {
  // Level 1
  calcGuard(tc, isFriendOfLinksFieldTypes, "name", () => { tc.name = calcIsFriendOfLinksName(tc); });
  calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_stated_here", () => { tc.is_friend_of_stated_here = calcIsFriendOfLinksIsFriendOfStatedHere(tc); });
  calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_holds_reversed", () => { tc.is_friend_of_holds_reversed = calcIsFriendOfLinksIsFriendOfHoldsReversed(tc); });
  calcGuard(tc, isFriendOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsFriendOfLinksPairKey(tc); });
  calcGuard(tc, isFriendOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsFriendOfLinksReversePairKey(tc); });
  calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_is_stated_and_in", () => { tc.is_friend_of_is_stated_and_in = calcIsFriendOfLinksIsFriendOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_holds", () => { tc.is_friend_of_holds = calcIsFriendOfLinksIsFriendOfHolds(tc); });
  calcGuard(tc, isFriendOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsFriendOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_is_concluded", () => { tc.is_friend_of_is_concluded = calcIsFriendOfLinksIsFriendOfIsConcluded(tc); });
  // Level 4
  calcGuard(tc, isFriendOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsFriendOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsFriendOfLinks rows from a JSON array file. */
export function loadIsFriendOfLinksRows(file: string): IsFriendOfLinksRow[] {
  return loadRows(file, { fields: isFriendOfLinksFieldTypes }) as unknown as IsFriendOfLinksRow[];
}

// =============================================================================
// ISSPOUSEOFLINKS TABLE
// isSpouseOf: one row per pair it links.
// =============================================================================

/** A row in the IsSpouseOfLinks table. */
export interface IsSpouseOfLinksRow {
  is_spouse_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isSpouseOf is part of the ontology. */
  is_spouse_of_is_in: boolean | null;
  /** TRUE when this row states isSpouseOf from Subject to Object. */
  is_spouse_of_stated_here: boolean | null;
  /** Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways. */
  symmetric_is_on: boolean | null;
  /** TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric. */
  is_spouse_of_holds_reversed: boolean | null;
  /** The row's two ends, as one value other rows are matched on. */
  pair_key: string | null;
  /** The row's two ends the other way round. */
  reverse_pair_key: string | null;
  /** How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends. */
  is_spouse_of_from_is_spouse_of_links_reversed_count: number | null;
  /** TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table. */
  is_spouse_of_holds: boolean | null;
  /** TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion. */
  is_spouse_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology. */
  is_spouse_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isSpouseOfLinksFieldTypes: Record<string, FieldType> = {
  is_spouse_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_spouse_of_is_in: "*bool",
  is_spouse_of_stated_here: "*bool",
  symmetric_is_on: "*bool",
  is_spouse_of_holds_reversed: "*bool",
  pair_key: "*string",
  reverse_pair_key: "*string",
  is_spouse_of_from_is_spouse_of_links_reversed_count: "*int",
  is_spouse_of_holds: "*bool",
  is_spouse_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_spouse_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is spouse of ", {{ObjectLabel}}) */
export function calcIsSpouseOfLinksName(tc: IsSpouseOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is spouse of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsSpouseOfStatedHere calculated field.
 *  TRUE when this row states isSpouseOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsSpouseOfIsIn}}), TRUE()) */
export function calcIsSpouseOfLinksIsSpouseOfStatedHere(tc: IsSpouseOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_spouse_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the IsSpouseOfHoldsReversed calculated field.
 *  TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric.
 *  Formula: =IF(AND({{IsStated}}, {{IsSpouseOfIsIn}}, {{SymmetricIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcIsSpouseOfLinksIsSpouseOfHoldsReversed(tc: IsSpouseOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_spouse_of_is_in)), erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the PairKey calculated field.
 *  The row's two ends, as one value other rows are matched on.
 *  Formula: =CONCAT({{Subject}}, "|", {{Object}}) */
export function calcIsSpouseOfLinksPairKey(tc: IsSpouseOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject)), vS("|"), erbText(vStr(tc.object))));
}

/** Computes the ReversePairKey calculated field.
 *  The row's two ends the other way round.
 *  Formula: =CONCAT({{Object}}, "|", {{Subject}}) */
export function calcIsSpouseOfLinksReversePairKey(tc: IsSpouseOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.object)), vS("|"), erbText(vStr(tc.subject))));
}

/** Computes the IsSpouseOfHolds calculated field.
 *  TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{IsSpouseOfStatedHere}}, {{IsSpouseOfFromIsSpouseOfLinksReversedCount}} > 0), TRUE()) */
export function calcIsSpouseOfLinksIsSpouseOfHolds(tc: IsSpouseOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_spouse_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_spouse_of_from_is_spouse_of_links_reversed_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsSpouseOfIsConcluded calculated field.
 *  TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsSpouseOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsSpouseOfLinksIsSpouseOfIsConcluded(tc: IsSpouseOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_spouse_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsSpouseOfIsStatedAndIn calculated field.
 *  TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsSpouseOfIsIn}}) */
export function calcIsSpouseOfLinksIsSpouseOfIsStatedAndIn(tc: IsSpouseOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_spouse_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsSpouseOfIsConcluded}}, 1, 0) */
export function calcIsSpouseOfLinksConclusionCount(tc: IsSpouseOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_spouse_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsSpouseOfIsStatedAndIn}}, 1, 0) */
export function calcIsSpouseOfLinksStatedCount(tc: IsSpouseOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_spouse_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsSpouseOfLinks(tc: IsSpouseOfLinksRow): IsSpouseOfLinksRow {
  // Level 1
  calcGuard(tc, isSpouseOfLinksFieldTypes, "name", () => { tc.name = calcIsSpouseOfLinksName(tc); });
  calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_stated_here", () => { tc.is_spouse_of_stated_here = calcIsSpouseOfLinksIsSpouseOfStatedHere(tc); });
  calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_holds_reversed", () => { tc.is_spouse_of_holds_reversed = calcIsSpouseOfLinksIsSpouseOfHoldsReversed(tc); });
  calcGuard(tc, isSpouseOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsSpouseOfLinksPairKey(tc); });
  calcGuard(tc, isSpouseOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsSpouseOfLinksReversePairKey(tc); });
  calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_is_stated_and_in", () => { tc.is_spouse_of_is_stated_and_in = calcIsSpouseOfLinksIsSpouseOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_holds", () => { tc.is_spouse_of_holds = calcIsSpouseOfLinksIsSpouseOfHolds(tc); });
  calcGuard(tc, isSpouseOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsSpouseOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_is_concluded", () => { tc.is_spouse_of_is_concluded = calcIsSpouseOfLinksIsSpouseOfIsConcluded(tc); });
  // Level 4
  calcGuard(tc, isSpouseOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsSpouseOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsSpouseOfLinks rows from a JSON array file. */
export function loadIsSpouseOfLinksRows(file: string): IsSpouseOfLinksRow[] {
  return loadRows(file, { fields: isSpouseOfLinksFieldTypes }) as unknown as IsSpouseOfLinksRow[];
}

// =============================================================================
// ISGRANDPARENTOFLINKS TABLE
// isGrandparentOf: one row per pair it links.
// =============================================================================

/** A row in the IsGrandparentOfLinks table. */
export interface IsGrandparentOfLinksRow {
  is_grandparent_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isGrandparentOf is part of the ontology. */
  is_grandparent_of_is_in: boolean | null;
  /** TRUE when this row states isGrandparentOf from Subject to Object. */
  is_grandparent_of_stated_here: boolean | null;
  /** The row's two ends, as one value other rows are matched on. */
  pair_key: string | null;
  /** The row's two ends the other way round. */
  reverse_pair_key: string | null;
  /** How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends. */
  is_grandparent_of_from_is_grandparent_of_paths_count: number | null;
  /** TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table. */
  is_grandparent_of_holds: boolean | null;
  /** TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion. */
  is_grandparent_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology. */
  is_grandparent_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isGrandparentOfLinksFieldTypes: Record<string, FieldType> = {
  is_grandparent_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_grandparent_of_is_in: "*bool",
  is_grandparent_of_stated_here: "*bool",
  pair_key: "*string",
  reverse_pair_key: "*string",
  is_grandparent_of_from_is_grandparent_of_paths_count: "*int",
  is_grandparent_of_holds: "*bool",
  is_grandparent_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_grandparent_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is grandparent of ", {{ObjectLabel}}) */
export function calcIsGrandparentOfLinksName(tc: IsGrandparentOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is grandparent of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsGrandparentOfStatedHere calculated field.
 *  TRUE when this row states isGrandparentOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsGrandparentOfIsIn}}), TRUE()) */
export function calcIsGrandparentOfLinksIsGrandparentOfStatedHere(tc: IsGrandparentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_grandparent_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the PairKey calculated field.
 *  The row's two ends, as one value other rows are matched on.
 *  Formula: =CONCAT({{Subject}}, "|", {{Object}}) */
export function calcIsGrandparentOfLinksPairKey(tc: IsGrandparentOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject)), vS("|"), erbText(vStr(tc.object))));
}

/** Computes the ReversePairKey calculated field.
 *  The row's two ends the other way round.
 *  Formula: =CONCAT({{Object}}, "|", {{Subject}}) */
export function calcIsGrandparentOfLinksReversePairKey(tc: IsGrandparentOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.object)), vS("|"), erbText(vStr(tc.subject))));
}

/** Computes the IsGrandparentOfHolds calculated field.
 *  TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{IsGrandparentOfStatedHere}}, {{IsGrandparentOfFromIsGrandparentOfPathsCount}} > 0), TRUE()) */
export function calcIsGrandparentOfLinksIsGrandparentOfHolds(tc: IsGrandparentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_grandparent_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_grandparent_of_from_is_grandparent_of_paths_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsGrandparentOfIsConcluded calculated field.
 *  TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsGrandparentOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsGrandparentOfLinksIsGrandparentOfIsConcluded(tc: IsGrandparentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_grandparent_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsGrandparentOfIsStatedAndIn calculated field.
 *  TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsGrandparentOfIsIn}}) */
export function calcIsGrandparentOfLinksIsGrandparentOfIsStatedAndIn(tc: IsGrandparentOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_grandparent_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsGrandparentOfIsConcluded}}, 1, 0) */
export function calcIsGrandparentOfLinksConclusionCount(tc: IsGrandparentOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_grandparent_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsGrandparentOfIsStatedAndIn}}, 1, 0) */
export function calcIsGrandparentOfLinksStatedCount(tc: IsGrandparentOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_grandparent_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsGrandparentOfLinks(tc: IsGrandparentOfLinksRow): IsGrandparentOfLinksRow {
  // Level 1
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "name", () => { tc.name = calcIsGrandparentOfLinksName(tc); });
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_stated_here", () => { tc.is_grandparent_of_stated_here = calcIsGrandparentOfLinksIsGrandparentOfStatedHere(tc); });
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsGrandparentOfLinksPairKey(tc); });
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsGrandparentOfLinksReversePairKey(tc); });
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_is_stated_and_in", () => { tc.is_grandparent_of_is_stated_and_in = calcIsGrandparentOfLinksIsGrandparentOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_holds", () => { tc.is_grandparent_of_holds = calcIsGrandparentOfLinksIsGrandparentOfHolds(tc); });
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsGrandparentOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_is_concluded", () => { tc.is_grandparent_of_is_concluded = calcIsGrandparentOfLinksIsGrandparentOfIsConcluded(tc); });
  // Level 4
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsGrandparentOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsGrandparentOfLinks rows from a JSON array file. */
export function loadIsGrandparentOfLinksRows(file: string): IsGrandparentOfLinksRow[] {
  return loadRows(file, { fields: isGrandparentOfLinksFieldTypes }) as unknown as IsGrandparentOfLinksRow[];
}

// =============================================================================
// ISSIBLINGOFLINKS TABLE
// isSiblingOf: one row per pair it links.
// =============================================================================

/** A row in the IsSiblingOfLinks table. */
export interface IsSiblingOfLinksRow {
  is_sibling_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isSiblingOf is part of the ontology. */
  is_sibling_of_is_in: boolean | null;
  /** TRUE when this row states isSiblingOf from Subject to Object. */
  is_sibling_of_stated_here: boolean | null;
  /** Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways. */
  symmetric_is_on: boolean | null;
  /** TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric. */
  is_sibling_of_holds_reversed: boolean | null;
  /** The row's two ends, as one value other rows are matched on. */
  pair_key: string | null;
  /** The row's two ends the other way round. */
  reverse_pair_key: string | null;
  /** How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends. */
  is_sibling_of_from_is_sibling_of_links_reversed_count: number | null;
  /** TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table. */
  is_sibling_of_holds: boolean | null;
  /** TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion. */
  is_sibling_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology. */
  is_sibling_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isSiblingOfLinksFieldTypes: Record<string, FieldType> = {
  is_sibling_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_sibling_of_is_in: "*bool",
  is_sibling_of_stated_here: "*bool",
  symmetric_is_on: "*bool",
  is_sibling_of_holds_reversed: "*bool",
  pair_key: "*string",
  reverse_pair_key: "*string",
  is_sibling_of_from_is_sibling_of_links_reversed_count: "*int",
  is_sibling_of_holds: "*bool",
  is_sibling_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_sibling_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is sibling of ", {{ObjectLabel}}) */
export function calcIsSiblingOfLinksName(tc: IsSiblingOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is sibling of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsSiblingOfStatedHere calculated field.
 *  TRUE when this row states isSiblingOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsSiblingOfIsIn}}), TRUE()) */
export function calcIsSiblingOfLinksIsSiblingOfStatedHere(tc: IsSiblingOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_sibling_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the IsSiblingOfHoldsReversed calculated field.
 *  TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric.
 *  Formula: =IF(AND({{IsStated}}, {{IsSiblingOfIsIn}}, {{SymmetricIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcIsSiblingOfLinksIsSiblingOfHoldsReversed(tc: IsSiblingOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_sibling_of_is_in)), erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the PairKey calculated field.
 *  The row's two ends, as one value other rows are matched on.
 *  Formula: =CONCAT({{Subject}}, "|", {{Object}}) */
export function calcIsSiblingOfLinksPairKey(tc: IsSiblingOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject)), vS("|"), erbText(vStr(tc.object))));
}

/** Computes the ReversePairKey calculated field.
 *  The row's two ends the other way round.
 *  Formula: =CONCAT({{Object}}, "|", {{Subject}}) */
export function calcIsSiblingOfLinksReversePairKey(tc: IsSiblingOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.object)), vS("|"), erbText(vStr(tc.subject))));
}

/** Computes the IsSiblingOfHolds calculated field.
 *  TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{IsSiblingOfStatedHere}}, {{IsSiblingOfFromIsSiblingOfLinksReversedCount}} > 0), TRUE()) */
export function calcIsSiblingOfLinksIsSiblingOfHolds(tc: IsSiblingOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_sibling_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_sibling_of_from_is_sibling_of_links_reversed_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsSiblingOfIsConcluded calculated field.
 *  TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsSiblingOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsSiblingOfLinksIsSiblingOfIsConcluded(tc: IsSiblingOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_sibling_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsSiblingOfIsStatedAndIn calculated field.
 *  TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsSiblingOfIsIn}}) */
export function calcIsSiblingOfLinksIsSiblingOfIsStatedAndIn(tc: IsSiblingOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_sibling_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsSiblingOfIsConcluded}}, 1, 0) */
export function calcIsSiblingOfLinksConclusionCount(tc: IsSiblingOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_sibling_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsSiblingOfIsStatedAndIn}}, 1, 0) */
export function calcIsSiblingOfLinksStatedCount(tc: IsSiblingOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_sibling_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsSiblingOfLinks(tc: IsSiblingOfLinksRow): IsSiblingOfLinksRow {
  // Level 1
  calcGuard(tc, isSiblingOfLinksFieldTypes, "name", () => { tc.name = calcIsSiblingOfLinksName(tc); });
  calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_stated_here", () => { tc.is_sibling_of_stated_here = calcIsSiblingOfLinksIsSiblingOfStatedHere(tc); });
  calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_holds_reversed", () => { tc.is_sibling_of_holds_reversed = calcIsSiblingOfLinksIsSiblingOfHoldsReversed(tc); });
  calcGuard(tc, isSiblingOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsSiblingOfLinksPairKey(tc); });
  calcGuard(tc, isSiblingOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsSiblingOfLinksReversePairKey(tc); });
  calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_is_stated_and_in", () => { tc.is_sibling_of_is_stated_and_in = calcIsSiblingOfLinksIsSiblingOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_holds", () => { tc.is_sibling_of_holds = calcIsSiblingOfLinksIsSiblingOfHolds(tc); });
  calcGuard(tc, isSiblingOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsSiblingOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_is_concluded", () => { tc.is_sibling_of_is_concluded = calcIsSiblingOfLinksIsSiblingOfIsConcluded(tc); });
  // Level 4
  calcGuard(tc, isSiblingOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsSiblingOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsSiblingOfLinks rows from a JSON array file. */
export function loadIsSiblingOfLinksRows(file: string): IsSiblingOfLinksRow[] {
  return loadRows(file, { fields: isSiblingOfLinksFieldTypes }) as unknown as IsSiblingOfLinksRow[];
}

// =============================================================================
// ISANCESTOROFLINKS TABLE
// isAncestorOf: one row per pair it links.
// =============================================================================

/** A row in the IsAncestorOfLinks table. */
export interface IsAncestorOfLinksRow {
  is_ancestor_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isAncestorOf is part of the ontology. */
  is_ancestor_of_is_in: boolean | null;
  /** TRUE when this row states isAncestorOf from Subject to Object. */
  is_ancestor_of_stated_here: boolean | null;
  /** The row's two ends, as one value other rows are matched on. */
  pair_key: string | null;
  /** The row's two ends the other way round. */
  reverse_pair_key: string | null;
  /** How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends. */
  is_ancestor_of_from_is_parent_of_links_count: number | null;
  /** TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over. */
  holds_directly: boolean | null;
  /** The transitive closure of isAncestorOf: every pair joined by one or more direct links. */
  is_ancestor_of_closure: unknown;
  /** 1 when the closure of isAncestorOf joins this row's two ends, by any number of links. */
  is_ancestor_of_reach_count: number | null;
  /** Whether the rule is switched on. Transitive: a transitive property holds over any number of its links. */
  transitive_is_on: boolean | null;
  /** TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on. */
  is_ancestor_of_holds: boolean | null;
  /** TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion. */
  is_ancestor_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology. */
  is_ancestor_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isAncestorOfLinksFieldTypes: Record<string, FieldType> = {
  is_ancestor_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_ancestor_of_is_in: "*bool",
  is_ancestor_of_stated_here: "*bool",
  pair_key: "*string",
  reverse_pair_key: "*string",
  is_ancestor_of_from_is_parent_of_links_count: "*int",
  holds_directly: "*bool",
  is_ancestor_of_closure: "any",
  is_ancestor_of_reach_count: "*int",
  transitive_is_on: "*bool",
  is_ancestor_of_holds: "*bool",
  is_ancestor_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_ancestor_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is ancestor of ", {{ObjectLabel}}) */
export function calcIsAncestorOfLinksName(tc: IsAncestorOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is ancestor of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsAncestorOfStatedHere calculated field.
 *  TRUE when this row states isAncestorOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsAncestorOfIsIn}}), TRUE()) */
export function calcIsAncestorOfLinksIsAncestorOfStatedHere(tc: IsAncestorOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_ancestor_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the PairKey calculated field.
 *  The row's two ends, as one value other rows are matched on.
 *  Formula: =CONCAT({{Subject}}, "|", {{Object}}) */
export function calcIsAncestorOfLinksPairKey(tc: IsAncestorOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject)), vS("|"), erbText(vStr(tc.object))));
}

/** Computes the ReversePairKey calculated field.
 *  The row's two ends the other way round.
 *  Formula: =CONCAT({{Object}}, "|", {{Subject}}) */
export function calcIsAncestorOfLinksReversePairKey(tc: IsAncestorOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.object)), vS("|"), erbText(vStr(tc.subject))));
}

/** Computes the HoldsDirectly calculated field.
 *  TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over.
 *  Formula: =IF(OR({{IsAncestorOfStatedHere}}, {{IsAncestorOfFromIsParentOfLinksCount}} > 0), TRUE()) */
export function calcIsAncestorOfLinksHoldsDirectly(tc: IsAncestorOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_ancestor_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_ancestor_of_from_is_parent_of_links_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsAncestorOfHolds calculated field.
 *  TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on.
 *  Formula: =IF(OR({{HoldsDirectly}}, AND({{TransitiveIsOn}}, {{IsAncestorOfReachCount}} > 0)), TRUE()) */
export function calcIsAncestorOfLinksIsAncestorOfHolds(tc: IsAncestorOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.holds_directly)), erbBool3(erbAnd(erbBool3(vBool(tc.transitive_is_on)), erbBool3(erbCmp(vInt(tc.is_ancestor_of_reach_count), ">", vI(0))))))), () => vB(true), () => Null));
}

/** Computes the IsAncestorOfIsConcluded calculated field.
 *  TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsAncestorOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsAncestorOfLinksIsAncestorOfIsConcluded(tc: IsAncestorOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_ancestor_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsAncestorOfIsStatedAndIn calculated field.
 *  TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsAncestorOfIsIn}}) */
export function calcIsAncestorOfLinksIsAncestorOfIsStatedAndIn(tc: IsAncestorOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_ancestor_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsAncestorOfIsConcluded}}, 1, 0) */
export function calcIsAncestorOfLinksConclusionCount(tc: IsAncestorOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_ancestor_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsAncestorOfIsStatedAndIn}}, 1, 0) */
export function calcIsAncestorOfLinksStatedCount(tc: IsAncestorOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_ancestor_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsAncestorOfLinks(tc: IsAncestorOfLinksRow): IsAncestorOfLinksRow {
  // Level 1
  calcGuard(tc, isAncestorOfLinksFieldTypes, "name", () => { tc.name = calcIsAncestorOfLinksName(tc); });
  calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_stated_here", () => { tc.is_ancestor_of_stated_here = calcIsAncestorOfLinksIsAncestorOfStatedHere(tc); });
  calcGuard(tc, isAncestorOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsAncestorOfLinksPairKey(tc); });
  calcGuard(tc, isAncestorOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsAncestorOfLinksReversePairKey(tc); });
  calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_is_stated_and_in", () => { tc.is_ancestor_of_is_stated_and_in = calcIsAncestorOfLinksIsAncestorOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isAncestorOfLinksFieldTypes, "holds_directly", () => { tc.holds_directly = calcIsAncestorOfLinksHoldsDirectly(tc); });
  calcGuard(tc, isAncestorOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsAncestorOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_holds", () => { tc.is_ancestor_of_holds = calcIsAncestorOfLinksIsAncestorOfHolds(tc); });
  // Level 4
  calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_is_concluded", () => { tc.is_ancestor_of_is_concluded = calcIsAncestorOfLinksIsAncestorOfIsConcluded(tc); });
  // Level 5
  calcGuard(tc, isAncestorOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsAncestorOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsAncestorOfLinks rows from a JSON array file. */
export function loadIsAncestorOfLinksRows(file: string): IsAncestorOfLinksRow[] {
  return loadRows(file, { fields: isAncestorOfLinksFieldTypes }) as unknown as IsAncestorOfLinksRow[];
}

// =============================================================================
// ISCLASSMATEOFLINKS TABLE
// isClassmateOf: one row per pair it links.
// =============================================================================

/** A row in the IsClassmateOfLinks table. */
export interface IsClassmateOfLinksRow {
  is_classmate_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isClassmateOf is part of the ontology. */
  is_classmate_of_is_in: boolean | null;
  /** TRUE when this row states isClassmateOf from Subject to Object. */
  is_classmate_of_stated_here: boolean | null;
  /** Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways. */
  symmetric_is_on: boolean | null;
  /** TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric. */
  is_classmate_of_holds_reversed: boolean | null;
  /** The row's two ends, as one value other rows are matched on. */
  pair_key: string | null;
  /** The row's two ends the other way round. */
  reverse_pair_key: string | null;
  /** How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends. */
  is_classmate_of_from_is_classmate_of_links_reversed_count: number | null;
  /** TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table. */
  is_classmate_of_holds: boolean | null;
  /** TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion. */
  is_classmate_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology. */
  is_classmate_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isClassmateOfLinksFieldTypes: Record<string, FieldType> = {
  is_classmate_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_classmate_of_is_in: "*bool",
  is_classmate_of_stated_here: "*bool",
  symmetric_is_on: "*bool",
  is_classmate_of_holds_reversed: "*bool",
  pair_key: "*string",
  reverse_pair_key: "*string",
  is_classmate_of_from_is_classmate_of_links_reversed_count: "*int",
  is_classmate_of_holds: "*bool",
  is_classmate_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_classmate_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is classmate of ", {{ObjectLabel}}) */
export function calcIsClassmateOfLinksName(tc: IsClassmateOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is classmate of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsClassmateOfStatedHere calculated field.
 *  TRUE when this row states isClassmateOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsClassmateOfIsIn}}), TRUE()) */
export function calcIsClassmateOfLinksIsClassmateOfStatedHere(tc: IsClassmateOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_classmate_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the IsClassmateOfHoldsReversed calculated field.
 *  TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric.
 *  Formula: =IF(AND({{IsStated}}, {{IsClassmateOfIsIn}}, {{SymmetricIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcIsClassmateOfLinksIsClassmateOfHoldsReversed(tc: IsClassmateOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_classmate_of_is_in)), erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the PairKey calculated field.
 *  The row's two ends, as one value other rows are matched on.
 *  Formula: =CONCAT({{Subject}}, "|", {{Object}}) */
export function calcIsClassmateOfLinksPairKey(tc: IsClassmateOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject)), vS("|"), erbText(vStr(tc.object))));
}

/** Computes the ReversePairKey calculated field.
 *  The row's two ends the other way round.
 *  Formula: =CONCAT({{Object}}, "|", {{Subject}}) */
export function calcIsClassmateOfLinksReversePairKey(tc: IsClassmateOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.object)), vS("|"), erbText(vStr(tc.subject))));
}

/** Computes the IsClassmateOfHolds calculated field.
 *  TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{IsClassmateOfStatedHere}}, {{IsClassmateOfFromIsClassmateOfLinksReversedCount}} > 0), TRUE()) */
export function calcIsClassmateOfLinksIsClassmateOfHolds(tc: IsClassmateOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_classmate_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_classmate_of_from_is_classmate_of_links_reversed_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsClassmateOfIsConcluded calculated field.
 *  TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsClassmateOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsClassmateOfLinksIsClassmateOfIsConcluded(tc: IsClassmateOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_classmate_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsClassmateOfIsStatedAndIn calculated field.
 *  TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsClassmateOfIsIn}}) */
export function calcIsClassmateOfLinksIsClassmateOfIsStatedAndIn(tc: IsClassmateOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_classmate_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsClassmateOfIsConcluded}}, 1, 0) */
export function calcIsClassmateOfLinksConclusionCount(tc: IsClassmateOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_classmate_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsClassmateOfIsStatedAndIn}}, 1, 0) */
export function calcIsClassmateOfLinksStatedCount(tc: IsClassmateOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_classmate_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsClassmateOfLinks(tc: IsClassmateOfLinksRow): IsClassmateOfLinksRow {
  // Level 1
  calcGuard(tc, isClassmateOfLinksFieldTypes, "name", () => { tc.name = calcIsClassmateOfLinksName(tc); });
  calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_stated_here", () => { tc.is_classmate_of_stated_here = calcIsClassmateOfLinksIsClassmateOfStatedHere(tc); });
  calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_holds_reversed", () => { tc.is_classmate_of_holds_reversed = calcIsClassmateOfLinksIsClassmateOfHoldsReversed(tc); });
  calcGuard(tc, isClassmateOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsClassmateOfLinksPairKey(tc); });
  calcGuard(tc, isClassmateOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsClassmateOfLinksReversePairKey(tc); });
  calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_is_stated_and_in", () => { tc.is_classmate_of_is_stated_and_in = calcIsClassmateOfLinksIsClassmateOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_holds", () => { tc.is_classmate_of_holds = calcIsClassmateOfLinksIsClassmateOfHolds(tc); });
  calcGuard(tc, isClassmateOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsClassmateOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_is_concluded", () => { tc.is_classmate_of_is_concluded = calcIsClassmateOfLinksIsClassmateOfIsConcluded(tc); });
  // Level 4
  calcGuard(tc, isClassmateOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsClassmateOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsClassmateOfLinks rows from a JSON array file. */
export function loadIsClassmateOfLinksRows(file: string): IsClassmateOfLinksRow[] {
  return loadRows(file, { fields: isClassmateOfLinksFieldTypes }) as unknown as IsClassmateOfLinksRow[];
}

// =============================================================================
// PLAYSATLINKS TABLE
// playsAt: one row per pair it links.
// =============================================================================

/** A row in the PlaysAtLinks table. */
export interface PlaysAtLinksRow {
  plays_at_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether playsAt is part of the ontology. */
  plays_at_is_in: boolean | null;
  /** TRUE when this row states playsAt from Subject to Object. */
  plays_at_holds: boolean | null;
  /** TRUE when playsAt holds on this row and nobody stated it: a conclusion. */
  plays_at_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states playsAt and playsAt is part of the ontology. */
  plays_at_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const playsAtLinksFieldTypes: Record<string, FieldType> = {
  plays_at_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  plays_at_is_in: "*bool",
  plays_at_holds: "*bool",
  plays_at_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  plays_at_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " plays at ", {{ObjectLabel}}) */
export function calcPlaysAtLinksName(tc: PlaysAtLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" plays at "), erbText(vStr(tc.object_label))));
}

/** Computes the PlaysAtHolds calculated field.
 *  TRUE when this row states playsAt from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{PlaysAtIsIn}}), TRUE()) */
export function calcPlaysAtLinksPlaysAtHolds(tc: PlaysAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.plays_at_is_in)))), () => vB(true), () => Null));
}

/** Computes the PlaysAtIsConcluded calculated field.
 *  TRUE when playsAt holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{PlaysAtHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcPlaysAtLinksPlaysAtIsConcluded(tc: PlaysAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.plays_at_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the PlaysAtIsStatedAndIn calculated field.
 *  TRUE when this row states playsAt and playsAt is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{PlaysAtIsIn}}) */
export function calcPlaysAtLinksPlaysAtIsStatedAndIn(tc: PlaysAtLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.plays_at_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{PlaysAtIsConcluded}}, 1, 0) */
export function calcPlaysAtLinksConclusionCount(tc: PlaysAtLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.plays_at_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{PlaysAtIsStatedAndIn}}, 1, 0) */
export function calcPlaysAtLinksStatedCount(tc: PlaysAtLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.plays_at_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computePlaysAtLinks(tc: PlaysAtLinksRow): PlaysAtLinksRow {
  // Level 1
  calcGuard(tc, playsAtLinksFieldTypes, "name", () => { tc.name = calcPlaysAtLinksName(tc); });
  calcGuard(tc, playsAtLinksFieldTypes, "plays_at_holds", () => { tc.plays_at_holds = calcPlaysAtLinksPlaysAtHolds(tc); });
  calcGuard(tc, playsAtLinksFieldTypes, "plays_at_is_stated_and_in", () => { tc.plays_at_is_stated_and_in = calcPlaysAtLinksPlaysAtIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, playsAtLinksFieldTypes, "plays_at_is_concluded", () => { tc.plays_at_is_concluded = calcPlaysAtLinksPlaysAtIsConcluded(tc); });
  calcGuard(tc, playsAtLinksFieldTypes, "stated_count", () => { tc.stated_count = calcPlaysAtLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, playsAtLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcPlaysAtLinksConclusionCount(tc); });
  return tc;
}

/** Reads PlaysAtLinks rows from a JSON array file. */
export function loadPlaysAtLinksRows(file: string): PlaysAtLinksRow[] {
  return loadRows(file, { fields: playsAtLinksFieldTypes }) as unknown as PlaysAtLinksRow[];
}

// =============================================================================
// TEACHESLINKS TABLE
// teaches: one row per pair it links.
// =============================================================================

/** A row in the TeachesLinks table. */
export interface TeachesLinksRow {
  teaches_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether teaches is part of the ontology. */
  teaches_is_in: boolean | null;
  /** TRUE when this row states teaches from Subject to Object. */
  teaches_holds: boolean | null;
  /** TRUE when teaches holds on this row and nobody stated it: a conclusion. */
  teaches_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states teaches and teaches is part of the ontology. */
  teaches_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const teachesLinksFieldTypes: Record<string, FieldType> = {
  teaches_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  teaches_is_in: "*bool",
  teaches_holds: "*bool",
  teaches_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  teaches_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " teaches ", {{ObjectLabel}}) */
export function calcTeachesLinksName(tc: TeachesLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" teaches "), erbText(vStr(tc.object_label))));
}

/** Computes the TeachesHolds calculated field.
 *  TRUE when this row states teaches from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{TeachesIsIn}}), TRUE()) */
export function calcTeachesLinksTeachesHolds(tc: TeachesLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.teaches_is_in)))), () => vB(true), () => Null));
}

/** Computes the TeachesIsConcluded calculated field.
 *  TRUE when teaches holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{TeachesHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcTeachesLinksTeachesIsConcluded(tc: TeachesLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.teaches_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the TeachesIsStatedAndIn calculated field.
 *  TRUE when this row states teaches and teaches is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{TeachesIsIn}}) */
export function calcTeachesLinksTeachesIsStatedAndIn(tc: TeachesLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.teaches_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{TeachesIsConcluded}}, 1, 0) */
export function calcTeachesLinksConclusionCount(tc: TeachesLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.teaches_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{TeachesIsStatedAndIn}}, 1, 0) */
export function calcTeachesLinksStatedCount(tc: TeachesLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.teaches_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeTeachesLinks(tc: TeachesLinksRow): TeachesLinksRow {
  // Level 1
  calcGuard(tc, teachesLinksFieldTypes, "name", () => { tc.name = calcTeachesLinksName(tc); });
  calcGuard(tc, teachesLinksFieldTypes, "teaches_holds", () => { tc.teaches_holds = calcTeachesLinksTeachesHolds(tc); });
  calcGuard(tc, teachesLinksFieldTypes, "teaches_is_stated_and_in", () => { tc.teaches_is_stated_and_in = calcTeachesLinksTeachesIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, teachesLinksFieldTypes, "teaches_is_concluded", () => { tc.teaches_is_concluded = calcTeachesLinksTeachesIsConcluded(tc); });
  calcGuard(tc, teachesLinksFieldTypes, "stated_count", () => { tc.stated_count = calcTeachesLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, teachesLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcTeachesLinksConclusionCount(tc); });
  return tc;
}

/** Reads TeachesLinks rows from a JSON array file. */
export function loadTeachesLinksRows(file: string): TeachesLinksRow[] {
  return loadRows(file, { fields: teachesLinksFieldTypes }) as unknown as TeachesLinksRow[];
}

// =============================================================================
// ERBTABLES TABLE
// =============================================================================

/** A row in the ERBTables table. */
export interface ERBTablesRow {
  erb_table_id: string | null;
  table_name: string | null;
  ontology_role: string | null;
  ontology_label: string | null;
  rdfs_label: string | null;
  subject_field: string | null;
  object_field: string | null;
  value_field: string | null;
  stated_field: string | null;
  inverse_label: string | null;
  inverse_rdfs_label: string | null;
  inverse_stated_field: string | null;
  is_symmetric: boolean | null;
  is_transitive: boolean | null;
  is_functional: boolean | null;
  is_irreflexive: boolean | null;
  is_asymmetric: boolean | null;
  sub_property_of: string | null;
  disjoint_with: string | null;
  chain_of: string | null;
  domain_class: string | null;
  range_class: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBTablesFieldTypes: Record<string, FieldType> = {
  erb_table_id: "*string",
  table_name: "*string",
  ontology_role: "*string",
  ontology_label: "*string",
  rdfs_label: "*string",
  subject_field: "*string",
  object_field: "*string",
  value_field: "*string",
  stated_field: "*string",
  inverse_label: "*string",
  inverse_rdfs_label: "*string",
  inverse_stated_field: "*string",
  is_symmetric: "*bool",
  is_transitive: "*bool",
  is_functional: "*bool",
  is_irreflexive: "*bool",
  is_asymmetric: "*bool",
  sub_property_of: "*string",
  disjoint_with: "*string",
  chain_of: "*string",
  domain_class: "*string",
  range_class: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBTables(tc: ERBTablesRow): ERBTablesRow {
  return tc;
}

/** Reads ERBTables rows from a JSON array file. */
export function loadERBTablesRows(file: string): ERBTablesRow[] {
  return loadRows(file, { fields: eRBTablesFieldTypes }) as unknown as ERBTablesRow[];
}

// =============================================================================
// ERBFIELDS TABLE
// =============================================================================

/** A row in the ERBFields table. */
export interface ERBFieldsRow {
  erb_field_id: string | null;
  erb_table: string | null;
  field_name: string | null;
  ontology_role: string | null;
  ontology_label: string | null;
  type_of: string | null;
  rdfs_label: string | null;
  disjoint_classes: string | null;
  rows_are_distinct: boolean | null;
  is_functional: boolean | null;
  is_symmetric: boolean | null;
  is_transitive: boolean | null;
  is_irreflexive: boolean | null;
  is_asymmetric: boolean | null;
  sub_property_of: string | null;
  disjoint_with: string | null;
  domain_class: string | null;
  range_class: string | null;
  intersection_of: string | null;
  on_property: string | null;
  on_inverse: boolean | null;
  has_value: string | null;
  some_values_from: string | null;
  min_count: number | null;
  on_class: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBFieldsFieldTypes: Record<string, FieldType> = {
  erb_field_id: "*string",
  erb_table: "*string",
  field_name: "*string",
  ontology_role: "*string",
  ontology_label: "*string",
  type_of: "*string",
  rdfs_label: "*string",
  disjoint_classes: "*string",
  rows_are_distinct: "*bool",
  is_functional: "*bool",
  is_symmetric: "*bool",
  is_transitive: "*bool",
  is_irreflexive: "*bool",
  is_asymmetric: "*bool",
  sub_property_of: "*string",
  disjoint_with: "*string",
  domain_class: "*string",
  range_class: "*string",
  intersection_of: "*string",
  on_property: "*string",
  on_inverse: "*bool",
  has_value: "*string",
  some_values_from: "*string",
  min_count: "*int",
  on_class: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBFields(tc: ERBFieldsRow): ERBFieldsRow {
  return tc;
}

/** Reads ERBFields rows from a JSON array file. */
export function loadERBFieldsRows(file: string): ERBFieldsRow[] {
  return loadRows(file, { fields: eRBFieldsFieldTypes }) as unknown as ERBFieldsRow[];
}

// =============================================================================
// ERBONTOLOGYAXIOMS TABLE
// What the ontology says that the tables above do not hold, kept as it is.
// =============================================================================

/** A row in the ERBOntologyAxioms table. */
export interface ERBOntologyAxiomsRow {
  erb_ontology_axiom_id: string | null;
  subject: string | null;
  predicate: string | null;
  object: string | null;
  object_is_literal: boolean | null;
  datatype: string | null;
  turtle: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBOntologyAxiomsFieldTypes: Record<string, FieldType> = {
  erb_ontology_axiom_id: "*string",
  subject: "*string",
  predicate: "*string",
  object: "*string",
  object_is_literal: "*bool",
  datatype: "*string",
  turtle: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBOntologyAxioms(tc: ERBOntologyAxiomsRow): ERBOntologyAxiomsRow {
  return tc;
}

/** Reads ERBOntologyAxioms rows from a JSON array file. */
export function loadERBOntologyAxiomsRows(file: string): ERBOntologyAxiomsRow[] {
  return loadRows(file, { fields: eRBOntologyAxiomsFieldTypes }) as unknown as ERBOntologyAxiomsRow[];
}

// =============================================================================
// VOCABULARIES TABLE
// =============================================================================

/** A row in the Vocabularies table. */
export interface VocabulariesRow {
  vocabulary_id: string | null;
  label: string | null;
  namespace: string | null;
  _erb_errors?: Record<string, string>;
}

const vocabulariesFieldTypes: Record<string, FieldType> = {
  vocabulary_id: "*string",
  label: "*string",
  namespace: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeVocabularies(tc: VocabulariesRow): VocabulariesRow {
  return tc;
}

/** Reads Vocabularies rows from a JSON array file. */
export function loadVocabulariesRows(file: string): VocabulariesRow[] {
  return loadRows(file, { fields: vocabulariesFieldTypes }) as unknown as VocabulariesRow[];
}

// =============================================================================
// VOCABULARYLINKS TABLE
// =============================================================================

/** A row in the VocabularyLinks table. */
export interface VocabularyLinksRow {
  vocabulary_link_id: string | null;
  thing: string | null;
  property: string | null;
  relation: string | null;
  vocabulary: string | null;
  local_name: string | null;
  outside_label: string | null;
  _erb_errors?: Record<string, string>;
}

const vocabularyLinksFieldTypes: Record<string, FieldType> = {
  vocabulary_link_id: "*string",
  thing: "*string",
  property: "*string",
  relation: "*string",
  vocabulary: "*string",
  local_name: "*string",
  outside_label: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeVocabularyLinks(tc: VocabularyLinksRow): VocabularyLinksRow {
  return tc;
}

/** Reads VocabularyLinks rows from a JSON array file. */
export function loadVocabularyLinksRows(file: string): VocabularyLinksRow[] {
  return loadRows(file, { fields: vocabularyLinksFieldTypes }) as unknown as VocabularyLinksRow[];
}

// =============================================================================
// REASONING TABLE
// Which rules are switched on. One row; every table reads its switches from it.
// =============================================================================

/** A row in the Reasoning table. */
export interface ReasoningRow {
  /** The one row: the rules that are switched on. */
  reasoning_id: string | null;
  /** Inverse: a fact of a property is the fact of its inverse read the other way. */
  inverse_is_on: boolean | null;
  /** Symmetric: a fact of a symmetric property holds both ways. */
  symmetric_is_on: boolean | null;
  /** Subproperty: a fact of a property is a fact of each property it is a subproperty of. */
  subproperty_is_on: boolean | null;
  /** Property chain: a property follows from one link then another. */
  chain_is_on: boolean | null;
  /** Transitive: a transitive property holds over any number of its links. */
  transitive_is_on: boolean | null;
  /** Domain and range: what a property is said of, and what it links to, is of the property's classes. */
  domain_range_is_on: boolean | null;
  /** Subclass: a member of a class is a member of each class it is a kind of. */
  subclass_is_on: boolean | null;
  /** Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction. */
  disjoint_is_on: boolean | null;
  /** Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  attends_is_in: boolean | null;
  /** Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_ancestor_of_is_in: boolean | null;
  /** Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_child_of_is_in: boolean | null;
  /** Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_classmate_of_is_in: boolean | null;
  /** Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_friend_of_is_in: boolean | null;
  /** Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_grandparent_of_is_in: boolean | null;
  /** Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_parent_of_is_in: boolean | null;
  /** Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_sibling_of_is_in: boolean | null;
  /** Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_spouse_of_is_in: boolean | null;
  /** Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  plays_at_is_in: boolean | null;
  /** Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  teaches_is_in: boolean | null;
  /** A setting: the least number that makes a BigSchool. */
  big_school_min_size: number | null;
  /** How many conclusions are counted on this row, over every row of AttendsLinks. */
  attends_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of AttendsLinks. */
  attends_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of Individuals. */
  individuals_conclusion_count: number | null;
  /** How many facts this row states, over every row of Individuals. */
  individuals_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsAncestorOfLinks. */
  is_ancestor_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsAncestorOfLinks. */
  is_ancestor_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsClassmateOfLinks. */
  is_classmate_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsClassmateOfLinks. */
  is_classmate_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsFriendOfLinks. */
  is_friend_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsFriendOfLinks. */
  is_friend_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsGrandparentOfLinks. */
  is_grandparent_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsGrandparentOfLinks. */
  is_grandparent_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsParentOfLinks. */
  is_parent_of_links_conclusion_count: number | null;
  /** How many contradictions this row shows, over every row of IsParentOfLinks. */
  is_parent_of_links_contradiction_count: number | null;
  /** How many facts this row states, over every row of IsParentOfLinks. */
  is_parent_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsSiblingOfLinks. */
  is_sibling_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsSiblingOfLinks. */
  is_sibling_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsSpouseOfLinks. */
  is_spouse_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsSpouseOfLinks. */
  is_spouse_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of PlaysAtLinks. */
  plays_at_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of PlaysAtLinks. */
  plays_at_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of TeachesLinks. */
  teaches_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of TeachesLinks. */
  teaches_links_stated_count: number | null;
  /** How many facts are stated. */
  count_of_stated_facts: number | null;
  /** How many facts hold that nobody stated, each counted once. */
  count_of_conclusions: number | null;
  /** How many times two disjoint properties, or two disjoint classes, both hold. */
  count_of_contradictions: number | null;
  /** How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways. */
  count_of_violations: number | null;
  /** TRUE when nothing that must not hold does. */
  is_consistent: boolean | null;
  _erb_errors?: Record<string, string>;
}

const reasoningFieldTypes: Record<string, FieldType> = {
  reasoning_id: "*string",
  inverse_is_on: "*bool",
  symmetric_is_on: "*bool",
  subproperty_is_on: "*bool",
  chain_is_on: "*bool",
  transitive_is_on: "*bool",
  domain_range_is_on: "*bool",
  subclass_is_on: "*bool",
  disjoint_is_on: "*bool",
  attends_is_in: "*bool",
  is_ancestor_of_is_in: "*bool",
  is_child_of_is_in: "*bool",
  is_classmate_of_is_in: "*bool",
  is_friend_of_is_in: "*bool",
  is_grandparent_of_is_in: "*bool",
  is_parent_of_is_in: "*bool",
  is_sibling_of_is_in: "*bool",
  is_spouse_of_is_in: "*bool",
  plays_at_is_in: "*bool",
  teaches_is_in: "*bool",
  big_school_min_size: "*int",
  attends_links_conclusion_count: "*int",
  attends_links_stated_count: "*int",
  individuals_conclusion_count: "*int",
  individuals_stated_count: "*int",
  is_ancestor_of_links_conclusion_count: "*int",
  is_ancestor_of_links_stated_count: "*int",
  is_classmate_of_links_conclusion_count: "*int",
  is_classmate_of_links_stated_count: "*int",
  is_friend_of_links_conclusion_count: "*int",
  is_friend_of_links_stated_count: "*int",
  is_grandparent_of_links_conclusion_count: "*int",
  is_grandparent_of_links_stated_count: "*int",
  is_parent_of_links_conclusion_count: "*int",
  is_parent_of_links_contradiction_count: "*int",
  is_parent_of_links_stated_count: "*int",
  is_sibling_of_links_conclusion_count: "*int",
  is_sibling_of_links_stated_count: "*int",
  is_spouse_of_links_conclusion_count: "*int",
  is_spouse_of_links_stated_count: "*int",
  plays_at_links_conclusion_count: "*int",
  plays_at_links_stated_count: "*int",
  teaches_links_conclusion_count: "*int",
  teaches_links_stated_count: "*int",
  count_of_stated_facts: "*int",
  count_of_conclusions: "*int",
  count_of_contradictions: "*int",
  count_of_violations: "*int",
  is_consistent: "*bool",
};

/** Computes the CountOfStatedFacts calculated field.
 *  How many facts are stated.
 *  Formula: ={{AttendsLinksStatedCount}} + {{IndividualsStatedCount}} + {{IsAncestorOfLinksStatedCount}} + {{IsClassmateOfLinksStatedCount}} + {{IsFriendOfLinksStatedCount}} + {{IsGrandparentOfLinksStatedCount}} + {{IsParentOfLinksStatedCount}} + {{IsSiblingOfLinksStatedCount}} + {{IsSpouseOfLinksStatedCount}} + {{PlaysAtLinksStatedCount}} + {{TeachesLinksStatedCount}} */
export function calcReasoningCountOfStatedFacts(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(vInt(tc.attends_links_stated_count), vInt(tc.individuals_stated_count)), vInt(tc.is_ancestor_of_links_stated_count)), vInt(tc.is_classmate_of_links_stated_count)), vInt(tc.is_friend_of_links_stated_count)), vInt(tc.is_grandparent_of_links_stated_count)), vInt(tc.is_parent_of_links_stated_count)), vInt(tc.is_sibling_of_links_stated_count)), vInt(tc.is_spouse_of_links_stated_count)), vInt(tc.plays_at_links_stated_count)), vInt(tc.teaches_links_stated_count))));
}

/** Computes the CountOfConclusions calculated field.
 *  How many facts hold that nobody stated, each counted once.
 *  Formula: ={{AttendsLinksConclusionCount}} + {{IndividualsConclusionCount}} + {{IsAncestorOfLinksConclusionCount}} + {{IsClassmateOfLinksConclusionCount}} + {{IsFriendOfLinksConclusionCount}} + {{IsGrandparentOfLinksConclusionCount}} + {{IsParentOfLinksConclusionCount}} + {{IsSiblingOfLinksConclusionCount}} + {{IsSpouseOfLinksConclusionCount}} + {{PlaysAtLinksConclusionCount}} + {{TeachesLinksConclusionCount}} */
export function calcReasoningCountOfConclusions(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(vInt(tc.attends_links_conclusion_count), vInt(tc.individuals_conclusion_count)), vInt(tc.is_ancestor_of_links_conclusion_count)), vInt(tc.is_classmate_of_links_conclusion_count)), vInt(tc.is_friend_of_links_conclusion_count)), vInt(tc.is_grandparent_of_links_conclusion_count)), vInt(tc.is_parent_of_links_conclusion_count)), vInt(tc.is_sibling_of_links_conclusion_count)), vInt(tc.is_spouse_of_links_conclusion_count)), vInt(tc.plays_at_links_conclusion_count)), vInt(tc.teaches_links_conclusion_count))));
}

/** Computes the CountOfContradictions calculated field.
 *  How many times two disjoint properties, or two disjoint classes, both hold.
 *  Formula: ={{IsParentOfLinksContradictionCount}} */
export function calcReasoningCountOfContradictions(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(vInt(tc.is_parent_of_links_contradiction_count)));
}

/** Computes the CountOfViolations calculated field.
 *  How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways.
 *  Formula: =0 */
export function calcReasoningCountOfViolations(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(vI(0)));
}

/** Computes the IsConsistent calculated field.
 *  TRUE when nothing that must not hold does.
 *  Formula: =AND({{CountOfContradictions}} = 0, {{CountOfViolations}} = 0) */
export function calcReasoningIsConsistent(tc: ReasoningRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vInt(tc.count_of_contradictions), vI(0))), erbBool3(erbEq(vInt(tc.count_of_violations), vI(0)))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeReasoning(tc: ReasoningRow): ReasoningRow {
  // Level 1
  calcGuard(tc, reasoningFieldTypes, "count_of_stated_facts", () => { tc.count_of_stated_facts = calcReasoningCountOfStatedFacts(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_conclusions", () => { tc.count_of_conclusions = calcReasoningCountOfConclusions(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_contradictions", () => { tc.count_of_contradictions = calcReasoningCountOfContradictions(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_violations", () => { tc.count_of_violations = calcReasoningCountOfViolations(tc); });
  // Level 2
  calcGuard(tc, reasoningFieldTypes, "is_consistent", () => { tc.is_consistent = calcReasoningIsConsistent(tc); });
  return tc;
}

/** Reads Reasoning rows from a JSON array file. */
export function loadReasoningRows(file: string): ReasoningRow[] {
  return loadRows(file, { fields: reasoningFieldTypes }) as unknown as ReasoningRow[];
}

// =============================================================================
// ISGRANDPARENTOFPATHS TABLE
// isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do.
// =============================================================================

/** A row in the IsGrandparentOfPaths table. */
export interface IsGrandparentOfPathsRow {
  /** One way isGrandparentOf could follow: a row that makes isParentOf true, then a row that makes isParentOf true. */
  is_grandparent_of_paths_id: string | null;
  /** The row in words. */
  name: string | null;
  /** The row that makes isParentOf true. */
  upper: string | null;
  /** The row that makes isParentOf true. */
  lower: string | null;
  /** Where the path begins: who the isParentOf fact is said of. */
  path_start: string | null;
  /** Where the isParentOf fact ends. */
  middle: string | null;
  /** Where the isParentOf fact begins. */
  lower_start: string | null;
  /** Where the path ends: what the isParentOf fact links to. */
  path_end: string | null;
  /** Whether the isParentOf fact holds. */
  upper_holds: boolean | null;
  /** Whether the isParentOf fact holds. */
  lower_holds: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether the first fact ends where the second begins, and the path does not come back to where it began. */
  meets: boolean | null;
  /** Whether the rule is switched on. Property chain: a property follows from one link then another. */
  chain_is_on: boolean | null;
  /** TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on. */
  holds: boolean | null;
  /** Whether isGrandparentOf is part of the ontology. */
  is_grandparent_of_is_in: boolean | null;
  /** TRUE when this row states isGrandparentOf from PathStart to PathEnd. */
  is_grandparent_of_holds: boolean | null;
  /** The row's two ends, as one value other rows are matched on. */
  pair_key: string | null;
  /** The row's two ends the other way round. */
  reverse_pair_key: string | null;
  /** The name of the individual the path begins at. */
  path_start_label: string | null;
  /** The name of the individual the path passes through. */
  middle_label: string | null;
  /** The name of the individual the path ends at. */
  path_end_label: string | null;
  _erb_errors?: Record<string, string>;
}

const isGrandparentOfPathsFieldTypes: Record<string, FieldType> = {
  is_grandparent_of_paths_id: "*string",
  name: "*string",
  upper: "*string",
  lower: "*string",
  path_start: "*string",
  middle: "*string",
  lower_start: "*string",
  path_end: "*string",
  upper_holds: "*bool",
  lower_holds: "*bool",
  reasoning: "*string",
  meets: "*bool",
  chain_is_on: "*bool",
  holds: "*bool",
  is_grandparent_of_is_in: "*bool",
  is_grandparent_of_holds: "*bool",
  pair_key: "*string",
  reverse_pair_key: "*string",
  path_start_label: "*string",
  middle_label: "*string",
  path_end_label: "*string",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{PathStartLabel}}, " is grandparent of ", {{PathEndLabel}}, " through ", {{MiddleLabel}}) */
export function calcIsGrandparentOfPathsName(tc: IsGrandparentOfPathsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.path_start_label)), vS(" is grandparent of "), erbText(vStr(tc.path_end_label)), vS(" through "), erbText(vStr(tc.middle_label))));
}

/** Computes the Meets calculated field.
 *  Whether the first fact ends where the second begins, and the path does not come back to where it began.
 *  Formula: =AND({{Middle}} = {{LowerStart}}, {{PathStart}} <> {{PathEnd}}) */
export function calcIsGrandparentOfPathsMeets(tc: IsGrandparentOfPathsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vStr(tc.middle), vStr(tc.lower_start))), erbBool3(erbNe(vStr(tc.path_start), vStr(tc.path_end)))));
}

/** Computes the Holds calculated field.
 *  TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on.
 *  Formula: =IF(AND({{Meets}}, {{ChainIsOn}}, {{UpperHolds}}, {{LowerHolds}}), TRUE()) */
export function calcIsGrandparentOfPathsHolds(tc: IsGrandparentOfPathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.meets)), erbBool3(vBool(tc.chain_is_on)), erbBool3(vBool(tc.upper_holds)), erbBool3(vBool(tc.lower_holds)))), () => vB(true), () => Null));
}

/** Computes the IsGrandparentOfHolds calculated field.
 *  TRUE when this row states isGrandparentOf from PathStart to PathEnd.
 *  Formula: =IF(AND({{Holds}}, {{IsGrandparentOfIsIn}}), TRUE()) */
export function calcIsGrandparentOfPathsIsGrandparentOfHolds(tc: IsGrandparentOfPathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(vBool(tc.is_grandparent_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the PairKey calculated field.
 *  The row's two ends, as one value other rows are matched on.
 *  Formula: =CONCAT({{PathStart}}, "|", {{PathEnd}}) */
export function calcIsGrandparentOfPathsPairKey(tc: IsGrandparentOfPathsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.path_start)), vS("|"), erbText(vStr(tc.path_end))));
}

/** Computes the ReversePairKey calculated field.
 *  The row's two ends the other way round.
 *  Formula: =CONCAT({{PathEnd}}, "|", {{PathStart}}) */
export function calcIsGrandparentOfPathsReversePairKey(tc: IsGrandparentOfPathsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.path_end)), vS("|"), erbText(vStr(tc.path_start))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsGrandparentOfPaths(tc: IsGrandparentOfPathsRow): IsGrandparentOfPathsRow {
  // Level 1
  calcGuard(tc, isGrandparentOfPathsFieldTypes, "name", () => { tc.name = calcIsGrandparentOfPathsName(tc); });
  calcGuard(tc, isGrandparentOfPathsFieldTypes, "meets", () => { tc.meets = calcIsGrandparentOfPathsMeets(tc); });
  calcGuard(tc, isGrandparentOfPathsFieldTypes, "pair_key", () => { tc.pair_key = calcIsGrandparentOfPathsPairKey(tc); });
  calcGuard(tc, isGrandparentOfPathsFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsGrandparentOfPathsReversePairKey(tc); });
  // Level 2
  calcGuard(tc, isGrandparentOfPathsFieldTypes, "holds", () => { tc.holds = calcIsGrandparentOfPathsHolds(tc); });
  // Level 3
  calcGuard(tc, isGrandparentOfPathsFieldTypes, "is_grandparent_of_holds", () => { tc.is_grandparent_of_holds = calcIsGrandparentOfPathsIsGrandparentOfHolds(tc); });
  return tc;
}

/** Reads IsGrandparentOfPaths rows from a JSON array file. */
export function loadIsGrandparentOfPathsRows(file: string): IsGrandparentOfPathsRow[] {
  return loadRows(file, { fields: isGrandparentOfPathsFieldTypes }) as unknown as IsGrandparentOfPathsRow[];
}

// =============================================================================
// ERBFACTSOURCES TABLE
// Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts.
// =============================================================================

/** A row in the ERBFactSources table. */
export interface ERBFactSourcesRow {
  /** Where one kind of fact holds. */
  erb_fact_source_id: string | null;
  /** link (a property's fact) or class (a membership). */
  kind: string | null;
  /** The property or the class. */
  term: string | null;
  /** The term in words: its label where the ontology gives one. */
  words: string | null;
  /** The table whose rows are its facts: one row for each. */
  table_name: string | null;
  /** The field holding who the fact is said of. */
  subject_field: string | null;
  /** The field holding what it links to; none for a class. */
  object_field: string | null;
  /** The yes/no field that is TRUE on a row that makes the fact true. */
  holds_field: string | null;
  /** The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it. */
  stated_field: string | null;
  /** The yes/no field that is TRUE when the row makes the fact true and nobody stated it. */
  concluded_field: string | null;
  /** The kinds of rule that can make the fact true here; none when the row can only state it. */
  rules: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBFactSourcesFieldTypes: Record<string, FieldType> = {
  erb_fact_source_id: "*string",
  kind: "*string",
  term: "*string",
  words: "*string",
  table_name: "*string",
  subject_field: "*string",
  object_field: "*string",
  holds_field: "*string",
  stated_field: "*string",
  concluded_field: "*string",
  rules: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBFactSources(tc: ERBFactSourcesRow): ERBFactSourcesRow {
  return tc;
}

/** Reads ERBFactSources rows from a JSON array file. */
export function loadERBFactSourcesRows(file: string): ERBFactSourcesRow[] {
  return loadRows(file, { fields: eRBFactSourcesFieldTypes }) as unknown as ERBFactSourcesRow[];
}

// =============================================================================
// ERBCHECKSOURCES TABLE
// Where each thing that must not hold is reported: the contract for whoever lists them.
// =============================================================================

/** A row in the ERBCheckSources table. */
export interface ERBCheckSourcesRow {
  /** One place a check can fail. */
  erb_check_source_id: string | null;
  /** disjoint, disjoint-classes, irreflexive or asymmetric. */
  kind: string | null;
  /** The property, the two properties or the two classes the check is about. */
  terms: string | null;
  /** The table whose rows can fail it. */
  table_name: string | null;
  /** The field holding the first individual. */
  subject_field: string | null;
  /** The field holding the second; none for classes. */
  object_field: string | null;
  /** The yes/no field that is TRUE on a row where the check fails. */
  flag_field: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBCheckSourcesFieldTypes: Record<string, FieldType> = {
  erb_check_source_id: "*string",
  kind: "*string",
  terms: "*string",
  table_name: "*string",
  subject_field: "*string",
  object_field: "*string",
  flag_field: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBCheckSources(tc: ERBCheckSourcesRow): ERBCheckSourcesRow {
  return tc;
}

/** Reads ERBCheckSources rows from a JSON array file. */
export function loadERBCheckSourcesRows(file: string): ERBCheckSourcesRow[] {
  return loadRows(file, { fields: eRBCheckSourcesFieldTypes }) as unknown as ERBCheckSourcesRow[];
}

// =============================================================================
// ERBREASONINGGAPS TABLE
// What the ontology says that no formula here reads: listed, never dropped, never claimed.
// =============================================================================

/** A row in the ERBReasoningGaps table. */
export interface ERBReasoningGapsRow {
  /** One thing the ontology says. */
  erb_reasoning_gap_id: string | null;
  /** What it says. */
  axiom: string | null;
  /** Why no formula reads it. */
  why: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBReasoningGapsFieldTypes: Record<string, FieldType> = {
  erb_reasoning_gap_id: "*string",
  axiom: "*string",
  why: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBReasoningGaps(tc: ERBReasoningGapsRow): ERBReasoningGapsRow {
  return tc;
}

/** Reads ERBReasoningGaps rows from a JSON array file. */
export function loadERBReasoningGapsRows(file: string): ERBReasoningGapsRow[] {
  return loadRows(file, { fields: eRBReasoningGapsFieldTypes }) as unknown as ERBReasoningGapsRow[];
}

// =============================================================================
// CLASSDEFINITIONS TABLE
// The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them.
// =============================================================================

/** A row in the ClassDefinitions table. */
export interface ClassDefinitionsRow {
  /** The class that is defined. */
  class_definition_id: string | null;
  /** The class in words. */
  label: string | null;
  /** The classes a member is of, all of them (comma-separated). */
  intersection_of: string | null;
  /** The property the definition asks about. */
  on_property: string | null;
  /** TRUE when the property is read backwards. */
  on_inverse: boolean | null;
  /** The value, or the individual, the property must have. */
  has_value: string | null;
  /** The class at least one of the property's values must be of. */
  some_values_from: string | null;
  /** The least number of the property's values. */
  min_count: number | null;
  /** Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning). */
  min_count_from: string | null;
  /** The class the counted values must be of. */
  on_class: string | null;
  /** The greatest number of the property's values (closed world only). */
  max_count: number | null;
  /** TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it. */
  is_closed_world: boolean | null;
  _erb_errors?: Record<string, string>;
}

const classDefinitionsFieldTypes: Record<string, FieldType> = {
  class_definition_id: "*string",
  label: "*string",
  intersection_of: "*string",
  on_property: "*string",
  on_inverse: "*bool",
  has_value: "*string",
  some_values_from: "*string",
  min_count: "*int",
  min_count_from: "*string",
  on_class: "*string",
  max_count: "*int",
  is_closed_world: "*bool",
};

/** Computes every calculated field of the row in dependency order. */
export function computeClassDefinitions(tc: ClassDefinitionsRow): ClassDefinitionsRow {
  return tc;
}

/** Reads ClassDefinitions rows from a JSON array file. */
export function loadClassDefinitionsRows(file: string): ClassDefinitionsRow[] {
  return loadRows(file, { fields: classDefinitionsFieldTypes }) as unknown as ClassDefinitionsRow[];
}

/** Bounds the runner's passes over the dataset. */
export const calculatedFieldCount = 125;

/** Every table, in rulebook order. */
export const erbTables: TableSpec[] = [
  { name: "__meta__", file: "__meta__", rulebookRows: 7, fields: __meta__FieldTypes,
    columns: { meta_key: "MetaKey", value_type: "ValueType", string_value: "StringValue" },
    stored: ["meta_key", "value_type", "string_value"],
    compute: (row: any) => compute__meta__(row as __meta__Row),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "Individuals", file: "individuals", rulebookRows: 10, fields: individualsFieldTypes,
    columns: { individual_id: "IndividualId", name: "Name", label: "Label", is_stated_bandstand: "IsStatedBandstand", is_stated_building: "IsStatedBuilding", is_stated_person: "IsStatedPerson", is_stated_school: "IsStatedSchool", is_stated_student: "IsStatedStudent", is_stated_teacher: "IsStatedTeacher", see_also: "SeeAlso", has_address: "HasAddress", has_favorite_color: "HasFavoriteColor", has_grade_level: "HasGradeLevel", has_role: "HasRole", is_juggler: "IsJuggler", reasoning: "Reasoning", is_bandstand: "IsBandstand", attends_as_object_count: "AttendsAsObjectCount", domain_range_is_on: "DomainRangeIsOn", is_school_by_domain: "IsSchoolByDomain", is_school: "IsSchool", attends_as_subject_count: "AttendsAsSubjectCount", is_student_by_domain: "IsStudentByDomain", is_student: "IsStudent", big_school_min_size: "BigSchoolMinSize", big_school_count: "BigSchoolCount", is_big_school: "IsBigSchool", big_school_student_count: "BigSchoolStudentCount", is_big_school_student: "IsBigSchoolStudent", subclass_is_on: "SubclassIsOn", is_building_by_subclass: "IsBuildingBySubclass", is_building: "IsBuilding", empty_building_count: "EmptyBuildingCount", is_empty_building: "IsEmptyBuilding", is_sibling_of_as_subject_count: "IsSiblingOfAsSubjectCount", is_person_by_domain: "IsPersonByDomain", is_person_by_subclass: "IsPersonBySubclass", is_person: "IsPerson", is_teacher: "IsTeacher", is_bandstand_concluded: "IsBandstandConcluded", is_building_concluded: "IsBuildingConcluded", is_person_concluded: "IsPersonConcluded", is_school_concluded: "IsSchoolConcluded", is_student_concluded: "IsStudentConcluded", is_teacher_concluded: "IsTeacherConcluded", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["individual_id", "label", "is_stated_bandstand", "is_stated_building", "is_stated_person", "is_stated_school", "is_stated_student", "is_stated_teacher", "see_also", "has_address", "has_favorite_color", "has_grade_level", "has_role", "is_juggler", "reasoning"],
    compute: (row: any) => computeIndividuals(row as IndividualsRow),
    calcs: [
      { field: "name", deps: ["label", "individual_id"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "name", () => { tc.name = calcIndividualsName(tc as IndividualsRow); }) },
      { field: "is_bandstand", deps: ["is_stated_bandstand"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_bandstand", () => { tc.is_bandstand = calcIndividualsIsBandstand(tc as IndividualsRow); }) },
      { field: "is_school_by_domain", deps: ["domain_range_is_on", "attends_as_object_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_school_by_domain", () => { tc.is_school_by_domain = calcIndividualsIsSchoolByDomain(tc as IndividualsRow); }) },
      { field: "is_student_by_domain", deps: ["domain_range_is_on", "attends_as_subject_count", "has_grade_level", "has_role"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_student_by_domain", () => { tc.is_student_by_domain = calcIndividualsIsStudentByDomain(tc as IndividualsRow); }) },
      { field: "is_big_school_student", deps: ["big_school_student_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_big_school_student", () => { tc.is_big_school_student = calcIndividualsIsBigSchoolStudent(tc as IndividualsRow); }) },
      { field: "is_person_by_domain", deps: ["domain_range_is_on", "is_sibling_of_as_subject_count", "has_address", "has_favorite_color", "is_juggler"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person_by_domain", () => { tc.is_person_by_domain = calcIndividualsIsPersonByDomain(tc as IndividualsRow); }) },
      { field: "is_teacher", deps: ["is_stated_teacher"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_teacher", () => { tc.is_teacher = calcIndividualsIsTeacher(tc as IndividualsRow); }) },
      { field: "stated_count", deps: ["is_stated_bandstand", "is_stated_building", "is_stated_person", "is_stated_school", "is_stated_student", "is_stated_teacher", "has_address", "has_favorite_color", "has_grade_level", "has_role", "is_juggler"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "stated_count", () => { tc.stated_count = calcIndividualsStatedCount(tc as IndividualsRow); }) },
      { field: "is_school", deps: ["is_stated_school", "is_school_by_domain"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_school", () => { tc.is_school = calcIndividualsIsSchool(tc as IndividualsRow); }) },
      { field: "is_student", deps: ["is_stated_student", "is_student_by_domain"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_student", () => { tc.is_student = calcIndividualsIsStudent(tc as IndividualsRow); }) },
      { field: "is_bandstand_concluded", deps: ["is_bandstand", "is_stated_bandstand"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_bandstand_concluded", () => { tc.is_bandstand_concluded = calcIndividualsIsBandstandConcluded(tc as IndividualsRow); }) },
      { field: "is_teacher_concluded", deps: ["is_teacher", "is_stated_teacher"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_teacher_concluded", () => { tc.is_teacher_concluded = calcIndividualsIsTeacherConcluded(tc as IndividualsRow); }) },
      { field: "is_big_school", deps: ["is_school", "big_school_count", "big_school_min_size"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_big_school", () => { tc.is_big_school = calcIndividualsIsBigSchool(tc as IndividualsRow); }) },
      { field: "is_building_by_subclass", deps: ["subclass_is_on", "is_school"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_building_by_subclass", () => { tc.is_building_by_subclass = calcIndividualsIsBuildingBySubclass(tc as IndividualsRow); }) },
      { field: "is_person_by_subclass", deps: ["subclass_is_on", "is_student"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person_by_subclass", () => { tc.is_person_by_subclass = calcIndividualsIsPersonBySubclass(tc as IndividualsRow); }) },
      { field: "is_school_concluded", deps: ["is_school", "is_stated_school"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_school_concluded", () => { tc.is_school_concluded = calcIndividualsIsSchoolConcluded(tc as IndividualsRow); }) },
      { field: "is_student_concluded", deps: ["is_student", "is_stated_student"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_student_concluded", () => { tc.is_student_concluded = calcIndividualsIsStudentConcluded(tc as IndividualsRow); }) },
      { field: "is_building", deps: ["is_stated_building", "is_building_by_subclass"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_building", () => { tc.is_building = calcIndividualsIsBuilding(tc as IndividualsRow); }) },
      { field: "is_person", deps: ["is_stated_person", "is_person_by_domain", "is_person_by_subclass"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person", () => { tc.is_person = calcIndividualsIsPerson(tc as IndividualsRow); }) },
      { field: "is_empty_building", deps: ["is_building", "empty_building_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_empty_building", () => { tc.is_empty_building = calcIndividualsIsEmptyBuilding(tc as IndividualsRow); }) },
      { field: "is_building_concluded", deps: ["is_building", "is_stated_building"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_building_concluded", () => { tc.is_building_concluded = calcIndividualsIsBuildingConcluded(tc as IndividualsRow); }) },
      { field: "is_person_concluded", deps: ["is_person", "is_stated_person"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person_concluded", () => { tc.is_person_concluded = calcIndividualsIsPersonConcluded(tc as IndividualsRow); }) },
      { field: "conclusion_count", deps: ["is_bandstand_concluded", "is_big_school", "is_big_school_student", "is_building_concluded", "is_empty_building", "is_person_concluded", "is_school_concluded", "is_student_concluded", "is_teacher_concluded"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIndividualsConclusionCount(tc as IndividualsRow); }) },],
    lookups: [
      { field: "domain_range_is_on", target: "reasoning", ret: "domain_range_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "big_school_min_size", target: "reasoning", ret: "big_school_min_size", key: "reasoning", match: "reasoning_id" },
      { field: "subclass_is_on", target: "reasoning", ret: "subclass_is_on", key: "reasoning", match: "reasoning_id" },],
    aggregations: [
      { field: "attends_as_object_count", op: "COUNTIFS", table: "attends_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "attends_holds", kind: "literal", literal: vB(true) }] },
      { field: "attends_as_subject_count", op: "COUNTIFS", table: "attends_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "attends_holds", kind: "literal", literal: vB(true) }] },
      { field: "big_school_count", op: "COUNTIFS", table: "attends_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "attends_holds", kind: "literal", literal: vB(true) }, { range: "subject_is_student", kind: "literal", literal: vB(true) }] },
      { field: "big_school_student_count", op: "COUNTIFS", table: "attends_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "attends_holds", kind: "literal", literal: vB(true) }, { range: "object_is_big_school", kind: "literal", literal: vB(true) }] },
      { field: "empty_building_count", op: "COUNTIFS", table: "attends_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "attends_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_sibling_of_as_subject_count", op: "COUNTIFS", table: "is_sibling_of_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "is_sibling_of_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "IsParentOfLinks", file: "is_parent_of_links", rulebookRows: 4, fields: isParentOfLinksFieldTypes,
    columns: { is_parent_of_links_id: "IsParentOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", is_stated_as_inverse: "IsStatedAsInverse", reasoning: "Reasoning", is_child_of_is_in: "IsChildOfIsIn", is_parent_of_is_in: "IsParentOfIsIn", inverse_is_on: "InverseIsOn", is_child_of_holds_reversed: "IsChildOfHoldsReversed", is_parent_of_holds: "IsParentOfHolds", is_ancestor_of_is_in: "IsAncestorOfIsIn", subproperty_is_on: "SubpropertyIsOn", is_ancestor_of_holds: "IsAncestorOfHolds", pair_key: "PairKey", reverse_pair_key: "ReversePairKey", is_child_of_is_concluded_reversed: "IsChildOfIsConcludedReversed", is_parent_of_is_concluded: "IsParentOfIsConcluded", is_parent_of_meets_is_spouse_of_count: "IsParentOfMeetsIsSpouseOfCount", disjoint_is_on: "DisjointIsOn", is_parent_of_clashes_is_spouse_of: "IsParentOfClashesIsSpouseOf", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_child_of_is_stated_and_in: "IsChildOfIsStatedAndIn", is_parent_of_is_stated_and_in: "IsParentOfIsStatedAndIn", conclusion_count: "ConclusionCount", contradiction_count: "ContradictionCount", stated_count: "StatedCount" },
    stored: ["is_parent_of_links_id", "subject", "object", "is_stated", "is_stated_as_inverse", "reasoning"],
    compute: (row: any) => computeIsParentOfLinks(row as IsParentOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "name", () => { tc.name = calcIsParentOfLinksName(tc as IsParentOfLinksRow); }) },
      { field: "is_child_of_holds_reversed", deps: ["is_stated", "is_child_of_is_in", "is_parent_of_is_in", "inverse_is_on", "subject", "object", "is_stated_as_inverse"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_holds_reversed", () => { tc.is_child_of_holds_reversed = calcIsParentOfLinksIsChildOfHoldsReversed(tc as IsParentOfLinksRow); }) },
      { field: "is_parent_of_holds", deps: ["is_stated", "is_parent_of_is_in", "is_stated_as_inverse", "is_child_of_is_in", "inverse_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_holds", () => { tc.is_parent_of_holds = calcIsParentOfLinksIsParentOfHolds(tc as IsParentOfLinksRow); }) },
      { field: "is_ancestor_of_holds", deps: ["is_stated", "is_ancestor_of_is_in", "is_parent_of_is_in", "subproperty_is_on", "subject", "object", "is_stated_as_inverse", "is_child_of_is_in", "inverse_is_on"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_ancestor_of_holds", () => { tc.is_ancestor_of_holds = calcIsParentOfLinksIsAncestorOfHolds(tc as IsParentOfLinksRow); }) },
      { field: "pair_key", deps: ["subject", "object"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsParentOfLinksPairKey(tc as IsParentOfLinksRow); }) },
      { field: "reverse_pair_key", deps: ["object", "subject"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsParentOfLinksReversePairKey(tc as IsParentOfLinksRow); }) },
      { field: "is_child_of_is_stated_and_in", deps: ["is_stated_as_inverse", "is_child_of_is_in"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_is_stated_and_in", () => { tc.is_child_of_is_stated_and_in = calcIsParentOfLinksIsChildOfIsStatedAndIn(tc as IsParentOfLinksRow); }) },
      { field: "is_parent_of_is_stated_and_in", deps: ["is_stated", "is_parent_of_is_in"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_is_stated_and_in", () => { tc.is_parent_of_is_stated_and_in = calcIsParentOfLinksIsParentOfIsStatedAndIn(tc as IsParentOfLinksRow); }) },
      { field: "is_child_of_is_concluded_reversed", deps: ["is_child_of_holds_reversed", "is_stated_as_inverse"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_is_concluded_reversed", () => { tc.is_child_of_is_concluded_reversed = calcIsParentOfLinksIsChildOfIsConcludedReversed(tc as IsParentOfLinksRow); }) },
      { field: "is_parent_of_is_concluded", deps: ["is_parent_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_is_concluded", () => { tc.is_parent_of_is_concluded = calcIsParentOfLinksIsParentOfIsConcluded(tc as IsParentOfLinksRow); }) },
      { field: "is_parent_of_clashes_is_spouse_of", deps: ["disjoint_is_on", "is_parent_of_holds", "is_parent_of_meets_is_spouse_of_count"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_clashes_is_spouse_of", () => { tc.is_parent_of_clashes_is_spouse_of = calcIsParentOfLinksIsParentOfClashesIsSpouseOf(tc as IsParentOfLinksRow); }) },
      { field: "stated_count", deps: ["is_child_of_is_stated_and_in", "is_parent_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsParentOfLinksStatedCount(tc as IsParentOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_child_of_is_concluded_reversed", "is_parent_of_is_concluded"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsParentOfLinksConclusionCount(tc as IsParentOfLinksRow); }) },
      { field: "contradiction_count", deps: ["is_parent_of_clashes_is_spouse_of"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "contradiction_count", () => { tc.contradiction_count = calcIsParentOfLinksContradictionCount(tc as IsParentOfLinksRow); }) },],
    lookups: [
      { field: "is_child_of_is_in", target: "reasoning", ret: "is_child_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "is_parent_of_is_in", target: "reasoning", ret: "is_parent_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "inverse_is_on", target: "reasoning", ret: "inverse_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "is_ancestor_of_is_in", target: "reasoning", ret: "is_ancestor_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subproperty_is_on", target: "reasoning", ret: "subproperty_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "disjoint_is_on", target: "reasoning", ret: "disjoint_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_parent_of_meets_is_spouse_of_count", op: "COUNTIFS", table: "is_spouse_of_links", criteria: [{ range: "pair_key", kind: "field", field: "pair_key" }, { range: "is_spouse_of_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "AttendsLinks", file: "attends_links", rulebookRows: 4, fields: attendsLinksFieldTypes,
    columns: { attends_links_id: "AttendsLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", attends_is_in: "AttendsIsIn", attends_holds: "AttendsHolds", subject_is_student: "SubjectIsStudent", object_is_big_school: "ObjectIsBigSchool", attends_is_concluded: "AttendsIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", attends_is_stated_and_in: "AttendsIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["attends_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeAttendsLinks(row as AttendsLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "name", () => { tc.name = calcAttendsLinksName(tc as AttendsLinksRow); }) },
      { field: "attends_holds", deps: ["is_stated", "attends_is_in"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "attends_holds", () => { tc.attends_holds = calcAttendsLinksAttendsHolds(tc as AttendsLinksRow); }) },
      { field: "attends_is_stated_and_in", deps: ["is_stated", "attends_is_in"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "attends_is_stated_and_in", () => { tc.attends_is_stated_and_in = calcAttendsLinksAttendsIsStatedAndIn(tc as AttendsLinksRow); }) },
      { field: "attends_is_concluded", deps: ["attends_holds", "is_stated"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "attends_is_concluded", () => { tc.attends_is_concluded = calcAttendsLinksAttendsIsConcluded(tc as AttendsLinksRow); }) },
      { field: "stated_count", deps: ["attends_is_stated_and_in"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "stated_count", () => { tc.stated_count = calcAttendsLinksStatedCount(tc as AttendsLinksRow); }) },
      { field: "conclusion_count", deps: ["attends_is_concluded"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcAttendsLinksConclusionCount(tc as AttendsLinksRow); }) },],
    lookups: [
      { field: "attends_is_in", target: "reasoning", ret: "attends_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_is_student", target: "individuals", ret: "is_student", key: "subject", match: "individual_id" },
      { field: "object_is_big_school", target: "individuals", ret: "is_big_school", key: "object", match: "individual_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [] },
  { name: "IsFriendOfLinks", file: "is_friend_of_links", rulebookRows: 6, fields: isFriendOfLinksFieldTypes,
    columns: { is_friend_of_links_id: "IsFriendOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_friend_of_is_in: "IsFriendOfIsIn", is_friend_of_stated_here: "IsFriendOfStatedHere", symmetric_is_on: "SymmetricIsOn", is_friend_of_holds_reversed: "IsFriendOfHoldsReversed", pair_key: "PairKey", reverse_pair_key: "ReversePairKey", is_friend_of_from_is_friend_of_links_reversed_count: "IsFriendOfFromIsFriendOfLinksReversedCount", is_friend_of_holds: "IsFriendOfHolds", is_friend_of_is_concluded: "IsFriendOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_friend_of_is_stated_and_in: "IsFriendOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_friend_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsFriendOfLinks(row as IsFriendOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "name", () => { tc.name = calcIsFriendOfLinksName(tc as IsFriendOfLinksRow); }) },
      { field: "is_friend_of_stated_here", deps: ["is_stated", "is_friend_of_is_in"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_stated_here", () => { tc.is_friend_of_stated_here = calcIsFriendOfLinksIsFriendOfStatedHere(tc as IsFriendOfLinksRow); }) },
      { field: "is_friend_of_holds_reversed", deps: ["is_stated", "is_friend_of_is_in", "symmetric_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_holds_reversed", () => { tc.is_friend_of_holds_reversed = calcIsFriendOfLinksIsFriendOfHoldsReversed(tc as IsFriendOfLinksRow); }) },
      { field: "pair_key", deps: ["subject", "object"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsFriendOfLinksPairKey(tc as IsFriendOfLinksRow); }) },
      { field: "reverse_pair_key", deps: ["object", "subject"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsFriendOfLinksReversePairKey(tc as IsFriendOfLinksRow); }) },
      { field: "is_friend_of_is_stated_and_in", deps: ["is_stated", "is_friend_of_is_in"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_is_stated_and_in", () => { tc.is_friend_of_is_stated_and_in = calcIsFriendOfLinksIsFriendOfIsStatedAndIn(tc as IsFriendOfLinksRow); }) },
      { field: "is_friend_of_holds", deps: ["is_friend_of_stated_here", "is_friend_of_from_is_friend_of_links_reversed_count"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_holds", () => { tc.is_friend_of_holds = calcIsFriendOfLinksIsFriendOfHolds(tc as IsFriendOfLinksRow); }) },
      { field: "stated_count", deps: ["is_friend_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsFriendOfLinksStatedCount(tc as IsFriendOfLinksRow); }) },
      { field: "is_friend_of_is_concluded", deps: ["is_friend_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_is_concluded", () => { tc.is_friend_of_is_concluded = calcIsFriendOfLinksIsFriendOfIsConcluded(tc as IsFriendOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_friend_of_is_concluded"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsFriendOfLinksConclusionCount(tc as IsFriendOfLinksRow); }) },],
    lookups: [
      { field: "is_friend_of_is_in", target: "reasoning", ret: "is_friend_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_friend_of_from_is_friend_of_links_reversed_count", op: "COUNTIFS", table: "is_friend_of_links", criteria: [{ range: "reverse_pair_key", kind: "field", field: "pair_key" }, { range: "is_friend_of_holds_reversed", kind: "literal", literal: vB(true) }] },] },
  { name: "IsSpouseOfLinks", file: "is_spouse_of_links", rulebookRows: 2, fields: isSpouseOfLinksFieldTypes,
    columns: { is_spouse_of_links_id: "IsSpouseOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_spouse_of_is_in: "IsSpouseOfIsIn", is_spouse_of_stated_here: "IsSpouseOfStatedHere", symmetric_is_on: "SymmetricIsOn", is_spouse_of_holds_reversed: "IsSpouseOfHoldsReversed", pair_key: "PairKey", reverse_pair_key: "ReversePairKey", is_spouse_of_from_is_spouse_of_links_reversed_count: "IsSpouseOfFromIsSpouseOfLinksReversedCount", is_spouse_of_holds: "IsSpouseOfHolds", is_spouse_of_is_concluded: "IsSpouseOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_spouse_of_is_stated_and_in: "IsSpouseOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_spouse_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsSpouseOfLinks(row as IsSpouseOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "name", () => { tc.name = calcIsSpouseOfLinksName(tc as IsSpouseOfLinksRow); }) },
      { field: "is_spouse_of_stated_here", deps: ["is_stated", "is_spouse_of_is_in"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_stated_here", () => { tc.is_spouse_of_stated_here = calcIsSpouseOfLinksIsSpouseOfStatedHere(tc as IsSpouseOfLinksRow); }) },
      { field: "is_spouse_of_holds_reversed", deps: ["is_stated", "is_spouse_of_is_in", "symmetric_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_holds_reversed", () => { tc.is_spouse_of_holds_reversed = calcIsSpouseOfLinksIsSpouseOfHoldsReversed(tc as IsSpouseOfLinksRow); }) },
      { field: "pair_key", deps: ["subject", "object"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsSpouseOfLinksPairKey(tc as IsSpouseOfLinksRow); }) },
      { field: "reverse_pair_key", deps: ["object", "subject"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsSpouseOfLinksReversePairKey(tc as IsSpouseOfLinksRow); }) },
      { field: "is_spouse_of_is_stated_and_in", deps: ["is_stated", "is_spouse_of_is_in"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_is_stated_and_in", () => { tc.is_spouse_of_is_stated_and_in = calcIsSpouseOfLinksIsSpouseOfIsStatedAndIn(tc as IsSpouseOfLinksRow); }) },
      { field: "is_spouse_of_holds", deps: ["is_spouse_of_stated_here", "is_spouse_of_from_is_spouse_of_links_reversed_count"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_holds", () => { tc.is_spouse_of_holds = calcIsSpouseOfLinksIsSpouseOfHolds(tc as IsSpouseOfLinksRow); }) },
      { field: "stated_count", deps: ["is_spouse_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsSpouseOfLinksStatedCount(tc as IsSpouseOfLinksRow); }) },
      { field: "is_spouse_of_is_concluded", deps: ["is_spouse_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_is_concluded", () => { tc.is_spouse_of_is_concluded = calcIsSpouseOfLinksIsSpouseOfIsConcluded(tc as IsSpouseOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_spouse_of_is_concluded"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsSpouseOfLinksConclusionCount(tc as IsSpouseOfLinksRow); }) },],
    lookups: [
      { field: "is_spouse_of_is_in", target: "reasoning", ret: "is_spouse_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_spouse_of_from_is_spouse_of_links_reversed_count", op: "COUNTIFS", table: "is_spouse_of_links", criteria: [{ range: "reverse_pair_key", kind: "field", field: "pair_key" }, { range: "is_spouse_of_holds_reversed", kind: "literal", literal: vB(true) }] },] },
  { name: "IsGrandparentOfLinks", file: "is_grandparent_of_links", rulebookRows: 1, fields: isGrandparentOfLinksFieldTypes,
    columns: { is_grandparent_of_links_id: "IsGrandparentOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_grandparent_of_is_in: "IsGrandparentOfIsIn", is_grandparent_of_stated_here: "IsGrandparentOfStatedHere", pair_key: "PairKey", reverse_pair_key: "ReversePairKey", is_grandparent_of_from_is_grandparent_of_paths_count: "IsGrandparentOfFromIsGrandparentOfPathsCount", is_grandparent_of_holds: "IsGrandparentOfHolds", is_grandparent_of_is_concluded: "IsGrandparentOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_grandparent_of_is_stated_and_in: "IsGrandparentOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_grandparent_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsGrandparentOfLinks(row as IsGrandparentOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "name", () => { tc.name = calcIsGrandparentOfLinksName(tc as IsGrandparentOfLinksRow); }) },
      { field: "is_grandparent_of_stated_here", deps: ["is_stated", "is_grandparent_of_is_in"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_stated_here", () => { tc.is_grandparent_of_stated_here = calcIsGrandparentOfLinksIsGrandparentOfStatedHere(tc as IsGrandparentOfLinksRow); }) },
      { field: "pair_key", deps: ["subject", "object"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsGrandparentOfLinksPairKey(tc as IsGrandparentOfLinksRow); }) },
      { field: "reverse_pair_key", deps: ["object", "subject"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsGrandparentOfLinksReversePairKey(tc as IsGrandparentOfLinksRow); }) },
      { field: "is_grandparent_of_is_stated_and_in", deps: ["is_stated", "is_grandparent_of_is_in"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_is_stated_and_in", () => { tc.is_grandparent_of_is_stated_and_in = calcIsGrandparentOfLinksIsGrandparentOfIsStatedAndIn(tc as IsGrandparentOfLinksRow); }) },
      { field: "is_grandparent_of_holds", deps: ["is_grandparent_of_stated_here", "is_grandparent_of_from_is_grandparent_of_paths_count"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_holds", () => { tc.is_grandparent_of_holds = calcIsGrandparentOfLinksIsGrandparentOfHolds(tc as IsGrandparentOfLinksRow); }) },
      { field: "stated_count", deps: ["is_grandparent_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsGrandparentOfLinksStatedCount(tc as IsGrandparentOfLinksRow); }) },
      { field: "is_grandparent_of_is_concluded", deps: ["is_grandparent_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_is_concluded", () => { tc.is_grandparent_of_is_concluded = calcIsGrandparentOfLinksIsGrandparentOfIsConcluded(tc as IsGrandparentOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_grandparent_of_is_concluded"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsGrandparentOfLinksConclusionCount(tc as IsGrandparentOfLinksRow); }) },],
    lookups: [
      { field: "is_grandparent_of_is_in", target: "reasoning", ret: "is_grandparent_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_grandparent_of_from_is_grandparent_of_paths_count", op: "COUNTIFS", table: "is_grandparent_of_paths", criteria: [{ range: "pair_key", kind: "field", field: "pair_key" }, { range: "is_grandparent_of_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "IsSiblingOfLinks", file: "is_sibling_of_links", rulebookRows: 2, fields: isSiblingOfLinksFieldTypes,
    columns: { is_sibling_of_links_id: "IsSiblingOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_sibling_of_is_in: "IsSiblingOfIsIn", is_sibling_of_stated_here: "IsSiblingOfStatedHere", symmetric_is_on: "SymmetricIsOn", is_sibling_of_holds_reversed: "IsSiblingOfHoldsReversed", pair_key: "PairKey", reverse_pair_key: "ReversePairKey", is_sibling_of_from_is_sibling_of_links_reversed_count: "IsSiblingOfFromIsSiblingOfLinksReversedCount", is_sibling_of_holds: "IsSiblingOfHolds", is_sibling_of_is_concluded: "IsSiblingOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_sibling_of_is_stated_and_in: "IsSiblingOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_sibling_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsSiblingOfLinks(row as IsSiblingOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "name", () => { tc.name = calcIsSiblingOfLinksName(tc as IsSiblingOfLinksRow); }) },
      { field: "is_sibling_of_stated_here", deps: ["is_stated", "is_sibling_of_is_in"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_stated_here", () => { tc.is_sibling_of_stated_here = calcIsSiblingOfLinksIsSiblingOfStatedHere(tc as IsSiblingOfLinksRow); }) },
      { field: "is_sibling_of_holds_reversed", deps: ["is_stated", "is_sibling_of_is_in", "symmetric_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_holds_reversed", () => { tc.is_sibling_of_holds_reversed = calcIsSiblingOfLinksIsSiblingOfHoldsReversed(tc as IsSiblingOfLinksRow); }) },
      { field: "pair_key", deps: ["subject", "object"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsSiblingOfLinksPairKey(tc as IsSiblingOfLinksRow); }) },
      { field: "reverse_pair_key", deps: ["object", "subject"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsSiblingOfLinksReversePairKey(tc as IsSiblingOfLinksRow); }) },
      { field: "is_sibling_of_is_stated_and_in", deps: ["is_stated", "is_sibling_of_is_in"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_is_stated_and_in", () => { tc.is_sibling_of_is_stated_and_in = calcIsSiblingOfLinksIsSiblingOfIsStatedAndIn(tc as IsSiblingOfLinksRow); }) },
      { field: "is_sibling_of_holds", deps: ["is_sibling_of_stated_here", "is_sibling_of_from_is_sibling_of_links_reversed_count"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_holds", () => { tc.is_sibling_of_holds = calcIsSiblingOfLinksIsSiblingOfHolds(tc as IsSiblingOfLinksRow); }) },
      { field: "stated_count", deps: ["is_sibling_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsSiblingOfLinksStatedCount(tc as IsSiblingOfLinksRow); }) },
      { field: "is_sibling_of_is_concluded", deps: ["is_sibling_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_is_concluded", () => { tc.is_sibling_of_is_concluded = calcIsSiblingOfLinksIsSiblingOfIsConcluded(tc as IsSiblingOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_sibling_of_is_concluded"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsSiblingOfLinksConclusionCount(tc as IsSiblingOfLinksRow); }) },],
    lookups: [
      { field: "is_sibling_of_is_in", target: "reasoning", ret: "is_sibling_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_sibling_of_from_is_sibling_of_links_reversed_count", op: "COUNTIFS", table: "is_sibling_of_links", criteria: [{ range: "reverse_pair_key", kind: "field", field: "pair_key" }, { range: "is_sibling_of_holds_reversed", kind: "literal", literal: vB(true) }] },] },
  { name: "IsAncestorOfLinks", file: "is_ancestor_of_links", rulebookRows: 90, fields: isAncestorOfLinksFieldTypes,
    columns: { is_ancestor_of_links_id: "IsAncestorOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_ancestor_of_is_in: "IsAncestorOfIsIn", is_ancestor_of_stated_here: "IsAncestorOfStatedHere", pair_key: "PairKey", reverse_pair_key: "ReversePairKey", is_ancestor_of_from_is_parent_of_links_count: "IsAncestorOfFromIsParentOfLinksCount", holds_directly: "HoldsDirectly", is_ancestor_of_closure: "IsAncestorOfClosure", is_ancestor_of_reach_count: "IsAncestorOfReachCount", transitive_is_on: "TransitiveIsOn", is_ancestor_of_holds: "IsAncestorOfHolds", is_ancestor_of_is_concluded: "IsAncestorOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_ancestor_of_is_stated_and_in: "IsAncestorOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_ancestor_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsAncestorOfLinks(row as IsAncestorOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "name", () => { tc.name = calcIsAncestorOfLinksName(tc as IsAncestorOfLinksRow); }) },
      { field: "is_ancestor_of_stated_here", deps: ["is_stated", "is_ancestor_of_is_in"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_stated_here", () => { tc.is_ancestor_of_stated_here = calcIsAncestorOfLinksIsAncestorOfStatedHere(tc as IsAncestorOfLinksRow); }) },
      { field: "pair_key", deps: ["subject", "object"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsAncestorOfLinksPairKey(tc as IsAncestorOfLinksRow); }) },
      { field: "reverse_pair_key", deps: ["object", "subject"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsAncestorOfLinksReversePairKey(tc as IsAncestorOfLinksRow); }) },
      { field: "is_ancestor_of_is_stated_and_in", deps: ["is_stated", "is_ancestor_of_is_in"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_is_stated_and_in", () => { tc.is_ancestor_of_is_stated_and_in = calcIsAncestorOfLinksIsAncestorOfIsStatedAndIn(tc as IsAncestorOfLinksRow); }) },
      { field: "holds_directly", deps: ["is_ancestor_of_stated_here", "is_ancestor_of_from_is_parent_of_links_count"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "holds_directly", () => { tc.holds_directly = calcIsAncestorOfLinksHoldsDirectly(tc as IsAncestorOfLinksRow); }) },
      { field: "stated_count", deps: ["is_ancestor_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsAncestorOfLinksStatedCount(tc as IsAncestorOfLinksRow); }) },
      { field: "is_ancestor_of_holds", deps: ["holds_directly", "transitive_is_on", "is_ancestor_of_reach_count"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_holds", () => { tc.is_ancestor_of_holds = calcIsAncestorOfLinksIsAncestorOfHolds(tc as IsAncestorOfLinksRow); }) },
      { field: "is_ancestor_of_is_concluded", deps: ["is_ancestor_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_is_concluded", () => { tc.is_ancestor_of_is_concluded = calcIsAncestorOfLinksIsAncestorOfIsConcluded(tc as IsAncestorOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_ancestor_of_is_concluded"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsAncestorOfLinksConclusionCount(tc as IsAncestorOfLinksRow); }) },],
    lookups: [
      { field: "is_ancestor_of_is_in", target: "reasoning", ret: "is_ancestor_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "transitive_is_on", target: "reasoning", ret: "transitive_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_ancestor_of_from_is_parent_of_links_count", op: "COUNTIFS", table: "is_parent_of_links", criteria: [{ range: "pair_key", kind: "field", field: "pair_key" }, { range: "is_ancestor_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_ancestor_of_reach_count", op: "COUNTIFS", table: "vw_is_ancestor_of_links_closure_where_holds_directly", criteria: [{ range: "from_id", kind: "field", field: "subject" }, { range: "to_id", kind: "field", field: "object" }] },] },
  { name: "IsClassmateOfLinks", file: "is_classmate_of_links", rulebookRows: 0, fields: isClassmateOfLinksFieldTypes,
    columns: { is_classmate_of_links_id: "IsClassmateOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_classmate_of_is_in: "IsClassmateOfIsIn", is_classmate_of_stated_here: "IsClassmateOfStatedHere", symmetric_is_on: "SymmetricIsOn", is_classmate_of_holds_reversed: "IsClassmateOfHoldsReversed", pair_key: "PairKey", reverse_pair_key: "ReversePairKey", is_classmate_of_from_is_classmate_of_links_reversed_count: "IsClassmateOfFromIsClassmateOfLinksReversedCount", is_classmate_of_holds: "IsClassmateOfHolds", is_classmate_of_is_concluded: "IsClassmateOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_classmate_of_is_stated_and_in: "IsClassmateOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_classmate_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsClassmateOfLinks(row as IsClassmateOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "name", () => { tc.name = calcIsClassmateOfLinksName(tc as IsClassmateOfLinksRow); }) },
      { field: "is_classmate_of_stated_here", deps: ["is_stated", "is_classmate_of_is_in"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_stated_here", () => { tc.is_classmate_of_stated_here = calcIsClassmateOfLinksIsClassmateOfStatedHere(tc as IsClassmateOfLinksRow); }) },
      { field: "is_classmate_of_holds_reversed", deps: ["is_stated", "is_classmate_of_is_in", "symmetric_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_holds_reversed", () => { tc.is_classmate_of_holds_reversed = calcIsClassmateOfLinksIsClassmateOfHoldsReversed(tc as IsClassmateOfLinksRow); }) },
      { field: "pair_key", deps: ["subject", "object"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "pair_key", () => { tc.pair_key = calcIsClassmateOfLinksPairKey(tc as IsClassmateOfLinksRow); }) },
      { field: "reverse_pair_key", deps: ["object", "subject"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsClassmateOfLinksReversePairKey(tc as IsClassmateOfLinksRow); }) },
      { field: "is_classmate_of_is_stated_and_in", deps: ["is_stated", "is_classmate_of_is_in"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_is_stated_and_in", () => { tc.is_classmate_of_is_stated_and_in = calcIsClassmateOfLinksIsClassmateOfIsStatedAndIn(tc as IsClassmateOfLinksRow); }) },
      { field: "is_classmate_of_holds", deps: ["is_classmate_of_stated_here", "is_classmate_of_from_is_classmate_of_links_reversed_count"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_holds", () => { tc.is_classmate_of_holds = calcIsClassmateOfLinksIsClassmateOfHolds(tc as IsClassmateOfLinksRow); }) },
      { field: "stated_count", deps: ["is_classmate_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsClassmateOfLinksStatedCount(tc as IsClassmateOfLinksRow); }) },
      { field: "is_classmate_of_is_concluded", deps: ["is_classmate_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_is_concluded", () => { tc.is_classmate_of_is_concluded = calcIsClassmateOfLinksIsClassmateOfIsConcluded(tc as IsClassmateOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_classmate_of_is_concluded"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsClassmateOfLinksConclusionCount(tc as IsClassmateOfLinksRow); }) },],
    lookups: [
      { field: "is_classmate_of_is_in", target: "reasoning", ret: "is_classmate_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_classmate_of_from_is_classmate_of_links_reversed_count", op: "COUNTIFS", table: "is_classmate_of_links", criteria: [{ range: "reverse_pair_key", kind: "field", field: "pair_key" }, { range: "is_classmate_of_holds_reversed", kind: "literal", literal: vB(true) }] },] },
  { name: "PlaysAtLinks", file: "plays_at_links", rulebookRows: 0, fields: playsAtLinksFieldTypes,
    columns: { plays_at_links_id: "PlaysAtLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", plays_at_is_in: "PlaysAtIsIn", plays_at_holds: "PlaysAtHolds", plays_at_is_concluded: "PlaysAtIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", plays_at_is_stated_and_in: "PlaysAtIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["plays_at_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computePlaysAtLinks(row as PlaysAtLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "name", () => { tc.name = calcPlaysAtLinksName(tc as PlaysAtLinksRow); }) },
      { field: "plays_at_holds", deps: ["is_stated", "plays_at_is_in"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "plays_at_holds", () => { tc.plays_at_holds = calcPlaysAtLinksPlaysAtHolds(tc as PlaysAtLinksRow); }) },
      { field: "plays_at_is_stated_and_in", deps: ["is_stated", "plays_at_is_in"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "plays_at_is_stated_and_in", () => { tc.plays_at_is_stated_and_in = calcPlaysAtLinksPlaysAtIsStatedAndIn(tc as PlaysAtLinksRow); }) },
      { field: "plays_at_is_concluded", deps: ["plays_at_holds", "is_stated"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "plays_at_is_concluded", () => { tc.plays_at_is_concluded = calcPlaysAtLinksPlaysAtIsConcluded(tc as PlaysAtLinksRow); }) },
      { field: "stated_count", deps: ["plays_at_is_stated_and_in"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "stated_count", () => { tc.stated_count = calcPlaysAtLinksStatedCount(tc as PlaysAtLinksRow); }) },
      { field: "conclusion_count", deps: ["plays_at_is_concluded"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcPlaysAtLinksConclusionCount(tc as PlaysAtLinksRow); }) },],
    lookups: [
      { field: "plays_at_is_in", target: "reasoning", ret: "plays_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [] },
  { name: "TeachesLinks", file: "teaches_links", rulebookRows: 0, fields: teachesLinksFieldTypes,
    columns: { teaches_links_id: "TeachesLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", teaches_is_in: "TeachesIsIn", teaches_holds: "TeachesHolds", teaches_is_concluded: "TeachesIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", teaches_is_stated_and_in: "TeachesIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["teaches_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeTeachesLinks(row as TeachesLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "name", () => { tc.name = calcTeachesLinksName(tc as TeachesLinksRow); }) },
      { field: "teaches_holds", deps: ["is_stated", "teaches_is_in"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "teaches_holds", () => { tc.teaches_holds = calcTeachesLinksTeachesHolds(tc as TeachesLinksRow); }) },
      { field: "teaches_is_stated_and_in", deps: ["is_stated", "teaches_is_in"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "teaches_is_stated_and_in", () => { tc.teaches_is_stated_and_in = calcTeachesLinksTeachesIsStatedAndIn(tc as TeachesLinksRow); }) },
      { field: "teaches_is_concluded", deps: ["teaches_holds", "is_stated"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "teaches_is_concluded", () => { tc.teaches_is_concluded = calcTeachesLinksTeachesIsConcluded(tc as TeachesLinksRow); }) },
      { field: "stated_count", deps: ["teaches_is_stated_and_in"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "stated_count", () => { tc.stated_count = calcTeachesLinksStatedCount(tc as TeachesLinksRow); }) },
      { field: "conclusion_count", deps: ["teaches_is_concluded"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcTeachesLinksConclusionCount(tc as TeachesLinksRow); }) },],
    lookups: [
      { field: "teaches_is_in", target: "reasoning", ret: "teaches_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [] },
  { name: "ERBTables", file: "erb_tables", rulebookRows: 14, fields: eRBTablesFieldTypes,
    columns: { erb_table_id: "ERBTableId", table_name: "TableName", ontology_role: "OntologyRole", ontology_label: "OntologyLabel", rdfs_label: "RdfsLabel", subject_field: "SubjectField", object_field: "ObjectField", value_field: "ValueField", stated_field: "StatedField", inverse_label: "InverseLabel", inverse_rdfs_label: "InverseRdfsLabel", inverse_stated_field: "InverseStatedField", is_symmetric: "IsSymmetric", is_transitive: "IsTransitive", is_functional: "IsFunctional", is_irreflexive: "IsIrreflexive", is_asymmetric: "IsAsymmetric", sub_property_of: "SubPropertyOf", disjoint_with: "DisjointWith", chain_of: "ChainOf", domain_class: "DomainClass", range_class: "RangeClass" },
    stored: ["erb_table_id", "table_name", "ontology_role", "ontology_label", "rdfs_label", "subject_field", "object_field", "value_field", "stated_field", "inverse_label", "inverse_rdfs_label", "inverse_stated_field", "is_symmetric", "is_transitive", "is_functional", "is_irreflexive", "is_asymmetric", "sub_property_of", "disjoint_with", "chain_of", "domain_class", "range_class"],
    compute: (row: any) => computeERBTables(row as ERBTablesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBFields", file: "erb_fields", rulebookRows: 198, fields: eRBFieldsFieldTypes,
    columns: { erb_field_id: "ERBFieldId", erb_table: "ERBTable", field_name: "FieldName", ontology_role: "OntologyRole", ontology_label: "OntologyLabel", type_of: "TypeOf", rdfs_label: "RdfsLabel", disjoint_classes: "DisjointClasses", rows_are_distinct: "RowsAreDistinct", is_functional: "IsFunctional", is_symmetric: "IsSymmetric", is_transitive: "IsTransitive", is_irreflexive: "IsIrreflexive", is_asymmetric: "IsAsymmetric", sub_property_of: "SubPropertyOf", disjoint_with: "DisjointWith", domain_class: "DomainClass", range_class: "RangeClass", intersection_of: "IntersectionOf", on_property: "OnProperty", on_inverse: "OnInverse", has_value: "HasValue", some_values_from: "SomeValuesFrom", min_count: "MinCount", on_class: "OnClass" },
    stored: ["erb_field_id", "erb_table", "field_name", "ontology_role", "ontology_label", "type_of", "rdfs_label", "disjoint_classes", "rows_are_distinct", "is_functional", "is_symmetric", "is_transitive", "is_irreflexive", "is_asymmetric", "sub_property_of", "disjoint_with", "domain_class", "range_class", "intersection_of", "on_property", "on_inverse", "has_value", "some_values_from", "min_count", "on_class"],
    compute: (row: any) => computeERBFields(row as ERBFieldsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBOntologyAxioms", file: "erb_ontology_axioms", rulebookRows: 2, fields: eRBOntologyAxiomsFieldTypes,
    columns: { erb_ontology_axiom_id: "ERBOntologyAxiomId", subject: "Subject", predicate: "Predicate", object: "Object", object_is_literal: "ObjectIsLiteral", datatype: "Datatype", turtle: "Turtle" },
    stored: ["erb_ontology_axiom_id", "subject", "predicate", "object", "object_is_literal", "datatype", "turtle"],
    compute: (row: any) => computeERBOntologyAxioms(row as ERBOntologyAxiomsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "Vocabularies", file: "vocabularies", rulebookRows: 3, fields: vocabulariesFieldTypes,
    columns: { vocabulary_id: "VocabularyId", label: "Label", namespace: "Namespace" },
    stored: ["vocabulary_id", "label", "namespace"],
    compute: (row: any) => computeVocabularies(row as VocabulariesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "VocabularyLinks", file: "vocabulary_links", rulebookRows: 9, fields: vocabularyLinksFieldTypes,
    columns: { vocabulary_link_id: "VocabularyLinkId", thing: "Thing", property: "Property", relation: "Relation", vocabulary: "Vocabulary", local_name: "LocalName", outside_label: "OutsideLabel" },
    stored: ["vocabulary_link_id", "thing", "property", "relation", "vocabulary", "local_name", "outside_label"],
    compute: (row: any) => computeVocabularyLinks(row as VocabularyLinksRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "Reasoning", file: "reasoning", rulebookRows: 1, fields: reasoningFieldTypes,
    columns: { reasoning_id: "ReasoningId", inverse_is_on: "InverseIsOn", symmetric_is_on: "SymmetricIsOn", subproperty_is_on: "SubpropertyIsOn", chain_is_on: "ChainIsOn", transitive_is_on: "TransitiveIsOn", domain_range_is_on: "DomainRangeIsOn", subclass_is_on: "SubclassIsOn", disjoint_is_on: "DisjointIsOn", attends_is_in: "AttendsIsIn", is_ancestor_of_is_in: "IsAncestorOfIsIn", is_child_of_is_in: "IsChildOfIsIn", is_classmate_of_is_in: "IsClassmateOfIsIn", is_friend_of_is_in: "IsFriendOfIsIn", is_grandparent_of_is_in: "IsGrandparentOfIsIn", is_parent_of_is_in: "IsParentOfIsIn", is_sibling_of_is_in: "IsSiblingOfIsIn", is_spouse_of_is_in: "IsSpouseOfIsIn", plays_at_is_in: "PlaysAtIsIn", teaches_is_in: "TeachesIsIn", big_school_min_size: "BigSchoolMinSize", attends_links_conclusion_count: "AttendsLinksConclusionCount", attends_links_stated_count: "AttendsLinksStatedCount", individuals_conclusion_count: "IndividualsConclusionCount", individuals_stated_count: "IndividualsStatedCount", is_ancestor_of_links_conclusion_count: "IsAncestorOfLinksConclusionCount", is_ancestor_of_links_stated_count: "IsAncestorOfLinksStatedCount", is_classmate_of_links_conclusion_count: "IsClassmateOfLinksConclusionCount", is_classmate_of_links_stated_count: "IsClassmateOfLinksStatedCount", is_friend_of_links_conclusion_count: "IsFriendOfLinksConclusionCount", is_friend_of_links_stated_count: "IsFriendOfLinksStatedCount", is_grandparent_of_links_conclusion_count: "IsGrandparentOfLinksConclusionCount", is_grandparent_of_links_stated_count: "IsGrandparentOfLinksStatedCount", is_parent_of_links_conclusion_count: "IsParentOfLinksConclusionCount", is_parent_of_links_contradiction_count: "IsParentOfLinksContradictionCount", is_parent_of_links_stated_count: "IsParentOfLinksStatedCount", is_sibling_of_links_conclusion_count: "IsSiblingOfLinksConclusionCount", is_sibling_of_links_stated_count: "IsSiblingOfLinksStatedCount", is_spouse_of_links_conclusion_count: "IsSpouseOfLinksConclusionCount", is_spouse_of_links_stated_count: "IsSpouseOfLinksStatedCount", plays_at_links_conclusion_count: "PlaysAtLinksConclusionCount", plays_at_links_stated_count: "PlaysAtLinksStatedCount", teaches_links_conclusion_count: "TeachesLinksConclusionCount", teaches_links_stated_count: "TeachesLinksStatedCount", count_of_stated_facts: "CountOfStatedFacts", count_of_conclusions: "CountOfConclusions", count_of_contradictions: "CountOfContradictions", count_of_violations: "CountOfViolations", is_consistent: "IsConsistent" },
    stored: ["reasoning_id", "inverse_is_on", "symmetric_is_on", "subproperty_is_on", "chain_is_on", "transitive_is_on", "domain_range_is_on", "subclass_is_on", "disjoint_is_on", "attends_is_in", "is_ancestor_of_is_in", "is_child_of_is_in", "is_classmate_of_is_in", "is_friend_of_is_in", "is_grandparent_of_is_in", "is_parent_of_is_in", "is_sibling_of_is_in", "is_spouse_of_is_in", "plays_at_is_in", "teaches_is_in", "big_school_min_size"],
    compute: (row: any) => computeReasoning(row as ReasoningRow),
    calcs: [
      { field: "count_of_stated_facts", deps: ["attends_links_stated_count", "individuals_stated_count", "is_ancestor_of_links_stated_count", "is_classmate_of_links_stated_count", "is_friend_of_links_stated_count", "is_grandparent_of_links_stated_count", "is_parent_of_links_stated_count", "is_sibling_of_links_stated_count", "is_spouse_of_links_stated_count", "plays_at_links_stated_count", "teaches_links_stated_count"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_stated_facts", () => { tc.count_of_stated_facts = calcReasoningCountOfStatedFacts(tc as ReasoningRow); }) },
      { field: "count_of_conclusions", deps: ["attends_links_conclusion_count", "individuals_conclusion_count", "is_ancestor_of_links_conclusion_count", "is_classmate_of_links_conclusion_count", "is_friend_of_links_conclusion_count", "is_grandparent_of_links_conclusion_count", "is_parent_of_links_conclusion_count", "is_sibling_of_links_conclusion_count", "is_spouse_of_links_conclusion_count", "plays_at_links_conclusion_count", "teaches_links_conclusion_count"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_conclusions", () => { tc.count_of_conclusions = calcReasoningCountOfConclusions(tc as ReasoningRow); }) },
      { field: "count_of_contradictions", deps: ["is_parent_of_links_contradiction_count"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_contradictions", () => { tc.count_of_contradictions = calcReasoningCountOfContradictions(tc as ReasoningRow); }) },
      { field: "count_of_violations", deps: [], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_violations", () => { tc.count_of_violations = calcReasoningCountOfViolations(tc as ReasoningRow); }) },
      { field: "is_consistent", deps: ["count_of_contradictions", "count_of_violations"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "is_consistent", () => { tc.is_consistent = calcReasoningIsConsistent(tc as ReasoningRow); }) },],
    lookups: [],
    aggregations: [
      { field: "attends_links_conclusion_count", op: "SUM", table: "attends_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "attends_links_stated_count", op: "SUM", table: "attends_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "individuals_conclusion_count", op: "SUM", table: "individuals", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "individuals_stated_count", op: "SUM", table: "individuals", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_ancestor_of_links_conclusion_count", op: "SUM", table: "is_ancestor_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_ancestor_of_links_stated_count", op: "SUM", table: "is_ancestor_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_classmate_of_links_conclusion_count", op: "SUM", table: "is_classmate_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_classmate_of_links_stated_count", op: "SUM", table: "is_classmate_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_friend_of_links_conclusion_count", op: "SUM", table: "is_friend_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_friend_of_links_stated_count", op: "SUM", table: "is_friend_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_grandparent_of_links_conclusion_count", op: "SUM", table: "is_grandparent_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_grandparent_of_links_stated_count", op: "SUM", table: "is_grandparent_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_parent_of_links_conclusion_count", op: "SUM", table: "is_parent_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_parent_of_links_contradiction_count", op: "SUM", table: "is_parent_of_links", target: "contradiction_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_parent_of_links_stated_count", op: "SUM", table: "is_parent_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_sibling_of_links_conclusion_count", op: "SUM", table: "is_sibling_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_sibling_of_links_stated_count", op: "SUM", table: "is_sibling_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_spouse_of_links_conclusion_count", op: "SUM", table: "is_spouse_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_spouse_of_links_stated_count", op: "SUM", table: "is_spouse_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "plays_at_links_conclusion_count", op: "SUM", table: "plays_at_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "plays_at_links_stated_count", op: "SUM", table: "plays_at_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "teaches_links_conclusion_count", op: "SUM", table: "teaches_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "teaches_links_stated_count", op: "SUM", table: "teaches_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },] },
  { name: "IsGrandparentOfPaths", file: "is_grandparent_of_paths", rulebookRows: 1, fields: isGrandparentOfPathsFieldTypes,
    columns: { is_grandparent_of_paths_id: "IsGrandparentOfPathsId", name: "Name", upper: "Upper", lower: "Lower", path_start: "PathStart", middle: "Middle", lower_start: "LowerStart", path_end: "PathEnd", upper_holds: "UpperHolds", lower_holds: "LowerHolds", reasoning: "Reasoning", meets: "Meets", chain_is_on: "ChainIsOn", holds: "Holds", is_grandparent_of_is_in: "IsGrandparentOfIsIn", is_grandparent_of_holds: "IsGrandparentOfHolds", pair_key: "PairKey", reverse_pair_key: "ReversePairKey", path_start_label: "PathStartLabel", middle_label: "MiddleLabel", path_end_label: "PathEndLabel" },
    stored: ["is_grandparent_of_paths_id", "upper", "lower", "reasoning"],
    compute: (row: any) => computeIsGrandparentOfPaths(row as IsGrandparentOfPathsRow),
    calcs: [
      { field: "name", deps: ["path_start_label", "path_end_label", "middle_label"], run: (tc: any) => calcGuard(tc, isGrandparentOfPathsFieldTypes, "name", () => { tc.name = calcIsGrandparentOfPathsName(tc as IsGrandparentOfPathsRow); }) },
      { field: "meets", deps: ["middle", "lower_start", "path_start", "path_end"], run: (tc: any) => calcGuard(tc, isGrandparentOfPathsFieldTypes, "meets", () => { tc.meets = calcIsGrandparentOfPathsMeets(tc as IsGrandparentOfPathsRow); }) },
      { field: "pair_key", deps: ["path_start", "path_end"], run: (tc: any) => calcGuard(tc, isGrandparentOfPathsFieldTypes, "pair_key", () => { tc.pair_key = calcIsGrandparentOfPathsPairKey(tc as IsGrandparentOfPathsRow); }) },
      { field: "reverse_pair_key", deps: ["path_end", "path_start"], run: (tc: any) => calcGuard(tc, isGrandparentOfPathsFieldTypes, "reverse_pair_key", () => { tc.reverse_pair_key = calcIsGrandparentOfPathsReversePairKey(tc as IsGrandparentOfPathsRow); }) },
      { field: "holds", deps: ["meets", "chain_is_on", "upper_holds", "lower_holds"], run: (tc: any) => calcGuard(tc, isGrandparentOfPathsFieldTypes, "holds", () => { tc.holds = calcIsGrandparentOfPathsHolds(tc as IsGrandparentOfPathsRow); }) },
      { field: "is_grandparent_of_holds", deps: ["holds", "is_grandparent_of_is_in"], run: (tc: any) => calcGuard(tc, isGrandparentOfPathsFieldTypes, "is_grandparent_of_holds", () => { tc.is_grandparent_of_holds = calcIsGrandparentOfPathsIsGrandparentOfHolds(tc as IsGrandparentOfPathsRow); }) },],
    lookups: [
      { field: "path_start", target: "is_parent_of_links", ret: "subject", key: "upper", match: "is_parent_of_links_id" },
      { field: "middle", target: "is_parent_of_links", ret: "object", key: "upper", match: "is_parent_of_links_id" },
      { field: "lower_start", target: "is_parent_of_links", ret: "subject", key: "lower", match: "is_parent_of_links_id" },
      { field: "path_end", target: "is_parent_of_links", ret: "object", key: "lower", match: "is_parent_of_links_id" },
      { field: "upper_holds", target: "is_parent_of_links", ret: "is_parent_of_holds", key: "upper", match: "is_parent_of_links_id" },
      { field: "lower_holds", target: "is_parent_of_links", ret: "is_parent_of_holds", key: "lower", match: "is_parent_of_links_id" },
      { field: "chain_is_on", target: "reasoning", ret: "chain_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "is_grandparent_of_is_in", target: "reasoning", ret: "is_grandparent_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "path_start_label", target: "is_parent_of_links", ret: "subject_label", key: "upper", match: "is_parent_of_links_id" },
      { field: "middle_label", target: "is_parent_of_links", ret: "object_label", key: "upper", match: "is_parent_of_links_id" },
      { field: "path_end_label", target: "is_parent_of_links", ret: "object_label", key: "lower", match: "is_parent_of_links_id" },],
    aggregations: [] },
  { name: "ERBFactSources", file: "erb_fact_sources", rulebookRows: 20, fields: eRBFactSourcesFieldTypes,
    columns: { erb_fact_source_id: "ERBFactSourceId", kind: "Kind", term: "Term", words: "Words", table_name: "TableName", subject_field: "SubjectField", object_field: "ObjectField", holds_field: "HoldsField", stated_field: "StatedField", concluded_field: "ConcludedField", rules: "Rules" },
    stored: ["erb_fact_source_id", "kind", "term", "words", "table_name", "subject_field", "object_field", "holds_field", "stated_field", "concluded_field", "rules"],
    compute: (row: any) => computeERBFactSources(row as ERBFactSourcesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBCheckSources", file: "erb_check_sources", rulebookRows: 1, fields: eRBCheckSourcesFieldTypes,
    columns: { erb_check_source_id: "ERBCheckSourceId", kind: "Kind", terms: "Terms", table_name: "TableName", subject_field: "SubjectField", object_field: "ObjectField", flag_field: "FlagField" },
    stored: ["erb_check_source_id", "kind", "terms", "table_name", "subject_field", "object_field", "flag_field"],
    compute: (row: any) => computeERBCheckSources(row as ERBCheckSourcesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBReasoningGaps", file: "erb_reasoning_gaps", rulebookRows: 0, fields: eRBReasoningGapsFieldTypes,
    columns: { erb_reasoning_gap_id: "ERBReasoningGapId", axiom: "Axiom", why: "Why" },
    stored: ["erb_reasoning_gap_id", "axiom", "why"],
    compute: (row: any) => computeERBReasoningGaps(row as ERBReasoningGapsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ClassDefinitions", file: "class_definitions", rulebookRows: 3, fields: classDefinitionsFieldTypes,
    columns: { class_definition_id: "ClassDefinitionId", label: "Label", intersection_of: "IntersectionOf", on_property: "OnProperty", on_inverse: "OnInverse", has_value: "HasValue", some_values_from: "SomeValuesFrom", min_count: "MinCount", min_count_from: "MinCountFrom", on_class: "OnClass", max_count: "MaxCount", is_closed_world: "IsClosedWorld" },
    stored: ["class_definition_id", "label", "intersection_of", "on_property", "on_inverse", "has_value", "some_values_from", "min_count", "min_count_from", "on_class", "max_count", "is_closed_world"],
    compute: (row: any) => computeClassDefinitions(row as ClassDefinitionsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
];

/** Materializes each vw_<entity>_closure view aggregations read. */
export const erbClosures: ClosureSpec[] = [
  { view: "vw_is_ancestor_of_links_closure_where_holds_directly", source: "is_ancestor_of_links", from: "subject", to: "object", filter: "holds_directly" },
];

/**
 * Computes every field of every table from the stored (raw and relationship)
 * values given, keyed by the rulebook's own table and field names, and returns
 * every table the same way. Call it again whenever a row changes: a change of
 * data is a new call, never a new SDK. The conformance runner (main.ts) runs
 * the same computation over files. Throws ErbError naming what it cannot do.
 */
export function evaluate(rows: Record<string, Array<Record<string, unknown>>>): Record<string, Array<Record<string, unknown>>> {
  return erbEvaluate(erbTables, erbClosures, calculatedFieldCount, rows);
}
