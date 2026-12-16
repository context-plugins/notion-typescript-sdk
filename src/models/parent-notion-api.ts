import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeParentSchema, type TypeParent } from "./type-parent.js";

/** The parent page or block the comment belongs to. */
export type ParentNotionApi = {
  type?: TypeParent;
  pageId?: string;
  blockId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parentNotionApiSchema: Schema<ParentNotionApi> = s.object<ParentNotionApi>(
  {
    type: s.optional(s.lazy(() => typeParentSchema)),
    pageId: s.optional(s.string()),
    blockId: s.optional(s.string()),
    _keysMap: {
      pageId: "page_id",
      blockId: "block_id",
    },
  },
  { additionalProperties: s.json() },
);
