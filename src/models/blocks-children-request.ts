import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { blockSchema, type Block } from "./block.js";

export type BlocksChildrenRequest = {
  children: Block[];
  after?: string;
};

export const blocksChildrenRequestSchema: Schema<BlocksChildrenRequest> = s.object<BlocksChildrenRequest>({
  children: s.array(s.lazy(() => blockSchema)),
  after: s.optional(s.string()),
});
