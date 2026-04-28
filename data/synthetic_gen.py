import pandas as pd
import numpy as np
import random
import os

def generate_chronomind_data(n_samples=100):
    events = ["AcademicEvent", "EntertainmentEvent", "WaitingEvent", "WorkEvent", "SocialEvent", "ExerciseEvent", "RoutineTask"]
    emotions = ["Boredom", "Anxiety", "Excitement", "Joy", "Stress", "Curiosity", "Frustration", "Calmness"]
    attentions = ["LowAttention", "ModerateAttention", "HighAttention", "FlowState"]
    contexts = ["Alone", "Social", "Noisy", "Quiet", "DeadlinePressure", "RelaxedEnvironment", "UncertainSituation"]
    activities = ["Passive", "Interactive", "Challenging", "Repetitive", "Creative", "Idle"]
    
    data = []
    
    for i in range(n_samples):
        event = random.choice(events)
        emotion = random.choice(emotions)
        attention = random.choice(attentions)
        context = random.choice(contexts)
        activity = random.choice(activities)
        
        actual_min = random.uniform(5, 180)
        
        # Logic to make data somewhat realistic for the reasoner
        stress = random.uniform(1, 10)
        engagement = random.uniform(1, 10)
        
        # Simple heuristic for "felt" minutes in synthetic data
        ratio = 1.0
        if emotion in ["Boredom", "Anxiety"] or attention == "LowAttention":
            ratio = random.uniform(1.2, 2.0) # Time drags
        elif emotion in ["Joy", "Excitement"] or attention == "FlowState":
            ratio = random.uniform(0.5, 0.8) # Time flies
            
        felt_min = actual_min * ratio
        
        data.append({
            "Person": f"User_{random.randint(1, 20)}",
            "Event": event,
            "ActualMin": round(actual_min, 1),
            "Emotion": emotion,
            "Attention": attention,
            "Context": context,
            "ActivityType": activity,
            "Stress": round(stress, 1),
            "Engagement": round(engagement, 1),
            "FeltMin": round(felt_min, 1),
            "PerceptionRatio": round(ratio, 2)
        })
        
    df = pd.DataFrame(data)
    return df

if __name__ == "__main__":
    df = generate_chronomind_data(200)
    save_path = os.path.join(os.path.dirname(__file__), "sample_dataset.csv")
    df.to_csv(save_path, index=False)
    print(f"Synthetic dataset generated at {save_path}")
