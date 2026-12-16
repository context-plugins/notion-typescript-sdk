import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "emoji". */
export const TypeNotionApiEmoji = {
  Emoji: "emoji",
} as const;
export type TypeNotionApiEmoji = (typeof TypeNotionApiEmoji)[keyof typeof TypeNotionApiEmoji] | (string & {});

export const typeNotionApiEmojiSchema: EnumSchema<TypeNotionApiEmoji> =
  s.enumOf<TypeNotionApiEmoji>(TypeNotionApiEmoji);
