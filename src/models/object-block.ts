import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "block" for block objects. */
export const ObjectBlock = {
  Block: "block",
} as const;
export type ObjectBlock = (typeof ObjectBlock)[keyof typeof ObjectBlock] | (string & {});

export const objectBlockSchema: EnumSchema<ObjectBlock> = s.enumOf<ObjectBlock>(ObjectBlock);
