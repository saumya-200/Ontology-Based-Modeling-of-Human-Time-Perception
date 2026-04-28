import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileSpreadsheet, Plus, Table, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { uploadDataset, generateSyntheticData } from '../api';

const Dataset = () => {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const res = await uploadDataset(file);
      setStatus({ type: 'success', message: `Successfully uploaded ${res.rows} rows.` });
    } catch (err) {
      setStatus({ type: 'error', message: "Upload failed. Check file format." });
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await generateSyntheticData();
      setData(res);
      setStatus({ type: 'success', message: `Generated 50 synthetic survey samples.` });
    } catch (err) {
      setStatus({ type: 'error', message: "Generation failed." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Dataset Lab</h1>
        <p className="text-slate-400 text-lg">Ingest real survey data or generate synthetic populations for testing.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="glass-panel p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-6 text-blue-400">
            <Upload size={32} />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Upload Dataset</h2>
          <p className="text-slate-400 mb-6">Import CSV survey data with actual and perceived duration columns.</p>
          <input 
            type="file" 
            id="csv-upload" 
            className="hidden" 
            accept=".csv"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <label 
            htmlFor="csv-upload"
            className="w-full glass-button-secondary mb-4 cursor-pointer flex items-center justify-center gap-2"
          >
            {file ? file.name : "Select CSV File"}
          </label>
          <button 
            onClick={handleUpload}
            disabled={!file || loading}
            className="w-full glass-button-primary"
          >
            {loading ? <Loader2 className="animate-spin mx-auto" /> : "Process Ingestion"}
          </button>
        </div>

        <div className="glass-panel p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-violet-500/10 rounded-full flex items-center justify-center mb-6 text-violet-400">
            <Plus size={32} />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Synthetic Generator</h2>
          <p className="text-slate-400 mb-6">Create 50 randomized samples based on ontology class distributions.</p>
          <div className="w-full mt-auto">
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="w-full glass-button-primary"
            >
              {loading ? <Loader2 className="animate-spin mx-auto" /> : "Generate 50 Samples"}
            </button>
          </div>
        </div>
      </div>

      {status && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-xl mb-8 flex items-center gap-3 ${
            status.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
          }`}
        >
          {status.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          {status.message}
        </motion.div>
      )}

      {data.length > 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-panel overflow-hidden"
        >
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Table size={18} className="text-slate-400" />
              Preview Data
            </h3>
            <span className="text-xs font-mono text-slate-500">{data.length} records loaded</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-slate-400 uppercase text-xs">
                <tr>
                  <th className="p-4">Event</th>
                  <th className="p-4">Emotion</th>
                  <th className="p-4">Attention</th>
                  <th className="p-4">Actual (m)</th>
                  <th className="p-4">Felt (m)</th>
                  <th className="p-4">Ratio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {data.slice(0, 10).map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 text-slate-300">
                    <td className="p-4 font-medium text-white">{row.Event}</td>
                    <td className="p-4">{row.Emotion}</td>
                    <td className="p-4">{row.Attention}</td>
                    <td className="p-4">{row.ActualMin}</td>
                    <td className="p-4">{row.FeltMin}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs ${row.PerceptionRatio > 1 ? 'bg-red-500/10 text-red-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                        {row.PerceptionRatio}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data.length > 10 && (
            <div className="p-4 text-center text-slate-500 text-xs italic">
              Showing first 10 of {data.length} records...
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default Dataset;
