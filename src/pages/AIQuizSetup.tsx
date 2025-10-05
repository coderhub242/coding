import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { 
  Brain, 
  Target, 
  BookOpen,
  ArrowLeft,
  Play,
  Settings,
  Clock,
  Hash,
  BookMarked
} from "lucide-react";

const AIQuizSetup = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const category = searchParams.get('category') || 'jee';
  
  const [quizSettings, setQuizSettings] = useState({
    subject: '',
    difficulty: 'medium',
    questions: '10',
    timeLimit: '15'
  });

  const categoryConfig = {
    jee: {
      title: "JEE Preparation",
      icon: Brain,
      subjects: ["Physics", "Chemistry", "Mathematics"],
      color: "bg-primary"
    },
    neet: {
      title: "NEET Preparation", 
      icon: Target,
      subjects: ["Physics", "Chemistry", "Biology"],
      color: "bg-accent"
    },
    foundation: {
      title: "Foundation (9th-10th)",
      icon: BookOpen,
      subjects: ["Mathematics", "Science"],
      color: "bg-primary"
    }
  };

  const currentCategory = categoryConfig[category as keyof typeof categoryConfig] || categoryConfig.jee;
  const IconComponent = currentCategory.icon;

  const handleStartQuiz = () => {
    // Navigate to quiz interface with settings
    const params = new URLSearchParams({
      category,
      ...quizSettings
    });
    navigate(`/ai-quiz/take?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <TouchButton
            variant="outline"
            size="icon"
            onClick={() => navigate("/ai-quiz")}
          >
            <ArrowLeft className="h-4 w-4" />
          </TouchButton>
          
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 ${currentCategory.color} rounded-lg flex items-center justify-center`}>
              <IconComponent className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Quiz Setup</h1>
              <p className="text-muted-foreground">{currentCategory.title}</p>
            </div>
          </div>
        </div>

        {/* Quiz Configuration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Configure Your Quiz
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Subject Selection */}
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Select 
                value={quizSettings.subject} 
                onValueChange={(value) => setQuizSettings({...quizSettings, subject: value})}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a subject" />
                </SelectTrigger>
                <SelectContent>
                  {currentCategory.subjects.map((subject) => (
                    <SelectItem key={subject} value={subject.toLowerCase()}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Difficulty Level */}
            <div className="space-y-2">
              <Label>Difficulty Level</Label>
              <div className="flex gap-2">
                {['easy', 'medium', 'hard'].map((level) => (
                  <TouchButton
                    key={level}
                    variant={quizSettings.difficulty === level ? "default" : "outline"}
                    onClick={() => setQuizSettings({...quizSettings, difficulty: level})}
                    className="flex-1"
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </TouchButton>
                ))}
              </div>
            </div>

            {/* Number of Questions */}
            <div className="space-y-2">
              <Label htmlFor="questions">Number of Questions</Label>
              <Select 
                value={quizSettings.questions} 
                onValueChange={(value) => setQuizSettings({...quizSettings, questions: value})}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 Questions</SelectItem>
                  <SelectItem value="10">10 Questions</SelectItem>
                  <SelectItem value="15">15 Questions</SelectItem>
                  <SelectItem value="20">20 Questions</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Time Limit */}
            <div className="space-y-2">
              <Label htmlFor="timeLimit">Time Limit (minutes)</Label>
              <Select 
                value={quizSettings.timeLimit} 
                onValueChange={(value) => setQuizSettings({...quizSettings, timeLimit: value})}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 minutes</SelectItem>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">60 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Quiz Preview */}
        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg">Quiz Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <BookMarked className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  Subject: <Badge variant="outline">{quizSettings.subject || 'Not selected'}</Badge>
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  Difficulty: <Badge variant="outline">{quizSettings.difficulty}</Badge>
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Hash className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  Questions: <Badge variant="outline">{quizSettings.questions}</Badge>
                </span>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">
                  Time: <Badge variant="outline">{quizSettings.timeLimit} min</Badge>
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Start Quiz Button */}
        <TouchButton
          onClick={handleStartQuiz}
          disabled={!quizSettings.subject}
          className="w-full h-12 text-lg bg-primary hover:bg-primary/90"
        >
          <Play className="h-5 w-5 mr-2" />
          Start AI Quiz
        </TouchButton>

        {/* Info */}
        <Card className="bg-muted/30">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <Brain className="h-8 w-8 mx-auto text-primary" />
              <p className="text-sm text-muted-foreground">
                Our AI will generate personalized questions based on your selected preferences. 
                Good luck!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AIQuizSetup;