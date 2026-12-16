import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typePropertySchemaSchema, type TypePropertySchema } from "./type-property-schema.js";

/**
 * A Property Schema object defines a database property's configuration including its type and
 * type-specific settings. Common property types include title, rich_text, number, select,
 * multi_select, date, people, files, checkbox, url, email, phone_number, formula, relation, rollup,
 * created_time, created_by, last_edited_time, last_edited_by, and status.
 */
export type PropertySchema = {
  /** The ID of the property. */
  id?: string;
  /** The name of the property. */
  name?: string;
  /** The type of property. */
  type?: TypePropertySchema;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertySchemaSchema: Schema<PropertySchema> = s.object<PropertySchema>(
  {
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typePropertySchemaSchema)),
  },
  { additionalProperties: s.json() },
);
