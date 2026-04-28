import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Prediction from './pages/Prediction';
import Ontology from './pages/Ontology';
import Dataset from './pages/Dataset';
import Analytics from './pages/Analytics';
import Sparql from './pages/Sparql';
import Explain from './pages/Explain';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ontology" element={<Ontology />} />
          <Route path="predict" element={<Prediction />} />
          <Route path="dataset" element={<Dataset />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="sparql" element={<Sparql />} />
          <Route path="explain" element={<Explain />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
