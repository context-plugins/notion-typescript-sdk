import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { emojiSchema, type Emoji } from "../emoji.js";
import { externalFileInternalSchema, externalFileSchema, type ExternalFile } from "../external-file.js";

/** Updated database icon. */
export type IconDatabasesRequestOneOf = Emoji | ExternalFile;

export const iconDatabasesRequestOneOfInternalSchema: Schema<IconDatabasesRequestOneOf> =
  s.of<IconDatabasesRequestOneOf>(
    s.union([s.lazy(() => emojiSchema), s.lazy(() => externalFileInternalSchema)]),
  );

export const iconDatabasesRequestOneOfSchema: Schema<IconDatabasesRequestOneOf> = s.lazySchema(() =>
  s.of<IconDatabasesRequestOneOf>(s.union([s.lazy(() => emojiSchema), s.lazy(() => externalFileSchema)])),
);
