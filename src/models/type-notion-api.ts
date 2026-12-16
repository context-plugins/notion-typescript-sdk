import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of this rich text object. */
export const TypeNotionApi = {
  Text: "text",
  Mention: "mention",
  Equation: "equation",
} as const;
export type TypeNotionApi = (typeof TypeNotionApi)[keyof typeof TypeNotionApi] | (string & {});

export const typeNotionApiSchema: EnumSchema<TypeNotionApi> = s.enumOf<TypeNotionApi>(TypeNotionApi);
