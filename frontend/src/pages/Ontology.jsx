import React, { useEffect, useRef, useState } from 'react';
import cytoscape from 'cytoscape';
import { motion } from 'framer-motion';
import { Layers, Maximize2, RefreshCw, Info } from 'lucide-react';
import { getOntologyInfo } from '../api';

const Ontology = () => {
  const containerRef = useRef(null);
  const [info, setInfo] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getOntologyInfo();
        setInfo(data);
        
        // Transform classes into graph elements
        const elements = [
          ...data.classes.map(c => ({ data: { id: c, label: c, type: 'class' } })),
          // Simple visualization: link some core classes
          { data: { source: 'Event', target: 'Emotion', label: 'evokesEmotion' } },
          { data: { source: 'Event', target: 'AttentionState', label: 'demandsAttention' } },
          { data: { source: 'Event', target: 'Context', label: 'occursIn' } },
          { data: { source: 'Event', target: 'PerceivedDuration', label: 'resultsIn' } },
        ];

        if (!containerRef.current) return;

        const cy = cytoscape({
          container: containerRef.current,
          elements: elements,
          style: [
            {
              selector: 'node',
              style: {
                'background-color': '#7c3aed',
                'label': 'data(label)',
                'color': '#fff',
                'font-size': '12px',
                'text-valign': 'center',
                'width': '60px',
                'height': '60px',
                'border-width': 2,
                'border-color': '#fff',
                'border-opacity': 0.1,
              }
            },
            {
              selector: 'edge',
              style: {
                'width': 2,
                'line-color': '#3b82f6',
                'target-arrow-color': '#3b82f6',
                'target-arrow-shape': 'triangle',
                'curve-style': 'bezier',
                'label': 'data(label)',
                'font-size': '10px',
                'color': '#94a3b8',
                'edge-text-rotation': 'autorotate'
              }
            },
            {
              selector: 'node:selected',
              style: {
                'background-color': '#3b82f6',
                'border-color': '#fff',
                'border-opacity': 1,
              }
            }
          ],
          layout: {
            name: 'cose',
            padding: 50,
            animate: true
          }
        });

        cy.on('tap', 'node', (evt) => {
          setSelectedNode(evt.target.data());
        });

      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="h-full flex flex-col">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Ontology Graph</h1>
          <p className="text-slate-400">Interactive visualization of classes and semantic relationships.</p>
        </div>
        <div className="flex gap-2">
          <button className="glass-panel p-2 hover:bg-white/10 text-slate-400"><RefreshCw size={18} /></button>
          <button className="glass-panel p-2 hover:bg-white/10 text-slate-400"><Maximize2 size={18} /></button>
        </div>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[600px]">
        <div className="lg:col-span-3 glass-panel relative overflow-hidden bg-black/20 min-h-[500px]">
          <div ref={containerRef} className="absolute inset-0 w-full h-full" />
        </div>

        <div className="lg:col-span-1 space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel p-6"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Layers size={18} className="text-violet-400" />
              Model Statistics
            </h3>
            {info ? (
              <div className="space-y-4">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Total Classes</span>
                  <span className="text-white font-mono">{info.class_count}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-slate-400">Properties</span>
                  <span className="text-white font-mono">{info.property_count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Format</span>
                  <span className="text-white font-mono text-xs">OWL (RDF/XML)</span>
                </div>
              </div>
            ) : (
              <div className="animate-pulse flex space-y-4 flex-col">
                <div className="h-4 bg-white/5 rounded w-full"></div>
                <div className="h-4 bg-white/5 rounded w-3/4"></div>
              </div>
            )}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-6"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Info size={18} className="text-blue-400" />
              Node Inspector
            </h3>
            {selectedNode ? (
              <div className="space-y-4">
                <p className="text-2xl font-bold text-white">{selectedNode.label}</p>
                <div className="bg-white/5 p-3 rounded-lg">
                  <p className="text-xs text-slate-500 uppercase mb-1">Type</p>
                  <p className="text-sm text-slate-300 font-mono capitalize">{selectedNode.type}</p>
                </div>
                <div className="bg-white/5 p-3 rounded-lg">
                  <p className="text-xs text-slate-500 uppercase mb-1">Namespace</p>
                  <p className="text-xs text-slate-400 break-all font-mono">http://test.org/chronomind.owl#{selectedNode.label}</p>
                </div>
              </div>
            ) : (
              <p className="text-slate-500 italic text-sm text-center py-8 border border-dashed border-white/10 rounded-xl">
                Select a node to inspect its properties.
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Ontology;
