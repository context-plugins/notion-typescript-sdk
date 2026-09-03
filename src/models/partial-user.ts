import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type PartialUser = {
  object: "user";
  id: string;
};

export const partialUserSchema: Schema<PartialUser> = s.object<PartialUser>({
  object: s.literal("user"),
  id: s.string(),
});
