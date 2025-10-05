import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, Clock, Users, BookOpen, Check, Star, 
  Calendar, MapPin, Phone, Mail, User
} from "lucide-react";
import { useEnrollment } from "@/contexts/EnrollmentContext";

// Sample batch data - in a real app, this would come from an API
const batchData = {
  1: {
    id: 1,
    title: "JEE Main & Advanced 2025",
    description: "Complete JEE preparation with expert faculty and comprehensive study materials. This intensive course covers all aspects of JEE preparation with personalized attention and regular assessments.",
    image: "/placeholder.svg",
    duration: "1 Year",
    students: "500+",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    price: "₹75,000",
    originalPrice: "₹1,00,000",
    tag: "Popular",
    level: "Advanced",
    schedule: "Mon-Sat, 6 AM - 8 AM",
    faculty: "IIT Alumni",
    features: [
      "Live Interactive Classes",
      "Daily Doubt Clearing Sessions", 
      "Weekly Test Series",
      "Comprehensive Study Materials",
      "Personal Mentoring",
      "Parent-Teacher Meetings",
      "Mock JEE Exams",
      "Performance Analytics"
    ],
    syllabus: {
      physics: ["Mechanics", "Thermodynamics", "Electromagnetism", "Optics", "Modern Physics"],
      chemistry: ["Physical Chemistry", "Organic Chemistry", "Inorganic Chemistry"],
      mathematics: ["Algebra", "Calculus", "Coordinate Geometry", "Trigonometry", "Statistics"]
    },
    faculty_details: [
      { name: "Dr. Rajesh Kumar", subject: "Physics", qualification: "PhD IIT Delhi, 15+ years experience" },
      { name: "Dr. Priya Sharma", subject: "Chemistry", qualification: "PhD IIT Bombay, 12+ years experience" },
      { name: "Prof. Amit Singh", subject: "Mathematics", qualification: "M.Tech IIT Kanpur, 18+ years experience" }
    ],
    batch_timing: "6:00 AM - 8:00 AM (Monday to Saturday)",
    start_date: "1st November 2024",
    location: "MIITJEE Digital Campus, Sector 15, Gurgaon"
  }
  // Add more batches as needed
};

export default function BatchDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { openEnrollment } = useEnrollment();

  const batch = batchData[parseInt(id || "1") as keyof typeof batchData] || batchData[1];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Back Button */}
      <TouchButton
        variant="ghost"
        onClick={() => navigate("/batches")}
        className="flex items-center gap-2 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Batches
      </TouchButton>

      {/* Batch Header */}
      <Card>
        <CardContent className="p-0">
          <div className="relative">
            <img
              src={batch.image}
              alt={batch.title}
              className="w-full h-64 object-cover rounded-t-lg"
            />
            <div className="absolute top-4 right-4 flex gap-2">
              <Badge className="bg-accent text-accent-foreground">
                {batch.tag}
              </Badge>
              {batch.originalPrice && (
                <Badge variant="secondary">
                  Save ₹{parseInt(batch.originalPrice.replace('₹', '').replace(',', '')) - parseInt(batch.price.replace('₹', '').replace(',', ''))}
                </Badge>
              )}
            </div>
          </div>
          
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-3">{batch.title}</h1>
              <p className="text-muted-foreground text-lg">{batch.description}</p>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-lg">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-sm">Duration</p>
                  <p className="text-xs text-muted-foreground">{batch.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-accent/5 rounded-lg">
                <Users className="h-5 w-5 text-accent" />
                <div>
                  <p className="font-medium text-sm">Students</p>
                  <p className="text-xs text-muted-foreground">{batch.students}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-secondary/5 rounded-lg">
                <BookOpen className="h-5 w-5 text-secondary" />
                <div>
                  <p className="font-medium text-sm">Level</p>
                  <p className="text-xs text-muted-foreground">{batch.level}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 bg-orange-500/5 rounded-lg">
                <Star className="h-5 w-5 text-orange-500" />
                <div>
                  <p className="font-medium text-sm">Faculty</p>
                  <p className="text-xs text-muted-foreground">{batch.faculty}</p>
                </div>
              </div>
            </div>

            {/* Price and Enroll */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-primary">{batch.price}</span>
                  {batch.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through">{batch.originalPrice}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">Per year • EMI options available</p>
              </div>
              <TouchButton
                size="lg"
                onClick={() => openEnrollment({
                  type: 'batch',
                  id: parseInt(id || "1"),
                  title: batch.title,
                  price: batch.price
                })}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Enroll Now
              </TouchButton>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Course Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Features */}
          <Card>
            <CardHeader>
              <CardTitle>Course Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {batch.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Syllabus */}
          <Card>
            <CardHeader>
              <CardTitle>Curriculum & Syllabus</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(batch.syllabus).map(([subject, topics]) => (
                <div key={subject} className="space-y-2">
                  <h4 className="font-semibold text-primary capitalize">{subject}</h4>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topic, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Faculty */}
          <Card>
            <CardHeader>
              <CardTitle>Expert Faculty</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {batch.faculty_details.map((faculty, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{faculty.name}</h4>
                      <p className="text-sm text-primary">{faculty.subject}</p>
                      <p className="text-xs text-muted-foreground">{faculty.qualification}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Batch Info */}
          <Card>
            <CardHeader>
              <CardTitle>Batch Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <div>
                    <p className="font-medium text-sm">Start Date</p>
                    <p className="text-xs text-muted-foreground">{batch.start_date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <div>
                    <p className="font-medium text-sm">Timing</p>
                    <p className="text-xs text-muted-foreground">{batch.batch_timing}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Location</p>
                    <p className="text-xs text-muted-foreground">{batch.location}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <TouchButton variant="outline" className="w-full flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Call: +91 98765 43210
              </TouchButton>
              <TouchButton variant="outline" className="w-full flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email Support
              </TouchButton>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}