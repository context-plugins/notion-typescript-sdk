import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectEnumSchema, type ObjectEnum } from "./object-enum.js";

/**
 * A paginated list of results returned by list and query endpoints. All paginated responses follow
 * the same structure with a results array, pagination info, and object type.
 */
export type PaginatedList = {
  /** Always "list" for paginated responses. */
  object: ObjectEnum;
  /** The array of result objects for the current page. */
  results: Record<string, unknown>[];
  /** The cursor to use for the next page of results, or null if there are no more results. */
  nextCursor: string | null;
  /** Whether there are more results available beyond this page. */
  hasMore: boolean;
  /** The type of objects in the results array. */
  type?: string;
  /** A unique identifier for this API request. */
  requestId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginatedListSchema: Schema<PaginatedList> = s.object<PaginatedList>(
  {
    object: objectEnumSchema,
    results: s.array(s.record(s.string(), s.unknown())),
    nextCursor: s.nullable(s.string()),
    hasMore: s.boolean(),
    type: s.optional(s.string()),
    requestId: s.optional(s.string()),
    _keysMap: {
      nextCursor: "next_cursor",
      hasMore: "has_more",
      requestId: "request_id",
    },
  },
  { additionalProperties: s.json() },
);
