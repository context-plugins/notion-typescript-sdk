import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iconSchema, type Icon } from "./icon.js";
import { typeBuiltInIconSchema, type TypeBuiltInIcon } from "./type-built-in-icon.js";

/**
 * A built-in Notion icon object. Returned when a page or database uses one of Notion's bundled
 * icons rather than an emoji or an uploaded/external file.
 */
export type BuiltInIcon = {
  /** Always "icon". */
  type: TypeBuiltInIcon;
  /** The selected built-in icon and its colour. */
  icon: Icon;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const builtInIconSchema: Schema<BuiltInIcon> = s.object<BuiltInIcon>(
  {
    type: typeBuiltInIconSchema,
    icon: iconSchema,
  },
  { additionalProperties: s.json() },
);
