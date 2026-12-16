import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { builtInIconSchema, type BuiltInIcon } from "../built-in-icon.js";
import { emojiSchema, type Emoji } from "../emoji.js";
import { fileInternalSchema, fileSchema, type File } from "../file.js";

/** Database icon: an emoji, a built-in Notion icon, or a file. Null when no icon is set. */
export type IconDatabase = Emoji | BuiltInIcon | File;

export const iconDatabaseInternalSchema: Schema<IconDatabase> = s.of<IconDatabase>(
  s.union([s.lazy(() => emojiSchema), s.lazy(() => builtInIconSchema), s.lazy(() => fileInternalSchema)]),
);

export const iconDatabaseSchema: Schema<IconDatabase> = s.lazySchema(() =>
  s.of<IconDatabase>(
    s.union([s.lazy(() => emojiSchema), s.lazy(() => builtInIconSchema), s.lazy(() => fileSchema)]),
  ),
);
