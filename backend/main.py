from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import io
import os
import sys
import rdflib

# Ensure the root directory is in the python path for cross-module imports
root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if root_dir not in sys.path:
    sys.path.append(root_dir)

from backend.models import EventInput, PredictionOutput
from backend.reasoner import predict_event, onto

app = FastAPI(
    title="ChronoMind API",
    description="Ontology-Based Modeling of Human Time Perception",
    version="1.0.0"
)

# Enable CORS for frontend interaction
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "project": "ChronoMind",
        "status": "Running",
        "ontology": "chronomind.owl",
        "endpoints": ["/predict", "/ontology", "/upload-dataset", "/instances"]
    }

@app.post("/predict", response_model=PredictionOutput)
async def predict(data: EventInput):
    try:
        result = predict_event(data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/ontology")
async def get_ontology_info():
    """Returns basic metadata about the loaded ontology"""
    classes = list(onto.classes())
    properties = list(onto.properties())
    return {
        "iri": onto.base_iri,
        "class_count": len(classes),
        "property_count": len(properties),
        "classes": [c.name for c in classes],
        "properties": [p.name for p in properties]
    }

@app.post("/upload-dataset")
async def upload_dataset(file: UploadFile = File(...)):
    """Handles CSV ingestion for batch processing"""
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are supported")
    
    content = await file.read()
    df = pd.read_csv(io.BytesIO(content))
    
    # Validation logic would go here
    # For now, return a summary
    return {
        "filename": file.filename,
        "rows": len(df),
        "columns": list(df.columns),
        "message": "Dataset received and ready for batch inference."
    }

@app.get("/instances")
async def get_instances():
    """Returns all current individuals in the ontology"""
    instances = []
    for i in onto.individuals():
        instances.append({
            "name": i.name,
            "class": i.is_a[0].name if i.is_a else "Thing"
        })
    return {"instances": instances}

@app.get("/generate-synthetic")
async def generate_synthetic_endpoint():
    """Triggers the synthetic data generator and returns data"""
    from data.synthetic_gen import generate_chronomind_data
    df = generate_chronomind_data(50)
    return df.to_dict(orient="records")

@app.post("/sparql-query")
async def sparql_query(payload: dict):
    """Executes a SPARQL query against the ontology graph"""
    query = payload.get("query")
    if not query:
        raise HTTPException(status_code=400, detail="Query string is required")
    
    try:
        # Load the graph using rdflib for SPARQL support
        g = rdflib.Graph()
        g.parse("chronomind.owl")
        
        results = g.query(query)
        
        # Convert results to a serializable format
        output = []
        for row in results:
            output.append({str(results.vars[i]): str(val) for i, val in enumerate(row)})
            
        return {"vars": [str(v) for v in results.vars], "results": output}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"SPARQL Error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
