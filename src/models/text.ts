import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { linkInternalSchema, linkSchema, type Link } from "./link.js";

/** Text content and optional link. Present when type is "text". */
export type Text = {
  /** The actual text content. */
  content?: string;
  /** Optional link within the text. */
  link?: Link | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const textProperties: s.Shape<Text> = {
  content: s.optional(s.string()),
  link: s.optionalNullable(s.lazy(() => linkInternalSchema)),
};

export const textInternalSchema: Schema<Text> = s.object<Text>(textProperties, {
  additionalProperties: s.json(),
});

export const textSchema: Schema<Text> = s.lazySchema(() =>
  s.object<Text>(
    {
      ...textProperties,
      link: s.optionalNullable(s.lazy(() => linkSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
