import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy,
  RotateCcw,
  Home,
  Share2,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Target,
  Brain,
  Star
} from "lucide-react";

const AIQuizResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const score = parseInt(searchParams.get('score') || '0');
  const total = parseInt(searchParams.get('total') || '10');
  const percentage = Math.round((score / total) * 100);

  const getPerformanceMessage = () => {
    if (percentage >= 90) return { text: "Excellent Performance!", color: "text-green-600", icon: Trophy };
    if (percentage >= 75) return { text: "Great Job!", color: "text-blue-600", icon: Star };
    if (percentage >= 60) return { text: "Good Effort!", color: "text-yellow-600", icon: Target };
    return { text: "Keep Practicing!", color: "text-orange-600", icon: TrendingUp };
  };

  const performance = getPerformanceMessage();
  const PerformanceIcon = performance.icon;

  // Sample detailed results (in real implementation, this would come from the backend)
  const detailedResults = {
    timeSpent: "12:30",
    accuracy: percentage,
    subjectWise: [
      { subject: "Physics", correct: Math.floor(score * 0.4), total: Math.floor(total * 0.4), percentage: 85 },
      { subject: "Chemistry", correct: Math.floor(score * 0.3), total: Math.floor(total * 0.3), percentage: 75 },
      { subject: "Mathematics", correct: Math.floor(score * 0.3), total: Math.floor(total * 0.3), percentage: 90 }
    ],
    improvements: [
      "Focus more on organic chemistry concepts",
      "Practice more integration problems",
      "Review wave optics chapter"
    ]
  };

  const handleRetakeQuiz = () => {
    navigate('/ai-quiz');
  };

  const handleShareResults = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My AI Quiz Results',
        text: `I scored ${score}/${total} (${percentage}%) in my AI Quiz!`,
        url: window.location.href
      });
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center ${
            percentage >= 75 ? 'bg-green-100' : percentage >= 60 ? 'bg-yellow-100' : 'bg-orange-100'
          }`}>
            <PerformanceIcon className={`h-10 w-10 ${performance.color}`} />
          </div>
          
          <div>
            <h1 className={`text-3xl font-bold ${performance.color}`}>
              {performance.text}
            </h1>
            <p className="text-muted-foreground">
              AI Quiz Results
            </p>
          </div>
        </div>

        {/* Main Score Card */}
        <Card className="border-2 border-primary">
          <CardContent className="pt-8">
            <div className="text-center space-y-6">
              <div className="space-y-2">
                <div className="text-6xl font-bold text-primary">
                  {percentage}%
                </div>
                <div className="text-lg text-muted-foreground">
                  {score} out of {total} questions correct
                </div>
              </div>

              <div className="max-w-md mx-auto">
                <Progress value={percentage} className="h-3" />
              </div>

              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    <span className="font-semibold">{score}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">Correct</div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-red-600">
                    <XCircle className="h-4 w-4" />
                    <span className="font-semibold">{total - score}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">Incorrect</div>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-blue-600">
                    <Clock className="h-4 w-4" />
                    <span className="font-semibold">{detailedResults.timeSpent}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">Time</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject-wise Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Subject-wise Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {detailedResults.subjectWise.map((subject, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{subject.subject}</span>
                    <Badge variant="outline">
                      {subject.correct}/{subject.total} ({subject.percentage}%)
                    </Badge>
                  </div>
                  <Progress value={subject.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <Brain className="h-5 w-5" />
              AI-Powered Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <p className="text-blue-600 font-medium">Areas for Improvement:</p>
              <ul className="space-y-2">
                {detailedResults.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Performance Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Performance Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Overall Accuracy</span>
                  <span className="font-semibold text-primary">{percentage}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Time per Question</span>
                  <span className="font-semibold">1.2 min</span>
                </div>
                <div className="flex justify-between">
                  <span>Difficulty Level</span>
                  <Badge variant="outline">Medium</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Your Rank</span>
                  <span className="font-semibold text-accent">Top 25%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <TouchButton
                  onClick={handleRetakeQuiz}
                  className="w-full"
                  variant="outline"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Take Another Quiz
                </TouchButton>
                
                <TouchButton
                  onClick={() => navigate('/courses')}
                  className="w-full"
                  variant="outline"
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Explore Courses
                </TouchButton>
                
                <TouchButton
                  onClick={handleShareResults}
                  className="w-full"
                  variant="outline"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Results
                </TouchButton>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <TouchButton
            onClick={() => navigate('/dashboard')}
            variant="outline"
            className="flex-1"
          >
            <Home className="h-4 w-4 mr-2" />
            Back to Dashboard
          </TouchButton>
          
          <TouchButton
            onClick={() => navigate('/leaderboard')}
            variant="outline"
            className="flex-1"
          >
            <Trophy className="h-4 w-4 mr-2" />
            View Leaderboard
          </TouchButton>
          
          <TouchButton
            onClick={handleRetakeQuiz}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Try Again
          </TouchButton>
        </div>

        {/* Motivational Quote */}
        <Card className="bg-gradient-primary text-white text-center">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Brain className="h-8 w-8 mx-auto opacity-80" />
              <p className="font-medium">
                "Every question you answer makes you smarter. Keep practicing!"
              </p>
              <p className="text-sm opacity-80">- MIITJEE AI</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AIQuizResults;