import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalFileDatabasesRequestInternalSchema,
  externalFileDatabasesRequestSchema,
  type ExternalFileDatabasesRequest,
} from "./external-file-databases-request.js";
import {
  parentNotionApiWithDatabaseIdSchema,
  type ParentNotionApiWithDatabaseId,
} from "./parent-notion-api-with-database-id.js";
import { propertySchemaSchema, type PropertySchema } from "./property-schema.js";
import {
  richTextNotionApiInternalSchema,
  richTextNotionApiSchema,
  type RichTextNotionApi,
} from "./rich-text-notion-api.js";
import {
  iconDatabasesRequestInternalSchema,
  iconDatabasesRequestSchema,
  type IconDatabasesRequest,
} from "./unions/icon-databases-request.js";

export type DatabasesRequest = {
  /**
   * A Parent object represents the parent of a page, database, or block. The parent can be a
   * workspace, page, database, or block.
   */
  parent: ParentNotionApiWithDatabaseId;
  /** Rich text array for the database title. */
  title?: RichTextNotionApi[];
  /** Rich text array for the database description. */
  description?: RichTextNotionApi[];
  /**
   * Schema of the database properties. Keys are property names, values are property schema objects
   * defining the type and configuration.
   */
  properties: Record<string, PropertySchema>;
  /** Whether the database appears inline within its parent page rather than as a full page. */
  isInline?: boolean;
  /** Database icon. */
  icon?: IconDatabasesRequest;
  /** Database cover image. */
  cover?: ExternalFileDatabasesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const databasesRequestProperties: s.Shape<DatabasesRequest> = {
  parent: parentNotionApiWithDatabaseIdSchema,
  title: s.optional(s.array(s.lazy(() => richTextNotionApiInternalSchema))),
  description: s.optional(s.array(s.lazy(() => richTextNotionApiInternalSchema))),
  properties: s.record(
    s.string(),
    s.lazy(() => propertySchemaSchema),
  ),
  isInline: s.optional(s.boolean()),
  icon: s.optional(s.lazy(() => iconDatabasesRequestInternalSchema)),
  cover: s.optional(s.lazy(() => externalFileDatabasesRequestInternalSchema)),
  _keysMap: {
    isInline: "is_inline",
  },
};

export const databasesRequestInternalSchema: Schema<DatabasesRequest> = s.object<DatabasesRequest>(
  databasesRequestProperties,
  { additionalProperties: s.json() },
);

export const databasesRequestSchema: Schema<DatabasesRequest> = s.lazySchema(() =>
  s.object<DatabasesRequest>(
    {
      ...databasesRequestProperties,
      title: s.optional(s.array(s.lazy(() => richTextNotionApiSchema))),
      description: s.optional(s.array(s.lazy(() => richTextNotionApiSchema))),
      icon: s.optional(s.lazy(() => iconDatabasesRequestSchema)),
      cover: s.optional(s.lazy(() => externalFileDatabasesRequestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
