import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "../models/error.js";
import { paginatedListSchema, type PaginatedList } from "../models/paginated-list.js";
import { userInternalSchema, type User } from "../models/user.js";
import type { Servers } from "../servers.js";

/**
 * Users represent people or bots in a Notion workspace. Person users are human members of the
 * workspace, while bot users represent API integrations. Use these endpoints to list users,
 * retrieve specific users, or get information about the current bot integration.
 */
export class Users {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Notion List all users
   *
   * @remarks
   * Returns a paginated list of Users for the workspace. Guest users are not included. The response
   * may include person users and bot users. Results are paginated with a maximum of 100 users per
   * request.
   *
   * @returns Users successfully retrieved.
   *
   * @throws {@link Users.ListUsersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUsers(
    request: Users.ListUsersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<PaginatedList, Users.ListUsersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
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
        success: { kind: "json", schema: paginatedListSchema },
        errorFactory: Users.ListUsersError,
      },
      options,
    );
  }

  /**
   * Notion Retrieve the bot user
   *
   * @remarks
   * Retrieves the bot User associated with the current API token. Returns information about the
   * integration including its name, owner, and the workspace it belongs to.
   *
   * @returns Bot user successfully retrieved.
   *
   * @throws {@link Users.RetrieveBotUserError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveBotUser(
    request: Users.RetrieveBotUserRequest = {},
    options?: RequestOptions,
  ): ApiPromise<User, Users.RetrieveBotUserError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users/me"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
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
        success: { kind: "json", schema: userInternalSchema },
        errorFactory: Users.RetrieveBotUserError,
      },
      options,
    );
  }

  /**
   * Notion Retrieve a user
   *
   * @remarks
   * Retrieves a User object using the ID specified in the path. Returns user details including
   * name, avatar, and type (person or bot).
   *
   * @returns User successfully retrieved.
   *
   * @throws {@link Users.RetrieveUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveUser(
    request: Users.RetrieveUserRequest,
    options?: RequestOptions,
  ): ApiPromise<User, Users.RetrieveUserError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users/{user_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "user_id", value: request.userId, schema: s.string() }],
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
        success: { kind: "json", schema: userInternalSchema },
        errorFactory: Users.RetrieveUserError,
      },
      options,
    );
  }
}

export namespace Users {
  export type ListUsersRequest = {
    /** Pagination cursor to continue fetching results. */
    startCursor?: string;
    /** Maximum number of users to return (max 100). */
    pageSize?: number;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
  };

  export const listUsersRequestSchema: Schema<ListUsersRequest> = s.lazySchema(() =>
    s.object<ListUsersRequest>({
      startCursor: s.optional(s.string()),
      pageSize: s.optional(s.int().check(s.lte(100))),
      notionVersion: s.defaulted(s.string(), "2022-06-28"),
    }),
  );

  export class ListUsersError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListUsersError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type RetrieveBotUserRequest = {
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
  };

  export class RetrieveBotUserError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveBotUserError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type RetrieveUserRequest = {
    /** The ID of the user to retrieve. */
    userId: string;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
  };

  export class RetrieveUserError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveUserError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
