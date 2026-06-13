import { useState, useEffect } from 'react';

import client from '../prismic';

const cache = {};
const CACHE_TTL = 1000 * 60 * 60;

const usePages = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cacheKey = 'all-posts';
    if (cache[cacheKey] && Date.now() - cache[cacheKey].timeStamp < CACHE_TTL) {
      setData(cache[cacheKey].data);
      return;
    }
    setLoading(true);
    client
      .getAllByType('post', {
        fetchLinks: ['category.name'],
      })
      .then((data) => {
        setData(data);
        cache[cacheKey] = { data: data, timeStamp: Date.now() };
      })
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return { loading, data, error };
};

export default usePages;
