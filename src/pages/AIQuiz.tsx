import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Zap, 
  Target, 
  BookOpen,
  Trophy,
  Users,
  Clock,
  Star,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const AIQuiz = () => {
  const navigate = useNavigate();

  const quizCategories = [
    {
      id: "jee",
      title: "JEE Preparation",
      description: "AI-powered questions for JEE Main & Advanced",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      difficulty: ["Easy", "Medium", "Hard"],
      icon: Brain,
      color: "bg-primary",
      participants: "5.2K"
    },
    {
      id: "neet",
      title: "NEET Preparation", 
      description: "Medical entrance exam practice with AI",
      subjects: ["Physics", "Chemistry", "Biology"],
      difficulty: ["Easy", "Medium", "Hard"],
      icon: Target,
      color: "bg-accent",
      participants: "3.8K"
    },
    {
      id: "foundation",
      title: "Foundation (9th-10th)",
      description: "Build strong fundamentals with AI guidance",
      subjects: ["Mathematics", "Science"],
      difficulty: ["Easy", "Medium"],
      icon: BookOpen,
      color: "bg-primary",
      participants: "2.1K"
    }
  ];

  const topPerformers = [
    { name: "Rahul K.", score: 95, subject: "Physics" },
    { name: "Priya S.", score: 92, subject: "Chemistry" },
    { name: "Amit P.", score: 90, subject: "Mathematics" }
  ];

  return (
    <AppLayout>
      <div className="space-y-6 p-6">
        {/* Hero Section */}
        <div className="text-center space-y-4 py-8">
          <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center">
            <Brain className="h-8 w-8 text-white" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-foreground">
              AI-Powered Quiz Practice
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience personalized learning with AI-generated questions that adapt to your performance and help you improve faster
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-accent" />
              <span>Unlimited Practice</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              <span>Instant Results</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-accent" />
              <span>Adaptive Learning</span>
            </div>
          </div>
        </div>

        {/* Quiz Categories */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Choose Your Category</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quizCategories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Card key={category.id} className="hover:shadow-elegant transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <Badge variant="secondary">
                        <Users className="h-3 w-3 mr-1" />
                        {category.participants}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium mb-2">Subjects:</h4>
                      <div className="flex flex-wrap gap-1">
                        {category.subjects.map((subject) => (
                          <Badge key={subject} variant="outline" className="text-xs">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium mb-2">Difficulty:</h4>
                      <div className="flex gap-1">
                        {category.difficulty.map((level) => (
                          <Badge 
                            key={level} 
                            variant="outline" 
                            className={`text-xs ${
                              level === "Hard" ? "border-destructive text-destructive" :
                              level === "Medium" ? "border-accent text-accent" :
                              "border-primary text-primary"
                            }`}
                          >
                            {level}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <TouchButton
                      onClick={() => navigate(`/ai-quiz/setup?category=${category.id}`)}
                      className="w-full bg-primary hover:bg-primary/90"
                    >
                      Start AI Quiz
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </TouchButton>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Features */}
        <Card className="bg-gradient-to-r from-primary/5 to-accent/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              How AI Quiz Works
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto">
                  <span className="text-white font-bold">1</span>
                </div>
                <h4 className="font-semibold">Choose Category</h4>
                <p className="text-sm text-muted-foreground">
                  Select your exam preparation category and difficulty level
                </p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto">
                  <span className="text-accent-foreground font-bold">2</span>
                </div>
                <h4 className="font-semibold">AI Generates Questions</h4>
                <p className="text-sm text-muted-foreground">
                  Our AI creates personalized questions based on your performance
                </p>
              </div>
              
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto">
                  <span className="text-white font-bold">3</span>
                </div>
                <h4 className="font-semibold">Get Instant Feedback</h4>
                <p className="text-sm text-muted-foreground">
                  Receive detailed explanations and performance insights
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leaderboard Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-accent" />
              Top Performers Today
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topPerformers.map((performer, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                      index === 0 ? "bg-accent" : index === 1 ? "bg-primary" : "bg-muted-foreground"
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-medium">{performer.name}</div>
                      <div className="text-sm text-muted-foreground">{performer.subject}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary">{performer.score}%</div>
                    <div className="text-xs text-muted-foreground">Score</div>
                  </div>
                </div>
              ))}
            </div>
            
            <TouchButton
              variant="outline"
              className="w-full mt-4"
              onClick={() => navigate("/leaderboard")}
            >
              View Full Leaderboard
            </TouchButton>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="border-2 border-primary bg-gradient-primary text-white">
          <CardContent className="text-center py-8">
            <Brain className="h-16 w-16 mx-auto mb-4 opacity-90" />
            <h3 className="text-2xl font-bold mb-2">Ready to Challenge Yourself?</h3>
            <p className="mb-6 opacity-90">
              Start practicing with AI-generated questions and see how much you can improve!
            </p>
            <TouchButton
              onClick={() => navigate("/ai-quiz/setup")}
              className="bg-white text-primary hover:bg-white/90"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Start Free AI Quiz Now
            </TouchButton>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default AIQuiz;