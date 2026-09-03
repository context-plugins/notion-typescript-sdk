import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type PaginatedList = {
  object: "list";
  results: Record<string, unknown>[];
  nextCursor: string | null;
  hasMore: boolean;
  type?: string;
  requestId?: string;
};

export const paginatedListSchema: Schema<PaginatedList> = s.object<PaginatedList>({
  object: s.literal("list"),
  results: s.array(s.record(s.string(), s.unknown())),
  nextCursor: s.nullable(s.string()),
  hasMore: s.boolean(),
  type: s.optional(s.string()),
  requestId: s.optional(s.string()),
  _keysMap: {
    nextCursor: "next_cursor",
    hasMore: "has_more",
    requestId: "request_id",
  },
});
