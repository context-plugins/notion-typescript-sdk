<!-- Generated file — do not edit; regenerated with the SDK. -->

# NotionApiClient — ungrouped operations

Accessor: `client` (the client itself) · Source: `src/client.ts` · 5 operations · Request and error types: namespace `NotionApiClient`

Operations the spec leaves untagged are methods on the client rather than on a resource, so there is no accessor property to go through. The request type still lives in a namespace merged onto the exported class, so you write `NotionApiClient.AppendBlockChildrenRequest`.

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `notion-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### appendBlockChildren

- **Signature**: `appendBlockChildren(request: NotionApiClient.AppendBlockChildrenRequest, options?: RequestOptions): ApiPromise<PaginatedList, NotionApiClient.AppendBlockChildrenError>`
- **Wire**: `PATCH /blocks/{block_id}/children`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PaginatedList`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `NotionApiClient.AppendBlockChildrenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotionApiClient.AppendBlockChildrenRequest` (3):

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

- **Signature**: `deleteBlock(request: NotionApiClient.DeleteBlockRequest, options?: RequestOptions): ApiPromise<Block, NotionApiClient.DeleteBlockError>`
- **Wire**: `DELETE /blocks/{block_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Block`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `NotionApiClient.DeleteBlockError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotionApiClient.DeleteBlockRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `blockId` | `path` | `block_id` | `string` | yes | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Block` | `blockSchema` | `src/models/block.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### retrieveBlock

- **Signature**: `retrieveBlock(request: NotionApiClient.RetrieveBlockRequest, options?: RequestOptions): ApiPromise<Block, NotionApiClient.RetrieveBlockError>`
- **Wire**: `GET /blocks/{block_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Block`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `NotionApiClient.RetrieveBlockError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotionApiClient.RetrieveBlockRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `blockId` | `path` | `block_id` | `string` | yes | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Block` | `blockSchema` | `src/models/block.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### retrieveBlockChildren

- **Signature**: `retrieveBlockChildren(request: NotionApiClient.RetrieveBlockChildrenRequest, options?: RequestOptions): ApiPromise<PaginatedList, NotionApiClient.RetrieveBlockChildrenError>`
- **Wire**: `GET /blocks/{block_id}/children`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedList`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `NotionApiClient.RetrieveBlockChildrenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotionApiClient.RetrieveBlockChildrenRequest` (4):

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

- **Signature**: `updateBlock(request: NotionApiClient.UpdateBlockRequest, options?: RequestOptions): ApiPromise<Block, NotionApiClient.UpdateBlockError>`
- **Wire**: `PATCH /blocks/{block_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Block`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `NotionApiClient.UpdateBlockError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NotionApiClient.UpdateBlockRequest` (3):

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

