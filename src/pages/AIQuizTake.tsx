import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { 
  Clock,
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Brain
} from "lucide-react";

const AIQuizTake = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const category = searchParams.get('category') || 'jee';
  const subject = searchParams.get('subject') || '';
  const difficulty = searchParams.get('difficulty') || 'medium';
  const totalQuestions = parseInt(searchParams.get('questions') || '10');
  const timeLimit = parseInt(searchParams.get('timeLimit') || '15');

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit * 60); // Convert to seconds
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch AI-generated questions
  useEffect(() => {
    const fetchQuestions = async () => {
      if (!subject) {
        setError('Please select a subject first');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        const { data, error } = await supabase.functions.invoke('generate-quiz-questions', {
          body: {
            subject,
            difficulty,
            category,
            numberOfQuestions: totalQuestions
          }
        });

        if (error) {
          console.error('Supabase function error:', error);
          throw new Error(error.message || 'Failed to generate questions');
        }

        if (!data?.questions || !Array.isArray(data.questions)) {
          throw new Error('Invalid response from AI question generator');
        }

        setQuestions(data.questions);
      } catch (err) {
        console.error('Error fetching questions:', err);
        setError(err instanceof Error ? err.message : 'Failed to load questions');
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuestions();
  }, [subject, difficulty, category, totalQuestions]);

  // Timer effect
  useEffect(() => {
    if (timeRemaining > 0 && !isSubmitted) {
      const timer = setTimeout(() => {
        setTimeRemaining(timeRemaining - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeRemaining === 0 && !isSubmitted) {
      handleSubmitQuiz();
    }
  }, [timeRemaining, isSubmitted]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (answer: string) => {
    setAnswers({ ...answers, [currentQuestion]: answer });
  };

  const handleNextQuestion = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = () => {
    setIsSubmitted(true);
    // In real implementation, send results to backend
    navigate(`/ai-quiz/results?score=${calculateScore()}&total=${totalQuestions}`);
  };

  const calculateScore = () => {
    let correct = 0;
    Object.entries(answers).forEach(([questionIndex, answer]) => {
      const question = questions[parseInt(questionIndex)];
      if (question && question.correct === answer) {
        correct++;
      }
    });
    return correct;
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <div>
                <h3 className="text-lg font-semibold">Generating Questions</h3>
                <p className="text-muted-foreground">Our AI is creating personalized questions for you...</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="text-destructive">⚠️</div>
              <div>
                <h3 className="text-lg font-semibold text-destructive">Error Loading Questions</h3>
                <p className="text-muted-foreground">{error}</p>
              </div>
              <TouchButton onClick={() => navigate('/ai-quiz')} variant="outline">
                Back to Quiz Setup
              </TouchButton>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show message if no questions available
  if (!questions.length) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div>
                <h3 className="text-lg font-semibold">No Questions Available</h3>
                <p className="text-muted-foreground">Please try again with different settings.</p>
              </div>
              <TouchButton onClick={() => navigate('/ai-quiz')} variant="outline">
                Back to Quiz Setup
              </TouchButton>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestionData = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;
  const answeredQuestions = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <TouchButton
              variant="outline"
              size="icon"
              onClick={() => navigate("/ai-quiz")}
            >
              <ArrowLeft className="h-4 w-4" />
            </TouchButton>
            
            <div>
              <h1 className="text-xl font-bold">AI Quiz - {subject}</h1>
              <p className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {totalQuestions}
              </p>
            </div>
          </div>

          {/* Timer */}
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className={`text-lg font-mono ${timeRemaining < 60 ? 'text-destructive' : ''}`}>
              {formatTime(timeRemaining)}
            </span>
          </div>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{answeredQuestions}/{totalQuestions} answered</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              <CardTitle>Question {currentQuestion + 1}</CardTitle>
              <Badge variant="outline">{difficulty}</Badge>
              {currentQuestionData.topic && (
                <Badge variant="secondary">{currentQuestionData.topic}</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-lg leading-relaxed">
              {currentQuestionData.question}
            </div>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestionData.options.map((option, index) => (
                <TouchButton
                  key={index}
                  variant={answers[currentQuestion] === option ? "default" : "outline"}
                  className="w-full text-left justify-start p-4 h-auto"
                  onClick={() => handleAnswerSelect(option)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center">
                      {answers[currentQuestion] === option && (
                        <CheckCircle className="h-4 w-4" />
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
        <div className="flex justify-between">
          <TouchButton
            variant="outline"
            onClick={handlePrevQuestion}
            disabled={currentQuestion === 0}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Previous
          </TouchButton>

          <div className="flex gap-2">
            {currentQuestion === totalQuestions - 1 ? (
              <TouchButton
                onClick={handleSubmitQuiz}
                className="bg-primary hover:bg-primary/90"
                disabled={answeredQuestions === 0}
              >
                Submit Quiz
                <CheckCircle className="h-4 w-4 ml-2" />
              </TouchButton>
            ) : (
              <TouchButton
                onClick={handleNextQuestion}
                disabled={currentQuestion === totalQuestions - 1}
              >
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </TouchButton>
            )}
          </div>
        </div>

        {/* Question Palette */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Question Palette</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-10 gap-2">
              {Array.from({ length: totalQuestions }, (_, index) => (
                <TouchButton
                  key={index}
                  size="icon"
                  variant={
                    index === currentQuestion ? "default" : 
                    answers[index] ? "secondary" : "outline"
                  }
                  onClick={() => setCurrentQuestion(index)}
                  className="h-8 w-8 text-xs"
                >
                  {index + 1}
                </TouchButton>
              ))}
            </div>
            
            <div className="flex items-center gap-4 mt-4 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-primary rounded"></div>
                <span>Current</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-secondary rounded"></div>
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 border rounded"></div>
                <span>Not Answered</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Warning for unanswered questions */}
        {answeredQuestions < totalQuestions && (
          <Card className="border-orange-200 bg-orange-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 text-orange-700">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">
                  You have {totalQuestions - answeredQuestions} unanswered questions
                </span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AIQuizTake;