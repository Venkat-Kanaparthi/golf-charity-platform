'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { Charity } from '@/types/charity';

export default function OnboardingPage() {
  const { user, profile, loading } = useUser();
  const [charities, setCharities] = useState<Charity[]>([]);
  const [selectedCharity, setSelectedCharity] = useState('');
  const [contribution, setContribution] = useState(10);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function fetchCharities() {
      const { data } = await supabase.from('charities').select('*');
      if (data) setCharities(data);
    }
    fetchCharities();
  }, []);

  // Redirect if already setup
  useEffect(() => {
    if (!loading && profile?.charityId) {
      router.push('/dashboard');
    }
  }, [profile, loading, router]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    
    await supabase
      .from('users')
      .update({
        charity_id: selectedCharity,
        charity_contribution_percent: contribution
      })
      .eq('id', user.id);
      
    router.push('/dashboard');
  };

  if (loading) return null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-lg glass-card p-8 rounded-2xl">
        <h1 className="text-3xl font-bold mb-2">Final Step</h1>
        <p className="text-muted-foreground mb-6">Select a charity to support and your contribution percentage (minimum 10%).</p>

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Select Charity</label>
            <select
              required
              value={selectedCharity}
              onChange={(e) => setSelectedCharity(e.target.value)}
              className="w-full bg-input/50 border border-border rounded-lg px-4 py-3 text-foreground focus:ring-2 focus:ring-primary outline-none"
            >
              <option value="" disabled>Choose a charity...</option>
              {charities.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Contribution Percentage: {contribution}%</label>
            <input
              type="range"
              min="10"
              max="100"
              value={contribution}
              onChange={(e) => setContribution(parseInt(e.target.value))}
              className="w-full accent-primary"
            />
            <p className="text-xs text-muted-foreground mt-2 text-right">Minimum 10% required</p>
          </div>

          <button
            type="submit"
            disabled={saving || !selectedCharity}
            className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Complete Setup'}
          </button>
        </form>
      </div>
    </div>
  );
}
