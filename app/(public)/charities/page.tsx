'use client';

import Link from 'next/link';
import { useUser } from '@/hooks/useUser';

export default function CharitiesPage() {
  const { user } = useUser();
  const charities = [
    {
      id: 1,
      name: "Kids Play Golf",
      description: "Providing golf equipment and lessons to underprivileged youth.",
      allocation: "40%",
      donated: "$960,000",
      image: "🏌️‍♂️"
    },
    {
      id: 2,
      name: "Green Horizons",
      description: "Environmental conservation for sustainable golf courses.",
      allocation: "30%",
      donated: "$720,000",
      image: "🌳"
    },
    {
      id: 3,
      name: "Veterans on the Green",
      description: "Golf rehabilitation programs for injured veterans.",
      allocation: "30%",
      donated: "$720,000",
      image: "⭐"
    }
  ];

  return (
    <div className="min-h-screen font-sans flex flex-col pt-24 pb-12 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10 space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <Link href="/" className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors mb-4">
            ← Back to Home
          </Link>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight">
            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Impact</span> We Make
          </h1>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            Every subscription and every score on our platform directly contributes to these vetted charitable organizations. Together, we are changing lives through golf.
          </p>
        </div>

        {/* Global Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-8 rounded-3xl text-center border-t border-white/10">
            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">Total Donated</p>
            <p className="text-5xl font-black">$2.4M</p>
          </div>
          <div className="glass-card p-8 rounded-3xl text-center border-t border-white/10">
            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">Active Charities</p>
            <p className="text-5xl font-black">45+</p>
          </div>
          <div className="glass-card p-8 rounded-3xl text-center border-t border-white/10">
            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">Lives Impacted</p>
            <p className="text-5xl font-black">150k+</p>
          </div>
        </div>

        {/* Featured Charities List */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold border-b border-white/10 pb-4">Featured Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            {charities.map(charity => (
              <div key={charity.id} className="glass-card p-8 rounded-3xl flex flex-col relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                <div className="absolute top-0 right-0 p-6 text-6xl opacity-20 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                  {charity.image}
                </div>
                <div className="relative z-10 flex-1">
                  <div className="inline-block px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-bold mb-4 tracking-wider">
                    {charity.allocation} of Funds
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{charity.name}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {charity.description}
                  </p>
                </div>
                <div className="mt-auto relative z-10">
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Total Contribution</p>
                  <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
                    {charity.donated}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="glass-card p-12 rounded-3xl text-center relative overflow-hidden border border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl font-extrabold tracking-tight">Ready to join the movement?</h2>
            <p className="text-xl text-muted-foreground">
              Your golf game can be more than just a pastime. Make it a force for good.
            </p>
            {user ? (
              <Link 
                href="/dashboard" 
                className="inline-block bg-primary text-primary-foreground font-bold px-10 py-5 rounded-xl text-xl hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link 
                href="/signup" 
                className="inline-block bg-primary text-primary-foreground font-bold px-10 py-5 rounded-xl text-xl hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20"
              >
                Subscribe & Contribute
              </Link>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
