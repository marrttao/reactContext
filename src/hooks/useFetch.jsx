import { useCallback, useEffect, useState } from 'react';

export default function useFetch(url, options) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refetchCount, setRefetchCount] = useState(0);

  const optionsString = options ? JSON.stringify(options) : null;

  const refetch = () => setRefetchCount((c) => c + 1);

  const fetchData = useCallback(
    async (signal) => {
      if (!url) return;
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { ...options, signal });
        if (!response.ok) throw new Error(response.statusText || 'Fetch error');
        const json = await response.json();
        if (!signal.aborted) setData(json);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    },
    [url, optionsString]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);
    return () => controller.abort();
  }, [fetchData, refetchCount]);

  return { data, loading, error, refetch };
}
