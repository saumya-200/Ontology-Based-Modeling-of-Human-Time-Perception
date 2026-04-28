import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Play, Code, Table, AlertCircle, Loader2 } from 'lucide-react';
import { runSparqlQuery } from '../api';

const Sparql = () => {
  const defaultQuery = `PREFIX cm: <http://test.org/chronomind.owl#>
SELECT ?class ?subclass
WHERE {
  ?subclass rdfs:subClassOf ?class .
  FILTER(STRSTARTS(STR(?class), "http://test.org/"))
}
LIMIT 10`;

  const [query, setQuery] = useState(defaultQuery);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleExecute = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await runSparqlQuery(query);
      setResults(data);
    } catch (err) {
      setError(err.response?.data?.detail || "Execution failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">SPARQL Console</h1>
        <p className="text-slate-400 text-lg">Direct semantic access to the knowledge graph via SPARQL Protocol.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 min-h-0">
        {/* Editor */}
        <div className="flex flex-col gap-4 h-full">
          <div className="glass-panel flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div className="flex items-center gap-2 text-slate-400">
                <Code size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">Query Editor</span>
              </div>
              <button 
                onClick={handleExecute}
                disabled={loading}
                className="glass-button-primary py-1.5 px-4 text-xs flex items-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={14} /> : <Play size={14} />}
                Execute
              </button>
            </div>
            <textarea 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-slate-900/50 p-6 font-mono text-sm text-violet-300 outline-none resize-none"
              spellCheck="false"
            />
          </div>

          <div className="glass-panel p-4">
             <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Sample Queries</h4>
             <div className="flex flex-wrap gap-2">
                {['Classes', 'Events', 'Emotions'].map(q => (
                  <button 
                    key={q}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                  >
                    Get all {q}
                  </button>
                ))}
             </div>
          </div>
        </div>

        {/* Results */}
        <div className="flex flex-col gap-4 h-full overflow-hidden">
           {error && (
             <div className="glass-panel p-4 bg-red-500/5 border-red-500/20 text-red-400 flex items-start gap-3">
               <AlertCircle size={18} className="shrink-0 mt-0.5" />
               <p className="text-sm font-mono">{error}</p>
             </div>
           )}

           <div className="glass-panel flex-1 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-2 text-slate-400">
                <Table size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">Results</span>
              </div>
              
              <div className="flex-1 overflow-auto bg-black/20">
                {results ? (
                  <table className="w-full text-left text-xs">
                    <thead className="sticky top-0 bg-slate-800 text-slate-400 uppercase">
                      <tr>
                        {results.vars.map(v => (
                          <th key={v} className="p-3 border-b border-white/5 font-bold">{v}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {results.results.map((row, i) => (
                        <tr key={i} className="hover:bg-white/5 text-slate-300">
                          {results.vars.map(v => (
                            <td key={v} className="p-3 break-all font-mono text-violet-200/70">{row[v]}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-4">
                    <Search size={48} className="opacity-20" />
                    <p className="text-sm">Run a query to see results</p>
                  </div>
                )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Sparql;
