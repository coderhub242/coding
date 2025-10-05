import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  Flag,
  BookOpen,
  AlertCircle
} from "lucide-react";

const TestInterface = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour in seconds
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());

  // Mock test data
  const testData = {
    title: "Physics - Mechanics Test",
    duration: "1 Hour",
    totalQuestions: 30,
    questions: [
      {
        id: 1,
        question: "A ball is thrown vertically upward with an initial velocity of 20 m/s. What is the maximum height reached by the ball? (Take g = 10 m/s²)",
        options: [
          "10 m",
          "20 m", 
          "30 m",
          "40 m"
        ],
        correctAnswer: "20 m"
      },
      {
        id: 2,
        question: "Which of the following represents Newton's second law of motion?",
        options: [
          "F = ma",
          "F = mv",
          "F = m/a",
          "F = a/m"
        ],
        correctAnswer: "F = ma"
      },
      // Add more questions as needed
    ]
  };

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answer: string) => {
    setAnswers({
      ...answers,
      [currentQuestion]: answer
    });
  };

  const handleQuestionNavigation = (questionIndex: number) => {
    setCurrentQuestion(questionIndex);
  };

  const toggleFlag = () => {
    const newFlagged = new Set(flaggedQuestions);
    if (newFlagged.has(currentQuestion)) {
      newFlagged.delete(currentQuestion);
    } else {
      newFlagged.add(currentQuestion);
    }
    setFlaggedQuestions(newFlagged);
  };

  const handleSubmit = () => {
    // Navigate to results with test data
    navigate('/results', { 
      state: { 
        testId, 
        answers, 
        testData,
        timeSpent: 3600 - timeLeft 
      } 
    });
  };

  const currentQ = testData.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / testData.totalQuestions) * 100;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card sticky top-0 z-10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <h1 className="font-semibold">{testData.title}</h1>
            <Badge variant="outline">{testData.duration}</Badge>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-primary" />
              <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
            </div>
            
            <TouchButton
              onClick={handleSubmit}
              className="bg-primary hover:bg-primary/90"
            >
              Submit Test
            </TouchButton>
          </div>
        </div>
        
        <div className="px-4 pb-2">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>Question {currentQuestion + 1} of {testData.totalQuestions}</span>
            <span>{answeredCount} answered</span>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Question Panel */}
        <div className="flex-1 p-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">
                  Question {currentQuestion + 1}
                </CardTitle>
                <TouchButton
                  variant="outline"
                  size="sm"
                  onClick={toggleFlag}
                  className={flaggedQuestions.has(currentQuestion) ? "bg-destructive/10 border-destructive text-destructive" : ""}
                >
                  <Flag className="h-4 w-4" />
                  {flaggedQuestions.has(currentQuestion) ? "Flagged" : "Flag"}
                </TouchButton>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <p className="text-foreground leading-relaxed">
                {currentQ?.question}
              </p>
              
              <div className="space-y-3">
                {currentQ?.options.map((option, index) => (
                  <TouchButton
                    key={index}
                    variant="outline"
                    className={`w-full text-left p-4 h-auto justify-start ${
                      answers[currentQuestion] === option 
                        ? "border-primary bg-primary/5 text-primary" 
                        : "hover:bg-muted/50"
                    }`}
                    onClick={() => handleAnswerSelect(option)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        answers[currentQuestion] === option 
                          ? "border-primary bg-primary" 
                          : "border-muted-foreground"
                      }`}>
                        {answers[currentQuestion] === option && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                      <span>{option}</span>
                    </div>
                  </TouchButton>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <TouchButton
              variant="outline"
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Previous
            </TouchButton>
            
            <TouchButton
              onClick={() => setCurrentQuestion(Math.min(testData.totalQuestions - 1, currentQuestion + 1))}
              disabled={currentQuestion === testData.totalQuestions - 1}
            >
              Next
              <ChevronRight className="h-4 w-4 ml-2" />
            </TouchButton>
          </div>
        </div>

        {/* Question Palette */}
        <div className="w-80 border-l bg-card p-4">
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Question Palette
            </h3>
            
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: testData.totalQuestions }, (_, index) => (
                <TouchButton
                  key={index}
                  variant="outline"
                  size="sm"
                  className={`w-10 h-10 p-0 ${
                    currentQuestion === index 
                      ? "border-primary bg-primary text-primary-foreground" 
                      : answers[index]
                        ? "bg-accent text-accent-foreground border-accent"
                        : flaggedQuestions.has(index)
                          ? "bg-destructive/10 border-destructive text-destructive"
                          : ""
                  }`}
                  onClick={() => handleQuestionNavigation(index)}
                >
                  {index + 1}
                </TouchButton>
              ))}
            </div>
            
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-accent rounded border"></div>
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-destructive/10 border border-destructive rounded"></div>
                <span>Flagged</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border rounded"></div>
                <span>Not Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-primary border rounded"></div>
                <span>Current</span>
              </div>
            </div>
            
            <div className="pt-4 border-t space-y-2">
              <div className="flex justify-between text-sm">
                <span>Answered:</span>
                <span className="font-semibold">{answeredCount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Flagged:</span>
                <span className="font-semibold">{flaggedQuestions.size}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Remaining:</span>
                <span className="font-semibold">{testData.totalQuestions - answeredCount}</span>
              </div>
            </div>
            
            <TouchButton
              onClick={handleSubmit}
              className="w-full bg-primary hover:bg-primary/90"
            >
              Submit Test
            </TouchButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestInterface;