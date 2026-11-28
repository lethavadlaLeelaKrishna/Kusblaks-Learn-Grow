import { useState, useEffect, useCallback } from 'react';

// Custom hook: API integration with loading / error / retry handling
export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const retry = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    if (!url) return undefined;

    const controller = new AbortController();
    let active = true;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
        const json = await response.json();
        if (active) setData(json);
      } catch (err) {
        if (err.name !== 'AbortError' && active) {
          setError(err.message || 'Something went wrong');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    load();

    return () => {
      active = false;
      controller.abort();
    };
  }, [url, reloadKey]);

  return { data, loading, error, retry };
};

export default useFetch;
