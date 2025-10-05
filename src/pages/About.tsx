import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { 
  Target, Users, Award, BookOpen, Star, 
  Phone, Mail, MapPin, Clock, Trophy,
  CheckCircle, Lightbulb, Heart, Zap
} from "lucide-react";
import logoImage from "@/assets/logo.png";

const achievements = [
  { number: "5000+", label: "Students Enrolled", icon: Users },
  { number: "95%", label: "Success Rate", icon: Trophy },
  { number: "50+", label: "Expert Faculty", icon: Star },
  { number: "10+", label: "Years Experience", icon: Award }
];

const features = [
  {
    icon: Target,
    title: "Goal-Oriented Learning",
    description: "Structured curriculum designed to achieve specific exam targets with measurable outcomes."
  },
  {
    icon: Lightbulb,
    title: "Smart AI Integration",
    description: "AI-powered quiz generation and personalized learning paths for optimal preparation."
  },
  {
    icon: Heart,
    title: "Student-Centric Approach",
    description: "Individual attention, doubt clearing sessions, and comprehensive support system."
  },
  {
    icon: Zap,
    title: "Live Interactive Classes",
    description: "Real-time online classes with experienced faculty and interactive learning tools."
  }
];

const facultyTeam = [
  {
    name: "Dr. Rajesh Kumar",
    subject: "Physics",
    qualification: "PhD from IIT Delhi",
    experience: "15+ years",
    achievements: "Published 20+ research papers"
  },
  {
    name: "Dr. Priya Sharma", 
    subject: "Chemistry",
    qualification: "PhD from IIT Bombay",
    experience: "12+ years",
    achievements: "Former AIIMS faculty"
  },
  {
    name: "Prof. Amit Singh",
    subject: "Mathematics",
    qualification: "M.Tech from IIT Kanpur",
    experience: "18+ years",
    achievements: "Mathematics Olympiad mentor"
  },
  {
    name: "Dr. Sneha Gupta",
    subject: "Biology",
    qualification: "MD from AIIMS Delhi",
    experience: "10+ years",
    achievements: "NEET topper mentor"
  }
];

const milestones = [
  { year: "2014", title: "Foundation", description: "MIITJEE Digital was established with a vision to transform online education" },
  { year: "2016", title: "First Batch", description: "Launched our first JEE preparation batch with 50 students" },
  { year: "2018", title: "NEET Integration", description: "Expanded to include NEET preparation courses" },
  { year: "2020", title: "Digital Transformation", description: "Fully digitized platform with live classes and AI integration" },
  { year: "2022", title: "5000+ Students", description: "Reached milestone of 5000+ successful students" },
  { year: "2024", title: "AI-Powered Learning", description: "Introduced advanced AI quiz generation and personalized learning" }
];

export default function About() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <div className="flex justify-center mb-6">
          <img
            src={logoImage}
            alt="MIITJEE Digital Logo"
            className="h-24 w-auto object-contain"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground">
          About MIITJEE Digital
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Empowering students to achieve their dreams through innovative digital learning solutions.
          We are committed to providing world-class education for JEE, NEET, and Foundation courses.
        </p>
      </section>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-6 w-6 text-primary" />
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              To democratize quality education by making premier coaching accessible to every student 
              through innovative technology and expert faculty. We strive to create an environment 
              where students can achieve their full potential and secure admission to top institutions.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-6 w-6 text-primary" />
              Our Vision
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              To become India's leading digital education platform, recognized for academic excellence, 
              innovative teaching methodologies, and student success. We envision a future where 
              geographical barriers don't limit access to quality education.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center text-foreground">Our Achievements</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <Card key={index} className="text-center p-6">
              <CardContent className="space-y-3">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <achievement.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary">{achievement.number}</div>
                <p className="text-sm text-muted-foreground">{achievement.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center text-foreground">What Makes Us Different</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Faculty Team */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center text-foreground">Our Expert Faculty</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facultyTeam.map((faculty, index) => (
            <Card key={index}>
              <CardContent className="p-6 space-y-4">
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <BookOpen className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{faculty.name}</h3>
                  <Badge variant="secondary">{faculty.subject}</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Qualification:</span> {faculty.qualification}</p>
                  <p><span className="font-medium">Experience:</span> {faculty.experience}</p>
                  <p><span className="font-medium">Achievement:</span> {faculty.achievements}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Journey/Timeline */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center text-foreground">Our Journey</h2>
        <div className="space-y-6">
          {milestones.map((milestone, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-foreground">{milestone.title}</h3>
                    <p className="text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center text-foreground">Why Choose MIITJEE Digital?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                Academic Excellence
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Proven track record with 95% success rate</li>
                <li>• Comprehensive curriculum aligned with latest exam patterns</li>
                <li>• Regular assessments and performance tracking</li>
                <li>• Personalized study plans for each student</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                Technology Integration
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• AI-powered quiz generation for personalized practice</li>
                <li>• Live interactive online classes</li>
                <li>• Advanced analytics and progress tracking</li>
                <li>• Mobile-friendly platform for learning on-the-go</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                Student Support
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• 24/7 doubt clearing support</li>
                <li>• Personal mentoring and guidance</li>
                <li>• Regular parent-teacher interactions</li>
                <li>• Career counseling and guidance</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                Affordable Quality
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Premium quality education at affordable prices</li>
                <li>• Flexible payment options and EMI facilities</li>
                <li>• Scholarship opportunities for deserving students</li>
                <li>• No hidden charges or additional fees</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Information */}
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-center text-foreground">Get in Touch</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 text-center space-y-3">
              <Phone className="h-8 w-8 text-primary mx-auto" />
              <h3 className="font-semibold">Phone</h3>
              <p className="text-muted-foreground">+91 98765 43210</p>
              <TouchButton variant="outline" size="sm">Call Now</TouchButton>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center space-y-3">
              <Mail className="h-8 w-8 text-primary mx-auto" />
              <h3 className="font-semibold">Email</h3>
              <p className="text-muted-foreground">info@miitjee.com</p>
              <TouchButton variant="outline" size="sm">Send Email</TouchButton>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 text-center space-y-3">
              <MapPin className="h-8 w-8 text-primary mx-auto" />
              <h3 className="font-semibold">Address</h3>
              <p className="text-muted-foreground">Sector 15, Gurgaon, Haryana</p>
              <TouchButton variant="outline" size="sm">Get Directions</TouchButton>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Office Hours */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center flex items-center justify-center gap-2">
            <Clock className="h-5 w-5" />
            Office Hours
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
            <div>
              <p className="font-medium">Monday - Saturday</p>
              <p className="text-muted-foreground">9:00 AM - 8:00 PM</p>
            </div>
            <div>
              <p className="font-medium">Sunday</p>
              <p className="text-muted-foreground">10:00 AM - 6:00 PM</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}