# ChronoMind: Ontology-Based Modeling of Human Time Perception

ChronoMind is a research-grade semantic AI application that models subjective time dilation and compression using OWL ontologies and SWRL reasoning.

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- Docker (optional)

### Local Setup

1. **Install Backend Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Generate Ontology**
   ```bash
   python ontology/builder.py
   ```

3. **Start Backend**
   ```bash
   uvicorn backend.main:app --reload
   ```

4. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Docker Deployment
```bash
docker-compose up --build
```

## 🧠 Core Architecture

- **Semantic Layer**: OWL2 Ontology with SWRL logic rules for event classification.
- **Inference Engine**: Owlready2 + HermiT reasoner for mapping cognitive load to perception archetypes.
- **Backend**: FastAPI with SPARQL support via rdflib.
- **Frontend**: React dashboard with Cytoscape.js for graph visualization and Recharts for analytics.

## 📂 Project Structure
- `ontology/`: OWL building scripts and SWRL rules.
- `backend/`: FastAPI application and reasoning wrappers.
- `frontend/`: React + Vite + Tailwind dashboard.
- `data/`: Synthetic data generation and sample datasets.
- `docker/`: Deployment configurations.
