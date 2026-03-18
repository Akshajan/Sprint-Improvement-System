import { getProgressHistory } from "@/actions/progress";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import type { ProgressEntry } from "@prisma/client";

export default async function DashboardPage() {
  const history = await getProgressHistory();

  return (
    <div className="w-full flex-1 py-8 space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 glass p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-2">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Your Dashboard</h1>
          <p className="text-slate-400">Track your progress and generate new training plans.</p>
        </div>
        <Link 
          href="/assessment" 
          className="relative z-10 px-6 py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-200 transition-all shadow-xl shadow-white/10 flex items-center gap-2 group"
        >
          <span className="text-xl group-hover:rotate-90 transition-transform">⚙️</span>
          New Assessment
        </Link>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-3 border-b border-slate-800 pb-4">
          <span className="text-cyan-400">🕒</span> History
        </h2>
        
        {history.length === 0 ? (
          <div className="text-center py-16 text-slate-500 flex flex-col items-center gap-4 glass-card p-10">
            <span className="text-6xl grayscale opacity-50">🏃‍♂️</span>
            <p className="text-lg">No assessments found. Run your first assessment!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {history.map((entry: ProgressEntry) => (
              <Link 
                href={`/results/${entry.id}`} 
                key={entry.id}
                className="glass-card p-6 flex flex-col gap-4 group hover:bg-slate-800/60"
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-cyan-400 group-hover:text-cyan-300 transition-colors">
                      {formatDistanceToNow(new Date(entry.createdAt), { addSuffix: true })}
                    </p>
                    <p className="text-xs text-slate-500">{new Date(entry.createdAt).toLocaleDateString()}</p>
                  </div>
                  <span className="text-slate-600 group-hover:text-white transition-colors">↗</span>
                </div>
                
                <div className="space-y-2 border-t border-slate-700/50 pt-4 mt-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Speed (km/h)</span>
                    <span className="text-white font-medium">{entry.speedKm}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">100m Best</span>
                    <span className="text-white font-medium">{entry.best100m}s</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">100m Goal</span>
                    <span className="text-white font-medium">{entry.goal100m}s</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
