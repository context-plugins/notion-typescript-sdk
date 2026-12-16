import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeParent = {
  PageId: "page_id",
  BlockId: "block_id",
} as const;
export type TypeParent = (typeof TypeParent)[keyof typeof TypeParent] | (string & {});

export const typeParentSchema: EnumSchema<TypeParent> = s.enumOf<TypeParent>(TypeParent);
