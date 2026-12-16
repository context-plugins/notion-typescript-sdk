import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalInternalSchema, externalSchema, type External } from "./external.js";
import { fileWithUrlInternalSchema, fileWithUrlSchema, type FileWithUrl } from "./file-with-url.js";
import {
  richTextNotionApiInternalSchema,
  richTextNotionApiSchema,
  type RichTextNotionApi,
} from "./rich-text-notion-api.js";
import { typeFileSchema, type TypeFile } from "./type-file.js";

/**
 * A File object represents a file in Notion. Files can be either hosted by Notion (type "file") or
 * externally hosted (type "external").
 */
export type File = {
  /** The type of file hosting. */
  type: TypeFile;
  /** Notion-hosted file details. Present when type is "file". These URLs expire after one hour. */
  file?: FileWithUrl;
  /** External file details. Present when type is "external". */
  external?: External;
  /** The name of the file. */
  name?: string;
  /** Caption for the file as rich text. */
  caption?: RichTextNotionApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fileProperties: s.Shape<File> = {
  type: typeFileSchema,
  file: s.optional(s.lazy(() => fileWithUrlInternalSchema)),
  external: s.optional(s.lazy(() => externalInternalSchema)),
  name: s.optional(s.string()),
  caption: s.optional(s.array(s.lazy(() => richTextNotionApiInternalSchema))),
};

export const fileInternalSchema: Schema<File> = s.object<File>(fileProperties, {
  additionalProperties: s.json(),
});

export const fileSchema: Schema<File> = s.lazySchema(() =>
  s.object<File>(
    {
      ...fileProperties,
      file: s.optional(s.lazy(() => fileWithUrlSchema)),
      external: s.optional(s.lazy(() => externalSchema)),
      caption: s.optional(s.array(s.lazy(() => richTextNotionApiSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
