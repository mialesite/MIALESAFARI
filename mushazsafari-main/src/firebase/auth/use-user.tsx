
'use client';

import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';

/**
 * The auth SDK is roughly 330 KB of source and only two things need it: the admin
 * console, and the staff check that lets an editor see inactive rows on three
 * public list pages. It is loaded after first paint rather than in the critical
 * bundle, so until it lands the caller sees the signed-out state, which is what a
 * visitor sees anyway.
 */
export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    let unsubscribe: (() => void) | undefined;

    import('firebase/auth')
      .then(({ getAuth, onAuthStateChanged }) => {
        if (!mounted) return;
        unsubscribe = onAuthStateChanged(getAuth(), (next) => {
          if (!mounted) return;
          setUser(next);
          setLoading(false);
        });
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
      unsubscribe?.();
    };
  }, []);

  return { user, loading };
}
