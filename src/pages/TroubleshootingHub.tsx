import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  BrainCircuit, 
  HelpCircle, 
  Search, 
  AlertTriangle, 
  CheckCircle2,
  ArrowRight,
  ListRestart
} from 'lucide-react';
import { mockStore } from '@/lib/mock-store';
import { toast } from 'sonner';

export default function TroubleshootingHub() {
  const [currentStep, setCurrentStep] = useState(0);
  const [session, setSession] = useState({
    userId: mockStore.getUser().id,
    symptom: '',
    standard: '',
    alternatives: [''],
    risks: [''],
    reasoningType: 'deductive' as 'deductive' | 'inductive'
  });

  const handleNext = () => setCurrentStep(prev => prev + 1);
  const handleBack = () => setCurrentStep(prev => prev - 1);

  const addAlternative = () => setSession(prev => ({ ...prev, alternatives: [...prev.alternatives, ''] }));
  const addRisk = () => setSession(prev => ({ ...prev, risks: [...prev.risks, ''] }));

  const handleAlternativeChange = (index: number, val: string) => {
    const newAlts = [...session.alternatives];
    newAlts[index] = val;
    setSession(prev => ({ ...prev, alternatives: newAlts }));
  };

  const handleRiskChange = (index: number, val: string) => {
    const newRisks = [...session.risks];
    newRisks[index] = val;
    setSession(prev => ({ ...prev, risks: newRisks }));
  };

  const saveSession = () => {
    mockStore.createSession(session);
    toast.success("Troubleshooting logic saved to your library.");
    setCurrentStep(0);
    setSession({
      userId: mockStore.getUser().id,
      symptom: '',
      standard: '',
      alternatives: [''],
      risks: [''],
      reasoningType: 'deductive'
    });
  };

  const steps = [
    {
      title: "The Symptom",
      description: "Define exactly what you are seeing. Be specific and objective.",
      icon: Search,
      content: (
        <div className="space-y-4">
          <Label htmlFor="symptom">What is the observable failure?</Label>
          <Textarea 
            id="symptom"
            placeholder="e.g., 502 Bad Gateway on /api/v1/orders for 100% of traffic."
            value={session.symptom}
            onChange={(e) => setSession({...session, symptom: e.target.value})}
            className="h-32"
          />
        </div>
      )
    },
    {
      title: "The Standard",
      description: "What should be happening? Defining 'Normal' helps isolate the delta.",
      icon: CheckCircle2,
      content: (
        <div className="space-y-4">
          <Label htmlFor="standard">What is the expected state?</Label>
          <Input 
            id="standard"
            placeholder="e.g., /api/v1/orders should have < 0.1% error rate and latency < 200ms."
            value={session.standard}
            onChange={(e) => setSession({...session, standard: e.target.value})}
          />
        </div>
      )
    },
    {
      title: "Brainstorm Alternatives",
      description: "List at least 3 possible causes. Don't fixate on the first one.",
      icon: HelpCircle,
      content: (
        <div className="space-y-4">
          <Label>Hypotheses (Think across layers: App, DB, Network, DNS)</Label>
          {session.alternatives.map((alt, i) => (
            <Input 
              key={i}
              placeholder={`Hypothesis ${i + 1}`}
              value={alt}
              onChange={(e) => handleAlternativeChange(i, e.target.value)}
            />
          ))}
          <Button variant="outline" size="sm" onClick={addAlternative}>Add another hypothesis</Button>
        </div>
      )
    },
    {
      title: "Risk Assessment",
      description: "Before you act, what could go wrong? Avoid the 'Panic Fix'.",
      icon: AlertTriangle,
      content: (
        <div className="space-y-4">
          <Label>Potential Risks of Intervention</Label>
          {session.risks.map((risk, i) => (
            <Input 
              key={i}
              placeholder={`Risk ${i + 1}`}
              value={risk}
              onChange={(e) => handleRiskChange(i, e.target.value)}
            />
          ))}
          <Button variant="outline" size="sm" onClick={addRisk}>Add another risk</Button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Troubleshooting Hub</h1>
          <p className="text-muted-foreground">Slow down. Think clearly. Solve once.</p>
        </div>
        <div className="bg-primary/10 px-4 py-2 rounded-lg border border-primary/20 flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-primary" />
          <span className="text-sm font-bold text-primary">Structured Mode</span>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-4">
        <div className="md:col-span-1 space-y-4">
          {steps.map((s, i) => (
            <div 
              key={i}
              className={cn(
                "p-4 rounded-xl border transition-all duration-300",
                currentStep === i ? "bg-primary text-primary-foreground shadow-lg scale-105 border-primary" : 
                currentStep > i ? "bg-primary/5 text-primary border-primary/20" : "bg-card text-muted-foreground"
              )}
            >
              <div className="flex items-center gap-3">
                <s.icon className="w-4 h-4" />
                <span className="text-sm font-bold">{s.title}</span>
              </div>
            </div>
          ))}
          <div className="pt-4">
            <Button variant="ghost" className="w-full justify-start text-muted-foreground" onClick={() => setCurrentStep(0)}>
              <ListRestart className="w-4 h-4 mr-2" />
              Reset Process
            </Button>
          </div>
        </div>

        <div className="md:col-span-3">
          <Card className="shadow-xl min-h-[500px] flex flex-col">
            <CardHeader className="border-b bg-muted/30">
              <CardTitle className="flex items-center gap-2">
                {React.createElement(steps[currentStep].icon, { className: "w-5 h-5 text-primary" })}
                {steps[currentStep].title}
              </CardTitle>
              <CardDescription>{steps[currentStep].description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 py-8">
              {steps[currentStep].content}
            </CardContent>
            <div className="p-6 border-t bg-muted/10 flex justify-between">
              <Button variant="outline" disabled={currentStep === 0} onClick={handleBack}>Previous</Button>
              {currentStep < steps.length - 1 ? (
                <Button className="px-8" onClick={handleNext}>
                  Continue
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button className="px-8 bg-green-600 hover:bg-green-700" onClick={saveSession}>Complete & Save Logic</Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

