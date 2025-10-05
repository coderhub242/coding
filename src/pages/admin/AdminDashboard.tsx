import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  FileText, 
  BookOpen, 
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  Target,
  BarChart3,
  Activity,
  Calendar,
  Eye
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const AdminDashboard = () => {
  const navigate = useNavigate();
  
  // Replace with real data from API
  const { data: users } = useQuery({
    queryKey: ['users-count'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id', { count: 'exact' });
      if (error) throw error;
      return data;
    }
  });

  const { data: tests } = useQuery({
    queryKey: ['tests-stats'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tests')
        .select('status', { count: 'exact' });
      if (error) throw error;
      return data;
    }
  });

  const { data: questions } = useQuery({
    queryKey: ['questions-count'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('questions')
        .select('id', { count: 'exact' });
      if (error) throw error;
      return data;
    }
  });

  const stats = {
    totalStudents: users?.length || 0,
    activeTests: tests?.filter(t => t.status === 'active').length || 0,
    questionsBank: questions?.length || 0,
    pendingResults: 3,
    todayLogins: 450,
    weeklyGrowth: 12
  };

  const recentActivities = [
    {
      id: 1,
      action: "New test created",
      user: "Dr. Sharma",
      details: "Physics - Waves & Oscillations",
      time: "2 hours ago",
      type: "test"
    },
    {
      id: 2,
      action: "Results published",
      user: "Prof. Gupta",
      details: "Chemistry Mock Test #15",
      time: "4 hours ago",
      type: "result"
    },
    {
      id: 3,
      action: "Questions uploaded",
      user: "Dr. Verma",
      details: "50 new Math questions added",
      time: "6 hours ago",
      type: "question"
    },
    {
      id: 4,
      action: "Student registered",
      user: "System",
      details: "Batch enrollment: JEE 2025",
      time: "8 hours ago",
      type: "user"
    }
  ];

  const upcomingTests = [
    {
      id: 1,
      title: "MIITJEE Manthan Mock Test",
      date: "Tomorrow",
      time: "2:00 PM",
      registered: 890,
      status: "Ready"
    },
    {
      id: 2,
      title: "Weekly Physics Test",
      date: "15 Jan 2025",
      time: "10:00 AM",
      registered: 456,
      status: "Pending Review"
    },
    {
      id: 3,
      title: "Chemistry Quarterly Exam",
      date: "18 Jan 2025",
      time: "3:00 PM",
      registered: 234,
      status: "Draft"
    }
  ];

  const pendingTasks = [
    {
      id: 1,
      task: "Review 25 new questions",
      priority: "High",
      assignee: "Dr. Sharma",
      deadline: "Today"
    },
    {
      id: 2,
      task: "Upload results for Test #14",
      priority: "High",
      assignee: "Prof. Gupta",
      deadline: "Tomorrow"
    },
    {
      id: 3,
      task: "Approve student enrollments",
      priority: "Medium",
      assignee: "Admin Team",
      deadline: "15 Jan"
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "test": return BookOpen;
      case "result": return BarChart3;
      case "question": return FileText;
      case "user": return Users;
      default: return Activity;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-destructive text-destructive-foreground";
      case "Medium": return "bg-accent text-accent-foreground";
      case "Low": return "bg-secondary text-secondary-foreground";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening at MIITJEE Digital today.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                  <p className="text-2xl font-bold text-primary">{stats.totalStudents.toLocaleString()}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center mt-2 text-xs">
                <TrendingUp className="h-3 w-3 text-emerald-500 mr-1" />
                <span className="text-emerald-500">+{stats.weeklyGrowth}% from last week</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Tests</p>
                  <p className="text-2xl font-bold text-primary">{stats.activeTests}</p>
                </div>
                <BookOpen className="h-8 w-8 text-accent" />
              </div>
              <div className="flex items-center mt-2 text-xs">
                <Clock className="h-3 w-3 text-blue-500 mr-1" />
                <span className="text-blue-500">3 ending this week</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Question Bank</p>
                  <p className="text-2xl font-bold text-primary">{stats.questionsBank.toLocaleString()}</p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <div className="flex items-center mt-2 text-xs">
                <Target className="h-3 w-3 text-orange-500 mr-1" />
                <span className="text-orange-500">50 added today</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Today's Logins</p>
                  <p className="text-2xl font-bold text-primary">{stats.todayLogins}</p>
                </div>
                <Activity className="h-8 w-8 text-accent" />
              </div>
              <div className="flex items-center mt-2 text-xs">
                <CheckCircle className="h-3 w-3 text-emerald-500 mr-1" />
                <span className="text-emerald-500">Peak: 2-4 PM</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <TouchButton
                onClick={() => navigate("/admin/questions/create")}
                className="w-full justify-start bg-primary hover:bg-primary/90"
              >
                <FileText className="h-4 w-4 mr-3" />
                Add New Questions
              </TouchButton>
              
              <TouchButton
                onClick={() => navigate("/admin/tests/create")}
                variant="outline"
                className="w-full justify-start border-primary text-primary hover:bg-primary/5"
              >
                <BookOpen className="h-4 w-4 mr-3" />
                Create New Test
              </TouchButton>
              
              <TouchButton
                onClick={() => navigate("/admin/results/upload")}
                variant="outline"
                className="w-full justify-start border-accent text-accent hover:bg-accent/5"
              >
                <BarChart3 className="h-4 w-4 mr-3" />
                Upload Results
              </TouchButton>
              
              <TouchButton
                onClick={() => navigate("/admin/users")}
                variant="outline"
                className="w-full justify-start"
              >
                <Users className="h-4 w-4 mr-3" />
                Manage Students
              </TouchButton>
            </CardContent>
          </Card>

          {/* Pending Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-destructive" />
                Pending Tasks
                <Badge variant="destructive" className="ml-auto">
                  {pendingTasks.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {pendingTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{task.task}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{task.assignee}</span>
                      <span>•</span>
                      <span>{task.deadline}</span>
                    </div>
                  </div>
                  <Badge className={getPriorityColor(task.priority)}>
                    {task.priority}
                  </Badge>
                </div>
              ))}
              
              <TouchButton variant="outline" className="w-full" size="sm">
                View All Tasks
              </TouchButton>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Tests */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Upcoming Tests
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingTests.map((test) => (
                <div key={test.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h4 className="font-medium">{test.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {test.date} at {test.time}
                      </div>
                    </div>
                    <Badge 
                      variant={test.status === "Ready" ? "default" : "secondary"}
                    >
                      {test.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {test.registered} registered
                    </span>
                    <TouchButton size="sm" variant="outline">
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </TouchButton>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-accent" />
                Recent Activities
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = getActivityIcon(activity.type);
                return (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="h-4 w-4 text-accent" />
                    </div>
                    <div className="space-y-1 flex-1">
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.details}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{activity.user}</span>
                        <span>•</span>
                        <span>{activity.time}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              <TouchButton variant="outline" className="w-full" size="sm">
                View All Activities
              </TouchButton>
            </CardContent>
          </Card>
        </div>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span className="font-medium">Database</span>
                </div>
                <span className="text-emerald-600 text-sm">Operational</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span className="font-medium">API Services</span>
                </div>
                <span className="text-emerald-600 text-sm">Operational</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <span className="font-medium">File Storage</span>
                </div>
                <span className="text-emerald-600 text-sm">Operational</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;