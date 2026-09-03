import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type BlocksRequest = {
  archived?: boolean;
};

export const blocksRequestSchema: Schema<BlocksRequest> = s.object<BlocksRequest>({
  archived: s.optional(s.boolean()),
});
