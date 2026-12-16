import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sortSchema, type Sort } from "./sort.js";

export type DatabasesQueryRequest = {
  /**
   * Filter conditions to apply. Supports compound filters using and/or as well as property-specific
   * filters.
   */
  filter?: Record<string, unknown>;
  /**
   * Sort conditions to order the results. Multiple sorts can be applied; they are processed in the
   * order provided.
   */
  sorts?: Sort[];
  /** Pagination cursor from a previous response to continue fetching results. */
  startCursor?: string;
  /** Maximum number of results to return (max 100). @default 100 */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const databasesQueryRequestProperties: s.Shape<DatabasesQueryRequest> = {
  filter: s.optional(s.record(s.string(), s.unknown())),
  sorts: s.optional(s.array(s.lazy(() => sortSchema))),
  startCursor: s.optional(s.string()),
  pageSize: s.defaulted(s.int(), 100),
  _keysMap: {
    startCursor: "start_cursor",
    pageSize: "page_size",
  },
};

export const databasesQueryRequestInternalSchema: Schema<DatabasesQueryRequest> =
  s.object<DatabasesQueryRequest>(databasesQueryRequestProperties, { additionalProperties: s.json() });

export const databasesQueryRequestSchema: Schema<DatabasesQueryRequest> = s.lazySchema(() =>
  s.object<DatabasesQueryRequest>(
    {
      ...databasesQueryRequestProperties,
      pageSize: s.defaulted(s.int().check(s.lte(100)), 100),
    },
    { additionalProperties: s.json() },
  ),
);
