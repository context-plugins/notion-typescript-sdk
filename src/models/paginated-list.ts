import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/**
 * A paginated list of results returned by list and query endpoints. All paginated responses follow
 * the same structure with a results array, pagination info, and object type.
 */
export type PaginatedList = {
  /** Always "list" for paginated responses. */
  object: Record<string, unknown>;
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
};

export const paginatedListSchema: Schema<PaginatedList> = s.object<PaginatedList>({
  object: s.record(s.string(), s.unknown()),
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
});
