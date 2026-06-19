import React from 'react';
import { mockStore } from '@/lib/mock-store';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  BrainCircuit, 
  Wind, 
  Gamepad2, 
  TrendingUp,
  History,
  Zap
} from 'lucide-react';
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent 
} from '@/components/ui/chart';
import { 
  Bar, 
  BarChart, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { cn } from '@/lib/utils';

export default function Dashboard() {
  const user = mockStore.getUser();
  const simulations = mockStore.getSimulations();
  const sessions = mockStore.getSessions();

  const chartData = simulations.map(s => ({
    name: new Date(s.completedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }),
    score: s.clarityScore,
  })).reverse();

  const chartConfig = {
    score: { label: 'Clarity Score', color: 'hsl(var(--primary))' },
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Cognitive Resilience</h1>
          <p className="text-muted-foreground italic">Prepare your mind for the next major incident.</p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20">
          <Zap className="w-4 h-4 fill-primary" />
          <span className="text-sm font-semibold uppercase tracking-wider">Level 12 Architect</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              Resilience Score
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-5xl font-bold">{user.cognitiveResilienceScore}%</div>
            <Progress value={user.cognitiveResilienceScore} className="h-3" />
            <p className="text-xs text-muted-foreground">
              Based on your last 5 simulations. You are in the top 15% of responders.
            </p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Clarity Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-[200px]">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tickMargin={10} />
                <YAxis axisLine={false} tickLine={false} hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.score > 80 ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))'} />
                  ))}
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium italic">Panic Mitigation</CardTitle>
            <Wind className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12 Exercises</div>
            <p className="text-xs text-muted-foreground">Completed this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium italic">Structured Logic</CardTitle>
            <BrainCircuit className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{sessions.length} Sessions</div>
            <p className="text-xs text-muted-foreground">Guided troubleshooting logs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium italic">Simulated Uptime</CardTitle>
            <Gamepad2 className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.2 Hours</div>
            <p className="text-xs text-muted-foreground">Practice arena time</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <History className="w-5 h-5" />
          Recent Mental Performance
        </h2>
        <div className="grid gap-4">
          {simulations.slice(0, 3).map((sim) => (
            <Card key={sim.id}>
              <CardContent className="flex items-center justify-between py-4">
                <div className="space-y-1">
                  <p className="text-sm font-semibold">{sim.scenarioTitle}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(sim.completedAt).toLocaleDateString()} • Panic Level: {sim.panicLevelBefore} → {sim.panicLevelAfter}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-bold">{sim.clarityScore}% Clarity</p>
                    <Progress value={sim.clarityScore} className="h-1 w-20" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
