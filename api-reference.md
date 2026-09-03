# Reference

> Source: [NotionApiClient](src/client.ts)

<details>
<summary><code>appendBlockChildren(request: NotionApiClient.AppendBlockChildrenRequest, options?: RequestOptions): ApiPromise&lt;PaginatedList, NotionApiClient.AppendBlockChildrenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates and appends new children blocks to the parent block specified by block_id. Returns the updated parent block. Blocks can be appended to pages, or to other blocks that support children. The maximum number of blocks that can be appended in a single request is 100.

</dd>
</dl>

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.appendBlockChildren({ blockId, body });
  // TODO: Handle 'response' of type PaginatedList
} catch (err) {
  if (err instanceof NotionApiClient.AppendBlockChildrenError && err.payload.kind === "error") {
    // TODO: Handle 'err.payload.body' of type Error
  }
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
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests. |
| <code>body</code> | <code>[BlocksChildrenRequest](src/models/blocks-children-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[PaginatedList](src/models/paginated-list.ts)</code>

**OnError**: <code>[NotionApiClient.AppendBlockChildrenError](src/client.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteBlock(request: NotionApiClient.DeleteBlockRequest, options?: RequestOptions): ApiPromise&lt;Block, NotionApiClient.DeleteBlockError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets a Block object, including page blocks, to archived: true using the ID specified in the path. This is equivalent to trashing the block in the Notion UI. To restore an archived block, use the update block endpoint to set archived to false.

</dd>
</dl>

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleteBlock({ blockId });
  // TODO: Handle 'response' of type Block
} catch (err) {
  if (err instanceof NotionApiClient.DeleteBlockError && err.payload.kind === "error") {
    // TODO: Handle 'err.payload.body' of type Error
  }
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
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests. |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Block](src/models/block.ts)</code>

**OnError**: <code>[NotionApiClient.DeleteBlockError](src/client.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveBlock(request: NotionApiClient.RetrieveBlockRequest, options?: RequestOptions): ApiPromise&lt;Block, NotionApiClient.RetrieveBlockError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a Block object using the ID specified in the path. If the block is a page, the page properties will be returned. The block's children are not included; use the retrieve block children endpoint to get them.

</dd>
</dl>

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.retrieveBlock({ blockId });
  // TODO: Handle 'response' of type Block
} catch (err) {
  if (err instanceof NotionApiClient.RetrieveBlockError && err.payload.kind === "error") {
    // TODO: Handle 'err.payload.body' of type Error
  }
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
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests. |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Block](src/models/block.ts)</code>

**OnError**: <code>[NotionApiClient.RetrieveBlockError](src/client.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>retrieveBlockChildren(request: NotionApiClient.RetrieveBlockChildrenRequest, options?: RequestOptions): ApiPromise&lt;PaginatedList, NotionApiClient.RetrieveBlockChildrenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated array of child block objects contained in the block using the ID specified. This is used to read page content by passing a page ID as the block_id. Responses include a maximum of 100 blocks per request and are returned in the order they appear in the parent block.

</dd>
</dl>

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.retrieveBlockChildren({ blockId });
  // TODO: Handle 'response' of type PaginatedList
} catch (err) {
  if (err instanceof NotionApiClient.RetrieveBlockChildrenError && err.payload.kind === "error") {
    // TODO: Handle 'err.payload.body' of type Error
  }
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
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests. |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[PaginatedList](src/models/paginated-list.ts)</code>

**OnError**: <code>[NotionApiClient.RetrieveBlockChildrenError](src/client.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateBlock(request: NotionApiClient.UpdateBlockRequest, options?: RequestOptions): ApiPromise&lt;Block, NotionApiClient.UpdateBlockError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the content of a block. The fields that can be updated depend on the block type. Blocks can also be archived by setting the archived field to true.

</dd>
</dl>

### Usage

<dl>
<dd>

```ts
try {
  const response = await client.updateBlock({ blockId, body });
  // TODO: Handle 'response' of type Block
} catch (err) {
  if (err instanceof NotionApiClient.UpdateBlockError && err.payload.kind === "error") {
    // TODO: Handle 'err.payload.body' of type Error
  }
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
| <code>notionVersion?</code> | <code>string</code> | The version of the Notion API to use. The current version is 2022-06-28. This header is required for all API requests. |
| <code>body</code> | <code>[BlocksRequest](src/models/blocks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**OnSuccess**: <code>[Block](src/models/block.ts)</code>

**OnError**: <code>[NotionApiClient.UpdateBlockError](src/client.ts)</code>

</dd>
</dl>

</dd>
</dl>

</details>

