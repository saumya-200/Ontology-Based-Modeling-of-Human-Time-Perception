import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar,
  LineChart, Line
} from 'recharts';
import { BarChart3, PieChart as PieIcon, Activity, TrendingUp } from 'lucide-react';
import { generateSyntheticData } from '../api';

const COLORS = ['#7c3aed', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#6366f1'];

const Analytics = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await generateSyntheticData();
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Aggregate data for charts
  const getAggregatedByEmotion = () => {
    const agg = {};
    data.forEach(d => {
      if (!agg[d.Emotion]) agg[d.Emotion] = { name: d.Emotion, count: 0, avgRatio: 0 };
      agg[d.Emotion].count += 1;
      agg[d.Emotion].avgRatio += d.PerceptionRatio;
    });
    return Object.values(agg).map(v => ({ ...v, avgRatio: (v.avgRatio / v.count).toFixed(2) }));
  };

  const getAggregatedByEvent = () => {
    const agg = {};
    data.forEach(d => {
      if (!agg[d.Event]) agg[d.Event] = { name: d.Event.replace('Event', ''), value: 0 };
      agg[d.Event].value += 1;
    });
    return Object.values(agg);
  };

  if (loading) return <div className="flex items-center justify-center h-full"><Activity className="animate-spin text-violet-500" /></div>;

  return (
    <div className="max-w-6xl mx-auto pb-12">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
        <p className="text-slate-400">Visualization of temporal perception distributions across emotional and cognitive states.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Total Samples", value: data.length, icon: <Activity />, color: "text-blue-400" },
          { label: "Avg Perception Ratio", value: (data.reduce((a,b) => a + b.PerceptionRatio, 0) / data.length).toFixed(2), icon: <TrendingUp />, color: "text-violet-400" },
          { label: "Dilation Events", value: data.filter(d => d.PerceptionRatio > 1).length, icon: <BarChart3 />, color: "text-red-400" },
          { label: "Compression Events", value: data.filter(d => d.PerceptionRatio < 1).length, icon: <TrendingUp />, color: "text-emerald-400" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass-panel p-6"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="text-sm font-medium text-slate-500">{stat.label}</span>
              <div className={`${stat.color} opacity-80`}>{stat.icon}</div>
            </div>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Bar Chart: Ratio by Emotion */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 h-[400px] flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <BarChart3 size={18} className="text-violet-400" />
            Avg Perception Ratio by Emotion
          </h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={getAggregatedByEmotion()}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 2]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #ffffff10', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="avgRatio" fill="#7c3aed" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Pie Chart: Event Distribution */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 h-[400px] flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <PieIcon size={18} className="text-blue-400" />
            Event Category Distribution
          </h3>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={getAggregatedByEvent()}
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {getAggregatedByEvent().map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #ffffff10', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Line Chart: Stress vs Perception */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-6 h-[400px]">
        <h3 className="text-lg font-bold text-white mb-6">Subjective Warping: Stress Correlation</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data.sort((a,b) => a.Stress - b.Stress).slice(0, 50)}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
            <XAxis dataKey="Stress" stroke="#94a3b8" fontSize={12} label={{ value: 'Stress Level', position: 'bottom', fill: '#475569', fontSize: 10 }} />
            <YAxis stroke="#94a3b8" fontSize={12} label={{ value: 'Perception Ratio', angle: -90, position: 'insideLeft', fill: '#475569', fontSize: 10 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #ffffff10', borderRadius: '8px' }}
            />
            <Line type="monotone" dataKey="PerceptionRatio" stroke="#3b82f6" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default Analytics;
