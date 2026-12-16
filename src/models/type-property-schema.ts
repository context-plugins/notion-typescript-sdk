import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of property. */
export const TypePropertySchema = {
  Title: "title",
  RichText: "rich_text",
  Number: "number",
  Select: "select",
  MultiSelect: "multi_select",
  Date: "date",
  People: "people",
  Files: "files",
  Checkbox: "checkbox",
  Url: "url",
  Email: "email",
  PhoneNumber: "phone_number",
  Formula: "formula",
  Relation: "relation",
  Rollup: "rollup",
  CreatedTime: "created_time",
  CreatedBy: "created_by",
  LastEditedTime: "last_edited_time",
  LastEditedBy: "last_edited_by",
  Status: "status",
  UniqueId: "unique_id",
  Verification: "verification",
} as const;
export type TypePropertySchema = (typeof TypePropertySchema)[keyof typeof TypePropertySchema] | (string & {});

export const typePropertySchemaSchema: EnumSchema<TypePropertySchema> =
  s.enumOf<TypePropertySchema>(TypePropertySchema);
