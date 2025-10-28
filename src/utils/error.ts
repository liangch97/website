import { ApiError } from '../types';

export class ApiErrorHandler extends Error {
  code?: string;
  status?: number;
  details?: Record<string, unknown>;

  constructor({ message, code, status, details }: ApiError) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

export const toApiError = (error: unknown): ApiErrorHandler => {
  if (!error) {
    return new ApiErrorHandler({ message: 'Unknown error' });
  }

  if (error instanceof ApiErrorHandler) {
    return error;
  }

  if (typeof error === 'object' && 'message' in error) {
    const { message } = error as { message: string };
    return new ApiErrorHandler({
      message,
      ...(error as Partial<ApiError>),
    });
  }

  return new ApiErrorHandler({
    message: typeof error === 'string' ? error : 'Unknown error',
  });
};

export const withErrorHandling = async <T>(fn: () => Promise<T>): Promise<T> => {
  try {
    return await fn();
  } catch (error) {
    throw toApiError(error);
  }
};
