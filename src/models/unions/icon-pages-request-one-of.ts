import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { emojiSchema, type Emoji } from "../emoji.js";
import { externalFileInternalSchema, externalFileSchema, type ExternalFile } from "../external-file.js";

/** Page icon to set. */
export type IconPagesRequestOneOf = Emoji | ExternalFile;

export const iconPagesRequestOneOfInternalSchema: Schema<IconPagesRequestOneOf> = s.of<IconPagesRequestOneOf>(
  s.union([s.lazy(() => emojiSchema), s.lazy(() => externalFileInternalSchema)]),
);

export const iconPagesRequestOneOfSchema: Schema<IconPagesRequestOneOf> = s.lazySchema(() =>
  s.of<IconPagesRequestOneOf>(s.union([s.lazy(() => emojiSchema), s.lazy(() => externalFileSchema)])),
);
