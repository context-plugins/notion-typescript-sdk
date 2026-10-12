import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { object3Schema, type Object3 } from "./object3.js";

/** An error response from the Notion API. */
export type ErrorError = {
  /** Always "error" for error responses. */
  object: Object3;
  /** The HTTP status code. */
  status: number;
  /**
   * A machine-readable error code. Common codes include invalid_json, invalid_request_url,
   * invalid_request, validation_error, missing_version, unauthorized, restricted_resource,
   * object_not_found, conflict_error, rate_limited, internal_server_error, service_unavailable, and
   * database_connection_unavailable.
   */
  code: string;
  /** A human-readable error message. */
  message: string;
  /** A unique identifier for the failed request. */
  requestId?: string;
};

export const errorErrorSchema: Schema<ErrorError> = s.object<ErrorError>({
  object: object3Schema,
  status: s.int(),
  code: s.string(),
  message: s.string(),
  requestId: s.optional(s.string()),
  _keysMap: {
    requestId: "request_id",
  },
});
