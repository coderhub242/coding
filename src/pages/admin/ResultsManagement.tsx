import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  Download, 
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  BarChart3,
  Users,
  Eye,
  Send,
  File,
  Trash2
} from "lucide-react";

const ResultsManagement = () => {
  const [selectedTab, setSelectedTab] = useState("upload");

  const resultsToUpload = [
    {
      id: 1,
      testName: "Physics Mock Test #15",
      testDate: "2024-01-10",
      studentsAppeared: 456,
      status: "Pending Upload",
      deadline: "2024-01-12"
    },
    {
      id: 2,
      testName: "Chemistry Organic Quiz",
      testDate: "2024-01-08",
      studentsAppeared: 234,
      status: "Processing",
      deadline: "2024-01-10",
      progress: 65
    }
  ];

  const publishedResults = [
    {
      id: 1,
      testName: "Mathematics Calculus Test",
      testDate: "2024-01-05",
      studentsAppeared: 345,
      publishedDate: "2024-01-07",
      avgScore: 78.5,
      topScore: 98,
      passPercentage: 85
    },
    {
      id: 2,
      testName: "MIITJEE Manthan Mock #14",
      testDate: "2024-01-01",
      studentsAppeared: 890,
      publishedDate: "2024-01-03",
      avgScore: 65.2,
      topScore: 95,
      passPercentage: 72
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending Upload": return "bg-orange-500 text-white";
      case "Processing": return "bg-blue-500 text-white";
      case "Published": return "bg-emerald-500 text-white";
      case "Failed": return "bg-destructive text-destructive-foreground";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Pending Upload": return <Clock className="h-3 w-3" />;
      case "Processing": return <BarChart3 className="h-3 w-3" />;
      case "Published": return <CheckCircle className="h-3 w-3" />;
      case "Failed": return <AlertCircle className="h-3 w-3" />;
      default: return <FileText className="h-3 w-3" />;
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-foreground">Results Management</h1>
          <p className="text-muted-foreground">
            Upload, process, and publish test results for students
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{resultsToUpload.length}</div>
              <div className="text-xs text-muted-foreground">Pending Upload</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <BarChart3 className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">3</div>
              <div className="text-xs text-muted-foreground">Processing</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <CheckCircle className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{publishedResults.length}</div>
              <div className="text-xs text-muted-foreground">Published</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">
                {publishedResults.reduce((sum, result) => sum + result.studentsAppeared, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Total Students</div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Card>
          <CardContent className="p-4">
            <div className="flex space-x-1 bg-muted p-1 rounded-lg">
              {[
                { id: "upload", label: "Upload Results" },
                { id: "published", label: "Published Results" },
                { id: "analytics", label: "Analytics" }
              ].map((tab) => (
                <TouchButton
                  key={tab.id}
                  variant={selectedTab === tab.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedTab(tab.id)}
                  className="flex-1"
                >
                  {tab.label}
                </TouchButton>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upload Results Tab */}
        {selectedTab === "upload" && (
          <div className="space-y-6">
            {/* Bulk Upload Section */}
            <Card>
              <CardHeader>
                <CardTitle>Bulk Upload Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="testSelect">Select Test</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose test to upload results" />
                      </SelectTrigger>
                      <SelectContent>
                        {resultsToUpload.map(test => (
                          <SelectItem key={test.id} value={test.id.toString()}>
                            {test.testName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="resultFile">Upload CSV/Excel File</Label>
                    <div className="flex gap-2">
                      <Input type="file" accept=".csv,.xlsx,.xls" />
                      <TouchButton>
                        <Upload className="h-4 w-4" />
                      </TouchButton>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <TouchButton variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download Template
                  </TouchButton>
                  
                  <TouchButton className="bg-primary hover:bg-primary/90">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Results
                  </TouchButton>
                </div>
                
                <div className="text-sm text-muted-foreground">
                  <p>• Supported formats: CSV, Excel (.xlsx, .xls)</p>
                  <p>• Required columns: Student ID, Name, Score, Rank</p>
                  <p>• Maximum file size: 10MB</p>
                </div>
              </CardContent>
            </Card>

            {/* Pending Uploads */}
            <Card>
              <CardHeader>
                <CardTitle>Pending Uploads</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {resultsToUpload.map((test) => (
                  <div key={test.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Badge className={getStatusColor(test.status)}>
                            {getStatusIcon(test.status)}
                            {test.status}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            Due: {test.deadline}
                          </span>
                        </div>
                        
                        <h4 className="font-semibold">{test.testName}</h4>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Test Date: {test.testDate}</span>
                          <span>•</span>
                          <span>Students: {test.studentsAppeared}</span>
                        </div>
                        
                        {test.progress && (
                          <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span>Processing Progress</span>
                              <span>{test.progress}%</span>
                            </div>
                            <Progress value={test.progress} className="h-2" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <TouchButton variant="outline" size="sm">
                          <Upload className="h-4 w-4 mr-1" />
                          Upload
                        </TouchButton>
                        <TouchButton variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          Details
                        </TouchButton>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Published Results Tab */}
        {selectedTab === "published" && (
          <Card>
            <CardHeader>
              <CardTitle>Published Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {publishedResults.map((result) => (
                <div key={result.id} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-emerald-500 text-white">
                          <CheckCircle className="h-3 w-3" />
                          Published
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          Published on: {result.publishedDate}
                        </span>
                      </div>
                      
                      <h4 className="font-semibold text-lg">{result.testName}</h4>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Test Date: {result.testDate}</span>
                        <span>•</span>
                        <span>Students: {result.studentsAppeared}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <TouchButton variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View Results
                      </TouchButton>
                      <TouchButton variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-1" />
                        Export
                      </TouchButton>
                      <TouchButton variant="outline" size="sm">
                        <Send className="h-4 w-4 mr-1" />
                        Notify
                      </TouchButton>
                    </div>
                  </div>
                  
                  {/* Statistics */}
                  <div className="grid grid-cols-3 gap-4 pt-3 border-t">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{result.avgScore}%</div>
                      <div className="text-xs text-muted-foreground">Average Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">{result.topScore}%</div>
                      <div className="text-xs text-muted-foreground">Top Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-emerald-600">{result.passPercentage}%</div>
                      <div className="text-xs text-muted-foreground">Pass Rate</div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Analytics Tab */}
        {selectedTab === "analytics" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Results Analytics Dashboard</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Overall Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg">
                    <div className="text-3xl font-bold text-primary">78.5%</div>
                    <div className="text-sm text-muted-foreground">Overall Average</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 rounded-lg">
                    <div className="text-3xl font-bold text-emerald-600">85%</div>
                    <div className="text-sm text-muted-foreground">Pass Rate</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg">
                    <div className="text-3xl font-bold text-accent">98%</div>
                    <div className="text-sm text-muted-foreground">Highest Score</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-orange-500/10 to-orange-500/5 rounded-lg">
                    <div className="text-3xl font-bold text-orange-600">1,235</div>
                    <div className="text-sm text-muted-foreground">Total Students</div>
                  </div>
                </div>

                {/* Subject-wise Performance */}
                <div>
                  <h3 className="font-semibold mb-4">Subject-wise Performance</h3>
                  <div className="space-y-3">
                    {[
                      { subject: "Mathematics", average: 82, students: 456, color: "bg-blue-500" },
                      { subject: "Physics", average: 78, students: 398, color: "bg-emerald-500" },
                      { subject: "Chemistry", average: 75, students: 381, color: "bg-orange-500" }
                    ].map((subject) => (
                      <div key={subject.subject} className="flex items-center gap-4">
                        <div className="w-20 text-sm font-medium">{subject.subject}</div>
                        <div className="flex-1">
                          <Progress value={subject.average} className="h-3" />
                        </div>
                        <div className="text-sm text-muted-foreground w-16">{subject.average}%</div>
                        <div className="text-xs text-muted-foreground w-20">{subject.students} students</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Performance Trends */}
                <div>
                  <h3 className="font-semibold mb-4">Performance Trends</h3>
                  <div className="bg-muted/30 rounded-lg p-6 text-center">
                    <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Detailed analytics charts and trends will be displayed here
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ResultsManagement;