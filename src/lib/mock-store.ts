import { UserWellBeing, SimulationResult, TroubleshootingSession, MentalModel } from '../types';

const STORAGE_KEY = 'incident_mind_pivot_data';

interface MockStore {
  user: UserWellBeing;
  simulations: SimulationResult[];
  sessions: TroubleshootingSession[];
  models: MentalModel[];
}

const INITIAL_DATA: MockStore = {
  user: {
    id: 'u1',
    name: 'Engineer Alex',
    cognitiveResilienceScore: 65,
    lastAssessmentAt: new Date().toISOString(),
  },
  simulations: [
    {
      id: 'sim-1',
      userId: 'u1',
      scenarioTitle: 'API Gateway Timeout Cascading Failure',
      panicLevelBefore: 8,
      panicLevelAfter: 3,
      clarityScore: 85,
      confidenceScore: 78,
      completedAt: new Date(Date.now() - 86400000).toISOString(),
    }
  ],
  sessions: [
    {
      id: 'sess-1',
      userId: 'u1',
      symptom: 'Database connection latency spike',
      standard: 'Normal latency is < 50ms',
      alternatives: ['Connection pool exhaustion', 'Network partitioning', 'Heavy migration running'],
      risks: ['Data loss if restarted during migration', 'Total downtime if connections lock'],
      reasoningType: 'deductive',
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    }
  ],
  models: [
    {
      id: 'm1',
      title: 'First Principles Thinking',
      description: 'Break down complex problems into basic elements and reassemble them.',
      category: 'logic',
      content: 'Start with the most fundamental truths and build up from there.',
    },
    {
      id: 'm2',
      title: "Ockham's Razor",
      description: 'The simplest explanation is usually the correct one.',
      category: 'logic',
      content: 'Avoid over-complicating the root cause until simple possibilities are ruled out.',
    }
  ],
};

export const mockStore = {
  getData: (): MockStore => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
      return INITIAL_DATA;
    }
    return JSON.parse(data);
  },

  saveData: (data: MockStore) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  getUser: () => mockStore.getData().user,
  
  updateUser: (updates: Partial<UserWellBeing>) => {
    const data = mockStore.getData();
    data.user = { ...data.user, ...updates, lastAssessmentAt: new Date().toISOString() };
    mockStore.saveData(data);
  },

  getSimulations: () => mockStore.getData().simulations,
  
  addSimulationResult: (result: Omit<SimulationResult, 'id' | 'completedAt'>) => {
    const data = mockStore.getData();
    const newResult: SimulationResult = {
      ...result,
      id: `sim-${Math.random().toString(36).substr(2, 9)}`,
      completedAt: new Date().toISOString(),
    };
    data.simulations.unshift(newResult);
    // Recalculate resilience score based on simulations
    const avgClarity = data.simulations.reduce((acc, s) => acc + s.clarityScore, 0) / data.simulations.length;
    data.user.cognitiveResilienceScore = Math.min(100, Math.round(avgClarity));
    mockStore.saveData(data);
    return newResult;
  },

  getSessions: () => mockStore.getData().sessions,
  
  createSession: (session: Omit<TroubleshootingSession, 'id' | 'createdAt'>) => {
    const data = mockStore.getData();
    const newSession: TroubleshootingSession = {
      ...session,
      id: `sess-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    };
    data.sessions.unshift(newSession);
    mockStore.saveData(data);
    return newSession;
  },

  getMentalModels: () => mockStore.getData().models,
};
