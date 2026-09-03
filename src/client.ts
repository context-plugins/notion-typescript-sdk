import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import { DEFAULT_CLIENT_OPTIONS, type ClientOptions } from "./client-options.js";
import type { ApiPromise } from "./core/api-promise.js";
import type { RequestOptions } from "./core/api-request.js";
import { RawClient } from "./core/raw-client.js";
import { ResponseError, type Declared, type ErrorDecoders } from "./core/response-error.js";
import * as s from "./core/validation/index.js";
import { blockSchema, type Block } from "./models/block.js";
import { blocksChildrenRequestSchema, type BlocksChildrenRequest } from "./models/blocks-children-request.js";
import { blocksRequestSchema, type BlocksRequest } from "./models/blocks-request.js";
import { errorSchema, type Error } from "./models/error.js";
import { paginatedListSchema, type PaginatedList } from "./models/paginated-list.js";
import { buildServers, type Servers } from "./servers.js";

export class NotionApiClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(clientOptions: Partial<ClientOptions> = {}) {
    const options = { ...DEFAULT_CLIENT_OPTIONS, ...clientOptions };

    this.#rawClient = new RawClient({
      timeout: options.timeout,
      defaultHeaders: [],
      defaultQuery: [],
      defaultPathParams: [],
      fetch: options.fetch,
    });

    this.#servers = buildServers(options.serverEnvironment, options.serverOptions);

    this.#auth = buildAuthSchemes(options);
  }

  appendBlockChildren(
    request: NotionApiClient.AppendBlockChildrenRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedList, NotionApiClient.AppendBlockChildrenError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        url: this.#servers.default("/blocks/{block_id}/children"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "block_id", value: request.blockId, schema: s.string() }],
        headers: [
          {
            name: "Notion-Version",
            value: request.notionVersion,
            schema: s.defaulted(s.string(), "2022-06-28"),
          },
        ],
        body: { kind: "json", value: request.body, schema: blocksChildrenRequestSchema },
      },
      {
        success: { kind: "json", schema: paginatedListSchema },
        errorFactory: NotionApiClient.AppendBlockChildrenError,
      },
      options,
    );
  }

  deleteBlock(
    request: NotionApiClient.DeleteBlockRequest,
    options?: RequestOptions,
  ): ApiPromise<Block, NotionApiClient.DeleteBlockError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        url: this.#servers.default("/blocks/{block_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "block_id", value: request.blockId, schema: s.string() }],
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
        errorFactory: NotionApiClient.DeleteBlockError,
      },
      options,
    );
  }

  retrieveBlock(
    request: NotionApiClient.RetrieveBlockRequest,
    options?: RequestOptions,
  ): ApiPromise<Block, NotionApiClient.RetrieveBlockError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/blocks/{block_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "block_id", value: request.blockId, schema: s.string() }],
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

  retrieveBlockChildren(
    request: NotionApiClient.RetrieveBlockChildrenRequest,
    options?: RequestOptions,
  ): ApiPromise<PaginatedList, NotionApiClient.RetrieveBlockChildrenError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        url: this.#servers.default("/blocks/{block_id}/children"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "block_id", value: request.blockId, schema: s.string() }],
        query: [
          { name: "start_cursor", value: request.startCursor, schema: s.optional(s.string()) },
          { name: "page_size", value: request.pageSize, schema: s.optional(s.number()) },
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

  updateBlock(
    request: NotionApiClient.UpdateBlockRequest,
    options?: RequestOptions,
  ): ApiPromise<Block, NotionApiClient.UpdateBlockError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        url: this.#servers.default("/blocks/{block_id}"),
        auth: this.#auth.bearerAuth,
        pathParams: [{ name: "block_id", value: request.blockId, schema: s.string() }],
        headers: [
          {
            name: "Notion-Version",
            value: request.notionVersion,
            schema: s.defaulted(s.string(), "2022-06-28"),
          },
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
    blockId: string;
    notionVersion?: string;
    body: BlocksChildrenRequest;
  };

  export class AppendBlockChildrenError extends ResponseError<
    | Declared<"error", Error>
    | Declared<"error2", Error>
    | Declared<"error3", Error>
    | Declared<"error4", Error>
  > {
    static readonly errors: ErrorDecoders<AppendBlockChildrenError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type DeleteBlockRequest = {
    blockId: string;
    notionVersion?: string;
  };

  export class DeleteBlockError extends ResponseError<
    Declared<"error", Error> | Declared<"error2", Error> | Declared<"error3", Error>
  > {
    static readonly errors: ErrorDecoders<DeleteBlockError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type RetrieveBlockRequest = {
    blockId: string;
    notionVersion?: string;
  };

  export class RetrieveBlockError extends ResponseError<
    Declared<"error", Error> | Declared<"error2", Error> | Declared<"error3", Error>
  > {
    static readonly errors: ErrorDecoders<RetrieveBlockError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type RetrieveBlockChildrenRequest = {
    blockId: string;
    startCursor?: string;
    pageSize?: number;
    notionVersion?: string;
  };

  export class RetrieveBlockChildrenError extends ResponseError<
    Declared<"error", Error> | Declared<"error2", Error> | Declared<"error3", Error>
  > {
    static readonly errors: ErrorDecoders<RetrieveBlockChildrenError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorSchema } },
    ];
  }

  export type UpdateBlockRequest = {
    blockId: string;
    notionVersion?: string;
    body: BlocksRequest;
  };

  export class UpdateBlockError extends ResponseError<
    | Declared<"error", Error>
    | Declared<"error2", Error>
    | Declared<"error3", Error>
    | Declared<"error4", Error>
  > {
    static readonly errors: ErrorDecoders<UpdateBlockError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorSchema } },
      { on: 401, kind: "error2", decode: { kind: "json", schema: errorSchema } },
      { on: 404, kind: "error3", decode: { kind: "json", schema: errorSchema } },
      { on: 429, kind: "error4", decode: { kind: "json", schema: errorSchema } },
    ];
  }
}
