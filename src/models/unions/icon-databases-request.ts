import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { emojiSchema, type Emoji } from "../emoji.js";
import { externalFileInternalSchema, externalFileSchema, type ExternalFile } from "../external-file.js";

/** Database icon. */
export type IconDatabasesRequest = Emoji | ExternalFile;

export const iconDatabasesRequestInternalSchema: Schema<IconDatabasesRequest> = s.of<IconDatabasesRequest>(
  s.union([s.lazy(() => emojiSchema), s.lazy(() => externalFileInternalSchema)]),
);

export const iconDatabasesRequestSchema: Schema<IconDatabasesRequest> = s.lazySchema(() =>
  s.of<IconDatabasesRequest>(s.union([s.lazy(() => emojiSchema), s.lazy(() => externalFileSchema)])),
);
