import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertySchema, type Property } from "./property.js";
import { valueSchema, type Value } from "./value.js";

/** Filter conditions. Currently only supports filtering by object type (page or database). */
export type Filter = {
  /** The type of object to filter by. */
  value?: Value;
  /** Must be "object". */
  property?: Property;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    value: s.optional(s.lazy(() => valueSchema)),
    property: s.optional(s.lazy(() => propertySchema)),
  },
  { additionalProperties: s.json() },
);
