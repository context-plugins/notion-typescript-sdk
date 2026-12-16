import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fileInternalSchema, fileSchema, type File } from "./file.js";
import { objectDatabaseSchema, type ObjectDatabase } from "./object-database.js";
import {
  parentNotionApiWithDatabaseIdSchema,
  type ParentNotionApiWithDatabaseId,
} from "./parent-notion-api-with-database-id.js";
import { partialUserSchema, type PartialUser } from "./partial-user.js";
import { propertySchemaSchema, type PropertySchema } from "./property-schema.js";
import {
  richTextNotionApiInternalSchema,
  richTextNotionApiSchema,
  type RichTextNotionApi,
} from "./rich-text-notion-api.js";
import { iconDatabaseInternalSchema, iconDatabaseSchema, type IconDatabase } from "./unions/icon-database.js";

/**
 * A Database object represents a database in Notion. Databases are collections of pages that share
 * a common schema of properties. The schema defines the columns and their types that all pages in
 * the database will have.
 */
export type Database = {
  /** Always "database" for database objects. */
  object: ObjectDatabase;
  /** Unique identifier for the database. */
  id: string;
  /** Date and time when the database was created (ISO 8601). */
  createdTime: Date;
  /** Date and time when the database was last edited (ISO 8601). */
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
  /** Title of the database as rich text. */
  title: RichTextNotionApi[];
  /** Description of the database as rich text. */
  description: RichTextNotionApi[];
  /** Database icon: an emoji, a built-in Notion icon, or a file. Null when no icon is set. */
  icon?: IconDatabase | null;
  /** Database cover image. */
  cover?: File | null;
  /**
   * Schema of database properties. Keys are property names, values are property schema objects
   * defining the type and configuration of each column.
   */
  properties: Record<string, PropertySchema>;
  /**
   * A Parent object represents the parent of a page, database, or block. The parent can be a
   * workspace, page, database, or block.
   */
  parent: ParentNotionApiWithDatabaseId;
  /** The URL of the database in Notion. */
  url: string;
  /** The public URL of the database, if published to the web. Otherwise null. */
  publicUrl?: string | null;
  /** Whether the database has been archived. */
  archived: boolean;
  /** Whether the database is in the trash. */
  inTrash?: boolean;
  /** Whether the database is inline (appears within its parent page rather than as a full page). */
  isInline?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const databaseProperties: s.Shape<Database> = {
  object: objectDatabaseSchema,
  id: s.string(),
  createdTime: s.dateTime(),
  lastEditedTime: s.dateTime(),
  createdBy: partialUserSchema,
  lastEditedBy: partialUserSchema,
  title: s.array(s.lazy(() => richTextNotionApiInternalSchema)),
  description: s.array(s.lazy(() => richTextNotionApiInternalSchema)),
  icon: s.optionalNullable(s.lazy(() => iconDatabaseInternalSchema)),
  cover: s.optionalNullable(s.lazy(() => fileInternalSchema)),
  properties: s.record(
    s.string(),
    s.lazy(() => propertySchemaSchema),
  ),
  parent: parentNotionApiWithDatabaseIdSchema,
  url: s.string(),
  publicUrl: s.optionalNullable(s.string()),
  archived: s.boolean(),
  inTrash: s.optional(s.boolean()),
  isInline: s.optional(s.boolean()),
  _keysMap: {
    createdTime: "created_time",
    lastEditedTime: "last_edited_time",
    createdBy: "created_by",
    lastEditedBy: "last_edited_by",
    publicUrl: "public_url",
    inTrash: "in_trash",
    isInline: "is_inline",
  },
};

export const databaseInternalSchema: Schema<Database> = s.object<Database>(databaseProperties, {
  additionalProperties: s.json(),
});

export const databaseSchema: Schema<Database> = s.lazySchema(() =>
  s.object<Database>(
    {
      ...databaseProperties,
      title: s.array(s.lazy(() => richTextNotionApiSchema)),
      description: s.array(s.lazy(() => richTextNotionApiSchema)),
      icon: s.optionalNullable(s.lazy(() => iconDatabaseSchema)),
      cover: s.optionalNullable(s.lazy(() => fileSchema)),
      url: s.string().check(s.url()),
      publicUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
