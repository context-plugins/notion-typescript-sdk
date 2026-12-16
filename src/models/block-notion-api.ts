import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectBlockSchema, type ObjectBlock } from "./object-block.js";
import {
  parentNotionApiWithDatabaseIdSchema,
  type ParentNotionApiWithDatabaseId,
} from "./parent-notion-api-with-database-id.js";
import { partialUserSchema, type PartialUser } from "./partial-user.js";
import { typeBlockSchema, type TypeBlock } from "./type-block.js";

/**
 * A Block object represents a piece of content within a Notion page. Blocks are the building blocks
 * of all page content and can be of many types including paragraphs, headings, lists, images, code,
 * tables, and more. Blocks can contain other blocks as children, forming a tree structure.
 */
export type BlockNotionApi = {
  /** Always "block" for block objects. */
  object: ObjectBlock;
  /** Unique identifier for the block. */
  id: string;
  /**
   * A Parent object represents the parent of a page, database, or block. The parent can be a
   * workspace, page, database, or block.
   */
  parent?: ParentNotionApiWithDatabaseId;
  /**
   * The type of block. Determines which type-specific content field is present. Common types
   * include paragraph, heading_1, heading_2, heading_3, bulleted_list_item, numbered_list_item,
   * to_do, toggle, code, image, divider, table, and many more.
   */
  type: TypeBlock;
  /** Date and time when the block was created (ISO 8601). */
  createdTime: Date;
  /** Date and time when the block was last edited (ISO 8601). */
  lastEditedTime: Date;
  /**
   * A partial User object containing only the object type and ID. Used in created_by and
   * last_edited_by fields.
   */
  createdBy?: PartialUser;
  /**
   * A partial User object containing only the object type and ID. Used in created_by and
   * last_edited_by fields.
   */
  lastEditedBy?: PartialUser;
  /** Whether the block has been archived. */
  archived?: boolean;
  /** Whether the block is in the trash. */
  inTrash?: boolean;
  /** Whether the block has child blocks nested within it. */
  hasChildren: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockNotionApiSchema: Schema<BlockNotionApi> = s.object<BlockNotionApi>(
  {
    object: objectBlockSchema,
    id: s.string(),
    parent: s.optional(s.lazy(() => parentNotionApiWithDatabaseIdSchema)),
    type: typeBlockSchema,
    createdTime: s.dateTime(),
    lastEditedTime: s.dateTime(),
    createdBy: s.optional(s.lazy(() => partialUserSchema)),
    lastEditedBy: s.optional(s.lazy(() => partialUserSchema)),
    archived: s.optional(s.boolean()),
    inTrash: s.optional(s.boolean()),
    hasChildren: s.boolean(),
    _keysMap: {
      createdTime: "created_time",
      lastEditedTime: "last_edited_time",
      createdBy: "created_by",
      lastEditedBy: "last_edited_by",
      inTrash: "in_trash",
      hasChildren: "has_children",
    },
  },
  { additionalProperties: s.json() },
);
