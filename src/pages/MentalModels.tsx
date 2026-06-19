import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Library, 
  Search, 
  BookOpen, 
  Tag,
  Zap,
  Lightbulb
} from 'lucide-react';
import { mockStore } from '@/lib/mock-store';

export default function MentalModels() {
  const models = mockStore.getMentalModels();

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mental Models Library</h1>
          <p className="text-muted-foreground">Frameworks for better thinking, decision making, and problem solving.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search models..." className="pl-9" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {models.map((model) => (
          <Card key={model.id} className="flex flex-col h-full hover:shadow-lg transition-shadow border-2 border-transparent hover:border-primary/20">
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <Badge variant="secondary" className="capitalize">{model.category}</Badge>
                <div className="p-2 bg-primary/5 rounded-full">
                  <Lightbulb className="w-4 h-4 text-primary" />
                </div>
              </div>
              <CardTitle className="text-xl">{model.title}</CardTitle>
              <CardDescription className="line-clamp-2">{model.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="bg-muted/30 p-4 rounded-lg text-sm italic border-l-4 border-primary/40">
                {model.content}
              </div>
            </CardContent>
            <div className="p-6 pt-0 mt-auto">
              <Button variant="ghost" className="w-full justify-between text-primary group">
                Read Full Entry
                <BookOpen className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </Card>
        ))}

        <Card className="border-dashed border-2 flex items-center justify-center p-8 bg-muted/10">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
              <Tag className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <p className="font-bold">Missing a Model?</p>
              <p className="text-sm text-muted-foreground">Request a new mental model for our library.</p>
            </div>
            <Button variant="outline" size="sm">Request Entry</Button>
          </div>
        </Card>
      </div>

      <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10">
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="p-6 bg-primary rounded-2xl">
            <Zap className="w-12 h-12 text-primary-foreground" />
          </div>
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tight">Thinking in Systems</h2>
            <p className="text-muted-foreground max-w-2xl">
              Understand the interactions and feedback loops within your infrastructure. Don't just fix the node; fix the reason the node failed.
            </p>
            <Button className="mt-4">Explore System Dynamics</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

