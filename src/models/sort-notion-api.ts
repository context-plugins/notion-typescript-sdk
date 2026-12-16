import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";
import { timestampNotionApiSchema, type TimestampNotionApi } from "./timestamp-notion-api.js";

/** Sort conditions for the results. */
export type SortNotionApi = {
  /** The sort direction. */
  direction?: Direction;
  /** The timestamp to sort by. */
  timestamp?: TimestampNotionApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortNotionApiSchema: Schema<SortNotionApi> = s.object<SortNotionApi>(
  {
    direction: s.optional(s.lazy(() => directionSchema)),
    timestamp: s.optional(s.lazy(() => timestampNotionApiSchema)),
  },
  { additionalProperties: s.json() },
);
