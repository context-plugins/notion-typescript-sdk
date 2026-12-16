import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { databaseInternalSchema, type Database } from "../models/database.js";
import {
  databasesQueryRequestInternalSchema,
  type DatabasesQueryRequest,
} from "../models/databases-query-request.js";
import {
  databasesRequestUpdateDatabaseInternalSchema,
  type DatabasesRequestUpdateDatabase,
} from "../models/databases-request-update-database.js";
import { databasesRequestInternalSchema, type DatabasesRequest } from "../models/databases-request.js";
import { errorSchema, type Error } from "../models/error.js";
import { paginatedListSchema, type PaginatedList } from "../models/paginated-list.js";
import type { Servers } from "../servers.js";

/**
 * Databases are collections of Notion pages organized with a shared schema of properties. Each
 * database defines columns (properties) that all its pages share. Databases support filtering,
 * sorting, and querying. Use these endpoints to create, retrieve, update, and query databases.
 */
export class Databases {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Notion Create a database
   *
   * @remarks
   * Creates a database as a subpage of the specified parent page, with the specified properties
   * schema. A database can be created with a title, properties defining the schema, and an optional
   * description. The parent must be a page that the integration has access to.
   *
   * @returns Database successfully created.
   *
   * @throws {@link Databases.CreateDatabaseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDatabase(
    request: Databases.CreateDatabaseRequest,
    options?: RequestOptions,
  ): ApiPromise<Database, Databases.CreateDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/databases"),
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
        body: { kind: "json", value: request.body, schema: databasesRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: databaseInternalSchema },
        errorFactory: Databases.CreateDatabaseError,
      },
      options,
    );
  }

  /**
   * Notion Query a database
   *
   * @remarks
   * Gets a list of Pages and/or Databases contained in the database, filtered and ordered according
   * to the filter and sort conditions specified in the request body. Responses are paginated and
   * limited to 100 results per request.
   *
   * @returns Database query results.
   *
   * @throws {@link Databases.QueryDatabaseError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  queryDatabase(
    request: Databases.QueryDatabaseRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedList, Databases.QueryDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/databases/{database_id}/query"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "database_id", value: request.databaseId, schema: s.string() }],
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
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => databasesQueryRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: paginatedListSchema },
        errorFactory: Databases.QueryDatabaseError,
      },
      options,
    );
  }

  /**
   * Notion Retrieve a database
   *
   * @remarks
   * Retrieves a Database object using the ID specified in the path. Returns the database properties
   * schema and metadata.
   *
   * @returns Database successfully retrieved.
   *
   * @throws {@link Databases.RetrieveDatabaseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveDatabase(
    request: Databases.RetrieveDatabaseRequest,
    options?: RequestOptions,
  ): ApiPromise<Database, Databases.RetrieveDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/databases/{database_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "database_id", value: request.databaseId, schema: s.string() }],
        query: [],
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
        success: { kind: "json", schema: databaseInternalSchema },
        errorFactory: Databases.RetrieveDatabaseError,
      },
      options,
    );
  }

  /**
   * Notion Update a database
   *
   * @remarks
   * Updates an existing database's title, description, or properties schema. Only the fields
   * specified in the request body will be updated. To remove a property from the schema, set its
   * value to null.
   *
   * @returns Database successfully updated.
   *
   * @throws {@link Databases.UpdateDatabaseError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateDatabase(
    request: Databases.UpdateDatabaseRequest,
    options?: RequestOptions,
  ): ApiPromise<Database, Databases.UpdateDatabaseError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/databases/{database_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "database_id", value: request.databaseId, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "Notion-Version",
            value: request.notionVersion,
            schema: s.defaulted(s.string(), "2022-06-28"),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: databasesRequestUpdateDatabaseInternalSchema },
      },
      {
        success: { kind: "json", schema: databaseInternalSchema },
        errorFactory: Databases.UpdateDatabaseError,
      },
      options,
    );
  }
}

export namespace Databases {
  export type CreateDatabaseRequest = {
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
    body: DatabasesRequest;
  };

  export class CreateDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDatabaseError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type QueryDatabaseRequest = {
    /** The ID of the database to query. */
    databaseId: string;
    /**
     * A list of property IDs to include in the response. Only the specified properties will be
     * returned for each page.
     */
    filterProperties?: string[];
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
    body?: DatabasesQueryRequest;
  };

  export class QueryDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<QueryDatabaseError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type RetrieveDatabaseRequest = {
    /** The ID of the database to retrieve. */
    databaseId: string;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
  };

  export class RetrieveDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveDatabaseError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type UpdateDatabaseRequest = {
    /** The ID of the database to update. */
    databaseId: string;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
    body: DatabasesRequestUpdateDatabase;
  };

  export class UpdateDatabaseError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDatabaseError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
