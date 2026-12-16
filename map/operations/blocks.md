<!-- Generated file — do not edit; regenerated with the SDK. -->

# Blocks — operations

Accessor: `client.blocks` · Source: `src/resources/blocks.ts` · 5 operations · Request and error types: namespace `Blocks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `notion-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### appendBlockChildren

- **Signature**: `appendBlockChildren(request: Blocks.AppendBlockChildrenRequest, options?: RequestOptions): ApiPromise<PaginatedList, Blocks.AppendBlockChildrenError>`
- **Wire**: `PATCH /blocks/{block_id}/children`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PaginatedList`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Blocks.AppendBlockChildrenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blocks.AppendBlockChildrenRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `blockId` | `path` | `block_id` | `string` | yes | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |
| `body` | `body` | — | `BlocksChildrenRequest` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `BlocksChildrenRequest` | `blocksChildrenRequestSchema` | `src/models/blocks-children-request.ts` |
| `PaginatedList` | `paginatedListSchema` | `src/models/paginated-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### deleteBlock

- **Signature**: `deleteBlock(request: Blocks.DeleteBlockRequest, options?: RequestOptions): ApiPromise<Block, Blocks.DeleteBlockError>`
- **Wire**: `DELETE /blocks/{block_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Block`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Blocks.DeleteBlockError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blocks.DeleteBlockRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `blockId` | `path` | `block_id` | `string` | yes | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Block` | `blockSchema` | `src/models/block.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### retrieveBlock

- **Signature**: `retrieveBlock(request: Blocks.RetrieveBlockRequest, options?: RequestOptions): ApiPromise<Block, Blocks.RetrieveBlockError>`
- **Wire**: `GET /blocks/{block_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Block`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Blocks.RetrieveBlockError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blocks.RetrieveBlockRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `blockId` | `path` | `block_id` | `string` | yes | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Block` | `blockSchema` | `src/models/block.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### retrieveBlockChildren

- **Signature**: `retrieveBlockChildren(request: Blocks.RetrieveBlockChildrenRequest, options?: RequestOptions): ApiPromise<PaginatedList, Blocks.RetrieveBlockChildrenError>`
- **Wire**: `GET /blocks/{block_id}/children`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedList`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Blocks.RetrieveBlockChildrenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blocks.RetrieveBlockChildrenRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `blockId` | `path` | `block_id` | `string` | yes | — |
| `startCursor` | `query` | `start_cursor` | `string` | no | — |
| `pageSize` | `query` | `page_size` | `number` | no | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedList` | `paginatedListSchema` | `src/models/paginated-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### updateBlock

- **Signature**: `updateBlock(request: Blocks.UpdateBlockRequest, options?: RequestOptions): ApiPromise<Block, Blocks.UpdateBlockError>`
- **Wire**: `PATCH /blocks/{block_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Block`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Blocks.UpdateBlockError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Blocks.UpdateBlockRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `blockId` | `path` | `block_id` | `string` | yes | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |
| `body` | `body` | — | `BlocksRequest` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `BlocksRequest` | `blocksRequestSchema` | `src/models/blocks-request.ts` |
| `Block` | `blockSchema` | `src/models/block.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

