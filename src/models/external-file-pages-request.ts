import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalExternalFileInternalSchema,
  externalExternalFileSchema,
  type ExternalExternalFile,
} from "./external-external-file.js";
import { typeExternalFileSchema, type TypeExternalFile } from "./type-external-file.js";

/** Page cover image as an external URL. */
export type ExternalFilePagesRequest = {
  /** Always "external". */
  type: TypeExternalFile;
  external: ExternalExternalFile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const externalFilePagesRequestProperties: s.Shape<ExternalFilePagesRequest> = {
  type: typeExternalFileSchema,
  external: externalExternalFileInternalSchema,
};

export const externalFilePagesRequestInternalSchema: Schema<ExternalFilePagesRequest> =
  s.object<ExternalFilePagesRequest>(externalFilePagesRequestProperties, { additionalProperties: s.json() });

export const externalFilePagesRequestSchema: Schema<ExternalFilePagesRequest> = s.lazySchema(() =>
  s.object<ExternalFilePagesRequest>(
    {
      ...externalFilePagesRequestProperties,
      external: externalExternalFileSchema,
    },
    { additionalProperties: s.json() },
  ),
);
