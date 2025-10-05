import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Clock, 
  Users, 
  CheckCircle, 
  Star,
  Trophy,
  Target,
  Zap
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEnrollment } from "@/contexts/EnrollmentContext";

const Courses = () => {
  const navigate = useNavigate();
  const { openEnrollment } = useEnrollment();

  const testSeriesFeatures = [
    "50+ Chapter-wise Tests",
    "10 Full-Length Mock Tests", 
    "5 Previous Year Papers",
    "Detailed Solutions & Explanations",
    "Performance Analytics",
    "Rank & Percentile Analysis",
    "Subject-wise Progress Tracking",
    "24/7 Access",
    "Mobile & Desktop Compatible",
    "Expert Faculty Support"
  ];

  const enrolledCourses = [
    {
      id: 1,
      title: "Foundation Mathematics",
      progress: 75,
      testsCompleted: 8,
      totalTests: 12,
      validity: "6 months"
    }
  ];

  return (
    <AppLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">Test Series</h1>
          <p className="text-muted-foreground">
            Complete test series package for JEE, NEET & Foundation preparation
          </p>
        </div>

        {/* Featured Course */}
        <Card className="border-2 border-primary bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <Badge className="bg-accent text-accent-foreground w-fit">
                  <Star className="h-3 w-3 mr-1" />
                  Most Popular
                </Badge>
                <CardTitle className="text-2xl">Complete Test Series Package</CardTitle>
                <p className="text-muted-foreground">
                  Comprehensive test series for JEE Main, JEE Advanced & NEET preparation
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-primary">₹5,000</div>
                <div className="text-sm text-muted-foreground line-through">₹8,000</div>
                <Badge variant="destructive" className="mt-1">38% OFF</Badge>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Package Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-white/50 rounded-lg">
                <BookOpen className="h-6 w-6 text-primary mx-auto mb-1" />
                <div className="font-bold text-primary">65+</div>
                <div className="text-xs text-muted-foreground">Total Tests</div>
              </div>
              <div className="text-center p-3 bg-white/50 rounded-lg">
                <Clock className="h-6 w-6 text-primary mx-auto mb-1" />
                <div className="font-bold text-primary">1 Year</div>
                <div className="text-xs text-muted-foreground">Validity</div>
              </div>
              <div className="text-center p-3 bg-white/50 rounded-lg">
                <Users className="h-6 w-6 text-primary mx-auto mb-1" />
                <div className="font-bold text-primary">10K+</div>
                <div className="text-xs text-muted-foreground">Students</div>
              </div>
              <div className="text-center p-3 bg-white/50 rounded-lg">
                <Trophy className="h-6 w-6 text-accent mx-auto mb-1" />
                <div className="font-bold text-primary">95%</div>
                <div className="text-xs text-muted-foreground">Success Rate</div>
              </div>
            </div>

            {/* Features */}
            <div>
              <h4 className="font-semibold mb-3">What's Included:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {testSeriesFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-3">
              <TouchButton
                onClick={() => openEnrollment({
                  type: 'course',
                  id: 'complete-test-series',
                  title: 'Complete Test Series Package',
                  price: '₹5,000'
                })}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Zap className="h-4 w-4 mr-2" />
                Enroll Now - ₹5,000
              </TouchButton>
              <TouchButton
                variant="outline"
                className="border-primary text-primary hover:bg-primary/5"
              >
                View Sample Tests
              </TouchButton>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              🔒 Secure Payment • 💯 Money Back Guarantee • 📱 Instant Access
            </div>
          </CardContent>
        </Card>

        {/* Subject-wise Test Series */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Physics Test Series</CardTitle>
              <p className="text-sm text-muted-foreground">25 Tests • Mechanics to Modern Physics</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-2xl font-bold text-primary">₹2,000</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-3 w-3 text-primary" />
                  <span>15 Chapter Tests</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-3 w-3 text-primary" />
                  <span>10 Topic Tests</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-3 w-3 text-primary" />
                  <span>Detailed Solutions</span>
                </div>
              </div>
              <TouchButton variant="outline" className="w-full">
                Learn More
              </TouchButton>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Chemistry Test Series</CardTitle>
              <p className="text-sm text-muted-foreground">20 Tests • Organic to Inorganic</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-2xl font-bold text-primary">₹2,000</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-3 w-3 text-primary" />
                  <span>12 Chapter Tests</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-3 w-3 text-primary" />
                  <span>8 Topic Tests</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-3 w-3 text-primary" />
                  <span>Reaction Mechanisms</span>
                </div>
              </div>
              <TouchButton variant="outline" className="w-full">
                Learn More
              </TouchButton>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Mathematics Test Series</CardTitle>
              <p className="text-sm text-muted-foreground">20 Tests • Algebra to Calculus</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-2xl font-bold text-primary">₹2,000</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-3 w-3 text-primary" />
                  <span>12 Chapter Tests</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-3 w-3 text-primary" />
                  <span>8 Topic Tests</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Target className="h-3 w-3 text-primary" />
                  <span>Formula Sheets</span>
                </div>
              </div>
              <TouchButton variant="outline" className="w-full">
                Learn More
              </TouchButton>
            </CardContent>
          </Card>
        </div>

        {/* Enrolled Courses */}
        {enrolledCourses.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                My Enrolled Courses
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">{course.title}</h4>
                    <Badge variant="secondary">Valid for {course.validity}</Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Tests: {course.testsCompleted}/{course.totalTests}</span>
                    <TouchButton size="sm">Continue</TouchButton>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Benefits Section */}
        <Card>
          <CardHeader>
            <CardTitle>Why Choose MIITJEE Test Series?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center space-y-2">
                <Trophy className="h-8 w-8 text-accent mx-auto" />
                <h4 className="font-semibold">Expert Faculty</h4>
                <p className="text-sm text-muted-foreground">
                  Questions prepared by IIT alumni and experienced teachers
                </p>
              </div>
              
              <div className="text-center space-y-2">
                <Target className="h-8 w-8 text-primary mx-auto" />
                <h4 className="font-semibold">Detailed Analysis</h4>
                <p className="text-sm text-muted-foreground">
                  Comprehensive performance analysis with improvement tips
                </p>
              </div>
              
              <div className="text-center space-y-2">
                <Users className="h-8 w-8 text-accent mx-auto" />
                <h4 className="font-semibold">All India Ranking</h4>
                <p className="text-sm text-muted-foreground">
                  Compare your performance with thousands of students
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Courses;