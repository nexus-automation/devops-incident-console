import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Brain, 
  Wind, 
  Lightbulb, 
  Gamepad2, 
  ChevronRight, 
  ShieldCheck,
  Zap,
  Coffee
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { mockStore } from '@/lib/mock-store';

export default function IncidentMindPivot() {
  const navigate = useNavigate();
  const user = mockStore.getUser();

  const features = [
    {
      title: 'Calm Room',
      description: 'Regulate your nervous system before diving into the logs.',
      icon: Wind,
      path: '/calm-room',
      color: 'bg-blue-500/10 text-blue-500',
      action: 'Breathe Now'
    },
    {
      title: 'Practice Arena',
      description: 'Train your clarity under pressure with simulation drills.',
      icon: Gamepad2,
      path: '/practice',
      color: 'bg-purple-500/10 text-purple-500',
      action: 'Enter Arena'
    },
    {
      title: 'Troubleshooting Hub',
      description: 'Structure your thinking and avoid cognitive biases.',
      icon: Brain,
      path: '/troubleshoot',
      color: 'bg-emerald-500/10 text-emerald-500',
      action: 'Start Session'
    },
    {
      title: 'Mental Models',
      description: 'Library of frameworks for faster root cause analysis.',
      icon: Lightbulb,
      path: '/mental-models',
      color: 'bg-amber-500/10 text-amber-500',
      action: 'Explore Models'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 pt-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-slate-900 dark:text-slate-50">
          Navigate Pressure with <span className="text-primary">Cognitive Clarity</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          The SRE companion for managing stress and improving troubleshooting skills. 
          Move from panic to precise problem-solving.
        </p>
        <div className="flex justify-center gap-4">
          <Button size="lg" onClick={() => navigate('/practice')}>
            Start Training
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate('/calm-room')}>
            Need to Decompress?
          </Button>
        </div>
      </section>

      {/* Stats/Status Card */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Current Resilience Score</p>
                <p className="text-3xl font-bold">{user.cognitiveResilienceScore}%</p>
              </div>
            </div>
            <div className="h-px w-full md:h-12 md:w-px bg-primary/20" />
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-emerald-500/10">
                <Zap className="h-8 w-8 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Simulations Completed</p>
                <p className="text-3xl font-bold">{mockStore.getSimulations().length}</p>
              </div>
            </div>
            <div className="h-px w-full md:h-12 md:w-px bg-primary/20" />
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-amber-500/10">
                <Coffee className="h-8 w-8 text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Mental Models Mastered</p>
                <p className="text-3xl font-bold">2/15</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature) => (
          <Card key={feature.title} className="hover:shadow-md transition-shadow cursor-pointer group" onClick={() => navigate(feature.path)}>
            <CardHeader>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${feature.color}`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <CardTitle className="flex items-center justify-between">
                {feature.title}
                <ChevronRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardTitle>
              <CardDescription className="text-base">
                {feature.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="p-0 text-primary hover:bg-transparent">
                {feature.action} <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
