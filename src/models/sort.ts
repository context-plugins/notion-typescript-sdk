import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";
import { timestampSchema, type Timestamp } from "./timestamp.js";

export type Sort = {
  /** The name of the property to sort by. */
  property?: string;
  /** The timestamp to sort by. Possible values are created_time or last_edited_time. */
  timestamp?: Timestamp;
  /** The sort direction. */
  direction?: Direction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortSchema: Schema<Sort> = s.object<Sort>(
  {
    property: s.optional(s.string()),
    timestamp: s.optional(s.lazy(() => timestampSchema)),
    direction: s.optional(s.lazy(() => directionSchema)),
  },
  { additionalProperties: s.json() },
);
