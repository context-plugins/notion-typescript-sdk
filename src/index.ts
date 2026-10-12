export { NotionApiClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { TokenProvider } from "./core/auth/credentials.js";

export { blockSchema, type Block } from "./models/block.js";
export { blocksChildrenRequestSchema, type BlocksChildrenRequest } from "./models/blocks-children-request.js";
export { blocksRequestSchema, type BlocksRequest } from "./models/blocks-request.js";
export { errorSchema, type Error } from "./models/error.js";
export { errorErrorSchema, type ErrorError } from "./models/error-error.js";
export { ObjectEnum, objectEnumSchema } from "./models/object-enum.js";
export { Object1, object1Schema } from "./models/object1.js";
export { Object2, object2Schema } from "./models/object2.js";
export { Object3, object3Schema } from "./models/object3.js";
export { paginatedListSchema, type PaginatedList } from "./models/paginated-list.js";
export { parentSchema, type Parent } from "./models/parent.js";
export { partialUserSchema, type PartialUser } from "./models/partial-user.js";
export { Type, typeSchema } from "./models/type.js";
export { Type1, type1Schema } from "./models/type1.js";

export {
  CoreError as NotionApiError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { ErrorPayload, Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded } from "./core/validation/schema.js";
