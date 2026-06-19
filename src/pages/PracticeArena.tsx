import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Gamepad2, 
  Terminal, 
  AlertCircle, 
  Play, 
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { mockStore } from '@/lib/mock-store';
import { toast } from 'sonner';

export default function PracticeArena() {
  const [activeScenario, setActiveScenario] = useState<any | null>(null);
  const [step, setStep] = useState(0);

  const scenarios = [
    {
      id: 'sc1',
      title: 'The Cascading Retry Storm',
      difficulty: 'Intermediate',
      timeLimit: '15:00',
      description: 'A minor latency spike in the database caused the API layer to retry aggressively, leading to a self-inflicted DOS.',
      steps: [
        {
          text: "Alert triggered: 'API Error Rate > 5%'. You see 503s in the logs. Panic is rising. What's your first move?",
          options: [
            { label: "Restart all API nodes immediately", correct: false, feedback: "Incorrect. Blind restarts can worsen the storm if the root cause is persistent." },
            { label: "Open the 'Calm Room' and take 3 deep breaths", correct: true, feedback: "Excellent. Grounding yourself is Step 0." },
            { label: "Check the database CPU usage", correct: false, feedback: "Good instinct, but you haven't grounded yourself yet." }
          ]
        },
        {
          text: "You are calm. You look at the metrics. Database CPU is at 98%. You see thousands of retries per second. What's the logical move?",
          options: [
            { label: "Kill all active DB connections", correct: false, feedback: "Risky. Might lead to data corruption." },
            { label: "Implement an immediate circuit breaker/throttle on retries", correct: true, feedback: "Correct! Breaking the loop allows the DB to recover." },
            { label: "Scale the DB cluster", correct: false, feedback: "Scaling takes 10 minutes. The system will crash before then." }
          ]
        }
      ]
    },
    {
      id: 'sc2',
      title: 'The Silent DNS Poisoning',
      difficulty: 'Expert',
      timeLimit: '20:00',
      description: 'Connectivity issues reported only from the EU region. No alerts from US or ASIA.',
      steps: []
    }
  ];

  const startScenario = (s: any) => {
    setActiveScenario(s);
    setStep(0);
  };

  const handleOption = (correct: boolean, feedback: string) => {
    if (correct) {
      toast.success(feedback);
      if (step < activeScenario.steps.length - 1) {
        setStep(step + 1);
      } else {
        mockStore.addSimulationResult({
          userId: 'u1',
          scenarioTitle: activeScenario.title,
          panicLevelBefore: 9,
          panicLevelAfter: 2,
          clarityScore: 95,
          confidenceScore: 88,
        });
        toast("Scenario Resolved! Mental resilience +5 points.");
        setActiveScenario(null);
      }
    } else {
      toast.error(feedback);
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Practice Arena</h1>
          <p className="text-muted-foreground">Sharpen your troubleshooting reflexes in a safe environment.</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="px-3 py-1">XP: 2,450</Badge>
          <Badge className="px-3 py-1 bg-orange-500">Streak: 4 Days</Badge>
        </div>
      </div>

      {!activeScenario ? (
        <div className="grid gap-6 md:grid-cols-2">
          {scenarios.map((s) => (
            <Card key={s.id} className="hover:border-primary/50 transition-colors cursor-pointer group" onClick={() => startScenario(s)}>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="uppercase tracking-widest text-[10px]">{s.difficulty}</Badge>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="w-3 h-3 mr-1" />
                    {s.timeLimit}
                  </div>
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">{s.title}</CardTitle>
                <CardDescription>{s.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-end">
                <Button size="sm" variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground">
                  <Play className="w-4 h-4 mr-2" />
                  Enter Simulation
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <Card className="shadow-2xl border-2 border-primary/20">
              <CardHeader className="bg-muted/30 border-b flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl">{activeScenario.title}</CardTitle>
                  <CardDescription>Step {step + 1} of {activeScenario.steps.length}</CardDescription>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setActiveScenario(null)}>Exit Sim</Button>
              </CardHeader>
              <CardContent className="py-12 space-y-12">
                <div className="bg-black text-green-500 font-mono p-8 rounded-xl shadow-inner min-h-[150px] relative overflow-hidden">
                  <div className="absolute top-2 left-2 flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500" />
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                  </div>
                  <p className="pt-4 text-lg">
                    {activeScenario.steps[step].text}
                  </p>
                </div>

                <div className="grid gap-4">
                  {activeScenario.steps[step].options.map((opt: any, i: number) => (
                    <Button 
                      key={i} 
                      variant="outline" 
                      className="h-auto py-6 px-8 justify-start text-left hover:border-primary hover:bg-primary/5 text-lg"
                      onClick={() => handleOption(opt.correct, opt.feedback)}
                    >
                      <ArrowRight className="w-5 h-5 mr-4 text-primary shrink-0" />
                      {opt.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Vital Signs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span>Panic Level</span>
                    <span className="text-red-500">CRITICAL</span>
                  </div>
                  <Progress value={85} className="h-2 bg-muted [&>div]:bg-red-500" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span>Clarity</span>
                    <span className="text-yellow-500">FOGGY</span>
                  </div>
                  <Progress value={30} className="h-2 bg-muted [&>div]:bg-yellow-500" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-bold">
                    <span>Confidence</span>
                    <span>SHAKY</span>
                  </div>
                  <Progress value={20} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Arena Rule
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm italic">
                "In the heat of battle, you don't rise to the level of your expectations, you fall to the level of your training."
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
