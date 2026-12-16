<!-- Generated file — do not edit; regenerated with the SDK. -->

# Pages — operations

Accessor: `client.pages` · Source: `src/resources/pages.ts` · 4 operations · Request and error types: namespace `Pages`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `notion-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPage

- **Signature**: `createPage(request: Pages.CreatePageRequest, options?: RequestOptions): ApiPromise<Page, Pages.CreatePageError>`
- **Wire**: `POST /pages`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Page`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Pages.CreatePageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pages.CreatePageRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |
| `body` | `body` | — | `PagesRequest` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PagesRequest` | `pagesRequestSchema` | `src/models/pages-request.ts` |
| `Page` | `pageSchema` | `src/models/page.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### retrievePage

- **Signature**: `retrievePage(request: Pages.RetrievePageRequest, options?: RequestOptions): ApiPromise<Page, Pages.RetrievePageError>`
- **Wire**: `GET /pages/{page_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Page`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Pages.RetrievePageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pages.RetrievePageRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `pageId` | `path` | `page_id` | `string` | yes | — |
| `filterProperties` | `query` | `filter_properties` | `string[]` | no | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Page` | `pageSchema` | `src/models/page.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### retrievePageProperty

- **Signature**: `retrievePageProperty(request: Pages.RetrievePagePropertyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Pages.RetrievePagePropertyError>`
- **Wire**: `GET /pages/{page_id}/properties/{property_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Pages.RetrievePagePropertyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pages.RetrievePagePropertyRequest` (5):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `pageId` | `path` | `page_id` | `string` | yes | — |
| `propertyId` | `path` | `property_id` | `string` | yes | — |
| `startCursor` | `query` | `start_cursor` | `string` | no | — |
| `pageSize` | `query` | `page_size` | `number` | no | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Error` | `errorSchema` | `src/models/error.ts` |

### updatePage

- **Signature**: `updatePage(request: Pages.UpdatePageRequest, options?: RequestOptions): ApiPromise<Page, Pages.UpdatePageError>`
- **Wire**: `PATCH /pages/{page_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Page`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Pages.UpdatePageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Pages.UpdatePageRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `pageId` | `path` | `page_id` | `string` | yes | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |
| `body` | `body` | — | `PagesRequestUpdatePage` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `PagesRequestUpdatePage` | `pagesRequestUpdatePageSchema` | `src/models/pages-request-update-page.ts` |
| `Page` | `pageSchema` | `src/models/page.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

