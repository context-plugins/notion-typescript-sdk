import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Notion-hosted file details. Present when type is "file". These URLs expire after one hour. */
export type FileWithUrl = {
  /** The authenticated S3 URL for the file. */
  url?: string;
  /** The expiration time of the URL. */
  expiryTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const fileWithUrlProperties: s.Shape<FileWithUrl> = {
  url: s.optional(s.string()),
  expiryTime: s.optional(s.dateTime()),
  _keysMap: {
    expiryTime: "expiry_time",
  },
};

export const fileWithUrlInternalSchema: Schema<FileWithUrl> = s.object<FileWithUrl>(fileWithUrlProperties, {
  additionalProperties: s.json(),
});

export const fileWithUrlSchema: Schema<FileWithUrl> = s.lazySchema(() =>
  s.object<FileWithUrl>(
    {
      ...fileWithUrlProperties,
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
