# Implementation Plan - IncidentMind (Pivot to Engineer Well-being & Critical Thinking)

The project is pivoting from a standard "Incident Management System" to a specialized app designed to help engineers manage stress, think critically, and follow structured troubleshooting workflows to prevent panic during incidents.

## Scope Summary
- **Stress Management & Grounding:** Tools/UI for "calming down" when an incident alert fires (e.g., guided breathing, "The Grounding Phase").
- **Structured Troubleshooting:** Guided workflows to help engineers break down "massive boulders" into "small stones" (Critical Thinking).
- **Knowledge Library:** Resources on troubleshooting frameworks (Deductive vs. Inductive reasoning, etc.).
- **Incident Simulator/Training:** A place to practice these skills in a safe environment (Phase 1 focus: UI for simulations).
- **Self-Assessment:** Tracking "panic levels" or "cognitive load" during simulated or real-life events.

## Non-Goals
- Real-time incident ticketing/alerting (Slack/PagerDuty).
- Full-blown corporate HR wellness platform.
- Persistent database backend (this phase remains frontend + localStorage).

## Affected Areas
- **Total Rewrite of Pages:** The previous "Dashboard/Incidents/Status" pages will be replaced or heavily modified to reflect the new vision.
- `src/App.tsx`: Update routing for new features.
- `src/lib/mock-store.ts`: Schema update for well-being metrics and troubleshooting templates.
- `src/pages`: 
    - `CalmRoom.tsx`: Grounding exercises.
    - `TroubleshootingGuide.tsx`: Structured workflow tool.
    - `CriticalThinking.tsx`: Educational content & mental models.
    - `PracticeArena.tsx`: Incident simulation exercises.

## Auth & RLS model
**Auth in scope:** no
**Model:** no_auth_public_read
**RLS strategy:** N/A (Frontend only for now)
**Frontend implication:** Local storage used for user progress and state.

## Migration baseline
**Local migrations in project:** none
**User confirmed proceed on connected DB:** not_applicable

## Implementation Phases

### Phase 1: Core Content & Navigation Cleanup
- Remove the "Incident Tracking" navigation and layout.
- Replace with: **Grounding Center, Troubleshooting Hub, Practice Arena, Mental Models**.
- **Owner:** `frontend_engineer`

### Phase 2: The "Calm Room" (Stress Management)
- Implement a "Panic Button" UI that triggers immediate grounding exercises.
- Guided breathing component and "5-4-3-2-1" grounding technique UI.
- **Owner:** `frontend_engineer`

### Phase 3: Troubleshooting Hub (Critical Thinking)
- Create a "Guided Troubleshooter" form:
    1. Define the Symptom.
    2. Identify the Standard (What is normal?).
    3. Generate Alternatives (Brainstorming).
    4. Risk Assessment.
- Implementation of Deductive vs. Inductive reasoning visual aids.
- **Owner:** `frontend_engineer`

### Phase 4: Practice Arena (Simulations)
- Interactive "Simulated Incidents" where the user must apply the calm and structured thinking steps to "solve" a text-based scenario.
- Tracking "Confidence" and "Clarity" scores.
- **Owner:** `frontend_engineer`

### Phase 5: Persistence & Metrics
- Update `mock-store.ts` to save practice scores and well-being logs in `localStorage`.
- Dashboard showing "Cognitive Resilience" progress.
- **Owner:** `frontend_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Pivot the entire UI and logic to the engineer well-being and critical thinking focus.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1-5
- **Scope:** Complete pivot of the application. Delete or repurpose the old incident management components.
- **Files:** 
    - `src/App.tsx`
    - `src/lib/mock-store.ts` (Update schema for stress levels, simulation results)
    - `src/pages/*` (Create new pages for Calm Room, Troubleshooting Hub, Practice Arena)
    - `src/components/layout/Sidebar.tsx` (Update Nav)
- **Acceptance criteria:**
    - Sidebar reflects the new well-being/thinking navigation.
    - "Calm Room" has a working breathing/grounding animation or sequence.
    - "Troubleshooting Hub" allows users to input symptoms and step through a structured reasoning flow.
    - Data persists in `localStorage` across sessions.
