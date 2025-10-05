import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { 
  Search, 
  Plus, 
  Calendar,
  Clock,
  Users,
  Settings,
  Eye,
  Edit,
  Copy,
  Trash2,
  BookOpen,
  Target,
  CheckCircle,
  AlertCircle,
  X,
  Play,
  Pause,
  BarChart3
} from "lucide-react";

const TestManagement = () => {
  const navigate = useNavigate();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedTab, setSelectedTab] = useState("active");

  // Replace with real data from API
  const { data: allTests, isLoading } = useQuery({
    queryKey: ['admin-tests'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('tests')
        .select(`
          *,
          test_participants(count)
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  });

  const tests = allTests || [
    {
      id: 1,
      title: "Physics - Mechanics Mock Test",
      type: "Weekly Test",
      subject: "Physics",
      totalQuestions: 30,
      duration: 60,
      scheduledDate: "2024-01-15",
      scheduledTime: "10:00",
      registrations: 456,
      status: "Active",
      createdBy: "Dr. Sharma",
      maxMarks: 120,
      negativeMarking: true
    },
    {
      id: 2,
      title: "MIITJEE Manthan 2025",
      type: "Scholarship Test",
      subject: "All",
      totalQuestions: 120,
      duration: 180,
      scheduledDate: "2024-01-20",
      scheduledTime: "14:00",
      registrations: 1250,
      status: "Scheduled",
      createdBy: "Admin Team",
      maxMarks: 480,
      negativeMarking: true
    },
    {
      id: 3,
      title: "Chemistry Organic Compounds",
      type: "Chapter Test",
      subject: "Chemistry",
      totalQuestions: 25,
      duration: 45,
      scheduledDate: "2024-01-12",
      scheduledTime: "16:00",
      registrations: 234,
      status: "Completed",
      createdBy: "Prof. Gupta",
      maxMarks: 100,
      negativeMarking: false
    },
    {
      id: 4,
      title: "Mathematics Calculus Advanced",
      type: "Practice Test",
      subject: "Mathematics",
      totalQuestions: 35,
      duration: 90,
      scheduledDate: "2024-01-18",
      scheduledTime: "11:00",
      registrations: 0,
      status: "Draft",
      createdBy: "Dr. Verma",
      maxMarks: 140,
      negativeMarking: true
    }
  ];

  const subjects = ["Physics", "Chemistry", "Mathematics", "Biology", "All"];
  const testTypes = ["Weekly Test", "Chapter Test", "Mock Test", "Scholarship Test", "Practice Test"];

  // Helper function to normalize test data for both API and dummy data
  const normalizeTest = (test: any) => ({
    id: test.id,
    title: test.title,
    type: test.type || 'General Test',
    subject: test.subject || test.stream || 'General',
    totalQuestions: test.totalQuestions || test.total_questions || 0,
    duration: test.duration || test.duration_minutes || 0,
    scheduledDate: test.scheduledDate || (test.scheduled_at ? new Date(test.scheduled_at).toLocaleDateString() : 'Not scheduled'),
    scheduledTime: test.scheduledTime || (test.scheduled_at ? new Date(test.scheduled_at).toLocaleTimeString() : ''),
    registrations: test.registrations || test.test_participants?.length || 0,
    status: test.status || 'Draft',
    createdBy: test.createdBy || test.created_by || 'Admin',
    maxMarks: test.maxMarks || test.total_marks || 0,
    negativeMarking: test.negativeMarking !== undefined ? test.negativeMarking : test.negative_marking || false
  });

  const normalizedTests = tests.map(normalizeTest);

  const filteredTests = normalizedTests.filter(test => {
    switch (selectedTab) {
      case "active": return test.status === "Active" || test.status === "active";
      case "scheduled": return test.status === "Scheduled" || test.status === "scheduled";
      case "completed": return test.status === "Completed" || test.status === "completed";
      case "draft": return test.status === "Draft" || test.status === "draft";
      default: return true;
    }
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-emerald-500 text-white";
      case "Scheduled": return "bg-blue-500 text-white";
      case "Completed": return "bg-gray-500 text-white";
      case "Draft": return "bg-orange-500 text-white";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Active": return <Play className="h-3 w-3" />;
      case "Scheduled": return <Calendar className="h-3 w-3" />;
      case "Completed": return <CheckCircle className="h-3 w-3" />;
      case "Draft": return <Edit className="h-3 w-3" />;
      default: return <AlertCircle className="h-3 w-3" />;
    }
  };

  const tabCounts = {
    active: normalizedTests.filter(t => t.status === "Active" || t.status === "active").length,
    scheduled: normalizedTests.filter(t => t.status === "Scheduled" || t.status === "scheduled").length,
    completed: normalizedTests.filter(t => t.status === "Completed" || t.status === "completed").length,
    draft: normalizedTests.filter(t => t.status === "Draft" || t.status === "draft").length
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-foreground">Test Management</h1>
            <p className="text-muted-foreground">
              Create, schedule, and manage tests and assessments
            </p>
          </div>
          
          <TouchButton
            onClick={() => navigate('/admin/tests/create')}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create New Test
          </TouchButton>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{normalizedTests.length}</div>
              <div className="text-xs text-muted-foreground">Total Tests</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Play className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{tabCounts.active}</div>
              <div className="text-xs text-muted-foreground">Active Tests</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">
                {normalizedTests.reduce((sum, test) => sum + test.registrations, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Total Registrations</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <BarChart3 className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{tabCounts.scheduled}</div>
              <div className="text-xs text-muted-foreground">Upcoming Tests</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Card>
          <CardContent className="p-4">
            <div className="flex space-x-1 bg-muted p-1 rounded-lg">
              {[
                { id: "active", label: "Active", count: tabCounts.active },
                { id: "scheduled", label: "Scheduled", count: tabCounts.scheduled },
                { id: "completed", label: "Completed", count: tabCounts.completed },
                { id: "draft", label: "Draft", count: tabCounts.draft }
              ].map((tab) => (
                <TouchButton
                  key={tab.id}
                  variant={selectedTab === tab.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedTab(tab.id)}
                  className="flex-1"
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <Badge variant="secondary" className="ml-2">
                      {tab.count}
                    </Badge>
                  )}
                </TouchButton>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tests List */}
        <Card>
          <CardHeader>
            <CardTitle>
              {selectedTab.charAt(0).toUpperCase() + selectedTab.slice(1)} Tests ({filteredTests.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredTests.map((test) => (
              <div key={test.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(test.status)}>
                        {getStatusIcon(test.status)}
                        {test.status}
                      </Badge>
                      <Badge variant="outline">{test.type}</Badge>
                      <Badge variant="outline">{test.subject}</Badge>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-foreground">{test.title}</h3>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-muted-foreground" />
                        <span>{test.totalQuestions} Questions</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{test.duration} minutes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{test.scheduledDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{test.registrations} registered</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Created by {test.createdBy}</span>
                      <span>•</span>
                      <span>Max Marks: {test.maxMarks}</span>
                      <span>•</span>
                      <span>Negative Marking: {test.negativeMarking ? "Yes" : "No"}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-1 ml-4">
                    <TouchButton variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </TouchButton>
                    <TouchButton variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </TouchButton>
                    <TouchButton variant="ghost" size="sm">
                      <Copy className="h-4 w-4" />
                    </TouchButton>
                    <TouchButton variant="ghost" size="sm">
                      <Settings className="h-4 w-4" />
                    </TouchButton>
                    {test.status === "Draft" && (
                      <TouchButton variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </TouchButton>
                    )}
                  </div>
                </div>
                
                {test.status === "Active" && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700 text-sm font-medium">
                        Test is currently live
                      </span>
                      <TouchButton size="sm" variant="outline">
                        <BarChart3 className="h-3 w-3 mr-1" />
                        View Live Stats
                      </TouchButton>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Create Test Modal */}
        {showCreateForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Create New Test</CardTitle>
                  <TouchButton 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowCreateForm(false)}
                  >
                    <X className="h-4 w-4" />
                  </TouchButton>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Basic Information</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="testTitle">Test Title</Label>
                    <Input placeholder="Enter test title" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="testType">Test Type</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          {testTypes.map(type => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select subject" />
                        </SelectTrigger>
                        <SelectContent>
                          {subjects.map(subject => (
                            <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                      placeholder="Enter test description and instructions..."
                      rows={3}
                    />
                  </div>
                </div>

                <Separator />

                {/* Test Configuration */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Test Configuration</h3>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration (minutes)</Label>
                      <Input type="number" placeholder="60" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="totalQuestions">Total Questions</Label>
                      <Input type="number" placeholder="30" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="maxMarks">Maximum Marks</Label>
                      <Input type="number" placeholder="120" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="negativeMarking">Negative Marking</Label>
                      <Switch />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <Label htmlFor="randomizeQuestions">Randomize Questions</Label>
                      <Switch />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Scheduling */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Scheduling</h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="testDate">Test Date</Label>
                      <Input type="date" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="testTime">Test Time</Label>
                      <Input type="time" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="registrationStart">Registration Opens</Label>
                      <Input type="datetime-local" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="registrationEnd">Registration Closes</Label>
                      <Input type="datetime-local" />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex gap-2 justify-end">
                  <TouchButton 
                    variant="outline"
                    onClick={() => setShowCreateForm(false)}
                  >
                    Cancel
                  </TouchButton>
                  <TouchButton 
                    variant="outline"
                    className="border-orange-500 text-orange-600 hover:bg-orange-50"
                  >
                    Save as Draft
                  </TouchButton>
                  <TouchButton className="bg-primary hover:bg-primary/90">
                    Create Test
                  </TouchButton>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default TestManagement;