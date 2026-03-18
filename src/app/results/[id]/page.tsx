import { getProgressEntry } from "@/actions/progress";
import { notFound } from "next/navigation";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function ResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const entry = await getProgressEntry(resolvedParams.id);
  
  if (!entry) {
    return notFound();
  }

  const { diet, workout, stretching, score, feedback, keepCurrent } = JSON.parse(entry.recommendation);

  return (
    <div className="w-full flex-1 py-8 space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 glass p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-2">
          <h1 className="text-3xl font-extrabold text-white tracking-tight text-gradient">Your Custom Plan</h1>
          <p className="text-slate-400 text-sm">Targeting {entry.goal100m}s 100m sprint.</p>
        </div>
        <Link 
          href="/dashboard" 
          className="relative z-10 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-xl transition-all flex items-center gap-2"
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sprint Training Plan */}
        {/* Sprint Training Plan */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="flex gap-4 items-center justify-between border-b border-slate-800 pb-2">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="text-blue-500">🏃</span> {workout.level} Sprint Plan
            </h2>
            <div className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
               <span className="text-xs text-slate-400">Lifestyle Score:</span>
               <span className={`text-sm font-bold ${score >= 85 ? 'text-green-400' : score >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{score}/100</span>
            </div>
          </div>
          
          {feedback && (
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/50 rounded-xl text-yellow-200 text-sm">
              ⚠️ {feedback}
            </div>
          )}

          {keepCurrent && (
            <div className="p-5 bg-green-500/10 border border-green-500/30 rounded-xl space-y-3">
              <h3 className="text-lg font-bold text-green-400 flex items-center gap-2">⭐ Keep Your Current Routine!</h3>
              <p className="text-slate-300 text-sm">Your lifestyle score is exceptional ({score}/100). You are already doing a fantastic job with your diet and workout. We highly recommend you continue with your current routine:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                 <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                    <span className="block text-xs text-slate-400 mb-1">Current Diet</span>
                    <span className="text-sm text-slate-200">{entry.foodDaily}</span>
                 </div>
                 <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-800">
                    <span className="block text-xs text-slate-400 mb-1">Current Workout</span>
                    <span className="text-sm text-slate-200">{entry.currentWorkout}</span>
                 </div>
              </div>
              <p className="text-slate-400 text-xs italic pt-2">You can optionally supplement it with our structured Sprint plan below.</p>
            </div>
          )}

          <p className="text-slate-400 italic text-sm">{workout.focus}</p>
          
          <div className="grid gap-4">
            {workout.schedule.map((dayPlan: any, i: number) => (
              <div key={i} className="glass-card p-5 flex flex-col md:flex-row gap-4 border-l-4 border-l-blue-500">
                <div className="md:w-32 flex-shrink-0">
                  <p className="font-bold text-white">{dayPlan.day}</p>
                  <p className="text-xs text-blue-400 font-medium">{dayPlan.type}</p>
                </div>
                <div className="text-slate-300 text-sm leading-relaxed">
                  {dayPlan.plan}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Diet & Stretching Column */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Diet Plan */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2 border-b border-slate-800 pb-2">
              <span className="text-green-500">🥥</span> Kerala Diet
            </h2>
            
            <div className="glass p-6 rounded-2xl space-y-4">
              <MealRow title="Pre-Workout" desc={diet.preWorkout} />
              <MealRow title="Breakfast" desc={diet.breakfast} />
              <MealRow title="Lunch" desc={diet.lunch} />
              <MealRow title="Post-Workout" desc={diet.postWorkout} highlight />
              <MealRow title="Dinner" desc={diet.dinner} />
              
              <div className="pt-4 mt-4 border-t border-slate-700/50">
                <p className="text-xs text-slate-400 italic">"{diet.guidance}"</p>
              </div>
            </div>
          </div>

          {/* Stretching */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2 border-b border-slate-800 pb-2">
              <span className="text-yellow-500">🧘</span> Stretch Routine
            </h2>
            
            <div className="glass p-6 rounded-2xl space-y-4">
              <div>
                <h3 className="text-sm font-bold text-white mb-3">Dynamic (Warm-up)</h3>
                <ul className="space-y-2">
                  {stretching.dynamic.map((s: any, i: number) => (
                    <li key={i} className="text-sm text-slate-300 flex justify-between">
                      <span>• {s.name}</span> <span className="text-slate-500">{s.duration}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-slate-700/50">
                <h3 className="text-sm font-bold text-white mb-3">Static (Cool-down)</h3>
                <ul className="space-y-2">
                  {stretching.static.map((s: any, i: number) => (
                    <li key={i} className="text-sm text-slate-300 flex justify-between">
                      <span>• {s.name}</span> <span className="text-slate-500">{s.duration}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
        
      </div>

    </div>
  );
}

function MealRow({ title, desc, highlight = false }: { title: string, desc: string, highlight?: boolean }) {
  return (
    <div className={`flex flex-col gap-1 ${highlight ? "bg-slate-700/30 -mx-4 px-4 py-2 rounded-lg border-l-2 border-green-400" : ""}`}>
      <span className="text-xs font-bold text-green-400 uppercase tracking-wider">{title}</span>
      <span className="text-sm text-slate-200">{desc}</span>
    </div>
  );
}
