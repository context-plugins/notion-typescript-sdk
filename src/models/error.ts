import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";

export type Error = {
  object: "error";
  status: number;
  code: string;
  message: string;
  requestId?: string;
};

export const errorSchema: Schema<Error> = s.object<Error>({
  object: s.literal("error"),
  status: s.number(),
  code: s.string(),
  message: s.string(),
  requestId: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
  },
});
