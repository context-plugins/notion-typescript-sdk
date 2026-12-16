import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockNotionApiSchema, type BlockNotionApi } from "./block-notion-api.js";
import {
  externalFilePagesRequestInternalSchema,
  externalFilePagesRequestSchema,
  type ExternalFilePagesRequest,
} from "./external-file-pages-request.js";
import {
  parentNotionApiWithDatabaseIdSchema,
  type ParentNotionApiWithDatabaseId,
} from "./parent-notion-api-with-database-id.js";
import {
  iconPagesRequestInternalSchema,
  iconPagesRequestSchema,
  type IconPagesRequest,
} from "./unions/icon-pages-request.js";

export type PagesRequest = {
  /**
   * A Parent object represents the parent of a page, database, or block. The parent can be a
   * workspace, page, database, or block.
   */
  parent: ParentNotionApiWithDatabaseId;
  /**
   * Property values for the new page. Keys are property names or IDs. If the parent is a database,
   * the values must conform to the database schema.
   */
  properties: Record<string, unknown>;
  /** Page content as an array of block objects. */
  children?: BlockNotionApi[];
  /** Page icon, either an emoji or external URL. */
  icon?: IconPagesRequest;
  /** Page cover image as an external URL. */
  cover?: ExternalFilePagesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const pagesRequestProperties: s.Shape<PagesRequest> = {
  parent: parentNotionApiWithDatabaseIdSchema,
  properties: s.record(s.string(), s.unknown()),
  children: s.optional(s.array(s.lazy(() => blockNotionApiSchema))),
  icon: s.optional(s.lazy(() => iconPagesRequestInternalSchema)),
  cover: s.optional(s.lazy(() => externalFilePagesRequestInternalSchema)),
};

export const pagesRequestInternalSchema: Schema<PagesRequest> = s.object<PagesRequest>(
  pagesRequestProperties,
  { additionalProperties: s.json() },
);

export const pagesRequestSchema: Schema<PagesRequest> = s.lazySchema(() =>
  s.object<PagesRequest>(
    {
      ...pagesRequestProperties,
      icon: s.optional(s.lazy(() => iconPagesRequestSchema)),
      cover: s.optional(s.lazy(() => externalFilePagesRequestSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
