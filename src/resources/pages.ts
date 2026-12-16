import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "../models/error.js";
import { pageInternalSchema, type Page } from "../models/page.js";
import {
  pagesRequestUpdatePageInternalSchema,
  type PagesRequestUpdatePage,
} from "../models/pages-request-update-page.js";
import { pagesRequestInternalSchema, type PagesRequest } from "../models/pages-request.js";
import type { Servers } from "../servers.js";

/**
 * Pages represent documents in Notion workspaces. They can exist as standalone pages or as entries
 * within a database. Pages contain properties (metadata) and content composed of blocks. Use these
 * endpoints to create, retrieve, update, archive, and manage page properties and content.
 */
export class Pages {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Notion Create a page
   *
   * @remarks
   * Creates a new page that is a child of an existing page or database. If the parent is a
   * database, the property values of the new page must conform to the parent database's schema. The
   * request body must include a parent and properties. Page content can optionally be provided as
   * an array of block objects in the children field.
   *
   * @returns Page successfully created.
   *
   * @throws {@link Pages.CreatePageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPage(
    request: Pages.CreatePageRequest,
    options?: RequestOptions,
  ): ApiPromise<Page, Pages.CreatePageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/pages"),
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
        body: { kind: "json", value: request.body, schema: pagesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: pageInternalSchema },
        errorFactory: Pages.CreatePageError,
      },
      options,
    );
  }

  /**
   * Notion Retrieve a page
   *
   * @remarks
   * Retrieves a Page object using the ID specified in the path. Returns page properties but not
   * page content (blocks). To retrieve page content, use the retrieve block children endpoint on
   * the page ID.
   *
   * @returns Page successfully retrieved.
   *
   * @throws {@link Pages.RetrievePageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrievePage(
    request: Pages.RetrievePageRequest,
    options?: RequestOptions,
  ): ApiPromise<Page, Pages.RetrievePageError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/pages/{page_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "page_id", value: request.pageId, schema: s.string() }],
        query: [
          {
            name: "filter_properties",
            value: request.filterProperties,
            schema: s.optional(s.array(s.string())),
          },
        ],
        headers: [
          {
            name: "Notion-Version",
            value: request.notionVersion,
            schema: s.defaulted(s.string(), "2022-06-28"),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: pageInternalSchema },
        errorFactory: Pages.RetrievePageError,
      },
      options,
    );
  }

  /**
   * Notion Retrieve a page property item
   *
   * @remarks
   * Retrieves a property item from a page. For paginated properties like rich text, relation,
   * rollup, and people, this endpoint returns a paginated list. For all other property types, it
   * returns a single property item.
   *
   * @returns Property item successfully retrieved.
   *
   * @throws {@link Pages.RetrievePagePropertyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrievePageProperty(
    request: Pages.RetrievePagePropertyRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Pages.RetrievePagePropertyError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/pages/{page_id}/properties/{property_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [
          { name: "page_id", value: request.pageId, schema: s.string() },
          { name: "property_id", value: request.propertyId, schema: s.string() },
        ],
        query: [
          { name: "start_cursor", value: request.startCursor, schema: s.optional(s.string()) },
          { name: "page_size", value: request.pageSize, schema: s.optional(s.int()) },
        ],
        headers: [
          {
            name: "Notion-Version",
            value: request.notionVersion,
            schema: s.defaulted(s.string(), "2022-06-28"),
          },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Pages.RetrievePagePropertyError,
      },
      options,
    );
  }

  /**
   * Notion Update page properties
   *
   * @remarks
   * Updates the properties of a page. Only the properties specified in the request body will be
   * updated. Properties that are not included will remain unchanged. Can also update the page icon,
   * cover, and archived status.
   *
   * @returns Page successfully updated.
   *
   * @throws {@link Pages.UpdatePageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updatePage(
    request: Pages.UpdatePageRequest,
    options?: RequestOptions,
  ): ApiPromise<Page, Pages.UpdatePageError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/pages/{page_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "page_id", value: request.pageId, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "Notion-Version",
            value: request.notionVersion,
            schema: s.defaulted(s.string(), "2022-06-28"),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: pagesRequestUpdatePageInternalSchema },
      },
      {
        success: { kind: "json", schema: pageInternalSchema },
        errorFactory: Pages.UpdatePageError,
      },
      options,
    );
  }
}

export namespace Pages {
  export type CreatePageRequest = {
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
    body: PagesRequest;
  };

  export class CreatePageError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePageError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type RetrievePageRequest = {
    /** The ID of the page to retrieve. */
    pageId: string;
    /**
     * A list of page property value IDs to include in the response. If provided, only the specified
     * properties will be returned.
     */
    filterProperties?: string[];
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
  };

  export class RetrievePageError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrievePageError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type RetrievePagePropertyRequest = {
    /** The ID of the page. */
    pageId: string;
    /** The ID of the property to retrieve. */
    propertyId: string;
    /**
     * Pagination cursor for paginated property types. If supplied, returns results starting after
     * the cursor.
     */
    startCursor?: string;
    /** Maximum number of property items to return (max 100). */
    pageSize?: number;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
  };

  export const retrievePagePropertyRequestSchema: Schema<RetrievePagePropertyRequest> = s.lazySchema(() =>
    s.object<RetrievePagePropertyRequest>({
      pageId: s.string(),
      propertyId: s.string(),
      startCursor: s.optional(s.string()),
      pageSize: s.optional(s.int().check(s.lte(100))),
      notionVersion: s.defaulted(s.string(), "2022-06-28"),
    }),
  );

  export class RetrievePagePropertyError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrievePagePropertyError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type UpdatePageRequest = {
    /** The ID of the page to update. */
    pageId: string;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
    body: PagesRequestUpdatePage;
  };

  export class UpdatePageError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePageError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
