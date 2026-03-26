'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@/hooks/useUser';
import { supabase } from '@/lib/supabase/client';
import { simulateDraw, SimulationResult } from '@/lib/draw-engine/simulation';

export default function AdminDashboard() {
  const { user, profile, loading } = useUser();
  const [activeTab, setActiveTab] = useState('analytics');
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);

  // Admin lock
  if (!loading && profile?.role !== 'admin') {
    return <div className="p-10 text-center">Unauthorized. Admins only.</div>;
  }

  if (loading) return <div className="p-10">Loading Admin...</div>;

  const runSimulation = () => {
    // Simulate 1000 entries
    const result = simulateDraw(1000);
    setSimulationResult(result);
  };

  return (
    <div className="min-h-screen p-4 md:p-10 flex flex-col md:flex-row gap-8">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 space-y-2">
        <h2 className="text-2xl font-black mb-6 pl-3 tracking-wider">ADMIN</h2>
        {['analytics', 'users', 'draws', 'charities', 'winners'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all ${
              activeTab === tab 
                ? 'bg-primary text-primary-foreground' 
                : 'hover:bg-white/5 text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 space-y-6">
        
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold">Platform Overview</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-card p-6 rounded-2xl border-t-4 border-t-blue-500">
                <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-1">Total Users</p>
                <p className="text-3xl font-bold">1,402</p>
              </div>
              <div className="glass-card p-6 rounded-2xl border-t-4 border-t-green-500">
                <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-1">Active Subs</p>
                <p className="text-3xl font-bold">894</p>
              </div>
              <div className="glass-card p-6 rounded-2xl border-t-4 border-t-purple-500">
                <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-1">Prize Pool</p>
                <p className="text-3xl font-bold">$12,450</p>
              </div>
              <div className="glass-card p-6 rounded-2xl border-t-4 border-t-pink-500">
                <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-1">Total Donated</p>
                <p className="text-3xl font-bold">$34,890</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'draws' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold">Draw Engine Control</h1>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass-card p-6 rounded-2xl bg-gradient-to-br from-black/40 to-black/10 border-white/10">
                <h3 className="text-xl font-bold mb-4">Live Production Draw</h3>
                <p className="text-muted-foreground text-sm mb-6">Running this will permanently lock entries, generate the 5 winning numbers, calculate all tiers, and distribute the <strong className="text-white">$12,450</strong> prize pool.</p>
                <button className="bg-destructive hover:bg-destructive/80 text-white font-bold py-3 px-6 rounded-lg w-full transition-all mt-auto shadow-lg shadow-destructive/20 relative overflow-hidden group">
                  <span className="relative z-10">Execute Live Draw</span>
                  <div className="absolute inset-0 bg-white/20 transform scale-x-0 origin-left transition-transform group-hover:scale-x-100 z-0"></div>
                </button>
              </div>

              <div className="glass-card p-6 rounded-2xl border-primary/20 bg-primary/5">
                <h3 className="text-xl font-bold mb-4 text-primary">Simulation Sandbox</h3>
                <p className="text-muted-foreground text-sm mb-6">Test the math engine without writing to the database. Simulates 1,000 entries to preview the typical tier distribution.</p>
                <button onClick={runSimulation} className="bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30 font-bold py-3 px-6 rounded-lg w-full transition-all">
                  Run 1K Simulation
                </button>

                {simulationResult && (
                  <div className="mt-6 p-4 bg-black/40 rounded-xl border border-white/10 space-y-3 font-mono text-sm">
                    <p className="text-primary font-bold">Winning Numbers: <span className="text-white">{simulationResult.winningNumbers.join(', ')}</span></p>
                    <p>Entries: 1000</p>
                    <hr className="border-white/10" />
                    <p>Tier 1 (5 Matches): {simulationResult.tier1Winners}</p>
                    <p>Tier 2 (4 Matches): {simulationResult.tier2Winners}</p>
                    <p>Tier 3 (3 Matches): {simulationResult.tier3Winners}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {['users', 'charities', 'winners'].includes(activeTab) && (
          <div className="glass-card p-10 rounded-2xl flex flex-col items-center justify-center min-h-[400px] text-center">
            <h2 className="text-2xl font-bold mb-2 capitalize">{activeTab} Management</h2>
            <p className="text-muted-foreground">This module covers CRUD operations for the {activeTab} table.</p>
          </div>
        )}

      </main>

    </div>
  );
}
