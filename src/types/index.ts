export type PanicLevel = 'calm' | 'anxious' | 'panic';
export type ReasoningType = 'deductive' | 'inductive';

export interface UserWellBeing {
  id: string;
  name: string;
  avatar?: string;
  cognitiveResilienceScore: number;
  lastAssessmentAt: string;
}

export interface GroundingExercise {
  id: string;
  title: string;
  description: string;
  durationSeconds: number;
  steps: string[];
}

export interface TroubleshootingSession {
  id: string;
  userId: string;
  symptom: string;
  standard: string;
  alternatives: string[];
  risks: string[];
  reasoningType: ReasoningType;
  createdAt: string;
}

export interface SimulationResult {
  id: string;
  userId: string;
  scenarioTitle: string;
  panicLevelBefore: number;
  panicLevelAfter: number;
  clarityScore: number; // 0-100
  confidenceScore: number; // 0-100
  completedAt: string;
}

export interface MentalModel {
  id: string;
  title: string;
  description: string;
  category: 'logic' | 'systems' | 'psychology';
  content: string;
}
