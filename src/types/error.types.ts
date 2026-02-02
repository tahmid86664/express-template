export interface CustomError extends Error {
  statusCode?: number;
  status?: number;
  userMessage?: string;
  functionName?: string;
  code?: number;
}

export interface MongoError extends Error {
  code?: number;
}
