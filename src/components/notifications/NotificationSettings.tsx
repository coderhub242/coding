import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, BellOff, Settings } from 'lucide-react';
import { useNotifications } from '@/contexts/NotificationContext';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export const NotificationSettings: React.FC = () => {
  const { permission, requestPermission, isSupported } = useNotifications();
  const [preferences, setPreferences] = useState({
    testReminders: true,
    resultNotifications: true,
    quizReminders: false,
    batchUpdates: true,
  });

  const handleTogglePreference = (key: keyof typeof preferences) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (!isSupported) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BellOff className="h-5 w-5" />
            Notifications Not Supported
          </CardTitle>
          <CardDescription>
            Your browser doesn't support push notifications
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notification Settings
        </CardTitle>
        <CardDescription>
          Manage how you receive updates about tests and results
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Permission Status */}
        <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
          <div>
            <h4 className="font-medium">Notification Permission</h4>
            <p className="text-sm text-muted-foreground">
              {permission === 'granted' && 'Notifications are enabled'}
              {permission === 'denied' && 'Notifications are blocked'}
              {permission === 'default' && 'Click to enable notifications'}
            </p>
          </div>
          
          {permission === 'granted' ? (
            <div className="flex items-center gap-2 text-green-600">
              <Bell className="h-4 w-4" />
              <span className="text-sm font-medium">Enabled</span>
            </div>
          ) : (
            <Button onClick={requestPermission} variant="outline">
              {permission === 'denied' ? 'Enable in Browser' : 'Enable Notifications'}
            </Button>
          )}
        </div>

        {/* Notification Preferences */}
        {permission === 'granted' && (
          <div className="space-y-4">
            <h4 className="font-medium flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Notification Types
            </h4>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="test-reminders" className="text-sm">
                  Test Reminders
                  <span className="block text-xs text-muted-foreground">
                    Get notified before tests start
                  </span>
                </Label>
                <Switch
                  id="test-reminders"
                  checked={preferences.testReminders}
                  onCheckedChange={() => handleTogglePreference('testReminders')}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="result-notifications" className="text-sm">
                  Result Notifications
                  <span className="block text-xs text-muted-foreground">
                    Get notified when results are published
                  </span>
                </Label>
                <Switch
                  id="result-notifications"
                  checked={preferences.resultNotifications}
                  onCheckedChange={() => handleTogglePreference('resultNotifications')}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="quiz-reminders" className="text-sm">
                  AI Quiz Reminders
                  <span className="block text-xs text-muted-foreground">
                    Occasional reminders to try AI quizzes
                  </span>
                </Label>
                <Switch
                  id="quiz-reminders"
                  checked={preferences.quizReminders}
                  onCheckedChange={() => handleTogglePreference('quizReminders')}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="batch-updates" className="text-sm">
                  Batch Updates
                  <span className="block text-xs text-muted-foreground">
                    Updates about your enrolled batches
                  </span>
                </Label>
                <Switch
                  id="batch-updates"
                  checked={preferences.batchUpdates}
                  onCheckedChange={() => handleTogglePreference('batchUpdates')}
                />
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};