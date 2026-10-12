import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { object2Schema, type Object2 } from "./object2.js";

/**
 * A partial User object containing only the object type and ID. Used in created_by and
 * last_edited_by fields.
 */
export type PartialUser = {
  /** Always "user". */
  object: Object2;
  /** Unique identifier for the user. */
  id: string;
};

export const partialUserSchema: Schema<PartialUser> = s.object<PartialUser>({
  object: object2Schema,
  id: s.string(),
});
