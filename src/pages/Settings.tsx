import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { 
  Bell, 
  Smartphone, 
  Shield, 
  Eye,
  LogOut,
  User
} from 'lucide-react';
import { mockStore } from '@/lib/mock-store';

export default function Settings() {
  const user = mockStore.getUser();

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your cognitive training preferences.</p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>How you appear in the simulation arena.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="space-y-1">
                <p className="font-bold text-lg">{user.name}</p>
                <p className="text-sm text-muted-foreground">Senior Site Reliability Engineer</p>
              </div>
              <Button variant="outline" size="sm" className="ml-auto">Change Avatar</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mental Performance Notifications</CardTitle>
            <CardDescription>Stay consistent with your training.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base font-bold flex items-center gap-2">
                  <Bell className="w-4 h-4" />
                  Training Reminders
                </Label>
                <p className="text-sm text-muted-foreground">Get notified when you haven't practiced in 48 hours.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base font-bold flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Critical Thinking Mode
                </Label>
                <p className="text-sm text-muted-foreground">Force-open the Troubleshooting Hub during high-priority incidents.</p>
              </div>
              <Switch />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base font-bold flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Private Practice
                </Label>
                <p className="text-sm text-muted-foreground">Hide simulation results from your team dashboard.</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card className="border-destructive/20 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-bold">Reset Cognitive Data</p>
                <p className="text-xs text-muted-foreground italic text-destructive">This will wipe your simulation history and resilience score. Irreversible.</p>
              </div>
              <Button variant="destructive" size="sm">Reset All Data</Button>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-between items-center py-4">
          <p className="text-xs text-muted-foreground italic">IncidentMind v1.2.0-pivot-beta</p>
          <Button variant="ghost" className="text-destructive hover:bg-destructive/10">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
