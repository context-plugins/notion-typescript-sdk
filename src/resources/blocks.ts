import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { blockSchema, type Block } from "../models/block.js";
import {
  blocksChildrenRequestInternalSchema,
  type BlocksChildrenRequest,
} from "../models/blocks-children-request.js";
import { blocksRequestSchema, type BlocksRequest } from "../models/blocks-request.js";
import { errorSchema, type Error } from "../models/error.js";
import { paginatedListSchema, type PaginatedList } from "../models/paginated-list.js";
import type { Servers } from "../servers.js";

/**
 * Blocks are the fundamental units of content in Notion. Every page is composed of blocks, which
 * can be paragraphs, headings, images, tables, lists, and many other types. Blocks can have
 * children, forming a tree structure. Use these endpoints to retrieve, update, delete blocks and
 * manage block children.
 */
export class Blocks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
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
   * @throws {@link Blocks.AppendBlockChildrenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  appendBlockChildren(
    request: Blocks.AppendBlockChildrenRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedList, Blocks.AppendBlockChildrenError> {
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
        errorFactory: Blocks.AppendBlockChildrenError,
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
   * @throws {@link Blocks.DeleteBlockError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteBlock(
    request: Blocks.DeleteBlockRequest,
    options?: RequestOptions,
  ): ApiPromise<Block, Blocks.DeleteBlockError> {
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
        errorFactory: Blocks.DeleteBlockError,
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
   * @throws {@link Blocks.RetrieveBlockError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveBlock(
    request: Blocks.RetrieveBlockRequest,
    options?: RequestOptions,
  ): ApiPromise<Block, Blocks.RetrieveBlockError> {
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
        errorFactory: Blocks.RetrieveBlockError,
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
   * @throws {@link Blocks.RetrieveBlockChildrenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  retrieveBlockChildren(
    request: Blocks.RetrieveBlockChildrenRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedList, Blocks.RetrieveBlockChildrenError> {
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
        errorFactory: Blocks.RetrieveBlockChildrenError,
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
   * @throws {@link Blocks.UpdateBlockError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link NotionApiError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateBlock(
    request: Blocks.UpdateBlockRequest,
    options?: RequestOptions,
  ): ApiPromise<Block, Blocks.UpdateBlockError> {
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
        errorFactory: Blocks.UpdateBlockError,
      },
      options,
    );
  }
}

export namespace Blocks {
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
