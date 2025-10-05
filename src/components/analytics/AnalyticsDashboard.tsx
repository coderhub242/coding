import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Activity, Users, BookOpen, Brain, Trophy, TrendingUp, Calendar, Clock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AnalyticsData {
  totalUsers: number;
  activeUsers: number;
  testsCompleted: number;
  quizzesGenerated: number;
  coursePurchases: number;
  conversionRate: number;
  averageScore: number;
  timeSpentMinutes: number;
}

interface ChartData {
  date: string;
  users: number;
  tests: number;
  quizzes: number;
}

const mockAnalyticsData: AnalyticsData = {
  totalUsers: 1250,
  activeUsers: 340,
  testsCompleted: 890,
  quizzesGenerated: 2340,
  coursePurchases: 67,
  conversionRate: 5.4,
  averageScore: 72.5,
  timeSpentMinutes: 45
};

const mockChartData: ChartData[] = [
  { date: '2024-01-01', users: 120, tests: 45, quizzes: 89 },
  { date: '2024-01-02', users: 135, tests: 52, quizzes: 95 },
  { date: '2024-01-03', users: 150, tests: 48, quizzes: 102 },
  { date: '2024-01-04', users: 145, tests: 55, quizzes: 87 },
  { date: '2024-01-05', users: 165, tests: 61, quizzes: 110 },
  { date: '2024-01-06', users: 170, tests: 58, quizzes: 98 },
  { date: '2024-01-07', users: 185, tests: 63, quizzes: 115 }
];

const mockStreamData = [
  { name: 'JEE', value: 45, color: '#8884d8' },
  { name: 'NEET', value: 35, color: '#82ca9d' },
  { name: 'Foundation', value: 20, color: '#ffc658' }
];

export const AnalyticsDashboard: React.FC = () => {
  const [data, setData] = useState<AnalyticsData>(mockAnalyticsData);
  const [zapierWebhook, setZapierWebhook] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleTriggerWebhook = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!zapierWebhook) {
      toast({
        title: "Error",
        description: "Please enter your Zapier webhook URL",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    console.log("Triggering Zapier webhook:", zapierWebhook);

    try {
      await fetch(zapierWebhook, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          triggered_from: window.location.origin,
          analytics_data: data,
          trigger_type: 'manual_analytics_export'
        }),
      });

      toast({
        title: "Analytics Data Sent",
        description: "The analytics data was sent to Zapier. Check your Zap's history to confirm.",
      });
    } catch (error) {
      console.error("Error triggering webhook:", error);
      toast({
        title: "Error",
        description: "Failed to trigger the Zapier webhook. Please check the URL and try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Users</p>
                <p className="text-2xl font-bold">{data.totalUsers.toLocaleString()}</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
              <span className="text-sm text-green-600">+12.5%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold">{data.activeUsers}</p>
              </div>
              <Activity className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center mt-2">
              <Progress value={(data.activeUsers / data.totalUsers) * 100} className="w-16 h-2" />
              <span className="text-sm text-muted-foreground ml-2">
                {((data.activeUsers / data.totalUsers) * 100).toFixed(1)}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tests Completed</p>
                <p className="text-2xl font-bold">{data.testsCompleted}</p>
              </div>
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center mt-2">
              <span className="text-sm text-muted-foreground">
                Avg Score: {data.averageScore}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">AI Quizzes</p>
                <p className="text-2xl font-bold">{data.quizzesGenerated}</p>
              </div>
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <div className="flex items-center mt-2">
              <Badge variant="secondary">
                {data.conversionRate}% conversion
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="conversion">Conversion</TabsTrigger>
          <TabsTrigger value="automation">Automation</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>User Activity Trend</CardTitle>
                <CardDescription>Daily active users and test completions</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="tests" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Stream Distribution</CardTitle>
                <CardDescription>User distribution across exam streams</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={mockStreamData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {mockStreamData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quiz Generation Activity</CardTitle>
              <CardDescription>AI quiz generation trends over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={mockChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="quizzes" fill="#ffc658" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conversion" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Course Purchases</p>
                    <p className="text-2xl font-bold">{data.coursePurchases}</p>
                  </div>
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <div className="flex items-center mt-2">
                  <span className="text-sm text-muted-foreground">
                    ₹{(data.coursePurchases * 5000).toLocaleString()} revenue
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Conversion Rate</p>
                    <p className="text-2xl font-bold">{data.conversionRate}%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
                <div className="flex items-center mt-2">
                  <Progress value={data.conversionRate * 10} className="w-16 h-2" />
                  <span className="text-sm text-green-600 ml-2">Good</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Time Spent</p>
                    <p className="text-2xl font-bold">{data.timeSpentMinutes}min</p>
                  </div>
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <div className="flex items-center mt-2">
                  <span className="text-sm text-muted-foreground">Per session</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="automation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Zapier Integration</CardTitle>
              <CardDescription>
                Send analytics data to external tools via Zapier webhook
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleTriggerWebhook} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="webhook-url">Zapier Webhook URL</Label>
                  <Input
                    id="webhook-url"
                    type="url"
                    placeholder="https://hooks.zapier.com/hooks/catch/..."
                    value={zapierWebhook}
                    onChange={(e) => setZapierWebhook(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Create a Zap with a webhook trigger and paste the URL here
                  </p>
                </div>

                <Separator />

                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Data that will be sent:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Total and active user counts</li>
                    <li>• Test completion metrics</li>
                    <li>• AI quiz generation stats</li>
                    <li>• Conversion rates and revenue</li>
                    <li>• Timestamp and source information</li>
                  </ul>
                </div>

                <Button type="submit" disabled={isLoading || !zapierWebhook}>
                  {isLoading ? 'Sending...' : 'Send Analytics Data'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};