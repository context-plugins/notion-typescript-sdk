import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Styling annotations applied to the text. */
export type Annotations = {
  /** Whether the text is bold. */
  bold?: boolean;
  /** Whether the text is italic. */
  italic?: boolean;
  /** Whether the text has a strikethrough. */
  strikethrough?: boolean;
  /** Whether the text is underlined. */
  underline?: boolean;
  /** Whether the text is formatted as inline code. */
  code?: boolean;
  /**
   * The color of the text. Possible values include default, gray, brown, orange, yellow, green,
   * blue, purple, pink, red, and their background variants (e.g., gray_background).
   */
  color?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationsSchema: Schema<Annotations> = s.object<Annotations>(
  {
    bold: s.optional(s.boolean()),
    italic: s.optional(s.boolean()),
    strikethrough: s.optional(s.boolean()),
    underline: s.optional(s.boolean()),
    code: s.optional(s.boolean()),
    color: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
