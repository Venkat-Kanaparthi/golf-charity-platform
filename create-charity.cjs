const fs = require('fs');
const path = require('path');

const p = 'c:/golf-charity-platform/app/(public)/charities/page.tsx';

fs.mkdirSync(path.dirname(p), { recursive: true });

fs.writeFileSync(p, \`import Link from 'next/link';

export default function CharitiesPage() {
  const mockCharities = [
    { name: 'Global Water Initiative', focus: 'Clean Water', amount: '$425,000' },
    { name: 'Education For All', focus: 'Youth Education', amount: '$310k' },
    { name: 'Wildlife Conservation', focus: 'Animal Protection', amount: '$290k' },
    { name: 'Local Food Banks', focus: 'Community', amount: '$150k' },
  ];

  return (
    <div className="min-h-screen p-6 md:p-12 font-sans max-w-6xl mx-auto">
      <nav className="flex justify-between items-center mb-16">
        <Link href="/" className="text-2xl font-black tracking-tight">CLUB<span className="text-primary">CHARITY</span></Link>
        <Link href="/login" className="text-sm font-bold uppercase tracking-wider hover:text-primary transition-colors">Sign In</Link>
      </nav>

      <header className="mb-16">
        <h1 className="text-5xl font-extrabold mb-4">Our Impact Partners</h1>
        <p className="text-xl text-muted-foreground max-w-2xl">
          By joining the club, your subscription actively fuels these incredible organizations. 
          You decide exactly where your contribution goes.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
        {mockCharities.map((charity, i) => (
          <div key={i} className="glass-card p-8 rounded-2xl group border border-white/5 hover:border-white/20 transition-all cursor-pointer">
            <div className="flex justify-between items-start mb-12">
              <span className="text-xs font-bold uppercase tracking-wider border border-white/20 px-3 py-1 rounded-full text-muted-foreground group-hover:text-white transition-colors">{charity.focus}</span>
              <span className="text-primary font-bold">Verified</span>
            </div>
            
            <h2 className="text-3xl font-bold mb-2 group-hover:text-primary transition-colors">{charity.name}</h2>
            <p className="text-xl text-muted-foreground font-light mb-8">
              Helping communities around the world thrive by providing essential resources.
            </p>
            
            <div className="flex items-center justify-between border-t border-white/10 pt-6">
              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold mb-1">Total Funded Via Club</p>
                <p className="text-2xl font-black">{charity.amount}</p>
              </div>
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                ->
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-20 text-center pb-20">
         <Link href="/signup" className="inline-block bg-primary text-primary-foreground font-bold px-10 py-5 rounded-xl text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-white/10">
            Join & Support a Cause
         </Link>
      </div>
    </div>
  );
}
\`);
