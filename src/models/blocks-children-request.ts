import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockSchema, type Block } from "./block.js";

export type BlocksChildrenRequest = {
  /** Array of block objects to append as children. Maximum 100 blocks per request. */
  children: Block[];
  /**
   * The ID of an existing block to insert the new children after. If omitted, blocks are appended
   * to the end.
   */
  after?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const blocksChildrenRequestProperties: s.Shape<BlocksChildrenRequest> = {
  children: s.array(s.lazy(() => blockSchema)),
  after: s.optional(s.string()),
};

export const blocksChildrenRequestInternalSchema: Schema<BlocksChildrenRequest> =
  s.object<BlocksChildrenRequest>(blocksChildrenRequestProperties, { additionalProperties: s.json() });

export const blocksChildrenRequestSchema: Schema<BlocksChildrenRequest> = s.lazySchema(() =>
  s.object<BlocksChildrenRequest>(
    {
      ...blocksChildrenRequestProperties,
      children: s.array(s.lazy(() => blockSchema)).check(s.maxLength(100)),
    },
    { additionalProperties: s.json() },
  ),
);
