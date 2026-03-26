'use client';

import Link from 'next/link';
import { useUser } from '@/hooks/useUser';

export default function HomePage() {
  const { user } = useUser();

  return (
    <div className="min-h-screen font-sans flex flex-col justify-center">
      {/* Navigation */}
      <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-50">
        <div className="text-2xl font-black tracking-tight">CLUB<span className="text-primary">CHARITY</span></div>
        <div className="space-x-6 font-medium text-sm hidden md:block text-muted-foreground">
          <Link href="/charities" className="hover:text-white transition-colors">Impact</Link>
          {user ? (
            <Link href="/dashboard" className="text-primary hover:text-primary/80 transition-colors font-bold">Dashboard</Link>
          ) : (
            <>
              <Link href="/login" className="hover:text-white transition-colors">Sign In</Link>
              <Link href="/signup" className="text-primary hover:text-primary/80 transition-colors">Join the Club</Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative flex-1 flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        
        {/* Abstract Dark Premium Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px]"></div>
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]"></div>
        </div>

        <div className="relative z-10 max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          
          <div className="inline-flex items-center px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-4 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
            Current Prize Pool: <strong className="ml-1 text-white">$12,450</strong>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            Play Golf. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">Change Lives.</span> <br />
            Win the Jackpot.
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light">
            An exclusive club where your golf scores and subscription turn into massive donations and high-stakes monthly draws.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            {user ? (
              <Link 
                href="/dashboard" 
                className="bg-primary text-primary-foreground font-bold px-8 py-4 rounded-xl text-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-white/10"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link 
                href="/signup" 
                className="bg-primary text-primary-foreground font-bold px-8 py-4 rounded-xl text-lg hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-white/10"
              >
                Start Your Legacy
              </Link>
            )}
            <Link 
              href="/charities" 
              className="bg-transparent border border-white/20 text-white font-bold px-8 py-4 rounded-xl text-lg hover:bg-white/5 transition-all"
            >
              See the Impact
            </Link>
          </div>
        </div>
      </main>

      {/* Stats Bar */}
      <div className="relative z-10 border-t border-white/10 bg-black/20 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/5">
          <div>
            <div className="text-3xl font-black mb-1">$2.4M</div>
            <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Donated</div>
          </div>
          <div>
            <div className="text-3xl font-black mb-1">45+</div>
            <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Charities</div>
          </div>
          <div>
            <div className="text-3xl font-black mb-1">$850k</div>
            <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Won</div>
          </div>
          <div>
            <div className="text-3xl font-black mb-1">10k+</div>
            <div className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Members</div>
          </div>
        </div>
      </div>
    </div>
  );
}
