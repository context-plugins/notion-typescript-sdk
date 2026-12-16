import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { emojiSchema, type Emoji } from "../emoji.js";
import { externalFileInternalSchema, externalFileSchema, type ExternalFile } from "../external-file.js";

/** Page icon, either an emoji or external URL. */
export type IconPagesRequest = Emoji | ExternalFile;

export const iconPagesRequestInternalSchema: Schema<IconPagesRequest> = s.of<IconPagesRequest>(
  s.union([s.lazy(() => emojiSchema), s.lazy(() => externalFileInternalSchema)]),
);

export const iconPagesRequestSchema: Schema<IconPagesRequest> = s.lazySchema(() =>
  s.of<IconPagesRequest>(s.union([s.lazy(() => emojiSchema), s.lazy(() => externalFileSchema)])),
);
