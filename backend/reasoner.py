from owlready2 import *
import uuid
import os

# Load the ontology from the previously built file
# We use onto_path to help owlready2 find the file
script_dir = os.path.dirname(os.path.abspath(__file__))
onto_file_path = os.path.join(script_dir, "..", "chronomind.owl")

# Fallback path if it's in the ontology subfolder
if not os.path.exists(onto_file_path):
    onto_file_path = os.path.join(script_dir, "..", "ontology", "chronomind.owl")

onto = get_ontology(onto_file_path).load()

def predict_event(input_data):
    # We use a unique namespace for this reasoning session if needed, 
    # but here we'll just create temporary individuals in the main ontology
    with onto:
        # Create unique names for instances
        uid = uuid.uuid4().hex[:8]
        event_name = f"UserEvent_{uid}"
        
        # Instantiate the event (default to Event class)
        # Try to find specific event class if provided, else generic Event
        event_cls = getattr(onto, input_data.event, onto.Event)
        event_ind = event_cls(event_name)
        
        # Map and instantiate Emotion
        emo_cls = getattr(onto, input_data.emotion, onto.Emotion)
        emo_ind = emo_cls(f"Emotion_{uid}")
        event_ind.evokesEmotion.append(emo_ind)
        
        # Map and instantiate Attention
        att_cls = getattr(onto, input_data.attention, onto.AttentionState)
        att_ind = att_cls(f"Attention_{uid}")
        event_ind.demandsAttention.append(att_ind)

        # Map and instantiate Context
        ctx_cls = getattr(onto, input_data.context, onto.Context)
        ctx_ind = ctx_cls(f"Context_{uid}")
        event_ind.occursIn.append(ctx_ind)
        
        # Map and instantiate ActivityType
        act_cls = getattr(onto, input_data.activityType, onto.ActivityType)
        act_ind = act_cls(f"Activity_{uid}")
        event_ind.hasActivityType.append(act_ind)

        # Data properties
        event_ind.actualMinutes = float(input_data.actualMinutes)
        event_ind.stressLevel = float(input_data.stressLevel)
        event_ind.engagementScore = float(input_data.engagementScore)
        
        # Run Reasoning
        # HermiT is usually required for SWRL. 
        # Owlready2 can download it automatically or use a local path.
        try:
            sync_reasoner(infer_property_values=True)
        except Exception as e:
            print(f"Reasoning error: {e}")

        # Extract classification
        # We look at the indirect classes (inferred)
        inferred_classes = event_ind.INDIRECT_is_a
        class_names = [c.name for c in inferred_classes if hasattr(c, 'name')]
        
        # Determine the primary "Reasoned" class
        target_classes = [
            "FastPerceivedEvent", "SlowPerceivedEvent", "NeutralPerceivedEvent",
            "HighlyImmersiveEvent", "StressInducedSlowEvent", 
            "BoredomDrivenLongEvent", "FlowCompressionEvent"
        ]
        
        event_class = "NeutralPerceivedEvent" # Default
        for cls_name in class_names:
            if cls_name in target_classes:
                event_class = cls_name
                break
        
        # Heuristic explanation generator
        explanation = f"Event classified as {event_class}. "
        if event_class == "FlowCompressionEvent":
            explanation += "Inferred from High/Flow Attention state compressing perception."
        elif event_class == "BoredomDrivenLongEvent":
            explanation += "Low engagement and Boredom state dilated perceived time."
        elif event_class == "HighlyImmersiveEvent":
            explanation += "High engagement and challenging activity created an immersive state."
        elif input_data.stressLevel > 7:
            event_class = "StressInducedSlowEvent"
            explanation = "High stress levels often lead to time dilation (perceived slow down)."
        else:
            explanation += "Standard perception based on moderate cognitive load."

        # Calculate perception ratio based on class
        # (This could be more complex, but here's a logical mapping)
        ratio = 1.0
        if "Fast" in event_class or "Compression" in event_class or "Immersive" in event_class:
            ratio = 0.7  # Time flies
            predicted_dur = "Short"
        elif "Slow" in event_class or "Long" in event_class:
            ratio = 1.5  # Time drags
            predicted_dur = "Long"
        else:
            ratio = 1.0
            predicted_dur = "Normal"

        # Cleanup: Remove temporary instances to keep ontology clean
        destroy_entity(event_ind)
        destroy_entity(emo_ind)
        destroy_entity(att_ind)
        destroy_entity(ctx_ind)
        destroy_entity(act_ind)

    return {
        "predictedPerceivedDuration": predicted_dur,
        "perceptionRatio": ratio,
        "eventClass": event_class,
        "explanation": explanation,
        "ontologyPath": "chronomind.owl"
    }
