import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of parent. */
export const Type = {
  DatabaseId: "database_id",
  PageId: "page_id",
  BlockId: "block_id",
  Workspace: "workspace",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
