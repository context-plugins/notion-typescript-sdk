import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

/** Block type-specific content to update. Include the block type key with the fields to modify. */
export type BlocksRequest = {
  /** Set to true to archive the block. */
  archived?: boolean;
};

export const blocksRequestSchema: Schema<BlocksRequest> = s.object<BlocksRequest>({
  archived: s.optional(s.boolean()),
});
