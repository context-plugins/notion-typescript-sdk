import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeParentNotionApiSchema, type TypeParentNotionApi } from "./type-parent-notion-api.js";

/**
 * A Parent object represents the parent of a page, database, or block. The parent can be a
 * workspace, page, database, or block.
 */
export type ParentNotionApiWithDatabaseId = {
  /** The type of parent. */
  type: TypeParentNotionApi;
  /** The ID of the parent database. Present when type is "database_id". */
  databaseId?: string;
  /** The ID of the parent page. Present when type is "page_id". */
  pageId?: string;
  /** The ID of the parent block. Present when type is "block_id". */
  blockId?: string;
  /** Always true when the parent is the workspace. Present when type is "workspace". */
  workspace?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parentNotionApiWithDatabaseIdSchema: Schema<ParentNotionApiWithDatabaseId> =
  s.object<ParentNotionApiWithDatabaseId>(
    {
      type: typeParentNotionApiSchema,
      databaseId: s.optional(s.string()),
      pageId: s.optional(s.string()),
      blockId: s.optional(s.string()),
      workspace: s.optional(s.boolean()),
      _keysMap: {
        databaseId: "database_id",
        pageId: "page_id",
        blockId: "block_id",
      },
    },
    { additionalProperties: s.json() },
  );
