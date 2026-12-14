export { NotionApiClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { blockSchema, type Block } from "./models/block.js";
export { blocksChildrenRequestSchema, type BlocksChildrenRequest } from "./models/blocks-children-request.js";
export { blocksRequestSchema, type BlocksRequest } from "./models/blocks-request.js";
export { errorSchema, type Error } from "./models/error.js";
export { errorErrorSchema, type ErrorError } from "./models/error-error.js";
export { ObjectEnum, objectEnumSchema } from "./models/object-enum.js";
export { ObjectBlock, objectBlockSchema } from "./models/object-block.js";
export { ObjectError, objectErrorSchema } from "./models/object-error.js";
export { ObjectPartialUser, objectPartialUserSchema } from "./models/object-partial-user.js";
export { paginatedListSchema, type PaginatedList } from "./models/paginated-list.js";
export { parentSchema, type Parent } from "./models/parent.js";
export { partialUserSchema, type PartialUser } from "./models/partial-user.js";
export { Type, typeSchema } from "./models/type.js";
export { TypeBlock, typeBlockSchema } from "./models/type-block.js";

export {
  CoreError as NotionApiError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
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
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
