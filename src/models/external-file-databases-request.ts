import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalExternalFileInternalSchema,
  externalExternalFileSchema,
  type ExternalExternalFile,
} from "./external-external-file.js";
import { typeExternalFileSchema, type TypeExternalFile } from "./type-external-file.js";

/** Database cover image. */
export type ExternalFileDatabasesRequest = {
  /** Always "external". */
  type: TypeExternalFile;
  external: ExternalExternalFile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const externalFileDatabasesRequestProperties: s.Shape<ExternalFileDatabasesRequest> = {
  type: typeExternalFileSchema,
  external: externalExternalFileInternalSchema,
};

export const externalFileDatabasesRequestInternalSchema: Schema<ExternalFileDatabasesRequest> =
  s.object<ExternalFileDatabasesRequest>(externalFileDatabasesRequestProperties, {
    additionalProperties: s.json(),
  });

export const externalFileDatabasesRequestSchema: Schema<ExternalFileDatabasesRequest> = s.lazySchema(() =>
  s.object<ExternalFileDatabasesRequest>(
    {
      ...externalFileDatabasesRequestProperties,
      external: externalExternalFileSchema,
    },
    { additionalProperties: s.json() },
  ),
);
