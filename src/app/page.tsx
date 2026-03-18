import Link from "next/link";
import { getSession } from "@/lib/session";

export default async function Home() {
  const session = await getSession();

  return (
    <div className="flex flex-col items-center justify-center flex-1 text-center mt-20 md:mt-32 space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      
      <div className="space-y-6 max-w-3xl relative">
        <div className="absolute -inset-1 blur-3xl bg-gradient-to-r from-cyan-400 to-blue-600 opacity-20 rounded-full"></div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight relative text-white">
          Unleash Your <br />
          <span className="text-gradient">Ultimate Speed.</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 relative">
          The all-in-one platform for sprinters. Get personalized Kerala-style diet plans, daily stretching routines, and targeted 100m sprint workouts backed by science.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 relative z-10 hover:scale-105 transition-transform duration-300">
        {session?.userId ? (
          <Link href="/dashboard" className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-lg shadow-[0_0_40px_-10px_rgba(6,182,212,0.6)] transition-all">
            Go to Dashboard →
          </Link>
        ) : (
          <Link href="/login" className="px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-lg shadow-[0_0_40px_-10px_rgba(6,182,212,0.6)] transition-all">
            Start Your Journey →
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-24">
        <FeatureCard 
          icon="🏃" 
          title="Targeted Workouts" 
          desc="Custom 100m sprint training plans dynamically generated for beginners and intermediate athletes based on your current potential."
        />
        <FeatureCard 
          icon="🥥" 
          title="Kerala Diet Fuel" 
          desc="Nutrition suggestions featuring Appam, Puttu, and more, synchronized with your morning or evening exercise schedule for peak recovery."
        />
        <FeatureCard 
          icon="🧘" 
          title="Daily Stretching" 
          desc="Critical dynamic and static stretches curated to prevent injury, increase range of motion, and enhance explosive power."
        />
      </div>

    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: string, title: string, desc: string }) {
  return (
    <div className="glass-card p-8 flex flex-col items-center text-center space-y-4 relative group overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="text-5xl mb-2 filter drop-shadow-md group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-xl font-bold text-slate-100">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
