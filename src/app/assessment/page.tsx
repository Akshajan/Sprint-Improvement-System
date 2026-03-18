import { saveProgress } from "@/actions/progress";

export default function AssessmentPage() {
  return (
    <div className="w-full flex-1 py-8 space-y-10 animate-in fade-in zoom-in-95 duration-500 max-w-4xl mx-auto">
      
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          New Assessment
        </h1>
        <p className="text-slate-400 text-lg">
          Provide your current metrics and goals to generate your custom Kerala diet and sprint training plan.
        </p>
      </div>

      <form action={saveProgress} className="glass p-8 md:p-12 rounded-3xl space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="space-y-6 relative z-10">
          <h2 className="text-xl font-bold flex items-center gap-2 border-b border-slate-700 pb-2">
            <span className="text-cyan-400">👤</span> Personal Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <InputField label="Age" name="age" type="number" placeholder="25" />
            <InputField label="Weight (kg)" name="weight" type="number" step="0.1" placeholder="70" />
            <InputField label="Height (cm)" name="height" type="number" step="0.1" placeholder="175" />
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          <h2 className="text-xl font-bold flex items-center gap-2 border-b border-slate-700 pb-2">
            <span className="text-blue-400">🏃</span> Running Stats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Assumed Speed (km/h)" name="speedKm" type="number" step="0.1" placeholder="15" />
            <InputField label="Avg Distance Daily (km)" name="avgDistance" type="number" step="0.1" placeholder="5" />
            <InputField label="Avg Time for Daily Run (e.g. 30 min)" name="runTime" type="text" placeholder="30 min" />
            <InputField label="Calories Burned (approx)" name="calories" type="number" placeholder="400" />
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          <h2 className="text-xl font-bold flex items-center gap-2 border-b border-slate-700 pb-2">
            <span className="text-yellow-400">⚡</span> Sprint Goals
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Current Best 100m (seconds)" name="best100m" type="number" step="0.01" placeholder="14.5" />
            <InputField label="Goal 100m (seconds)" name="goal100m" type="number" step="0.01" placeholder="12.0" />
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          <h2 className="text-xl font-bold flex items-center gap-2 border-b border-slate-700 pb-2">
            <span className="text-green-400">🥗</span> Lifestyle & Diet
          </h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">When do you usually workout?</label>
              <select name="workoutTime" required className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all appearance-none cursor-pointer">
                <option value="morning">Morning</option>
                <option value="evening">Evening / Night</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Current Daily Food Habits (Brief description)</label>
              <textarea name="foodDaily" required rows={3} placeholder="Example: Dosa for breakfast, Rice for lunch, Chapati for dinner..." className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all resize-none"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Current Workout Routine (Brief description)</label>
              <textarea name="currentWorkout" required rows={3} placeholder="Example: PPL split 4 days a week, 2 days light jogging..." className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all resize-none"></textarea>
            </div>
          </div>
        </div>

        <div className="pt-6 relative z-10">
          <button
            type="submit"
            className="w-full flex justify-center py-4 px-4 font-bold rounded-xl text-slate-900 bg-cyan-500 hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all shadow-[0_0_30px_-5px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_-5px_rgba(6,182,212,0.6)] text-lg"
          >
            Generate My Plan
          </button>
        </div>

      </form>

    </div>
  );
}

function InputField({ label, name, type, step, placeholder }: { label: string, name: string, type: string, step?: string, placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-slate-300 mb-2">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        step={step}
        placeholder={placeholder}
        required
        className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all shadow-inner"
      />
    </div>
  );
}
