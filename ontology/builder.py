from owlready2 import *
import os

def build_ontology(filepath):
    onto_path.append(os.path.dirname(filepath))
    onto = get_ontology("http://test.org/chronomind.owl")

    with onto:
        # 1. Core Classes
        class Event(Thing): pass
        class Emotion(Thing): pass
        class AttentionState(Thing): pass
        class Context(Thing): pass
        class ActivityType(Thing): pass
        class CognitiveLoad(Thing): pass
        class PersonState(Thing): pass
        class ActualDuration(Thing): pass
        class PerceivedDuration(Thing): pass

        # Event subclasses
        class AcademicEvent(Event): pass
        class EntertainmentEvent(Event): pass
        class WaitingEvent(Event): pass
        class WorkEvent(Event): pass
        class SocialEvent(Event): pass
        class ExerciseEvent(Event): pass
        class RoutineTask(Event): pass

        # Emotion subclasses
        class Boredom(Emotion): pass
        class Anxiety(Emotion): pass
        class Excitement(Emotion): pass
        class Joy(Emotion): pass
        class Stress(Emotion): pass
        class Curiosity(Emotion): pass
        class Frustration(Emotion): pass
        class Calmness(Emotion): pass

        # AttentionState subclasses
        class LowAttention(AttentionState): pass
        class ModerateAttention(AttentionState): pass
        class HighAttention(AttentionState): pass
        class FlowState(AttentionState): pass

        # Context subclasses
        class Alone(Context): pass
        class Social(Context): pass
        class Noisy(Context): pass
        class Quiet(Context): pass
        class DeadlinePressure(Context): pass
        class RelaxedEnvironment(Context): pass
        class UncertainSituation(Context): pass

        # ActivityType subclasses
        class Passive(ActivityType): pass
        class Interactive(ActivityType): pass
        class Challenging(ActivityType): pass
        class Repetitive(ActivityType): pass
        class Creative(ActivityType): pass
        class Idle(ActivityType): pass

        # PerceivedDuration subclasses
        class VeryShort(PerceivedDuration): pass
        class Short(PerceivedDuration): pass
        class Normal(PerceivedDuration): pass
        class Long(PerceivedDuration): pass
        class VeryLong(PerceivedDuration): pass

        # Derived Classes
        class FastPerceivedEvent(Event): pass
        class SlowPerceivedEvent(Event): pass
        class NeutralPerceivedEvent(Event): pass
        class HighlyImmersiveEvent(Event): pass
        class StressInducedSlowEvent(Event): pass
        class BoredomDrivenLongEvent(Event): pass
        class FlowCompressionEvent(Event): pass

        # 2. Object Properties
        class evokesEmotion(ObjectProperty):
            domain = [Event]
            range = [Emotion]
        
        class isEmotionEvokedBy(ObjectProperty):
            domain = [Emotion]
            range = [Event]
            inverse_property = evokesEmotion

        class demandsAttention(ObjectProperty):
            domain = [Event]
            range = [AttentionState]

        class occursIn(ObjectProperty):
            domain = [Event]
            range = [Context]

        class hasActivityType(ObjectProperty):
            domain = [Event]
            range = [ActivityType]

        class hasCognitiveLoad(ObjectProperty):
            domain = [Event]
            range = [CognitiveLoad]

        class resultsInPerceivedDuration(ObjectProperty):
            domain = [Event]
            range = [PerceivedDuration]

        class influencedByEmotion(ObjectProperty):
            domain = [PerceivedDuration]
            range = [Emotion]

        class influencedByAttention(ObjectProperty):
            domain = [PerceivedDuration]
            range = [AttentionState]

        class influencedByContext(ObjectProperty):
            domain = [PerceivedDuration]
            range = [Context]

        class influencedByCognitiveLoad(ObjectProperty):
            domain = [PerceivedDuration]
            range = [CognitiveLoad]

        # 3. Data Properties
        class actualMinutes(DataProperty, FunctionalProperty):
            domain = [Event]
            range = [float]

        class perceivedMinutes(DataProperty, FunctionalProperty):
            domain = [Event]
            range = [float]

        class attentionScore(DataProperty, FunctionalProperty):
            domain = [Event]
            range = [float]

        class engagementScore(DataProperty, FunctionalProperty):
            domain = [Event]
            range = [float]

        class stressLevel(DataProperty, FunctionalProperty):
            domain = [Event]
            range = [float]

        class uncertaintyScore(DataProperty, FunctionalProperty):
            domain = [Event]
            range = [float]

        class perceptionRatio(DataProperty, FunctionalProperty):
            domain = [Event]
            range = [float]

        # Rules (SWRL)
        # Rule 1: Boredom + Low Attention -> Long + BoredomDrivenLongEvent
        rule1 = Imp()
        rule1.set_as_rule("""
            Event(?e), evokesEmotion(?e, ?emo), Boredom(?emo), 
            demandsAttention(?e, ?att), LowAttention(?att) 
            -> BoredomDrivenLongEvent(?e)
        """)

        # Rule 2: Excitement + High Attention -> FastPerceivedEvent
        rule2 = Imp()
        rule2.set_as_rule("""
            Event(?e), evokesEmotion(?e, ?emo), Excitement(?emo), 
            demandsAttention(?e, ?att), HighAttention(?att) 
            -> FastPerceivedEvent(?e)
        """)

        # Rule 3: FlowState -> FlowCompressionEvent
        rule3 = Imp()
        rule3.set_as_rule("""
            Event(?e), demandsAttention(?e, ?att), FlowState(?att) 
            -> FlowCompressionEvent(?e)
        """)

        # Rule 4: Stress high + uncertainty high -> StressInducedSlowEvent
        # Representing this via rules requires thresholding. We'll add custom inference later for data properties.
        
        # Rule 5: Challenging + HighAttention + Joy -> HighlyImmersiveEvent
        rule5 = Imp()
        rule5.set_as_rule("""
            Event(?e), hasActivityType(?e, ?act), Challenging(?act),
            demandsAttention(?e, ?att), HighAttention(?att),
            evokesEmotion(?e, ?emo), Joy(?emo)
            -> HighlyImmersiveEvent(?e)
        """)

    onto.save(file = filepath, format = "rdfxml")
    print(f"Ontology saved to {filepath}")

if __name__ == "__main__":
    filepath = "chronomind.owl"
    build_ontology(filepath)
