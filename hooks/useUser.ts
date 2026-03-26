'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { User as DBUser } from '@/types/user';
import { useRouter } from 'next/navigation';

export function useUser() {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [profile, setProfile] = useState<DBUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      
      if (user) {
        const { data: profile, error } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single();
        if (error) {
          console.error("Supabase Profile Error:", error.message);
          setError(error.message);
        }
        if (profile) {
          setProfile({
            id: profile.id,
            email: profile.email,
            fullName: profile.full_name,
            stripeCustomerId: profile.stripe_customer_id,
            subscriptionStatus: profile.subscription_status,
            charityId: profile.charity_id,
            charityContributionPercent: profile.charity_contribution_percent,
            role: profile.role,
            createdAt: profile.created_at
          });
        }
      }
      setLoading(false);
    }

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return { user, profile, loading, error };
}
