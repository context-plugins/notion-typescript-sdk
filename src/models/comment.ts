import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectCommentSchema, type ObjectComment } from "./object-comment.js";
import { parentNotionApiSchema, type ParentNotionApi } from "./parent-notion-api.js";
import { partialUserSchema, type PartialUser } from "./partial-user.js";
import { richTextInternalSchema, richTextSchema, type RichText } from "./rich-text.js";

/**
 * A Comment object represents a comment on a Notion page or block. Comments contain rich text
 * content and are associated with discussion threads.
 */
export type Comment = {
  /** Always "comment" for comment objects. */
  object: ObjectComment;
  /** Unique identifier for the comment. */
  id: string;
  /** The parent page or block the comment belongs to. */
  parent: ParentNotionApi;
  /** The ID of the discussion thread the comment belongs to. */
  discussionId: string;
  /** Date and time when the comment was created (ISO 8601). */
  createdTime: Date;
  /** Date and time when the comment was last edited (ISO 8601). */
  lastEditedTime: Date;
  /**
   * A partial User object containing only the object type and ID. Used in created_by and
   * last_edited_by fields.
   */
  createdBy: PartialUser;
  /** Rich text content of the comment. */
  richText: RichText[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commentProperties: s.Shape<Comment> = {
  object: objectCommentSchema,
  id: s.string(),
  parent: parentNotionApiSchema,
  discussionId: s.string(),
  createdTime: s.dateTime(),
  lastEditedTime: s.dateTime(),
  createdBy: partialUserSchema,
  richText: s.array(s.lazy(() => richTextInternalSchema)),
  _keysMap: {
    discussionId: "discussion_id",
    createdTime: "created_time",
    lastEditedTime: "last_edited_time",
    createdBy: "created_by",
    richText: "rich_text",
  },
};

export const commentInternalSchema: Schema<Comment> = s.object<Comment>(commentProperties, {
  additionalProperties: s.json(),
});

export const commentSchema: Schema<Comment> = s.lazySchema(() =>
  s.object<Comment>(
    {
      ...commentProperties,
      richText: s.array(s.lazy(() => richTextSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
