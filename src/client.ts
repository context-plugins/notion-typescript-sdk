import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { ApiError, type Declared, type Undeclared } from "./core/api-error.js";
import type { ApiPromise } from "./core/api-promise.js";
import type { RequestOptions } from "./core/api-request.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import type { ErrorDecoders } from "./core/response-decoder.js";
import * as host from "./core/runtime-environment.js";
import { uuid } from "./core/uuid.js";
import * as s from "./core/validation/index.js";
import type { Schema } from "./core/validation/schema.js";
import { blockSchema, type Block } from "./models/block.js";
import {
  blocksChildrenRequestInternalSchema,
  type BlocksChildrenRequest,
} from "./models/blocks-children-request.js";
import { blocksRequestSchema, type BlocksRequest } from "./models/blocks-request.js";
import { errorSchema, type Error } from "./models/error.js";
import { paginatedListSchema, type PaginatedList } from "./models/paginated-list.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * The Notion API allows developers to integrate with Notion workspaces programmatically. Build
 * integrations that connect Notion with other tools, automate workflows, and manage workspace
 * content including pages, databases, blocks, users, comments, and search. Notion is an all-in-one
 * workspace that combines notes, tasks, wikis, and databases into a flexible, collaborative
 * platform.
 */
export class NotionApiClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "NOTION_API_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "NotionApiClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Notion Append block children
   *
   * @remarks
   * Creates and appends new children blocks to the parent block specified by block_id. Returns the
   * updated parent block. Blocks can be appended to pages, or to other blocks that support
   * children. The maximum number of blocks that can be appended in a single request is 100.
   *
   * @returns Block children successfully appended.
   *
   * @throws {@link NotionApiClient.AppendBlockChildrenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  appendBlockChildren(
    request: NotionApiClient.AppendBlockChildrenRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedList, NotionApiClient.AppendBlockChildrenError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/blocks/{block_id}/children"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "block_id", value: request.blockId, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "Notion-Version",
            value: request.notionVersion,
            schema: s.defaulted(s.string(), "2022-06-28"),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: blocksChildrenRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: paginatedListSchema },
        errorFactory: NotionApiClient.AppendBlockChildrenError,
      },
      options,
    );
  }

  /**
   * Notion Delete a block
   *
   * @remarks
   * Sets a Block object, including page blocks, to archived: true using the ID specified in the
   * path. This is equivalent to trashing the block in the Notion UI. To restore an archived block,
   * use the update block endpoint to set archived to false.
   *
   * @returns Block successfully deleted (archived).
   *
   * @throws {@link NotionApiClient.DeleteBlockError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBlock(
    request: NotionApiClient.DeleteBlockRequest,
    options?: RequestOptions,
  ): ApiPromise<Block, NotionApiClient.DeleteBlockError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/blocks/{block_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "block_id", value: request.blockId, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "Notion-Version",
            value: request.notionVersion,
            schema: s.defaulted(s.string(), "2022-06-28"),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: blockSchema },
        errorFactory: NotionApiClient.DeleteBlockError,
      },
      options,
    );
  }

  /**
   * Notion Retrieve a block
   *
   * @remarks
   * Retrieves a Block object using the ID specified in the path. If the block is a page, the page
   * properties will be returned. The block's children are not included; use the retrieve block
   * children endpoint to get them.
   *
   * @returns Block successfully retrieved.
   *
   * @throws {@link NotionApiClient.RetrieveBlockError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveBlock(
    request: NotionApiClient.RetrieveBlockRequest,
    options?: RequestOptions,
  ): ApiPromise<Block, NotionApiClient.RetrieveBlockError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/blocks/{block_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "block_id", value: request.blockId, schema: s.string() }],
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
        success: { kind: "json", schema: blockSchema },
        errorFactory: NotionApiClient.RetrieveBlockError,
      },
      options,
    );
  }

  /**
   * Notion Retrieve block children
   *
   * @remarks
   * Returns a paginated array of child block objects contained in the block using the ID specified.
   * This is used to read page content by passing a page ID as the block_id. Responses include a
   * maximum of 100 blocks per request and are returned in the order they appear in the parent
   * block.
   *
   * @returns Block children successfully retrieved.
   *
   * @throws {@link NotionApiClient.RetrieveBlockChildrenError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveBlockChildren(
    request: NotionApiClient.RetrieveBlockChildrenRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedList, NotionApiClient.RetrieveBlockChildrenError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/blocks/{block_id}/children"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "block_id", value: request.blockId, schema: s.string() }],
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
        errorFactory: NotionApiClient.RetrieveBlockChildrenError,
      },
      options,
    );
  }

  /**
   * Notion Update a block
   *
   * @remarks
   * Updates the content of a block. The fields that can be updated depend on the block type. Blocks
   * can also be archived by setting the archived field to true.
   *
   * @returns Block successfully updated.
   *
   * @throws {@link NotionApiClient.UpdateBlockError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBlock(
    request: NotionApiClient.UpdateBlockRequest,
    options?: RequestOptions,
  ): ApiPromise<Block, NotionApiClient.UpdateBlockError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/blocks/{block_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "block_id", value: request.blockId, schema: s.string() }],
        query: [],
        headers: [
          {
            name: "Notion-Version",
            value: request.notionVersion,
            schema: s.defaulted(s.string(), "2022-06-28"),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: blocksRequestSchema },
      },
      {
        success: { kind: "json", schema: blockSchema },
        errorFactory: NotionApiClient.UpdateBlockError,
      },
      options,
    );
  }
}

export namespace NotionApiClient {
  export type AppendBlockChildrenRequest = {
    /**
     * The ID of the block to append children to. This can be a page ID to add content to a page.
     */
    blockId: string;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
    body: BlocksChildrenRequest;
  };

  export class AppendBlockChildrenError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<AppendBlockChildrenError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type DeleteBlockRequest = {
    /** The ID of the block to delete (archive). */
    blockId: string;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
  };

  export class DeleteBlockError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteBlockError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type RetrieveBlockRequest = {
    /** The ID of the block to retrieve. */
    blockId: string;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
  };

  export class RetrieveBlockError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveBlockError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type RetrieveBlockChildrenRequest = {
    /**
     * The ID of the block whose children to retrieve. This can be a page ID to retrieve page
     * content.
     */
    blockId: string;
    /** Pagination cursor to continue fetching results. */
    startCursor?: string;
    /** Maximum number of blocks to return (max 100). */
    pageSize?: number;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
  };

  export const retrieveBlockChildrenRequestSchema: Schema<RetrieveBlockChildrenRequest> = s.lazySchema(() =>
    s.object<RetrieveBlockChildrenRequest>({
      blockId: s.string(),
      startCursor: s.optional(s.string()),
      pageSize: s.optional(s.int().check(s.lte(100))),
      notionVersion: s.defaulted(s.string(), "2022-06-28"),
    }),
  );

  export class RetrieveBlockChildrenError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<RetrieveBlockChildrenError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type UpdateBlockRequest = {
    /** The ID of the block to update. */
    blockId: string;
    /**
     * The version of the Notion API to use. The current version is 2022-06-28. This header is
     * required for all API requests.
     *
     * @default "2022-06-28"
     */
    notionVersion?: string;
    body: BlocksRequest;
  };

  export class UpdateBlockError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateBlockError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
