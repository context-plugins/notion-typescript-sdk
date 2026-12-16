import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Always "database" for database objects. */
export const ObjectDatabase = {
  Database: "database",
} as const;
export type ObjectDatabase = (typeof ObjectDatabase)[keyof typeof ObjectDatabase] | (string & {});

export const objectDatabaseSchema: EnumSchema<ObjectDatabase> = s.enumOf<ObjectDatabase>(ObjectDatabase);
