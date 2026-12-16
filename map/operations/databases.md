<!-- Generated file — do not edit; regenerated with the SDK. -->

# Databases — operations

Accessor: `client.databases` · Source: `src/resources/databases.ts` · 4 operations · Request and error types: namespace `Databases`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `notion-api`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDatabase

- **Signature**: `createDatabase(request: Databases.CreateDatabaseRequest, options?: RequestOptions): ApiPromise<Database, Databases.CreateDatabaseError>`
- **Wire**: `POST /databases`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Database`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Databases.CreateDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Databases.CreateDatabaseRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |
| `body` | `body` | — | `DatabasesRequest` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatabasesRequest` | `databasesRequestSchema` | `src/models/databases-request.ts` |
| `Database` | `databaseSchema` | `src/models/database.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### queryDatabase

- **Signature**: `queryDatabase(request: Databases.QueryDatabaseRequest, options?: RequestOptions): ApiPromise<PaginatedList, Databases.QueryDatabaseError>`
- **Wire**: `POST /databases/{database_id}/query`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `PaginatedList`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Databases.QueryDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Databases.QueryDatabaseRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `databaseId` | `path` | `database_id` | `string` | yes | — |
| `filterProperties` | `query` | `filter_properties` | `string[]` | no | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |
| `body` | `body` | — | `DatabasesQueryRequest` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatabasesQueryRequest` | `databasesQueryRequestSchema` | `src/models/databases-query-request.ts` |
| `PaginatedList` | `paginatedListSchema` | `src/models/paginated-list.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### retrieveDatabase

- **Signature**: `retrieveDatabase(request: Databases.RetrieveDatabaseRequest, options?: RequestOptions): ApiPromise<Database, Databases.RetrieveDatabaseError>`
- **Wire**: `GET /databases/{database_id}`
- **Auth**: `bearerAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Database`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Databases.RetrieveDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Databases.RetrieveDatabaseRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `databaseId` | `path` | `database_id` | `string` | yes | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |

| Type | Schema value | Source |
| --- | --- | --- |
| `Database` | `databaseSchema` | `src/models/database.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### updateDatabase

- **Signature**: `updateDatabase(request: Databases.UpdateDatabaseRequest, options?: RequestOptions): ApiPromise<Database, Databases.UpdateDatabaseError>`
- **Wire**: `PATCH /databases/{database_id}`
- **Auth**: `bearerAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Database`
- **Error**: `NotionApiError` with `kind: "api"`, an instance of `Databases.UpdateDatabaseError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [401] `Error` · `"error3"` [404] `Error` · `"error4"` [429] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Databases.UpdateDatabaseRequest` (3):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `databaseId` | `path` | `database_id` | `string` | yes | — |
| `notionVersion` | `header` | `Notion-Version` | `string` | no | `"2022-06-28"` |
| `body` | `body` | — | `DatabasesRequestUpdateDatabase` | yes | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `DatabasesRequestUpdateDatabase` | `databasesRequestUpdateDatabaseSchema` | `src/models/databases-request-update-database.ts` |
| `Database` | `databaseSchema` | `src/models/database.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

