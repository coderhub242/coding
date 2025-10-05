import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, Clock, BookOpen, Search, Filter, Phone, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEnrollment } from "@/contexts/EnrollmentContext";

const allBatches = [
  {
    id: 1,
    title: "JEE Main & Advanced 2025",
    description: "Complete JEE preparation with expert faculty and comprehensive study materials",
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
    features: ["Live Classes", "Doubt Sessions", "Test Series", "Study Materials"]
  },
  {
    id: 2,
    title: "NEET 2025 Batch",
    description: "Medical entrance exam preparation with biology focus",
    image: "/placeholder.svg",
    duration: "1 Year",
    students: "300+",
    subjects: ["Physics", "Chemistry", "Biology"],
    price: "₹70,000",
    originalPrice: "₹95,000",
    tag: "Medical",
    level: "Advanced",
    schedule: "Mon-Sat, 7 AM - 9 AM",
    faculty: "AIIMS Alumni",
    features: ["Live Classes", "Lab Sessions", "Test Series", "NCERT Focus"]
  },
  {
    id: 3,
    title: "Foundation Course (Class 9th)",
    description: "Strong foundation building for Classes 9th students",
    image: "/placeholder.svg",
    duration: "1 Year",
    students: "200+",
    subjects: ["Mathematics", "Science", "English"],
    price: "₹40,000",
    originalPrice: "₹55,000",
    tag: "Foundation",
    level: "Foundation",
    schedule: "Mon-Fri, 5 PM - 7 PM",
    faculty: "Experienced Teachers",
    features: ["Interactive Classes", "Regular Tests", "Parent Updates", "Homework Help"]
  },
  {
    id: 4,
    title: "Foundation Course (Class 10th)",
    description: "Board exam preparation with competitive edge",
    image: "/placeholder.svg",
    duration: "1 Year",
    students: "180+",
    subjects: ["Mathematics", "Science", "English"],
    price: "₹45,000",
    originalPrice: "₹60,000",
    tag: "Foundation",
    level: "Foundation",
    schedule: "Mon-Fri, 5 PM - 7 PM",
    faculty: "Subject Experts",
    features: ["Board Focus", "Competitive Prep", "Regular Tests", "Career Guidance"]
  },
  {
    id: 5,
    title: "JEE Advanced 2025 (Dropper)",
    description: "Intensive preparation for JEE Advanced droppers",
    image: "/placeholder.svg",
    duration: "1 Year",
    students: "150+",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    price: "₹85,000",
    originalPrice: "₹1,10,000",
    tag: "Intensive",
    level: "Advanced",
    schedule: "Mon-Sat, 9 AM - 3 PM",
    faculty: "IIT Professors",
    features: ["Full Day Classes", "Personal Mentoring", "Mock Tests", "Strategy Sessions"]
  },
  {
    id: 6,
    title: "NEET Dropper Batch 2025",
    description: "Comprehensive NEET preparation for repeat aspirants",
    image: "/placeholder.svg",
    duration: "1 Year",
    students: "120+",
    subjects: ["Physics", "Chemistry", "Biology"],
    price: "₹80,000",
    originalPrice: "₹1,05,000",
    tag: "Intensive",
    level: "Advanced", 
    schedule: "Mon-Sat, 9 AM - 3 PM",
    faculty: "Medical College Professors",
    features: ["Full Day Classes", "Clinical Exposure", "NEET Mock Tests", "Psychology Support"]
  }
];

export default function Batches() {
  const navigate = useNavigate();
  const { openEnrollment } = useEnrollment();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("all");

  const filteredBatches = allBatches.filter(batch => {
    const matchesSearch = batch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         batch.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = selectedLevel === "all" || batch.level === selectedLevel;
    const matchesSubject = selectedSubject === "all" || batch.subjects.some(subject => 
      subject.toLowerCase().includes(selectedSubject.toLowerCase())
    );
    return matchesSearch && matchesLevel && matchesSubject;
  });

  const handleEnrollment = (batch: typeof allBatches[0]) => {
    openEnrollment({
      type: 'batch',
      id: batch.id,
      title: batch.title,
      price: batch.price
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-foreground">Live Batches</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Join our expertly designed live batches for JEE, NEET, and Foundation courses. 
          Learn from experienced faculty and get comprehensive preparation.
        </p>
      </div>

      {/* Filters Section */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search Batches</label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Level</label>
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Select level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="Foundation">Foundation</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Subjects</SelectItem>
                  <SelectItem value="physics">Physics</SelectItem>
                  <SelectItem value="chemistry">Chemistry</SelectItem>
                  <SelectItem value="mathematics">Mathematics</SelectItem>
                  <SelectItem value="biology">Biology</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Batches Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBatches.map((batch) => (
          <Card key={batch.id} className="shadow-card hover:shadow-elegant transition-shadow">
            <CardContent className="p-0">
              {/* Batch Image */}
              <div className="relative">
                <img
                  src={batch.image}
                  alt={batch.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
                  {batch.tag}
                </Badge>
                {batch.originalPrice && (
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-semibold">
                    Save ₹{parseInt(batch.originalPrice.replace('₹', '').replace(',', '')) - parseInt(batch.price.replace('₹', '').replace(',', ''))}
                  </div>
                )}
              </div>
              
              {/* Batch Details */}
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-bold text-xl text-foreground">
                    {batch.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {batch.description}
                  </p>
                </div>
                
                {/* Batch Info */}
                <div className="grid grid-cols-2 gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {batch.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {batch.students}
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="h-3 w-3" />
                    {batch.faculty}
                  </div>
                </div>
                
                {/* Schedule */}
                <div className="text-sm">
                  <span className="font-medium text-foreground">Schedule: </span>
                  <span className="text-muted-foreground">{batch.schedule}</span>
                </div>
                
                {/* Subjects */}
                <div className="flex flex-wrap gap-1">
                  {batch.subjects.map((subject) => (
                    <Badge
                      key={subject}
                      variant="secondary"
                      className="text-xs"
                    >
                      {subject}
                    </Badge>
                  ))}
                </div>
                
                {/* Features */}
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-foreground">Features:</h4>
                  <div className="grid grid-cols-2 gap-1 text-xs text-muted-foreground">
                    {batch.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-primary rounded-full" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-primary">
                        {batch.price}
                      </span>
                      {batch.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {batch.originalPrice}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">Per year</p>
                  </div>
                  <TouchButton
                    size="sm"
                    onClick={() => handleEnrollment(batch)}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Enroll Now
                  </TouchButton>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredBatches.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Filter className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No batches found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria or filters</p>
          </CardContent>
        </Card>
      )}

      {/* Contact Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center">Need Help Choosing?</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-muted-foreground">
            Our counselors are here to help you select the right batch for your goals
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <TouchButton variant="outline" className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              Call: +91 98765 43210
            </TouchButton>
            <TouchButton variant="outline" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email: counseling@miitjee.com
            </TouchButton>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}