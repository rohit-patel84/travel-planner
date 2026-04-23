import { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const responseCache = new Map();
const rateLimitCooldowns = new Map();
const DEFAULT_CACHE_TTL = 5 * 60 * 1000;
const RATE_LIMIT_COOLDOWN = 60 * 1000;

export const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!!url);
  const [error, setError] = useState(null);

  // keep options stable
  const optionsRef = useRef(options);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  useEffect(() => {
    if (!url) {
      setData(null);
      setError(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const requestKey = JSON.stringify({
      url,
      method: 'get',
      headers: optionsRef.current?.headers || {},
      params: optionsRef.current?.params || {},
    });

    const fetchData = async () => {
      try {
        const cachedResponse = responseCache.get(requestKey);
        if (cachedResponse && cachedResponse.expiresAt > Date.now()) {
          setData(cachedResponse.data);
          setError(null);
          setLoading(false);
          return;
        }

        const cooldownUntil = rateLimitCooldowns.get(requestKey);
        if (cooldownUntil && cooldownUntil > Date.now()) {
          setError('Too many requests. Please wait a minute and try again.');
          setLoading(false);
          return;
        }

        setLoading(true);
        setError(null);

        const response = await axios.get(url, {
          timeout: 10000,
          signal: controller.signal,
          ...optionsRef.current,
        });

        setData(response.data);
        responseCache.set(requestKey, {
          data: response.data,
          expiresAt: Date.now() + DEFAULT_CACHE_TTL,
        });
      } catch (err) {
        // ignore cancel error
        if (axios.isCancel(err)) return;

        if (err.response?.status === 429) {
          rateLimitCooldowns.set(requestKey, Date.now() + RATE_LIMIT_COOLDOWN);
        }

        setError(
          err.response?.data?.message ||
          err.message ||
          'Failed to fetch data'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      controller.abort(); // cancel request on unmount
    };
  }, [url]); // ❗ removed options from dependency

  return { data, loading, error, setData };
};
