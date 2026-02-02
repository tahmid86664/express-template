export interface SuccessResponse<T = unknown> {
  success: true;
  message: string;
  code: number;
  data: T | null;
}

export interface ErrorResponseData {
  messageForUser?: string;
  stack?: string | object | null;
  endpoint?: string;
  requestMethod?: string;
  functionName?: string;
}

export interface ErrorResponse {
  success: false;
  message: string;
  code: number;
  data: ErrorResponseData;
}

export type ApiResponse<T = unknown> = SuccessResponse<T> | ErrorResponse;
