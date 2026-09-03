import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type Parent = {
  type: Type;
  databaseId?: string;
  pageId?: string;
  blockId?: string;
  workspace?: boolean;
};

export const parentSchema: Schema<Parent> = s.object<Parent>({
  type: typeSchema,
  databaseId: s.optional(s.string()),
  pageId: s.optional(s.string()),
  blockId: s.optional(s.string()),
  workspace: s.optional(s.boolean()),
  _keysMap: {
    databaseId: "database_id",
    pageId: "page_id",
    blockId: "block_id",
  },
});
