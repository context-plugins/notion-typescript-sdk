import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { annotationsSchema, type Annotations } from "./annotations.js";
import { equationSchema, type Equation } from "./equation.js";
import { textInternalSchema, textSchema, type Text } from "./text.js";
import { typeRichTextSchema, type TypeRichText } from "./type-rich-text.js";

/**
 * A Rich Text object represents styled text content in Notion. Rich text can include annotations
 * like bold, italic, and color, as well as links and mentions of other Notion objects.
 */
export type RichTextNotionApi = {
  /** The type of this rich text object. */
  type: TypeRichText;
  /** Text content and optional link. Present when type is "text". */
  text?: Text;
  /**
   * Mention content. Present when type is "mention". Can reference users, pages, databases, dates,
   * or link previews.
   */
  mention?: Record<string, unknown>;
  /** Equation content in KaTeX format. Present when type is "equation". */
  equation?: Equation;
  /** Styling annotations applied to the text. */
  annotations?: Annotations;
  /** The plain text content without annotations. */
  plainText: string;
  /** The URL of any link in the text, or null. */
  href?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const richTextNotionApiProperties: s.Shape<RichTextNotionApi> = {
  type: typeRichTextSchema,
  text: s.optional(s.lazy(() => textInternalSchema)),
  mention: s.optional(s.record(s.string(), s.unknown())),
  equation: s.optional(s.lazy(() => equationSchema)),
  annotations: s.optional(s.lazy(() => annotationsSchema)),
  plainText: s.string(),
  href: s.optionalNullable(s.string()),
  _keysMap: {
    plainText: "plain_text",
  },
};

export const richTextNotionApiInternalSchema: Schema<RichTextNotionApi> = s.object<RichTextNotionApi>(
  richTextNotionApiProperties,
  { additionalProperties: s.json() },
);

export const richTextNotionApiSchema: Schema<RichTextNotionApi> = s.lazySchema(() =>
  s.object<RichTextNotionApi>(
    {
      ...richTextNotionApiProperties,
      text: s.optional(s.lazy(() => textSchema)),
      href: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
