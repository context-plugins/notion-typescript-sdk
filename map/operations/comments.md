<!-- Generated file — do not edit; regenerated with the SDK. -->

# Comments — operations

Accessor: `client.comments` · Source: `src/resources/comments.ts` · 2 operations · Request and error types: namespace `Comments`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `notion-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createComment

- **Signature**: `createComment(request: Comments.CreateCommentRequest, options?: RequestOptions): ApiPromise<Comment, Comments.CreateCommentError>`
- **Wire**: `POST /comments`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Comment`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Comments.CreateCommentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Comments.CreateCommentRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |
| `body` | `body` | — | `CommentsRequest` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `CommentsRequest` | `commentsRequestSchema` | `src/models/comments-request.ts` |
| `Comment` | `commentSchema` | `src/models/comment.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listComments

- **Signature**: `listComments(request: Comments.ListCommentsRequest, options?: RequestOptions): ApiPromise<PaginatedList, Comments.ListCommentsError>`
- **Wire**: `GET /comments`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `PaginatedList`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Comments.ListCommentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Comments.ListCommentsRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `blockId` | `query` | `block_id` | `string` | yes | — |
| `startCursor` | `query` | `start_cursor` | `string` | no | — |
| `pageSize` | `query` | `page_size` | `number` | no | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `PaginatedList` | `paginatedListSchema` | `src/models/paginated-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

