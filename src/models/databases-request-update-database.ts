import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalFileInternalSchema, externalFileSchema, type ExternalFile } from "./external-file.js";
import {
  richTextNotionApiInternalSchema,
  richTextNotionApiSchema,
  type RichTextNotionApi,
} from "./rich-text-notion-api.js";
import {
  iconDatabasesRequestOneOfInternalSchema,
  iconDatabasesRequestOneOfSchema,
  type IconDatabasesRequestOneOf,
} from "./unions/icon-databases-request-one-of.js";

export type DatabasesRequestUpdateDatabase = {
  /** Updated database title as rich text. */
  title?: RichTextNotionApi[];
  /** Updated database description as rich text. */
  description?: RichTextNotionApi[];
  /**
   * Updated property schema. Include only properties to add or modify. Set a property value to null
   * to remove it.
   */
  properties?: Record<string, unknown>;
  /** Updated database icon. */
  icon?: IconDatabasesRequestOneOf | null;
  /** Updated database cover image. */
  cover?: ExternalFile | null;
  /** Whether the database is inline. */
  isInline?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const databasesRequestUpdateDatabaseProperties: s.Shape<DatabasesRequestUpdateDatabase> = {
  title: s.optional(s.array(s.lazy(() => richTextNotionApiInternalSchema))),
  description: s.optional(s.array(s.lazy(() => richTextNotionApiInternalSchema))),
  properties: s.optional(s.record(s.string(), s.unknown())),
  icon: s.optionalNullable(s.lazy(() => iconDatabasesRequestOneOfInternalSchema)),
  cover: s.optionalNullable(s.lazy(() => externalFileInternalSchema)),
  isInline: s.optional(s.boolean()),
  _keysMap: {
    isInline: "is_inline",
  },
};

export const databasesRequestUpdateDatabaseInternalSchema: Schema<DatabasesRequestUpdateDatabase> =
  s.object<DatabasesRequestUpdateDatabase>(databasesRequestUpdateDatabaseProperties, {
    additionalProperties: s.json(),
  });

export const databasesRequestUpdateDatabaseSchema: Schema<DatabasesRequestUpdateDatabase> = s.lazySchema(() =>
  s.object<DatabasesRequestUpdateDatabase>(
    {
      ...databasesRequestUpdateDatabaseProperties,
      title: s.optional(s.array(s.lazy(() => richTextNotionApiSchema))),
      description: s.optional(s.array(s.lazy(() => richTextNotionApiSchema))),
      icon: s.optionalNullable(s.lazy(() => iconDatabasesRequestOneOfSchema)),
      cover: s.optionalNullable(s.lazy(() => externalFileSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
