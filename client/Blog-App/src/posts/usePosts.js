import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { getPosts } from './api';

export function usePosts() {
  const [posts, setPosts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const pending = useRef(null);

  const reload = useCallback(async () => {
    pending.current?.abort();
    const request = new AbortController();
    pending.current = request;
    setLoading(true);
    setError(false);

    try {
      const result = await getPosts(request.signal);
      if (!request.signal.aborted) setPosts(result);
    } catch {
      if (!request.signal.aborted) setError(true);
    } finally {
      if (pending.current === request) {
        pending.current = null;
        setLoading(false);
      }
    }
  }, []);

  useFocusEffect(useCallback(() => {
    reload();
    return () => {
      pending.current?.abort();
      pending.current = null;
    };
  }, [reload]));

  return { posts, loading, error, reload };
}
