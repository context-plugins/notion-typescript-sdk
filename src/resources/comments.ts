import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { commentInternalSchema, type Comment } from "../models/comment.js";
import { commentsRequestInternalSchema, type CommentsRequest } from "../models/comments-request.js";
import { errorSchema, type Error } from "../models/error.js";
import { paginatedListSchema, type PaginatedList } from "../models/paginated-list.js";
import type { Servers } from "../servers.js";

/**
 * Comments allow integrations to read and create comments on pages and blocks within Notion.
 * Comments support rich text content and are associated with discussion threads.
 */
export class Comments {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Notion Create a comment
   *
   * @remarks
   * Creates a comment on a page or in an existing discussion thread. The integration must have
   * comment capabilities to use this endpoint.
   *
   * @returns Comment successfully created.
   *
   * @throws {@link Comments.CreateCommentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createComment(
    request: Comments.CreateCommentRequest,
    options?: RequestOptions,
  ): ApiPromise<Comment, Comments.CreateCommentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/comments"),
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
        body: { kind: "json", value: request.body, schema: commentsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: commentInternalSchema },
        errorFactory: Comments.CreateCommentError,
      },
      options,
    );
  }

  /**
   * Notion Retrieve comments
   *
   * @remarks
   * Retrieves a list of unresolved comments from a page or block. Requires the integration to have
   * read comment capabilities.
   *
   * @returns Comments successfully retrieved.
   *
   * @throws {@link Comments.ListCommentsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listComments(
    request: Comments.ListCommentsRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedList, Comments.ListCommentsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/comments"),
        auth: this.#auth.bearerAuth,
        pathParams: [],
        query: [
          { name: "block_id", value: request.blockId, schema: s.string() },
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
        errorFactory: Comments.ListCommentsError,
      },
      options,
    );
  }
}

export namespace Comments {
  export type CreateCommentRequest = {
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
    body: CommentsRequest;
  };

  export class CreateCommentError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCommentError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type ListCommentsRequest = {
    /** The ID of the block or page to retrieve comments for. */
    blockId: string;
    /** Pagination cursor to continue fetching results. */
    startCursor?: string;
    /** Maximum number of comments to return (max 100). */
    pageSize?: number;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
  };

  export const listCommentsRequestSchema: Schema<ListCommentsRequest> = s.lazySchema(() =>
    s.object<ListCommentsRequest>({
      blockId: s.string(),
      startCursor: s.optional(s.string()),
      pageSize: s.optional(s.int().check(s.lte(100))),
      notionVersion: s.defaulted(s.string(), "2022-06-28"),
    }),
  );

  export class ListCommentsError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCommentsError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
