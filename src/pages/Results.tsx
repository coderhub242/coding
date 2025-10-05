import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SkeletonLoader } from "@/components/ui/skeleton-loader";
import { 
  Trophy, 
  TrendingUp, 
  Target, 
  Clock,
  BookOpen,
  Award,
  BarChart3,
  Eye,
  Download,
  Calendar
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useUserResults } from "@/hooks/useApi";

const Results = () => {
  const navigate = useNavigate();

  // Fetch real data from API
  const { data: userResults = [], isLoading: resultsLoading } = useUserResults();

  // Process real results data
  const recentResults = userResults.length > 0 ? userResults.map(result => ({
    id: result.id,
    testName: `Test Result ${result.id}`, // Could be derived from test table
    date: result.created_at.split('T')[0],
    score: result.total_score,
    maxScore: result.total_marks,
    percentage: result.percentage,
    rank: result.rank_overall || 'N/A',
    totalStudents: 1200, // This would come from test participants
    timeSpent: result.time_taken_minutes ? `${result.time_taken_minutes} min` : 'N/A',
    status: result.percentage >= 90 ? "Outstanding" : 
             result.percentage >= 80 ? "Excellent" :
             result.percentage >= 70 ? "Good" : "Average",
    subjects: result.subject_wise_scores || {
      "Subject 1": result.percentage,
      "Subject 2": result.percentage,
      "Subject 3": result.percentage
    }
  })) : [
    // Fallback dummy data
    {
      id: 'sample-1',
      testName: "Sample Physics Test Result",
      date: "2024-01-10",
      score: 85,
      maxScore: 100,
      percentage: 85,
      rank: 23,
      totalStudents: 1200,
      timeSpent: "45 min",
      status: "Sample Data",
      subjects: {
        "Sample Topic 1": 90,
        "Sample Topic 2": 80,
        "Sample Topic 3": 85
      }
    }
  ];

  // Calculate overall stats from real data
  const overallStats = {
    totalTests: userResults.length || 0,
    averageScore: userResults.length > 0 
      ? Math.round(userResults.reduce((sum, r) => sum + r.percentage, 0) / userResults.length)
      : 78,
    bestRank: userResults.length > 0 
      ? Math.min(...userResults.filter(r => r.rank_overall).map(r => r.rank_overall))
      : 8,
    totalTime: userResults.length > 0 
      ? `${Math.round(userResults.reduce((sum, r) => sum + (r.time_taken_minutes || 0), 0) / 60)} hours`
      : "24 hours",
    strongSubject: "Mathematics", // Could be calculated from subject_wise_scores
    weakSubject: "Chemistry"      // Could be calculated from subject_wise_scores
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Outstanding": return "bg-emerald-500";
      case "Excellent": return "bg-accent";
      case "Good": return "bg-primary";
      case "Average": return "bg-orange-500";
      default: return "bg-gray-500";
    }
  };

  const getPercentileColor = (percentage: number) => {
    if (percentage >= 90) return "text-emerald-600";
    if (percentage >= 75) return "text-accent";
    if (percentage >= 60) return "text-primary";
    return "text-orange-600";
  };

  return (
    <AppLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">Test Results</h1>
          <p className="text-muted-foreground">
            Track your performance and identify areas for improvement
          </p>
        </div>

        {/* Overall Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{overallStats.totalTests}</div>
              <div className="text-xs text-muted-foreground">Tests Taken</div>
              {overallStats.totalTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{overallStats.averageScore}%</div>
              <div className="text-xs text-muted-foreground">Average Score</div>
              {overallStats.totalTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">#{overallStats.bestRank}</div>
              <div className="text-xs text-muted-foreground">Best Rank</div>
              {overallStats.totalTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{overallStats.totalTime}</div>
              <div className="text-xs text-muted-foreground">Study Time</div>
              {overallStats.totalTests === 0 && <Badge variant="outline" className="text-xs mt-1">Sample Data</Badge>}
            </CardContent>
          </Card>
        </div>

        {/* Performance Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Performance Overview
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium">Subject Performance</h4>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Mathematics</span>
                      <span className="font-semibold">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Physics</span>
                      <span className="font-semibold">78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Chemistry</span>
                      <span className="font-semibold">65%</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium">Strengths & Weaknesses</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                    <div className="flex items-center gap-2 text-emerald-700">
                      <TrendingUp className="h-4 w-4" />
                      <span className="font-medium">Strong Subject</span>
                    </div>
                    <p className="text-sm text-emerald-600 mt-1">{overallStats.strongSubject}</p>
                  </div>
                  
                  <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center gap-2 text-orange-700">
                      <Target className="h-4 w-4" />
                      <span className="font-medium">Needs Improvement</span>
                    </div>
                    <p className="text-sm text-orange-600 mt-1">{overallStats.weakSubject}</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Test Results */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              Recent Test Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {resultsLoading ? (
              <div className="space-y-4">
                <SkeletonLoader />
                <SkeletonLoader />
                <SkeletonLoader />
              </div>
            ) : recentResults.length > 0 ? (
              recentResults.map((result) => (
                <div key={result.id} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h4 className="font-semibold text-foreground">{result.testName}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {new Date(result.date).toLocaleDateString()}
                        <Clock className="h-3 w-3 ml-2" />
                        {result.timeSpent}
                      </div>
                    </div>
                    
                    <div className="text-right space-y-1">
                      <Badge className={result.status === "Sample Data" ? "bg-orange-500" : getStatusColor(result.status)}>
                        {result.status}
                      </Badge>
                      <div className={`text-2xl font-bold ${getPercentileColor(result.percentage)}`}>
                        {result.percentage}%
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Score</div>
                      <div className="font-semibold">{result.score}/{result.maxScore}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Rank</div>
                      <div className="font-semibold">#{result.rank}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Out of</div>
                      <div className="font-semibold">{result.totalStudents} students</div>
                      {typeof result.id === 'string' && result.id.includes('sample') && (
                        <Badge variant="outline" className="text-xs">Sample</Badge>
                      )}
                    </div>
                    <div>
                      <div className="text-muted-foreground">Percentile</div>
                      <div className="font-semibold">
                        {typeof result.rank === 'number' ? 
                          Math.round(((result.totalStudents - result.rank) / result.totalStudents) * 100) :
                          'N/A'
                        }%
                      </div>
                    </div>
                  </div>
                  
                  {/* Subject-wise breakdown */}
                  <div className="space-y-2">
                    <h5 className="text-sm font-medium">Topic-wise Performance:</h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {Object.entries(result.subjects).map(([topic, score]) => (
                        <div key={topic} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span>{topic}</span>
                            <span className="font-semibold">{Number(score)}%</span>
                          </div>
                          <Progress value={Number(score)} className="h-1" />
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    {typeof result.id === 'string' && result.id.includes('sample') ? (
                      <Badge variant="outline">Sample Result</Badge>
                    ) : (
                      <>
                        <TouchButton
                          size="sm"
                          variant="outline"
                          onClick={() => navigate(`/results/detailed/${result.id}`)}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          View Details
                        </TouchButton>
                        <TouchButton
                          size="sm"
                          variant="outline"
                        >
                          <Download className="h-3 w-3 mr-1" />
                          Download Report
                        </TouchButton>
                      </>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Trophy className="h-12 w-12 mx-auto mb-3" />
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

        {/* Improvement Suggestions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-accent" />
              Recommended Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg space-y-2">
                <h4 className="font-semibold text-primary">Focus Areas</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Practice more Chemistry problems</li>
                  <li>• Improve time management in Physics</li>
                  <li>• Review organic chemistry concepts</li>
                </ul>
                <TouchButton size="sm" className="mt-2">
                  Take Practice Quiz
                </TouchButton>
              </div>
              
              <div className="p-4 border rounded-lg space-y-2">
                <h4 className="font-semibold text-primary">Strengths to Maintain</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Excellent in Mathematics</li>
                  <li>• Good problem-solving speed</li>
                  <li>• Strong in conceptual understanding</li>
                </ul>
                <TouchButton size="sm" variant="outline" className="mt-2">
                  Advanced Practice
                </TouchButton>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Results;