import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The parent page to create the comment on. Required if discussion_id is not provided. */
export type ParentCommentsRequest = {
  /** The ID of the parent page. */
  pageId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parentCommentsRequestSchema: Schema<ParentCommentsRequest> = s.object<ParentCommentsRequest>(
  {
    pageId: s.optional(s.string()),
    _keysMap: {
      pageId: "page_id",
    },
  },
  { additionalProperties: s.json() },
);
