import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of this rich text object. */
export const TypeRichText = {
  Text: "text",
  Mention: "mention",
  Equation: "equation",
} as const;
export type TypeRichText = (typeof TypeRichText)[keyof typeof TypeRichText] | (string & {});

export const typeRichTextSchema: EnumSchema<TypeRichText> = s.enumOf<TypeRichText>(TypeRichText);
