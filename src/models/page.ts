import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileInternalSchema, fileSchema, type File } from "./file.js";
import { objectPageSchema, type ObjectPage } from "./object-page.js";
import {
  parentNotionApiWithDatabaseIdSchema,
  type ParentNotionApiWithDatabaseId,
} from "./parent-notion-api-with-database-id.js";
import { partialUserSchema, type PartialUser } from "./partial-user.js";
import { iconPageInternalSchema, iconPageSchema, type IconPage } from "./unions/icon-page.js";

/**
 * A Page object represents a page in a Notion workspace. Pages can exist as standalone pages in a
 * workspace or as items within a database. Each page has properties, which are metadata fields
 * defined by its parent database schema or by the page itself.
 */
export type Page = {
  /** Always "page" for page objects. */
  object: ObjectPage;
  /** Unique identifier for the page. */
  id: string;
  /** Date and time when the page was created (ISO 8601). */
  createdTime: Date;
  /** Date and time when the page was last edited (ISO 8601). */
  lastEditedTime: Date;
  /**
   * A partial User object containing only the object type and ID. Used in created_by and
   * last_edited_by fields.
   */
  createdBy: PartialUser;
  /**
   * A partial User object containing only the object type and ID. Used in created_by and
   * last_edited_by fields.
   */
  lastEditedBy: PartialUser;
  /** Whether the page has been archived (trashed). */
  archived: boolean;
  /** Whether the page is in the trash. */
  inTrash?: boolean;
  /** Page icon: an emoji, a built-in Notion icon, or a file. Null when no icon is set. */
  icon?: IconPage | null;
  /** Page cover image. */
  cover?: File | null;
  /** Property values of the page. Keys are property names or IDs. */
  properties: Record<string, unknown>;
  /**
   * A Parent object represents the parent of a page, database, or block. The parent can be a
   * workspace, page, database, or block.
   */
  parent: ParentNotionApiWithDatabaseId;
  /** The URL of the page in Notion. */
  url: string;
  /** The public URL of the page, if the page has been published to the web. Otherwise null. */
  publicUrl?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pageProperties: s.Shape<Page> = {
  object: objectPageSchema,
  id: s.string(),
  createdTime: s.dateTime(),
  lastEditedTime: s.dateTime(),
  createdBy: partialUserSchema,
  lastEditedBy: partialUserSchema,
  archived: s.boolean(),
  inTrash: s.optional(s.boolean()),
  icon: s.optionalNullable(s.lazy(() => iconPageInternalSchema)),
  cover: s.optionalNullable(s.lazy(() => fileInternalSchema)),
  properties: s.record(s.string(), s.unknown()),
  parent: parentNotionApiWithDatabaseIdSchema,
  url: s.string(),
  publicUrl: s.optionalNullable(s.string()),
  _keysMap: {
    createdTime: "created_time",
    lastEditedTime: "last_edited_time",
    createdBy: "created_by",
    lastEditedBy: "last_edited_by",
    inTrash: "in_trash",
    publicUrl: "public_url",
  },
};

export const pageInternalSchema: Schema<Page> = s.object<Page>(pageProperties, {
  additionalProperties: s.json(),
});

export const pageSchema: Schema<Page> = s.lazySchema(() =>
  s.object<Page>(
    {
      ...pageProperties,
      icon: s.optionalNullable(s.lazy(() => iconPageSchema)),
      cover: s.optionalNullable(s.lazy(() => fileSchema)),
      url: s.string().check(s.url()),
      publicUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
