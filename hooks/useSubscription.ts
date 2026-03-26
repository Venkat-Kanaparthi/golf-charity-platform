'use client';

import { useState } from 'react';
import { useUser } from './useUser';

export function useSubscription() {
  const { user, profile, loading } = useUser();
  const [isRedirecting, setIsRedirecting] = useState(false);

  const subscribe = async () => {
    if (!user || !profile) return;
    setIsRedirecting(true);
    try {
      const response = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, email: user.email }),
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Error initiating checkout', error);
      setIsRedirecting(false);
    }
  };

  const isSubscribed = profile?.subscriptionStatus === 'active';

  return { subscribe, isSubscribed, isLoading: loading || isRedirecting, profile };
}
