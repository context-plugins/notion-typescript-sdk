import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { parentSchema, type Parent } from "./parent.js";
import { partialUserSchema, type PartialUser } from "./partial-user.js";
import { type1Schema, type Type1 } from "./type1.js";

export type Block = {
  object: "block";
  id: string;
  parent?: Parent;
  type: Type1;
  createdTime: Date;
  lastEditedTime: Date;
  createdBy?: PartialUser;
  lastEditedBy?: PartialUser;
  archived?: boolean;
  inTrash?: boolean;
  hasChildren: boolean;
};

export const blockSchema: Schema<Block> = s.object<Block>({
  object: s.literal("block"),
  id: s.string(),
  parent: s.optional(s.lazy(() => parentSchema)),
  type: type1Schema,
  createdTime: s.dateTime(),
  lastEditedTime: s.dateTime(),
  createdBy: s.optional(s.lazy(() => partialUserSchema)),
  lastEditedBy: s.optional(s.lazy(() => partialUserSchema)),
  archived: s.optional(s.boolean()),
  inTrash: s.optional(s.boolean()),
  hasChildren: s.boolean(),
  _keysMap: {
    createdTime: "created_time",
    lastEditedTime: "last_edited_time",
    createdBy: "created_by",
    lastEditedBy: "last_edited_by",
    inTrash: "in_trash",
    hasChildren: "has_children",
  },
});
