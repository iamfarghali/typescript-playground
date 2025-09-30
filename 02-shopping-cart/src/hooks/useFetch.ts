import { useCallback, useEffect, useState } from 'react';

export function useFetch<T>(url: string, options?: RequestInit) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(
    async (controller: AbortController) => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(url, { ...options, signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        const data = (await res.json()) as T;
        setData(data);
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError')
          setError(err.message);
        else if (err instanceof Error && err.name === 'AbortError') return;
        else setError('Unknown Error!');
      } finally {
        setIsLoading(false);
      }
    },
    [url, options]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller);

    // clean up
    return () => controller.abort();
  }, [fetchData]);

  return { data, isLoading, error };
}

// TODO refetch to use it manually
