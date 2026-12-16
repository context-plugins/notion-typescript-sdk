import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of parent. */
export const TypeParentNotionApi = {
  DatabaseId: "database_id",
  PageId: "page_id",
  BlockId: "block_id",
  Workspace: "workspace",
} as const;
export type TypeParentNotionApi =
  | (typeof TypeParentNotionApi)[keyof typeof TypeParentNotionApi]
  | (string & {});

export const typeParentNotionApiSchema: EnumSchema<TypeParentNotionApi> =
  s.enumOf<TypeParentNotionApi>(TypeParentNotionApi);
