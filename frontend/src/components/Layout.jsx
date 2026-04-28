import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  Home, 
  Database, 
  BrainCircuit, 
  BarChart3, 
  Search, 
  Info,
  Layers,
  Clock
} from 'lucide-react';

const Layout = () => {
  const navItems = [
    { icon: <Home size={20} />, label: 'Home', path: '/' },
    { icon: <Layers size={20} />, label: 'Ontology', path: '/ontology' },
    { icon: <BrainCircuit size={20} />, label: 'Prediction', path: '/predict' },
    { icon: <Database size={20} />, label: 'Dataset', path: '/dataset' },
    { icon: <BarChart3 size={20} />, label: 'Analytics', path: '/analytics' },
    { icon: <Search size={20} />, label: 'SPARQL', path: '/sparql' },
    { icon: <Info size={20} />, label: 'Explainability', path: '/explain' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* Sidebar */}
      <aside className="w-64 glass-panel m-4 fixed h-[calc(100vh-2rem)] flex flex-col z-50">
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <div className="bg-violet-600 p-2 rounded-lg text-white">
            <Clock size={24} />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            ChronoMind
          </h1>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `nav-link ${isActive ? 'nav-link-active' : ''}`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <div className="glass-panel p-4 bg-violet-500/5">
            <p className="text-xs text-slate-500 mb-1">Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-slate-300">Reasoner Active</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
