# Reference

> Source: [NotionApiClient](src/client.ts)

## Blocks

> Source: [Blocks](src/resources/blocks.ts)

<details>
<summary><code>appendBlockChildren(request: Blocks.AppendBlockChildrenRequest, options?: RequestOptions): ApiPromise&lt;PaginatedList, Blocks.AppendBlockChildrenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and appends new children blocks to the parent block specified by block_id. Returns the updated parent block. Blocks can be appended to pages, or to other blocks that support children. The maximum number of blocks that can be appended in a single request is 100.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.blocks.appendBlockChildren({
    blockId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
    body: {
      children: [
        {
          object: ObjectBlock.Block,
          id: "00000000-0000-0000-0000-000000000000",
          type: TypeBlock.Paragraph,
          createdTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
          lastEditedTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
          hasChildren: true,
        },
      ],
    },
  });
  // TODO: Handle 'response' of type PaginatedList
} catch (err) {
  // TODO: Handle 'err' of type Blocks.AppendBlockChildrenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blocks
  .appendBlockChildren({
    blockId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
    body: {
      children: [
        {
          object: ObjectBlock.Block,
          id: "00000000-0000-0000-0000-000000000000",
          type: TypeBlock.Paragraph,
          createdTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
          lastEditedTime: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
          hasChildren: true,
        },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>blockId</code> | <code>string</code> | The ID of the block to append children to. This can be a page ID to add content to a page. |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |
| <code>body</code> | <code>[BlocksChildrenRequest](src/models/blocks-children-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blocks.appendBlockChildren(request)`

- **OnSuccess**: <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: throws <code>[Blocks.AppendBlockChildrenError](src/resources/blocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blocks.appendBlockChildren(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedList, Blocks.AppendBlockChildrenError&gt;</code>, with `result.value` of type <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBlock(request: Blocks.DeleteBlockRequest, options?: RequestOptions): ApiPromise&lt;Block, Blocks.DeleteBlockError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets a Block object, including page blocks, to archived: true using the ID specified in the path. This is equivalent to trashing the block in the Notion UI. To restore an archived block, use the update block endpoint to set archived to false.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.blocks.deleteBlock({
    blockId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
  });
  // TODO: Handle 'response' of type Block
} catch (err) {
  // TODO: Handle 'err' of type Blocks.DeleteBlockError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blocks
  .deleteBlock({ blockId: "00000000-0000-0000-0000-000000000000", notionVersion: "2022-06-28" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Block
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>blockId</code> | <code>string</code> | The ID of the block to delete (archive). |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blocks.deleteBlock(request)`

- **OnSuccess**: <code>[Block](src/models/block.ts)</code>
- **OnError**: throws <code>[Blocks.DeleteBlockError](src/resources/blocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blocks.deleteBlock(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Block, Blocks.DeleteBlockError&gt;</code>, with `result.value` of type <code>[Block](src/models/block.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveBlock(request: Blocks.RetrieveBlockRequest, options?: RequestOptions): ApiPromise&lt;Block, Blocks.RetrieveBlockError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a Block object using the ID specified in the path. If the block is a page, the page properties will be returned. The block's children are not included; use the retrieve block children endpoint to get them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.blocks.retrieveBlock({
    blockId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
  });
  // TODO: Handle 'response' of type Block
} catch (err) {
  // TODO: Handle 'err' of type Blocks.RetrieveBlockError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blocks
  .retrieveBlock({ blockId: "00000000-0000-0000-0000-000000000000", notionVersion: "2022-06-28" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Block
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>blockId</code> | <code>string</code> | The ID of the block to retrieve. |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blocks.retrieveBlock(request)`

- **OnSuccess**: <code>[Block](src/models/block.ts)</code>
- **OnError**: throws <code>[Blocks.RetrieveBlockError](src/resources/blocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blocks.retrieveBlock(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Block, Blocks.RetrieveBlockError&gt;</code>, with `result.value` of type <code>[Block](src/models/block.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveBlockChildren(request: Blocks.RetrieveBlockChildrenRequest, options?: RequestOptions): ApiPromise&lt;PaginatedList, Blocks.RetrieveBlockChildrenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated array of child block objects contained in the block using the ID specified. This is used to read page content by passing a page ID as the block_id. Responses include a maximum of 100 blocks per request and are returned in the order they appear in the parent block.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.blocks.retrieveBlockChildren({
    blockId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
  });
  // TODO: Handle 'response' of type PaginatedList
} catch (err) {
  // TODO: Handle 'err' of type Blocks.RetrieveBlockChildrenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blocks
  .retrieveBlockChildren({ blockId: "00000000-0000-0000-0000-000000000000", notionVersion: "2022-06-28" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>blockId</code> | <code>string</code> | The ID of the block whose children to retrieve. This can be a page ID to retrieve page content. |
| <code>startCursor?</code> | <code>string</code> | Pagination cursor to continue fetching results. |
| <code>pageSize?</code> | <code>number</code> | Maximum number of blocks to return (max 100). |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blocks.retrieveBlockChildren(request)`

- **OnSuccess**: <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: throws <code>[Blocks.RetrieveBlockChildrenError](src/resources/blocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blocks.retrieveBlockChildren(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedList, Blocks.RetrieveBlockChildrenError&gt;</code>, with `result.value` of type <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBlock(request: Blocks.UpdateBlockRequest, options?: RequestOptions): ApiPromise&lt;Block, Blocks.UpdateBlockError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the content of a block. The fields that can be updated depend on the block type. Blocks can also be archived by setting the archived field to true.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.blocks.updateBlock({
    blockId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
    body: {},
  });
  // TODO: Handle 'response' of type Block
} catch (err) {
  // TODO: Handle 'err' of type Blocks.UpdateBlockError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.blocks
  .updateBlock({ blockId: "00000000-0000-0000-0000-000000000000", notionVersion: "2022-06-28", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Block
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>blockId</code> | <code>string</code> | The ID of the block to update. |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |
| <code>body</code> | <code>[BlocksRequest](src/models/blocks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.blocks.updateBlock(request)`

- **OnSuccess**: <code>[Block](src/models/block.ts)</code>
- **OnError**: throws <code>[Blocks.UpdateBlockError](src/resources/blocks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.blocks.updateBlock(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Block, Blocks.UpdateBlockError&gt;</code>, with `result.value` of type <code>[Block](src/models/block.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Comments

> Source: [Comments](src/resources/comments.ts)

<details>
<summary><code>createComment(request: Comments.CreateCommentRequest, options?: RequestOptions): ApiPromise&lt;Comment, Comments.CreateCommentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a comment on a page or in an existing discussion thread. The integration must have comment capabilities to use this endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.comments.createComment({
    notionVersion: "2022-06-28",
    body: { richText: [{ type: TypeNotionApi.Text, plainText: "some example string" }] },
  });
  // TODO: Handle 'response' of type Comment
} catch (err) {
  // TODO: Handle 'err' of type Comments.CreateCommentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.comments
  .createComment({
    notionVersion: "2022-06-28",
    body: { richText: [{ type: TypeNotionApi.Text, plainText: "some example string" }] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Comment
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |
| <code>body</code> | <code>[CommentsRequest](src/models/comments-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.comments.createComment(request)`

- **OnSuccess**: <code>[Comment](src/models/comment.ts)</code>
- **OnError**: throws <code>[Comments.CreateCommentError](src/resources/comments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.comments.createComment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Comment, Comments.CreateCommentError&gt;</code>, with `result.value` of type <code>[Comment](src/models/comment.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComments(request: Comments.ListCommentsRequest, options?: RequestOptions): ApiPromise&lt;PaginatedList, Comments.ListCommentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of unresolved comments from a page or block. Requires the integration to have read comment capabilities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.comments.listComments({
    blockId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
  });
  // TODO: Handle 'response' of type PaginatedList
} catch (err) {
  // TODO: Handle 'err' of type Comments.ListCommentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.comments
  .listComments({ blockId: "00000000-0000-0000-0000-000000000000", notionVersion: "2022-06-28" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>blockId</code> | <code>string</code> | The ID of the block or page to retrieve comments for. |
| <code>startCursor?</code> | <code>string</code> | Pagination cursor to continue fetching results. |
| <code>pageSize?</code> | <code>number</code> | Maximum number of comments to return (max 100). |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.comments.listComments(request)`

- **OnSuccess**: <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: throws <code>[Comments.ListCommentsError](src/resources/comments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.comments.listComments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedList, Comments.ListCommentsError&gt;</code>, with `result.value` of type <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Databases

> Source: [Databases](src/resources/databases.ts)

<details>
<summary><code>createDatabase(request: Databases.CreateDatabaseRequest, options?: RequestOptions): ApiPromise&lt;Database, Databases.CreateDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a database as a subpage of the specified parent page, with the specified properties schema. A database can be created with a title, properties defining the schema, and an optional description. The parent must be a page that the integration has access to.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.databases.createDatabase({
    notionVersion: "2022-06-28",
    body: { parent: { type: TypeParentNotionApi.DatabaseId }, properties: { key: {} } },
  });
  // TODO: Handle 'response' of type Database
} catch (err) {
  // TODO: Handle 'err' of type Databases.CreateDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.databases
  .createDatabase({
    notionVersion: "2022-06-28",
    body: { parent: { type: TypeParentNotionApi.DatabaseId }, properties: { key: {} } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Database
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |
| <code>body</code> | <code>[DatabasesRequest](src/models/databases-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.databases.createDatabase(request)`

- **OnSuccess**: <code>[Database](src/models/database.ts)</code>
- **OnError**: throws <code>[Databases.CreateDatabaseError](src/resources/databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.databases.createDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Database, Databases.CreateDatabaseError&gt;</code>, with `result.value` of type <code>[Database](src/models/database.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>queryDatabase(request: Databases.QueryDatabaseRequest, options?: RequestOptions): ApiPromise&lt;PaginatedList, Databases.QueryDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of Pages and/or Databases contained in the database, filtered and ordered according to the filter and sort conditions specified in the request body. Responses are paginated and limited to 100 results per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.databases.queryDatabase({
    databaseId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
  });
  // TODO: Handle 'response' of type PaginatedList
} catch (err) {
  // TODO: Handle 'err' of type Databases.QueryDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.databases
  .queryDatabase({ databaseId: "00000000-0000-0000-0000-000000000000", notionVersion: "2022-06-28" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>databaseId</code> | <code>string</code> | The ID of the database to query. |
| <code>filterProperties?</code> | <code>string[]</code> | A list of property IDs to include in the response. Only the specified properties will be returned for each page. |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |
| <code>body?</code> | <code>[DatabasesQueryRequest](src/models/databases-query-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.databases.queryDatabase(request)`

- **OnSuccess**: <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: throws <code>[Databases.QueryDatabaseError](src/resources/databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.databases.queryDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedList, Databases.QueryDatabaseError&gt;</code>, with `result.value` of type <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveDatabase(request: Databases.RetrieveDatabaseRequest, options?: RequestOptions): ApiPromise&lt;Database, Databases.RetrieveDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a Database object using the ID specified in the path. Returns the database properties schema and metadata.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.databases.retrieveDatabase({
    databaseId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
  });
  // TODO: Handle 'response' of type Database
} catch (err) {
  // TODO: Handle 'err' of type Databases.RetrieveDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.databases
  .retrieveDatabase({ databaseId: "00000000-0000-0000-0000-000000000000", notionVersion: "2022-06-28" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Database
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>databaseId</code> | <code>string</code> | The ID of the database to retrieve. |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.databases.retrieveDatabase(request)`

- **OnSuccess**: <code>[Database](src/models/database.ts)</code>
- **OnError**: throws <code>[Databases.RetrieveDatabaseError](src/resources/databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.databases.retrieveDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Database, Databases.RetrieveDatabaseError&gt;</code>, with `result.value` of type <code>[Database](src/models/database.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDatabase(request: Databases.UpdateDatabaseRequest, options?: RequestOptions): ApiPromise&lt;Database, Databases.UpdateDatabaseError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing database's title, description, or properties schema. Only the fields specified in the request body will be updated. To remove a property from the schema, set its value to null.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.databases.updateDatabase({
    databaseId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
    body: {},
  });
  // TODO: Handle 'response' of type Database
} catch (err) {
  // TODO: Handle 'err' of type Databases.UpdateDatabaseError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.databases
  .updateDatabase({
    databaseId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
    body: {},
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Database
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>databaseId</code> | <code>string</code> | The ID of the database to update. |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |
| <code>body</code> | <code>[DatabasesRequestUpdateDatabase](src/models/databases-request-update-database.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.databases.updateDatabase(request)`

- **OnSuccess**: <code>[Database](src/models/database.ts)</code>
- **OnError**: throws <code>[Databases.UpdateDatabaseError](src/resources/databases.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.databases.updateDatabase(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Database, Databases.UpdateDatabaseError&gt;</code>, with `result.value` of type <code>[Database](src/models/database.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Pages

> Source: [Pages](src/resources/pages.ts)

<details>
<summary><code>createPage(request: Pages.CreatePageRequest, options?: RequestOptions): ApiPromise&lt;Page, Pages.CreatePageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new page that is a child of an existing page or database. If the parent is a database, the property values of the new page must conform to the parent database's schema. The request body must include a parent and properties. Page content can optionally be provided as an array of block objects in the children field.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pages.createPage({
    notionVersion: "2022-06-28",
    body: { parent: { type: TypeParentNotionApi.DatabaseId }, properties: { key: {} } },
  });
  // TODO: Handle 'response' of type Page
} catch (err) {
  // TODO: Handle 'err' of type Pages.CreatePageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pages
  .createPage({
    notionVersion: "2022-06-28",
    body: { parent: { type: TypeParentNotionApi.DatabaseId }, properties: { key: {} } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Page
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |
| <code>body</code> | <code>[PagesRequest](src/models/pages-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pages.createPage(request)`

- **OnSuccess**: <code>[Page](src/models/page.ts)</code>
- **OnError**: throws <code>[Pages.CreatePageError](src/resources/pages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pages.createPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Page, Pages.CreatePageError&gt;</code>, with `result.value` of type <code>[Page](src/models/page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrievePage(request: Pages.RetrievePageRequest, options?: RequestOptions): ApiPromise&lt;Page, Pages.RetrievePageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a Page object using the ID specified in the path. Returns page properties but not page content (blocks). To retrieve page content, use the retrieve block children endpoint on the page ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pages.retrievePage({
    pageId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
  });
  // TODO: Handle 'response' of type Page
} catch (err) {
  // TODO: Handle 'err' of type Pages.RetrievePageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pages
  .retrievePage({ pageId: "00000000-0000-0000-0000-000000000000", notionVersion: "2022-06-28" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Page
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageId</code> | <code>string</code> | The ID of the page to retrieve. |
| <code>filterProperties?</code> | <code>string[]</code> | A list of page property value IDs to include in the response. If provided, only the specified properties will be returned. |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pages.retrievePage(request)`

- **OnSuccess**: <code>[Page](src/models/page.ts)</code>
- **OnError**: throws <code>[Pages.RetrievePageError](src/resources/pages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pages.retrievePage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Page, Pages.RetrievePageError&gt;</code>, with `result.value` of type <code>[Page](src/models/page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrievePageProperty(request: Pages.RetrievePagePropertyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Pages.RetrievePagePropertyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a property item from a page. For paginated properties like rich text, relation, rollup, and people, this endpoint returns a paginated list. For all other property types, it returns a single property item.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pages.retrievePageProperty({
    pageId: "00000000-0000-0000-0000-000000000000",
    propertyId: "some example string",
    notionVersion: "2022-06-28",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Pages.RetrievePagePropertyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pages
  .retrievePageProperty({
    pageId: "00000000-0000-0000-0000-000000000000",
    propertyId: "some example string",
    notionVersion: "2022-06-28",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageId</code> | <code>string</code> | The ID of the page. |
| <code>propertyId</code> | <code>string</code> | The ID of the property to retrieve. |
| <code>startCursor?</code> | <code>string</code> | Pagination cursor for paginated property types. If supplied, returns results starting after the cursor. |
| <code>pageSize?</code> | <code>number</code> | Maximum number of property items to return (max 100). |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pages.retrievePageProperty(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Pages.RetrievePagePropertyError](src/resources/pages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pages.retrievePageProperty(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Pages.RetrievePagePropertyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePage(request: Pages.UpdatePageRequest, options?: RequestOptions): ApiPromise&lt;Page, Pages.UpdatePageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the properties of a page. Only the properties specified in the request body will be updated. Properties that are not included will remain unchanged. Can also update the page icon, cover, and archived status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pages.updatePage({
    pageId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
    body: {},
  });
  // TODO: Handle 'response' of type Page
} catch (err) {
  // TODO: Handle 'err' of type Pages.UpdatePageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pages
  .updatePage({ pageId: "00000000-0000-0000-0000-000000000000", notionVersion: "2022-06-28", body: {} })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Page
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>pageId</code> | <code>string</code> | The ID of the page to update. |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |
| <code>body</code> | <code>[PagesRequestUpdatePage](src/models/pages-request-update-page.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pages.updatePage(request)`

- **OnSuccess**: <code>[Page](src/models/page.ts)</code>
- **OnError**: throws <code>[Pages.UpdatePageError](src/resources/pages.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pages.updatePage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Page, Pages.UpdatePageError&gt;</code>, with `result.value` of type <code>[Page](src/models/page.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Search

> Source: [Search](src/resources/search.ts)

<details>
<summary><code>search(request?: Search.SearchRequestParams, options?: RequestOptions): ApiPromise&lt;PaginatedList, Search.SearchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches all parent or child pages and databases that have been shared with an integration. Returns results based on the query, filter, and sort parameters. Results are sorted by relevance by default but can be sorted by last_edited_time. The search indexing may not be immediate, so recently created or updated objects may not appear right away.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.search.search({ notionVersion: "2022-06-28" });
  // TODO: Handle 'response' of type PaginatedList
} catch (err) {
  // TODO: Handle 'err' of type Search.SearchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.search.search({ notionVersion: "2022-06-28" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |
| <code>body?</code> | <code>[SearchRequest](src/models/search-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.search.search(request)`

- **OnSuccess**: <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: throws <code>[Search.SearchError](src/resources/search.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.search.search(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedList, Search.SearchError&gt;</code>, with `result.value` of type <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Users

> Source: [Users](src/resources/users.ts)

<details>
<summary><code>listUsers(request?: Users.ListUsersRequest, options?: RequestOptions): ApiPromise&lt;PaginatedList, Users.ListUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of Users for the workspace. Guest users are not included. The response may include person users and bot users. Results are paginated with a maximum of 100 users per request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.listUsers({ notionVersion: "2022-06-28" });
  // TODO: Handle 'response' of type PaginatedList
} catch (err) {
  // TODO: Handle 'err' of type Users.ListUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.listUsers({ notionVersion: "2022-06-28" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PaginatedList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startCursor?</code> | <code>string</code> | Pagination cursor to continue fetching results. |
| <code>pageSize?</code> | <code>number</code> | Maximum number of users to return (max 100). |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.listUsers(request)`

- **OnSuccess**: <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: throws <code>[Users.ListUsersError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.listUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PaginatedList, Users.ListUsersError&gt;</code>, with `result.value` of type <code>[PaginatedList](src/models/paginated-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveBotUser(request?: Users.RetrieveBotUserRequest, options?: RequestOptions): ApiPromise&lt;User, Users.RetrieveBotUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the bot User associated with the current API token. Returns information about the integration including its name, owner, and the workspace it belongs to.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.retrieveBotUser({ notionVersion: "2022-06-28" });
  // TODO: Handle 'response' of type User
} catch (err) {
  // TODO: Handle 'err' of type Users.RetrieveBotUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users.retrieveBotUser({ notionVersion: "2022-06-28" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type User
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.retrieveBotUser(request)`

- **OnSuccess**: <code>[User](src/models/user.ts)</code>
- **OnError**: throws <code>[Users.RetrieveBotUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.retrieveBotUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;User, Users.RetrieveBotUserError&gt;</code>, with `result.value` of type <code>[User](src/models/user.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveUser(request: Users.RetrieveUserRequest, options?: RequestOptions): ApiPromise&lt;User, Users.RetrieveUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a User object using the ID specified in the path. Returns user details including name, avatar, and type (person or bot).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.retrieveUser({
    userId: "00000000-0000-0000-0000-000000000000",
    notionVersion: "2022-06-28",
  });
  // TODO: Handle 'response' of type User
} catch (err) {
  // TODO: Handle 'err' of type Users.RetrieveUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .retrieveUser({ userId: "00000000-0000-0000-0000-000000000000", notionVersion: "2022-06-28" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type User
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>userId</code> | <code>string</code> | The ID of the user to retrieve. |
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests.<br>**Default**: "2022-06-28" |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.retrieveUser(request)`

- **OnSuccess**: <code>[User](src/models/user.ts)</code>
- **OnError**: throws <code>[Users.RetrieveUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.retrieveUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;User, Users.RetrieveUserError&gt;</code>, with `result.value` of type <code>[User](src/models/user.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[NotionApiError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

