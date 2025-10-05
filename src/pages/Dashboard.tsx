import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/ui/skeleton-loader";
import { 
  BookOpen, 
  Trophy, 
  Clock, 
  TrendingUp, 
  Brain,
  CalendarDays,
  Target,
  Award
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTests, useUserResults } from "@/hooks/useApi";
import { useAuth } from "@/contexts/AuthContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Fetch real data from API
  const { data: testsData = [], isLoading: testsLoading } = useTests();
  const { data: resultsData = [], isLoading: resultsLoading } = useUserResults();

  // Filter upcoming tests (scheduled or active status)
  const upcomingTests = testsData
    .filter(test => test.status === 'scheduled' || test.status === 'active')
    .slice(0, 2) // Show only first 2
    .map(test => ({
      id: test.id,
      title: test.title,
      date: test.scheduled_at ? new Date(test.scheduled_at).toLocaleDateString() : 'TBD',
      duration: `${test.duration_minutes} minutes`,
      syllabus: test.syllabus || 'No syllabus available'
    }));

  // Recent results with proper formatting
  const recentResults = resultsData
    .slice(0, 2) // Show only first 2
    .map(result => ({
      id: result.id,
      test: result.test_id || 'Test Result',
      score: result.total_score,
      maxScore: result.total_marks,
      rank: result.rank_overall || 'N/A',
      date: new Date(result.created_at).toLocaleDateString()
    }));

  // Calculate stats from real data
  const totalTests = resultsData.length || 0;
  const avgScore = resultsData.length > 0 
    ? Math.round(resultsData.reduce((sum, r) => sum + r.percentage, 0) / resultsData.length)
    : 0;
  const bestRank = resultsData.length > 0 
    ? Math.min(...resultsData.filter(r => r.rank_overall).map(r => r.rank_overall))
    : 0;

  // Fallback to dummy data if no real data exists
  const dummyUpcomingTests = [
    {
      id: 'dummy-1',
      title: "Sample Weekly Physics Test",
      date: "Coming Soon",
      duration: "1 Hour", 
      syllabus: "Mechanics & Thermodynamics"
    }
  ];

  const dummyRecentResults = [
    {
      id: 'dummy-1',
      test: "Sample Mathematics Test",
      score: 85,
      maxScore: 100,
      rank: 23,
      date: "Sample Result"
    }
  ];

  const displayUpcomingTests = upcomingTests.length > 0 ? upcomingTests : dummyUpcomingTests;
  const displayRecentResults = recentResults.length > 0 ? recentResults : dummyRecentResults;

  return (
    <AppLayout>
      <div className="space-y-6 p-6">
        {/* Welcome Header */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, {user?.user_metadata?.name || 'Student'}!
          </h1>
          <p className="text-muted-foreground">
            Track your progress and continue your exam preparation journey
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{totalTests}</div>
              <div className="text-xs text-muted-foreground">Tests Taken</div>
              {totalTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{avgScore || 78}%</div>
              <div className="text-xs text-muted-foreground">Avg Score</div>
              {totalTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Award className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{bestRank || 12}</div>
              <div className="text-xs text-muted-foreground">Best Rank</div>
              {totalTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">+15%</div>
              <div className="text-xs text-muted-foreground">Improvement</div>
              <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <TouchButton
            onClick={() => navigate("/ai-quiz")}
            className="h-16 bg-gradient-primary text-white hover:opacity-90"
          >
            <Brain className="h-6 w-6 mr-3" />
            <div className="text-left">
              <div className="font-semibold">AI Quiz</div>
              <div className="text-sm opacity-90">Practice with AI</div>
            </div>
          </TouchButton>
          
          <TouchButton
            onClick={() => navigate("/tests")}
            variant="outline"
            className="h-16 border-primary text-primary hover:bg-primary/5"
          >
            <BookOpen className="h-6 w-6 mr-3" />
            <div className="text-left">
              <div className="font-semibold">Take Test</div>
              <div className="text-sm opacity-70">Weekly & Scholarship</div>
            </div>
          </TouchButton>
          
          <TouchButton
            onClick={() => navigate("/courses")}
            variant="outline"
            className="h-16 border-primary text-primary hover:bg-primary/5"
          >
            <CalendarDays className="h-6 w-6 mr-3" />
            <div className="text-left">
              <div className="font-semibold">Test Series</div>
              <div className="text-sm opacity-70">₹5000 Package</div>
            </div>
          </TouchButton>
        </div>

        {/* Progress Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Your Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Physics</span>
                <span>85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Chemistry</span>
                <span>72%</span>
              </div>
              <Progress value={72} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Mathematics</span>
                <span>90%</span>
              </div>
              <Progress value={90} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tests */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Upcoming Tests
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {testsLoading ? (
              <div className="space-y-4">
                <SkeletonLoader />
                <SkeletonLoader />
              </div>
            ) : displayUpcomingTests.length > 0 ? (
              displayUpcomingTests.map((test) => (
                <div key={test.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <h4 className="font-medium">{test.title}</h4>
                    <p className="text-sm text-muted-foreground">{test.syllabus}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {test.duration}
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <Badge variant="secondary">{test.date}</Badge>
                    {typeof test.id === 'string' && test.id.includes('dummy') ? (
                      <Badge variant="outline" className="text-xs">Sample Data</Badge>
                    ) : (
                      <TouchButton 
                        size="sm"
                        onClick={() => navigate(`/tests/take/${test.id}`)}
                      >
                        Start Test
                      </TouchButton>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-4 text-muted-foreground">
                <BookOpen className="h-8 w-8 mx-auto mb-2" />
                <p>No upcoming tests available</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Results */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              Recent Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {resultsLoading ? (
              <div className="space-y-4">
                <SkeletonLoader />
                <SkeletonLoader />
              </div>
            ) : displayRecentResults.length > 0 ? (
              <>
                {displayRecentResults.map((result) => (
                  <div key={result.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="space-y-1">
                      <h4 className="font-medium">{result.test}</h4>
                      <p className="text-sm text-muted-foreground">{result.date}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="text-lg font-bold text-primary">
                        {result.score}/{result.maxScore}
                      </div>
                      <Badge variant="secondary">Rank #{result.rank}</Badge>
                      {typeof result.id === 'string' && result.id.includes('dummy') && (
                        <Badge variant="outline" className="text-xs">Sample Data</Badge>
                      )}
                    </div>
                  </div>
                ))}
                <TouchButton 
                  variant="outline" 
                  className="w-full"
                  onClick={() => navigate("/results")}
                >
                  View All Results
                </TouchButton>
              </>
            ) : (
              <div className="text-center py-4 text-muted-foreground">
                <Trophy className="h-8 w-8 mx-auto mb-2" />
                <p>No test results available yet</p>
                <TouchButton 
                  size="sm"
                  className="mt-2"
                  onClick={() => navigate("/tests")}
                >
                  Take Your First Test
                </TouchButton>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Dashboard;