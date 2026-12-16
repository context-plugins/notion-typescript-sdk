import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Must be "object". */
export const Property = {
  Object: "object",
} as const;
export type Property = (typeof Property)[keyof typeof Property] | (string & {});

export const propertySchema: EnumSchema<Property> = s.enumOf<Property>(Property);
