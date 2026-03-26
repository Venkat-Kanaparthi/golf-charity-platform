'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';
import { useSubscription } from '@/hooks/useSubscription';
import { supabase } from '@/lib/supabase/client';
import { Score } from '@/types/score';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, profile, loading, error: profileError } = useUser();
  const { subscribe, isSubscribed, isLoading: isSubLoading } = useSubscription();

  const [scores, setScores] = useState<Score[]>([]);
  const [newScore, setNewScore] = useState<string>('');
  const [submittingScore, setSubmittingScore] = useState(false);
  const [scoreError, setScoreError] = useState('');

  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (user) {
      fetchScores();
    }
  }, [user, loading, router]);

  const fetchScores = async () => {
    const { data } = await supabase
      .from('scores')
      .select('*')
      .eq('user_id', user!.id)
      .order('date_played', { ascending: false })
      .limit(5);

    if (data) {
      setScores(data.map((item: any) => ({
        id: item.id,
        userId: item.user_id,
        score: item.score,
        datePlayed: item.date_played,
        createdAt: item.created_at
      })));
    }
  };

  const handleScoreSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setScoreError('');
    const scoreVal = parseInt(newScore);

    if (isNaN(scoreVal) || scoreVal < 1 || scoreVal > 45) {
      setScoreError('Score must be between 1 and 45.');
      return;
    }

    setSubmittingScore(true);
    
    // In a real app we'd call an API to utilize rollingScores.ts
    // For now we assume strict client/server RLS handling is acceptable for demo,
    // but the implementation plan says this goes to /app/api/scores/route.ts
    const res = await fetch('/api/scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user!.id, score: scoreVal, datePlayed: new Date().toISOString().split('T')[0] })
    });

    if (!res.ok) {
      const msg = await res.text();
      setScoreError(msg);
    } else {
      setNewScore('');
      fetchScores();
    }
    setSubmittingScore(false);
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen p-4 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Navbar */}
        <nav className="flex justify-between items-center pb-8 border-b border-white/5 mb-8">
          <Link href="/" className="text-2xl font-black tracking-tight hover:opacity-80 transition-opacity">
            CLUB<span className="text-primary">CHARITY</span>
          </Link>
          <button 
            onClick={async () => { await supabase.auth.signOut(); router.push('/'); }} 
            className="px-4 py-2 rounded-lg text-sm font-bold bg-white/5 hover:bg-white/10 transition-colors"
          >
            Sign Out
          </button>
        </nav>

        {profileError && (
          <div className="bg-red-500/20 border border-red-500 text-red-100 p-4 rounded-xl font-mono text-sm mb-6">
            <strong>Profile Load Error:</strong> {profileError}
          </div>
        )}

        {/* Header */}
        <header className="flex justify-between items-end pb-8 border-b border-white/10">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground mt-2">Welcome back, {profile?.fullName}</p>
          </div>
          <div className="text-right">
            <span className="text-sm text-muted-foreground block mb-1">Status</span>
            {isSubscribed ? (
              <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold border border-green-500/30">Active</span>
            ) : (
              <span className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm font-semibold border border-red-500/30">Inactive</span>
            )}
          </div>
        </header>

        {/* Top Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-2">Subscription</h3>
            {isSubscribed ? (
              <p className="text-2xl font-bold">Active Member</p>
            ) : (
              <div>
                <p className="text-xl font-bold mb-4">Not Subscribed</p>
                <button 
                  onClick={subscribe}
                  disabled={isSubLoading}
                  className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold w-full hover:opacity-90 transition-opacity"
                >
                  Subscribe to Enter Draw
                </button>
              </div>
            )}
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-2">Current Prize Pool</h3>
            <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              $12,450
            </p>
            <p className="text-sm text-muted-foreground mt-2">Next draw in 14 days</p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-2">Charity Impact</h3>
            <p className="text-2xl font-bold">{profile?.charityContributionPercent}% Donated</p>
            <p className="text-sm text-muted-foreground mt-2">$240.00 Total Donated</p>
          </div>
        </div>

        {/* Scores & Entries */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="glass-card p-6 rounded-2xl flex flex-col">
            <h2 className="text-2xl font-bold mb-6">Recent Scores</h2>
            
            <form onSubmit={handleScoreSubmit} className="flex gap-4 mb-6">
              <input 
                type="number" 
                value={newScore}
                onChange={(e) => setNewScore(e.target.value)}
                placeholder="Score (1-45)" 
                className="flex-1 bg-input/50 border border-border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primary text-foreground"
              />
              <button 
                type="submit" 
                disabled={submittingScore}
                className="bg-secondary text-secondary-foreground font-semibold px-6 py-2 rounded-lg border border-border hover:bg-secondary/80 disabled:opacity-50"
              >
                Add
              </button>
            </form>
            {scoreError && <p className="text-red-400 text-sm mb-4">{scoreError}</p>}

            <div className="space-y-3 flex-1 overflow-auto">
              {scores.length === 0 ? (
                <p className="text-muted-foreground italic">No scores submitted yet.</p>
              ) : (
                scores.map(s => (
                  <div key={s.id} className="flex justify-between items-center p-4 bg-black/20 rounded-xl border border-white/5">
                    <span className="font-medium text-lg">{s.score} pts</span>
                    <span className="text-sm text-muted-foreground">{new Date(s.datePlayed).toLocaleDateString()}</span>
                  </div>
                ))
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-4 text-center">We only keep your latest 5 scores active for the draw entries.</p>
          </div>

          <div className="glass-card p-6 rounded-2xl flex flex-col">
            <h2 className="text-2xl font-bold mb-6">Your Draw Entries</h2>
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-black/20 rounded-xl border border-white/5">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 border border-primary/30">
                <span className="text-2xl">🎟️</span>
              </div>
              <h3 className="text-xl font-bold mb-2">3 Entries Secured</h3>
              <p className="text-muted-foreground">Your subscription and recent scores have earned you 3 entries in the upcoming $12,450 draw.</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
