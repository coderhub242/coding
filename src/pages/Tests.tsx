import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/ui/skeleton-loader";
import { 
  Clock, 
  Users, 
  BookOpen, 
  Trophy, 
  Calendar,
  Target,
  Award,
  Brain
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTests, useTestsByType, useUserResults } from "@/hooks/useApi";

const Tests = () => {
  const navigate = useNavigate();

  // Fetch real data from API
  const { data: allTests = [], isLoading: testsLoading } = useTests();
  const { data: weeklyTestsData = [], isLoading: weeklyLoading } = useTestsByType('weekly', 'jee');
  const { data: scholarshipTestsData = [], isLoading: scholarshipLoading } = useTestsByType('scholarship', 'jee');
  const { data: userResults = [] } = useUserResults();

  // Process weekly tests data
  const weeklyTests = weeklyTestsData.length > 0 ? weeklyTestsData.map(test => ({
    id: test.id,
    title: test.title,
    duration: `${test.duration_minutes} minutes`,
    questions: test.total_questions,
    syllabus: test.syllabus || 'No syllabus available',
    status: test.status === 'active' || test.status === 'scheduled' ? 'Available' : 'Completed',
    difficulty: 'Medium' // Could be derived from questions difficulty
  })) : [
    // Fallback dummy data
    {
      id: 'dummy-1',
      title: "Sample Physics Test",
      duration: "60 minutes",
      questions: 30,
      syllabus: "Sample syllabus - this will be replaced with real tests",
      status: "Sample",
      difficulty: "Medium"
    }
  ];

  // Process scholarship tests data  
  const scholarshipTests = scholarshipTestsData.length > 0 ? scholarshipTestsData.map(test => ({
    id: test.id,
    title: test.title,
    syllabus: test.syllabus || 'Full syllabus coverage',
    date: test.scheduled_at ? new Date(test.scheduled_at).toLocaleDateString() : 'TBD',
    prizes: "₹50,000 Scholarship"
  })) : [
    // Fallback dummy data
    {
      id: 'dummy-scholarship-1',
      title: "Sample Scholarship Test",
      syllabus: "This is sample data - real scholarship tests will appear here",
      date: "Coming Soon",
      prizes: "₹50,000 Scholarship"
    }
  ];

  // Calculate stats from real data
  const availableTests = allTests.filter(test => test.status === 'active' || test.status === 'scheduled').length;
  const completedTests = userResults.length;
  const bestScore = userResults.length > 0 ? Math.max(...userResults.map(r => r.percentage)) : 85;
  const bestRank = userResults.length > 0 ? Math.min(...userResults.filter(r => r.rank_overall).map(r => r.rank_overall)) : 12;

  return (
    <AppLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">Tests</h1>
          <p className="text-muted-foreground">
            Take weekly tests and participate in scholarship exams
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{availableTests || 5}</div>
              <div className="text-xs text-muted-foreground">Available</div>
              {availableTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{completedTests || 18}</div>
              <div className="text-xs text-muted-foreground">Completed</div>
              {completedTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Award className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{Math.round(bestScore)}%</div>
              <div className="text-xs text-muted-foreground">Best Score</div>
              {completedTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{bestRank || 12}</div>
              <div className="text-xs text-muted-foreground">Best Rank</div>
              {completedTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
        </div>

        {/* AI Quiz CTA */}
        <Card className="border-primary bg-gradient-to-r from-primary/5 to-accent/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  AI-Powered Practice Quiz
                </h3>
                <p className="text-muted-foreground">
                  Get personalized questions generated by AI based on your performance
                </p>
              </div>
              <TouchButton
                onClick={() => navigate("/ai-quiz")}
                className="bg-primary hover:bg-primary/90"
              >
                Try AI Quiz
              </TouchButton>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Tests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" />
              Weekly Tests
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {testsLoading || weeklyLoading ? (
              <div className="space-y-4">
                <SkeletonLoader />
                <SkeletonLoader />
                <SkeletonLoader />
              </div>
            ) : weeklyTests.length > 0 ? (
              weeklyTests.map((test) => (
                <div key={test.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">{test.title}</h4>
                      <p className="text-sm text-muted-foreground">{test.syllabus}</p>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {test.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          {test.questions} Questions
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right space-y-2">
                      <Badge 
                        variant={test.status === "Available" ? "default" : test.status === "Sample" ? "outline" : "secondary"}
                      >
                        {test.status}
                      </Badge>
                      <Badge 
                        variant="outline"
                        className={
                          test.difficulty === "Hard" ? "border-destructive text-destructive" :
                          test.difficulty === "Medium" ? "border-accent text-accent" :
                          "border-primary text-primary"
                        }
                      >
                        {test.difficulty}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    {typeof test.id === 'string' && test.id.includes('dummy') ? (
                      <Badge variant="outline">Sample Test</Badge>
                    ) : (
                      <TouchButton
                        onClick={() => navigate(`/tests/take/${test.id}`)}
                        disabled={test.status === "Completed"}
                        size="sm"
                      >
                        {test.status === "Completed" ? "View Results" : "Start Test"}
                      </TouchButton>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-muted-foreground">
                <BookOpen className="h-8 w-8 mx-auto mb-2" />
                <p>No weekly tests available</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Scholarship Tests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-accent" />
              Scholarship Tests
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {testsLoading || scholarshipLoading ? (
              <SkeletonLoader />
            ) : scholarshipTests.length > 0 ? (
              scholarshipTests.map((test) => (
                <div key={test.id} className="border-2 border-accent/20 rounded-lg p-4 space-y-3 bg-accent/5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-foreground text-lg">{test.title}</h4>
                      <Badge className="bg-accent text-accent-foreground">
                        {test.prizes}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {test.date}
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      <strong>Syllabus:</strong> {test.syllabus}
                    </p>
                  </div>
                  
                  <div className="flex justify-end">
                    {typeof test.id === 'string' && test.id.includes('dummy') ? (
                      <Badge variant="outline">Sample Test</Badge>
                    ) : (
                      <TouchButton
                        onClick={() => navigate("/")}
                        className="bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        Register Now
                      </TouchButton>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-muted-foreground">
                <Trophy className="h-8 w-8 mx-auto mb-2" />
                <p>No scholarship tests available</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Tests;