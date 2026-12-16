import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import { sortNotionApiSchema, type SortNotionApi } from "./sort-notion-api.js";

export type SearchRequest = {
  /**
   * The text to search for in page and database titles. If omitted, returns all pages and
   * databases.
   */
  query?: string;
  /** Filter conditions. Currently only supports filtering by object type (page or database). */
  filter?: Filter;
  /** Sort conditions for the results. */
  sort?: SortNotionApi;
  /** Pagination cursor to continue fetching results. */
  startCursor?: string;
  /** Maximum number of results to return (max 100). @default 100 */
  pageSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const searchRequestProperties: s.Shape<SearchRequest> = {
  query: s.optional(s.string()),
  filter: s.optional(s.lazy(() => filterSchema)),
  sort: s.optional(s.lazy(() => sortNotionApiSchema)),
  startCursor: s.optional(s.string()),
  pageSize: s.defaulted(s.int(), 100),
  _keysMap: {
    startCursor: "start_cursor",
    pageSize: "page_size",
  },
};

export const searchRequestInternalSchema: Schema<SearchRequest> = s.object<SearchRequest>(
  searchRequestProperties,
  { additionalProperties: s.json() },
);

export const searchRequestSchema: Schema<SearchRequest> = s.lazySchema(() =>
  s.object<SearchRequest>(
    {
      ...searchRequestProperties,
      pageSize: s.defaulted(s.int().check(s.lte(100)), 100),
    },
    { additionalProperties: s.json() },
  ),
);
