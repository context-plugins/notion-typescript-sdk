import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { blockSchema, type Block } from "./block.js";

export type BlocksChildrenRequest = {
  /** Array of block objects to append as children. Maximum 100 blocks per request. */
  children: Block[];
  /**
   * The ID of an existing block to insert the new children after. If omitted, blocks are appended
   * to the end.
   */
  after?: string;
};

export const blocksChildrenRequestSchema: Schema<BlocksChildrenRequest> = s.object<BlocksChildrenRequest>({
  children: s.array(s.lazy(() => blockSchema)),
  after: s.optional(s.string()),
});
