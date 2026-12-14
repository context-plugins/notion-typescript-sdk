import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectPartialUserSchema, type ObjectPartialUser } from "./object-partial-user.js";

/**
 * A partial User object containing only the object type and ID. Used in created_by and
 * last_edited_by fields.
 */
export type PartialUser = {
  /** Always "user". */
  object: ObjectPartialUser;
  /** Unique identifier for the user. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partialUserSchema: Schema<PartialUser> = s.object<PartialUser>(
  {
    object: objectPartialUserSchema,
    id: s.string(),
  },
  { additionalProperties: s.json() },
);
