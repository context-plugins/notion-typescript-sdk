import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parentCommentsRequestSchema, type ParentCommentsRequest } from "./parent-comments-request.js";
import { richTextInternalSchema, richTextSchema, type RichText } from "./rich-text.js";

export type CommentsRequest = {
  /** The parent page to create the comment on. Required if discussion_id is not provided. */
  parent?: ParentCommentsRequest;
  /**
   * The ID of an existing discussion thread to add the comment to. Required if parent is not
   * provided.
   */
  discussionId?: string;
  /** Rich text content of the comment. */
  richText: RichText[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commentsRequestProperties: s.Shape<CommentsRequest> = {
  parent: s.optional(s.lazy(() => parentCommentsRequestSchema)),
  discussionId: s.optional(s.string()),
  richText: s.array(s.lazy(() => richTextInternalSchema)),
  _keysMap: {
    discussionId: "discussion_id",
    richText: "rich_text",
  },
};

export const commentsRequestInternalSchema: Schema<CommentsRequest> = s.object<CommentsRequest>(
  commentsRequestProperties,
  { additionalProperties: s.json() },
);

export const commentsRequestSchema: Schema<CommentsRequest> = s.lazySchema(() =>
  s.object<CommentsRequest>(
    {
      ...commentsRequestProperties,
      richText: s.array(s.lazy(() => richTextSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
