import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Optional link within the text. */
export type Link = {
  /** The URL the text links to. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const linkProperties: s.Shape<Link> = {
  url: s.optional(s.string()),
};

export const linkInternalSchema: Schema<Link> = s.object<Link>(linkProperties, {
  additionalProperties: s.json(),
});

export const linkSchema: Schema<Link> = s.lazySchema(() =>
  s.object<Link>(
    {
      ...linkProperties,
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
