import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Send, Loader2, Info, Clock, AlertCircle } from 'lucide-react';
import { predictDuration } from '../api';

const Prediction = () => {
  const [formData, setFormData] = useState({
    event: 'WorkEvent',
    emotion: 'Boredom',
    attention: 'LowAttention',
    context: 'Alone',
    activityType: 'Repetitive',
    stressLevel: 5,
    engagementScore: 5,
    actualMinutes: 30
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const options = {
    events: ["AcademicEvent", "EntertainmentEvent", "WaitingEvent", "WorkEvent", "SocialEvent", "ExerciseEvent", "RoutineTask"],
    emotions: ["Boredom", "Anxiety", "Excitement", "Joy", "Stress", "Curiosity", "Frustration", "Calmness"],
    attentions: ["LowAttention", "ModerateAttention", "HighAttention", "FlowState"],
    contexts: ["Alone", "Social", "Noisy", "Quiet", "DeadlinePressure", "RelaxedEnvironment", "UncertainSituation"],
    activities: ["Passive", "Interactive", "Challenging", "Repetitive", "Creative", "Idle"]
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await predictDuration(formData);
      setResult(data);
    } catch (err) {
      setError("Failed to connect to reasoning engine. Is the backend running?");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Perception Inference Engine</h1>
        <p className="text-slate-400 text-lg">Input cognitive parameters to simulate subjective time warping.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Panel */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1 glass-panel p-6"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Event Category</label>
              <select 
                value={formData.event}
                onChange={(e) => setFormData({...formData, event: e.target.value})}
                className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-violet-500 outline-none"
              >
                {options.events.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Emotion</label>
                <select 
                  value={formData.emotion}
                  onChange={(e) => setFormData({...formData, emotion: e.target.value})}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-violet-500 outline-none"
                >
                  {options.emotions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Attention</label>
                <select 
                  value={formData.attention}
                  onChange={(e) => setFormData({...formData, attention: e.target.value})}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-violet-500 outline-none"
                >
                  {options.attentions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Actual Minutes: {formData.actualMinutes}</label>
              <input 
                type="range" min="1" max="240" 
                value={formData.actualMinutes}
                onChange={(e) => setFormData({...formData, actualMinutes: parseInt(e.target.value)})}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Stress (1-10)</label>
                <input 
                  type="number" min="1" max="10"
                  value={formData.stressLevel}
                  onChange={(e) => setFormData({...formData, stressLevel: parseFloat(e.target.value)})}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Engagement</label>
                <input 
                  type="number" min="1" max="10"
                  value={formData.engagementScore}
                  onChange={(e) => setFormData({...formData, engagementScore: parseFloat(e.target.value)})}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-white outline-none"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full glass-button-primary flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Brain size={20} />}
              Run Reasoning
            </button>
          </form>
        </motion.div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            {!result && !error && !loading && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-12 text-center border-dashed border-white/5 flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 text-slate-500">
                  <Info size={32} />
                </div>
                <h3 className="text-xl font-medium text-slate-300 mb-2">Awaiting Parameters</h3>
                <p className="text-slate-500">Configure the event details and click "Run Reasoning" to see the semantic inference.</p>
              </motion.div>
            )}

            {error && (
               <motion.div 
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-8 bg-red-500/5 border-red-500/20 text-red-400 flex items-start gap-4"
              >
                <AlertCircle size={24} className="shrink-0" />
                <div>
                  <h3 className="font-bold mb-1">Execution Error</h3>
                  <p>{error}</p>
                </div>
              </motion.div>
            )}

            {result && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="glass-panel p-8 bg-gradient-to-r from-violet-600/20 to-blue-600/20">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <p className="text-sm font-medium text-violet-400 uppercase tracking-wider mb-1">Inferred Classification</p>
                      <h2 className="text-4xl font-bold text-white">{result.eventClass.replace(/([A-Z])/g, ' $1').trim()}</h2>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-500 mb-1">Perception Ratio</p>
                      <p className={`text-4xl font-mono font-bold ${result.perceptionRatio > 1 ? 'text-red-400' : 'text-emerald-400'}`}>
                        x{result.perceptionRatio.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                      <p className="text-xs text-slate-500 mb-1">Clock Time</p>
                      <p className="text-xl font-bold text-white flex items-center gap-2">
                        <Clock size={16} /> {formData.actualMinutes}m
                      </p>
                    </div>
                    <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                      <p className="text-xs text-slate-500 mb-1">Perceived Time</p>
                      <p className="text-xl font-bold text-white flex items-center gap-2">
                        <Brain size={16} /> {Math.round(formData.actualMinutes * result.perceptionRatio)}m
                      </p>
                    </div>
                    <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                      <p className="text-xs text-slate-500 mb-1">Intensity</p>
                      <p className="text-xl font-bold text-white">{formData.engagementScore}/10</p>
                    </div>
                    <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                      <p className="text-xs text-slate-500 mb-1">Magnitude</p>
                      <p className="text-xl font-bold text-white">{result.predictedPerceivedDuration}</p>
                    </div>
                  </div>
                </div>

                <div className="glass-panel p-8">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Info size={18} className="text-violet-400" />
                    Reasoning Explanation
                  </h3>
                  <div className="bg-white/5 p-4 rounded-lg border border-white/5 font-mono text-sm text-slate-300 leading-relaxed">
                    {result.explanation}
                    <div className="mt-4 pt-4 border-t border-white/5 text-xs text-slate-500 italic">
                      Logic Path: {result.ontologyPath} &gt; SWRL Rule Inference &gt; Individual Classification
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Prediction;
