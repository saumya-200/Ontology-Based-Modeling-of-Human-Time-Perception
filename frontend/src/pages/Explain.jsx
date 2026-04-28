import React from 'react';
import { motion } from 'framer-motion';
import { Info, ShieldCheck, Zap, AlertCircle, FileSearch, Network } from 'lucide-react';

const Explain = () => {
  const rules = [
    { 
      id: "Rule 1", 
      title: "Boredom Dilation", 
      logic: "IF Event(?e) AND evokesEmotion(?e, Boredom) AND demandsAttention(?e, Low) THEN classify(BoredomDrivenLongEvent)",
      impact: "Increases Perceived Duration (x1.5 - x2.0)"
    },
    { 
      id: "Rule 2", 
      title: "Flow Compression", 
      logic: "IF Event(?e) AND demandsAttention(?e, FlowState) THEN classify(FlowCompressionEvent)",
      impact: "Decreases Perceived Duration (x0.5 - x0.8)"
    },
    { 
      id: "Rule 3", 
      title: "Stress Dilation", 
      logic: "IF stressLevel > 7 THEN classify(StressInducedSlowEvent)",
      impact: "Increases Perceived Duration (x1.2 - x1.5)"
    },
    { 
      id: "Rule 4", 
      title: "Highly Immersive", 
      logic: "IF ActivityType(Challenging) AND Attention(High) AND Emotion(Joy) THEN classify(HighlyImmersiveEvent)",
      impact: "Significant Compression (x0.6)"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-white mb-2">Explainability Engine</h1>
        <p className="text-slate-400 text-lg">Understanding the semantic logic behind temporal perception warping.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="glass-panel p-8">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <ShieldCheck size={24} className="text-emerald-400" />
            Inference Principles
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center shrink-0">
                <Zap size={20} className="text-violet-400" />
              </div>
              <div>
                <h3 className="font-bold text-slate-200">Semantic Mapping</h3>
                <p className="text-sm text-slate-400">Classifies events into behavioral archetypes using the ChronoMind Ontology Classes.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                <FileSearch size={20} className="text-blue-400" />
              </div>
              <div>
                <h3 className="font-bold text-slate-200">Traceability</h3>
                <p className="text-sm text-slate-400">Every prediction is backed by a specific SWRL rule or Python inference fallback.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                <Network size={20} className="text-amber-400" />
              </div>
              <div>
                <h3 className="font-bold text-slate-200">Multimodal Logic</h3>
                <p className="text-sm text-slate-400">Combines discrete ontology classes with continuous data properties (stress, engagement).</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel p-8 bg-violet-600/5">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Info size={24} className="text-violet-400" />
            Why use Ontology?
          </h2>
          <p className="text-slate-400 leading-relaxed mb-6">
            Traditional ML models are black-boxes. For psychological modeling like time perception, we need **symbolic AI** to capture the nuance of "meaning".
          </p>
          <div className="p-4 rounded-xl bg-black/40 border border-white/5 font-mono text-xs text-slate-500">
             &lt;Event rdf:ID="Lecture"&gt; <br />
             &nbsp;&nbsp;&lt;evokesEmotion rdf:resource="#Boredom"/&gt; <br />
             &nbsp;&nbsp;&lt;demandsAttention rdf:resource="#LowAttention"/&gt; <br />
             &lt;/Event&gt; <br />
             <span className="text-emerald-500">-- Reasoner Inferred: BoredomDrivenLongEvent --</span>
          </div>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-white mb-6">Active Rule Repository</h2>
      <div className="space-y-4">
        {rules.map((rule, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 border-l-4 border-l-violet-600"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-bold text-white">{rule.title}</h3>
              <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-slate-500 uppercase">{rule.id}</span>
            </div>
            <div className="bg-black/20 p-4 rounded-lg mb-4">
              <code className="text-sm text-violet-300 break-all">{rule.logic}</code>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-slate-300 font-medium">{rule.impact}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Explain;
