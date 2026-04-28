import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Eye, BarChart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="max-w-5xl mx-auto py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <span className="px-4 py-1.5 rounded-full bg-violet-500/10 text-violet-400 text-sm font-medium border border-violet-500/20 mb-6 inline-block">
          Ontology-Driven Cognitive Modeling
        </span>
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
          The Geometry of <br /> Human Time Perception
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          ChronoMind uses semantic reasoning to bridge the gap between actual clock time and subjective experience. Model complex cognitive states and predict perceived duration with semantic precision.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/predict" className="glass-button-primary flex items-center gap-2 group">
            Launch Engine <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/ontology" className="glass-button-secondary">
            Explore Ontology
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        {[
          { icon: <Zap className="text-amber-400" />, title: "Semantic Reasoning", desc: "Infers psychological states using OWL/SWRL logic rules." },
          { icon: <Eye className="text-blue-400" />, title: "Explainability", desc: "Provides clear inference traces for every duration prediction." },
          { icon: <BarChart className="text-emerald-400" />, title: "Analytics Lab", desc: "Visualize the relationship between emotion and perception." }
        ].map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + (i * 0.1) }}
            className="glass-panel p-8 hover:bg-white/10 group cursor-default"
          >
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
            <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="glass-panel p-12 bg-gradient-to-br from-violet-600/10 to-blue-600/10 border-violet-500/20"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-white">Subjective Dilation</h2>
            <p className="text-slate-400 mb-6 text-lg">
              Humans don't perceive time linearly. Stress, boredom, and flow states warp our perception. ChronoMind captures this through a multi-dimensional ontology of cognitive load and attention.
            </p>
            <div className="space-y-4">
              {['Flow State Compression', 'Stress Induced Dilation', 'Attention Deficit Drift'].map((t, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-300">
                  <div className="w-1.5 h-1.5 bg-violet-500 rounded-full" />
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <div className="absolute inset-0 bg-violet-500/20 blur-3xl rounded-full" />
             <img 
               src="https://images.unsplash.com/photo-1501139083538-0139583c060f?auto=format&fit=crop&q=80&w=1000" 
               alt="Time Perception" 
               className="relative rounded-2xl border border-white/10 shadow-2xl animate-float"
             />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
