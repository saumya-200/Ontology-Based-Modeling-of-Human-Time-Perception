from pydantic import BaseModel

class EventInput(BaseModel):
    event: str
    emotion: str
    attention: str
    context: str
    activityType: str
    stressLevel: float
    engagementScore: float
    actualMinutes: float

class PredictionOutput(BaseModel):
    predictedPerceivedDuration: str
    perceptionRatio: float
    eventClass: str
    explanation: str
    ontologyPath: str
