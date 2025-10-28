import { useCallback, useState } from 'react';

import { ApiErrorHandler, toApiError } from '../utils';

interface UseAsyncOptions<Result, Args extends unknown[]> {
  onSuccess?: (value: Result, args: Args) => void;
  onError?: (error: ApiErrorHandler, args: Args) => void;
}

export const useAsync = <Args extends unknown[], Result>(
  asyncFn: (...args: Args) => Promise<Result>,
  options: UseAsyncOptions<Result, Args> = {}
) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ApiErrorHandler | null>(null);
  const [value, setValue] = useState<Result | null>(null);

  const execute = useCallback(
    async (...args: Args) => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await asyncFn(...args);
        setValue(result);
        options.onSuccess?.(result, args);
        return result;
      } catch (err) {
        const apiError = toApiError(err);
        setError(apiError);
        options.onError?.(apiError, args);
        throw apiError;
      } finally {
        setIsLoading(false);
      }
    },
    [asyncFn, options]
  );

  return {
    execute,
    isLoading,
    error,
    value,
  };
};
