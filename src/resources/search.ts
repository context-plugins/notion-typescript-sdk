import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorSchema, type Error } from "../models/error.js";
import { paginatedListSchema, type PaginatedList } from "../models/paginated-list.js";
import { searchRequestInternalSchema, type SearchRequest } from "../models/search-request.js";
import type { Servers } from "../servers.js";

/**
 * Search allows querying across all pages and databases that the integration has access to. Results
 * can be filtered by object type and sorted by relevance or last edited time.
 */
export class Search {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Notion Search by title
   *
   * @remarks
   * Searches all parent or child pages and databases that have been shared with an integration.
   * Returns results based on the query, filter, and sort parameters. Results are sorted by
   * relevance by default but can be sorted by last_edited_time. The search indexing may not be
   * immediate, so recently created or updated objects may not appear right away.
   *
   * @returns Search results successfully returned.
   *
   * @throws {@link Search.SearchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  search(
    request: Search.SearchRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<PaginatedList, Search.SearchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/search"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "Notion-Version",
            value: request.notionVersion,
            schema: s.defaulted(s.string(), "2022-06-28"),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => searchRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: paginatedListSchema },
        errorFactory: Search.SearchError,
      },
      options,
    );
  }
}

export namespace Search {
  export type SearchRequestParams = {
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
    body?: SearchRequest;
  };

  export class SearchError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
