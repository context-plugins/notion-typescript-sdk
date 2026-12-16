import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The selected built-in icon and its colour. */
export type Icon = {
  /** Identifier of the built-in icon, for example "user-circle". */
  name: string;
  /** Colour applied to the built-in icon, for example "gray". */
  color?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iconSchema: Schema<Icon> = s.object<Icon>(
  {
    name: s.string(),
    color: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
