import { useCallback, useEffect, useState } from 'react';

function getSearchParams() {
  return new URLSearchParams(window.location.search);
}

export function useUrlSearch() {
  const [searchParams, setSearchParams] = useState<URLSearchParams>(getSearchParams);

  useEffect(() => {
    const handlePopState = () => setSearchParams(getSearchParams());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setParam = useCallback((key: string, value: string | null) => {
    const next = getSearchParams();

    if (value === null || value === '') {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    const query = next.toString();
    const newUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
    window.history.pushState({}, '', newUrl);
    setSearchParams(next);
  }, []);

  return { searchParams, setParam };
}
