import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Search, 
  Plus, 
  Filter, 
  Upload, 
  Download,
  Edit,
  Trash2,
  Eye,
  Copy,
  FileText,
  BookOpen,
  Target,
  BarChart3,
  CheckCircle,
  X
} from "lucide-react";

const QuestionManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [showCreateForm, setShowCreateForm] = useState(false);

  const questions = [
    {
      id: 1,
      question: "A ball is thrown vertically upward with an initial velocity of 20 m/s. What is the maximum height reached?",
      subject: "Physics",
      topic: "Kinematics",
      difficulty: "Medium",
      type: "MCQ",
      options: ["10 m", "20 m", "30 m", "40 m"],
      correctAnswer: "20 m",
      explanation: "Using v² = u² - 2gh, at maximum height v=0...",
      createdBy: "Dr. Sharma",
      createdAt: "2024-01-10",
      status: "Approved"
    },
    {
      id: 2,
      question: "Which of the following is the correct structure of benzene?",
      subject: "Chemistry",
      topic: "Organic Chemistry",
      difficulty: "Easy",
      type: "MCQ",
      options: ["Kekulé structure", "Resonance hybrid", "Chair form", "Boat form"],
      correctAnswer: "Resonance hybrid",
      explanation: "Benzene exists as a resonance hybrid of multiple structures...",
      createdBy: "Prof. Gupta",
      createdAt: "2024-01-09",
      status: "Pending Review"
    },
    {
      id: 3,
      question: "Find the derivative of f(x) = x³ + 2x² - 5x + 1",
      subject: "Mathematics",
      topic: "Calculus",
      difficulty: "Easy",
      type: "Numerical",
      correctAnswer: "3x² + 4x - 5",
      explanation: "Using power rule: d/dx(xⁿ) = nxⁿ⁻¹",
      createdBy: "Dr. Verma",
      createdAt: "2024-01-08",
      status: "Approved"
    }
  ];

  const subjects = ["Physics", "Chemistry", "Mathematics", "Biology"];
  const difficulties = ["Easy", "Medium", "Hard"];
  const questionTypes = ["MCQ", "Numerical", "Integer", "Match the Following"];

  const filteredQuestions = questions.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         q.topic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === "all" || q.subject === selectedSubject;
    const matchesDifficulty = selectedDifficulty === "all" || q.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesSubject && matchesDifficulty;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved": return "bg-emerald-500 text-white";
      case "Pending Review": return "bg-orange-500 text-white";
      case "Rejected": return "bg-destructive text-destructive-foreground";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "Medium": return "bg-orange-100 text-orange-700 border-orange-200";
      case "Hard": return "bg-red-100 text-red-700 border-red-200";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-foreground">Question Bank</h1>
            <p className="text-muted-foreground">
              Manage questions for tests and assignments
            </p>
          </div>
          
          <div className="flex gap-2">
            <TouchButton
              variant="outline"
              onClick={() => window.open('/admin/bulk-upload', '_blank')}
            >
              <Upload className="h-4 w-4 mr-2" />
              Bulk Upload
            </TouchButton>
            
            <TouchButton
              onClick={() => window.open('/admin/questions/create', '_blank')}
              className="bg-primary hover:bg-primary/90"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </TouchButton>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">2,850</div>
              <div className="text-xs text-muted-foreground">Total Questions</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <CheckCircle className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">2,680</div>
              <div className="text-xs text-muted-foreground">Approved</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">145</div>
              <div className="text-xs text-muted-foreground">Pending Review</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <BarChart3 className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">25</div>
              <div className="text-xs text-muted-foreground">Added Today</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search questions by text or topic..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  {subjects.map(subject => (
                    <SelectItem key={subject} value={subject}>{subject}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  {difficulties.map(difficulty => (
                    <SelectItem key={difficulty} value={difficulty}>{difficulty}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <TouchButton variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </TouchButton>
            </div>
          </CardContent>
        </Card>

        {/* Questions List */}
        <Card>
          <CardHeader>
            <CardTitle>Questions ({filteredQuestions.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredQuestions.map((question) => (
              <div key={question.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{question.subject}</Badge>
                      <Badge variant="outline">{question.topic}</Badge>
                      <Badge className={getDifficultyColor(question.difficulty)}>
                        {question.difficulty}
                      </Badge>
                      <Badge variant="secondary">{question.type}</Badge>
                    </div>
                    
                    <p className="text-foreground font-medium leading-relaxed">
                      {question.question}
                    </p>
                    
                    {question.options && (
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {question.options.map((option, index) => (
                          <div 
                            key={index}
                            className={`p-2 text-sm border rounded ${
                              option === question.correctAnswer 
                                ? "bg-emerald-50 border-emerald-200 text-emerald-700" 
                                : "bg-muted/30"
                            }`}
                          >
                            {String.fromCharCode(65 + index)}. {option}
                          </div>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Created by {question.createdBy}</span>
                      <span>•</span>
                      <span>{question.createdAt}</span>
                      <span>•</span>
                      <Badge className={getStatusColor(question.status)}>
                        {question.status}
                      </Badge>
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
                      <Trash2 className="h-4 w-4" />
                    </TouchButton>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Create Question Modal/Form */}
        {showCreateForm && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Create New Question</CardTitle>
                  <TouchButton 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowCreateForm(false)}
                  >
                    <X className="h-4 w-4" />
                  </TouchButton>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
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
                  
                  <div className="space-y-2">
                    <Label htmlFor="topic">Topic</Label>
                    <Input placeholder="Enter topic" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="difficulty">Difficulty</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select difficulty" />
                      </SelectTrigger>
                      <SelectContent>
                        {difficulties.map(difficulty => (
                          <SelectItem key={difficulty} value={difficulty}>{difficulty}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="type">Question Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        {questionTypes.map(type => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="question">Question Text</Label>
                  <Textarea 
                    placeholder="Enter the question text..."
                    rows={4}
                  />
                </div>
                
                <div className="space-y-3">
                  <Label>Answer Options</Label>
                  {[1, 2, 3, 4].map((num) => (
                    <div key={num} className="flex gap-2">
                      <div className="w-8 h-10 bg-muted rounded flex items-center justify-center text-sm font-medium">
                        {String.fromCharCode(64 + num)}
                      </div>
                      <Input placeholder={`Option ${num}`} />
                    </div>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="correct">Correct Answer</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select correct answer" />
                    </SelectTrigger>
                    <SelectContent>
                      {["A", "B", "C", "D"].map(option => (
                        <SelectItem key={option} value={option}>Option {option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="explanation">Explanation</Label>
                  <Textarea 
                    placeholder="Provide detailed explanation for the answer..."
                    rows={3}
                  />
                </div>
                
                <Separator />
                
                <div className="flex gap-2 justify-end">
                  <TouchButton 
                    variant="outline"
                    onClick={() => setShowCreateForm(false)}
                  >
                    Cancel
                  </TouchButton>
                  <TouchButton className="bg-primary hover:bg-primary/90">
                    Save Question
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

export default QuestionManagement;