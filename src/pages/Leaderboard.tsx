import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trophy,
  Medal,
  Award,
  Crown,
  TrendingUp,
  Calendar,
  Filter,
  Star
} from "lucide-react";

const Leaderboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("today");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Sample leaderboard data
  const leaderboardData = {
    today: [
      { rank: 1, name: "Rahul Kumar", score: 95, category: "JEE", tests: 12, avatar: "RK" },
      { rank: 2, name: "Priya Sharma", score: 92, category: "NEET", tests: 8, avatar: "PS" },
      { rank: 3, name: "Amit Patel", score: 90, category: "JEE", tests: 15, avatar: "AP" },
      { rank: 4, name: "Sneha Singh", score: 88, category: "NEET", tests: 10, avatar: "SS" },
      { rank: 5, name: "Vikash Gupta", score: 85, category: "Foundation", tests: 6, avatar: "VG" },
    ],
    weekly: [
      { rank: 1, name: "Ananya Das", score: 94, category: "JEE", tests: 45, avatar: "AD" },
      { rank: 2, name: "Rohit Mehra", score: 91, category: "NEET", tests: 38, avatar: "RM" },
      { rank: 3, name: "Kritika Jain", score: 89, category: "JEE", tests: 42, avatar: "KJ" },
      { rank: 4, name: "Arjun Reddy", score: 87, category: "NEET", tests: 35, avatar: "AR" },
      { rank: 5, name: "Pooja Verma", score: 85, category: "Foundation", tests: 28, avatar: "PV" },
    ],
    monthly: [
      { rank: 1, name: "Karthik Raman", score: 96, category: "JEE", tests: 156, avatar: "KR" },
      { rank: 2, name: "Divya Agarwal", score: 94, category: "NEET", tests: 142, avatar: "DA" },
      { rank: 3, name: "Arun Kumar", score: 92, category: "JEE", tests: 168, avatar: "AK" },
      { rank: 4, name: "Meera Sinha", score: 90, category: "NEET", tests: 135, avatar: "MS" },
      { rank: 5, name: "Ravi Teja", score: 88, category: "Foundation", tests: 98, avatar: "RT" },
    ]
  };

  const topPerformers = [
    { name: "Rahul K.", achievement: "Highest Weekly Score", value: "98%", icon: Trophy },
    { name: "Priya S.", achievement: "Most Consistent", value: "45 Days", icon: TrendingUp },
    { name: "Amit P.", achievement: "Quick Learner", value: "2.5x Growth", icon: Star },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-orange-500" />;
      default:
        return <span className="text-sm font-bold">{rank}</span>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-600";
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-500";
      case 3:
        return "bg-gradient-to-r from-orange-400 to-orange-600";
      default:
        return "bg-muted";
    }
  };

  const currentData = leaderboardData[selectedPeriod as keyof typeof leaderboardData] || leaderboardData.today;

  return (
    <AppLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          
          <div>
            <h1 className="text-3xl font-bold text-foreground">Leaderboard</h1>
            <p className="text-muted-foreground">
              Compete with fellow students and track your progress
            </p>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="today" className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Today
                </TabsTrigger>
                <TabsTrigger value="weekly" className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  This Week
                </TabsTrigger>
                <TabsTrigger value="monthly" className="flex items-center gap-2">
                  <Trophy className="h-4 w-4" />
                  This Month
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>

        {/* Top 3 Podium */}
        <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="pt-6">
            <div className="grid grid-cols-3 gap-4 mb-6">
              {/* 2nd Place */}
              <div className="text-center order-1">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-r from-gray-300 to-gray-500 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-white font-bold text-lg">{currentData[1]?.avatar}</span>
                  </div>
                  <Medal className="absolute -top-1 -right-1 h-6 w-6 text-gray-400" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-sm">{currentData[1]?.name}</p>
                  <p className="text-2xl font-bold text-gray-600">{currentData[1]?.score}%</p>
                  <Badge variant="outline" className="text-xs">{currentData[1]?.category}</Badge>
                </div>
              </div>

              {/* 1st Place */}
              <div className="text-center order-2">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-white font-bold text-xl">{currentData[0]?.avatar}</span>
                  </div>
                  <Crown className="absolute -top-2 left-1/2 transform -translate-x-1/2 h-8 w-8 text-yellow-500" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold">{currentData[0]?.name}</p>
                  <p className="text-3xl font-bold text-yellow-600">{currentData[0]?.score}%</p>
                  <Badge variant="default" className="bg-yellow-500">{currentData[0]?.category}</Badge>
                </div>
              </div>

              {/* 3rd Place */}
              <div className="text-center order-3">
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-white font-bold text-lg">{currentData[2]?.avatar}</span>
                  </div>
                  <Award className="absolute -top-1 -right-1 h-6 w-6 text-orange-500" />
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-sm">{currentData[2]?.name}</p>
                  <p className="text-2xl font-bold text-orange-600">{currentData[2]?.score}%</p>
                  <Badge variant="outline" className="text-xs">{currentData[2]?.category}</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Full Leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Full Rankings</span>
              <TouchButton variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </TouchButton>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentData.map((student, index) => (
                <div 
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-lg ${
                    index < 3 ? getRankColor(student.rank) + " text-white" : "bg-muted/30"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 flex items-center justify-center">
                      {getRankIcon(student.rank)}
                    </div>
                    
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      index < 3 ? "bg-white/20" : "bg-primary"
                    }`}>
                      <span className={`font-bold text-sm ${
                        index < 3 ? "text-white" : "text-white"
                      }`}>
                        {student.avatar}
                      </span>
                    </div>
                    
                    <div>
                      <div className={`font-semibold ${index < 3 ? "text-white" : "text-foreground"}`}>
                        {student.name}
                      </div>
                      <div className={`text-sm ${index < 3 ? "text-white/80" : "text-muted-foreground"}`}>
                        {student.tests} tests completed
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className={`text-xl font-bold ${index < 3 ? "text-white" : "text-primary"}`}>
                      {student.score}%
                    </div>
                    <Badge 
                      variant={index < 3 ? "secondary" : "outline"} 
                      className={index < 3 ? "bg-white/20 text-white" : ""}
                    >
                      {student.category}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5 text-accent" />
              Special Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {topPerformers.map((performer, index) => {
                const IconComponent = performer.icon;
                return (
                  <div key={index} className="text-center p-4 border rounded-lg">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-3">
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold">{performer.name}</p>
                      <p className="text-sm text-muted-foreground">{performer.achievement}</p>
                      <p className="text-lg font-bold text-accent">{performer.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Leaderboard;