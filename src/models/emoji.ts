import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeNotionApiEmojiSchema, type TypeNotionApiEmoji } from "./type-notion-api-emoji.js";

/** An emoji icon object. */
export type Emoji = {
  /** Always "emoji". */
  type: TypeNotionApiEmoji;
  /** The emoji character. */
  emoji: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const emojiSchema: Schema<Emoji> = s.object<Emoji>(
  {
    type: typeNotionApiEmojiSchema,
    emoji: s.string(),
  },
  { additionalProperties: s.json() },
);
