import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Wind, 
  Eye, 
  Hand, 
  Ear, 
  Smartphone,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function CalmRoom() {
  const [activeExercise, setActiveExercise] = useState<'none' | 'breathing' | 'grounding'>('none');
  const [step, setStep] = useState(0);
  const [timer, setTimer] = useState(0);

  // Breathing logic
  useEffect(() => {
    let interval: any;
    if (activeExercise === 'breathing') {
      interval = setInterval(() => {
        setTimer((prev) => (prev + 1) % 12); // 4 in, 4 hold, 4 out
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeExercise]);

  const groundingSteps = [
    { label: '5 things you can see', icon: Eye },
    { label: '4 things you can touch', icon: Hand },
    { label: '3 things you can hear', icon: Ear },
    { label: '2 things you can smell', icon: Wind },
    { label: '1 thing you can taste', icon: Wind },
  ];

  const reset = () => {
    setActiveExercise('none');
    setStep(0);
    setTimer(0);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center space-y-4 py-12 bg-primary/5 rounded-3xl border border-primary/10 mb-8">
        <h1 className="text-4xl font-bold tracking-tight">The Calm Room</h1>
        <p className="text-muted-foreground text-lg italic max-w-xl mx-auto px-6">
          "Between stimulus and response there is a space. In that space is our power to choose our response."
        </p>
        <div className="flex justify-center gap-4">
          <Button 
            size="lg" 
            className="rounded-full px-8 bg-destructive hover:bg-destructive/90 animate-pulse"
            onClick={() => setActiveExercise('grounding')}
          >
            <AlertCircle className="w-4 h-4 mr-2" />
            PANIC BUTTON
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="rounded-full px-8"
            onClick={() => setActiveExercise('breathing')}
          >
            <Wind className="w-4 h-4 mr-2" />
            Guided Breathing
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeExercise === 'breathing' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="border-2 border-primary/20 shadow-2xl overflow-hidden">
              <CardHeader className="text-center bg-primary/5">
                <CardTitle className="text-2xl">Box Breathing</CardTitle>
                <CardDescription>Follow the circle to regulate your nervous system.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center py-16 space-y-12">
                <div className="relative flex items-center justify-center">
                  <motion.div 
                    className="w-48 h-48 rounded-full border-8 border-primary/20"
                    animate={{ 
                      scale: timer < 4 ? 1.5 : timer < 8 ? 1.5 : 1,
                    }}
                    transition={{ duration: 4, ease: "easeInOut" }}
                  />
                  <div className="absolute text-3xl font-bold text-primary">
                    {timer < 4 ? 'Inhale' : timer < 8 ? 'Hold' : 'Exhale'}
                  </div>
                </div>
                <div className="w-full max-w-xs space-y-2">
                  <Progress value={(timer / 12) * 100} className="h-2" />
                  <div className="flex justify-between text-xs font-bold text-muted-foreground uppercase tracking-widest">
                    <span>Focus</span>
                    <span>Relax</span>
                  </div>
                </div>
                <Button variant="ghost" onClick={reset}>End Session</Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeExercise === 'grounding' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
          >
            <Card className="border-2 border-destructive/20 shadow-2xl">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">The 5-4-3-2-1 Technique</CardTitle>
                <CardDescription>A grounding exercise to pull you back from a panic spike.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8 py-8">
                <div className="flex justify-between items-center px-4">
                  {groundingSteps.map((s, i) => (
                    <div 
                      key={i} 
                      className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500",
                        step >= i ? "bg-primary text-primary-foreground shadow-lg scale-110" : "bg-muted text-muted-foreground"
                      )}
                    >
                      <s.icon className="w-6 h-6" />
                    </div>
                  ))}
                </div>

                <div className="bg-muted/50 rounded-2xl p-12 text-center min-h-[200px] flex flex-col justify-center items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <p className="text-3xl font-bold">{groundingSteps[step].label}</p>
                      <p className="text-muted-foreground italic">Take your time. Describe them in your mind or out loud.</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex justify-center gap-4">
                  {step < groundingSteps.length - 1 ? (
                    <Button size="lg" className="px-12" onClick={() => setStep(step + 1)}>Next Sense</Button>
                  ) : (
                    <Button size="lg" className="px-12 bg-green-600 hover:bg-green-700" onClick={() => {
                      toast.success("Grounding complete. You are in control.");
                      reset();
                    }}>I am Grounded</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Why grounding works</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground leading-relaxed">
            During an incident, your amygdala may trigger a "fight or flight" response, bypassing your prefrontal cortex (the part of your brain used for critical thinking). Grounding exercises activate your sensory systems to signal to your brain that you are safe, allowing your logical faculties to re-engage.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tips for SREs</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground leading-relaxed space-y-2">
            <li>Keep a physical object on your desk (a "fidget" or stone) to touch during the 4-step.</li>
            <li>If the panic is high, splashing cold water on your face triggers the Mammalian Dive Reflex, which instantly lowers your heart rate.</li>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

