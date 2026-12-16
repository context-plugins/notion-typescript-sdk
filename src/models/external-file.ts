import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  externalExternalFileInternalSchema,
  externalExternalFileSchema,
  type ExternalExternalFile,
} from "./external-external-file.js";
import { typeExternalFileSchema, type TypeExternalFile } from "./type-external-file.js";

/** An external file reference. */
export type ExternalFile = {
  /** Always "external". */
  type: TypeExternalFile;
  external: ExternalExternalFile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const externalFileProperties: s.Shape<ExternalFile> = {
  type: typeExternalFileSchema,
  external: externalExternalFileInternalSchema,
};

export const externalFileInternalSchema: Schema<ExternalFile> = s.object<ExternalFile>(
  externalFileProperties,
  { additionalProperties: s.json() },
);

export const externalFileSchema: Schema<ExternalFile> = s.lazySchema(() =>
  s.object<ExternalFile>(
    {
      ...externalFileProperties,
      external: externalExternalFileSchema,
    },
    { additionalProperties: s.json() },
  ),
);
