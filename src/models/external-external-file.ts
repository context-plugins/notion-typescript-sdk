import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExternalExternalFile = {
  /** The URL of the external file. */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const externalExternalFileProperties: s.Shape<ExternalExternalFile> = {
  url: s.string(),
};

export const externalExternalFileInternalSchema: Schema<ExternalExternalFile> =
  s.object<ExternalExternalFile>(externalExternalFileProperties, { additionalProperties: s.json() });

export const externalExternalFileSchema: Schema<ExternalExternalFile> = s.lazySchema(() =>
  s.object<ExternalExternalFile>(
    {
      ...externalExternalFileProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
