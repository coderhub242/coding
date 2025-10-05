import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { 
  User, 
  Mail, 
  Phone, 
  BookOpen, 
  Bell,
  Shield,
  Camera,
  Save,
  Trophy,
  Target,
  Calendar
} from "lucide-react";

const Profile = () => {
  return (
    <AppLayout>
      <div className="space-y-6 p-6">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground">
            Manage your account settings and preferences
          </p>
        </div>

        {/* Profile Overview */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center">
                  <User className="h-12 w-12 text-primary-foreground" />
                </div>
                <TouchButton
                  size="sm"
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full p-0"
                >
                  <Camera className="h-4 w-4" />
                </TouchButton>
              </div>
              
              <div className="text-center md:text-left space-y-2">
                <h2 className="text-2xl font-bold">Student Name</h2>
                <p className="text-muted-foreground">Class 12th • JEE Aspirant</p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-accent text-accent-foreground">
                    <Trophy className="h-3 w-3 mr-1" />
                    Top 10% Performer
                  </Badge>
                  <Badge variant="outline">
                    <Target className="h-3 w-3 mr-1" />
                    85% Average Score
                  </Badge>
                </div>
              </div>
              
              <div className="ml-auto hidden md:block">
                <div className="text-center space-y-1">
                  <div className="text-2xl font-bold text-primary">18</div>
                  <div className="text-xs text-muted-foreground">Tests Taken</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="Enter first name" defaultValue="Student" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Enter last name" defaultValue="Name" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="Enter email" 
                  defaultValue="student@example.com"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  placeholder="Enter phone number" 
                  defaultValue="+91 9876543210"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input id="dateOfBirth" type="date" defaultValue="2005-08-15" />
              </div>
            </CardContent>
          </Card>

          {/* Academic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Academic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="class">Current Class</Label>
                <Select defaultValue="12">
                  <SelectTrigger>
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="6">Class 6th</SelectItem>
                    <SelectItem value="7">Class 7th</SelectItem>
                    <SelectItem value="8">Class 8th</SelectItem>
                    <SelectItem value="9">Class 9th</SelectItem>
                    <SelectItem value="10">Class 10th</SelectItem>
                    <SelectItem value="11">Class 11th</SelectItem>
                    <SelectItem value="12">Class 12th</SelectItem>
                    <SelectItem value="dropper">Dropper</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="stream">Stream</Label>
                <Select defaultValue="science">
                  <SelectTrigger>
                    <SelectValue placeholder="Select stream" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="science">Science</SelectItem>
                    <SelectItem value="commerce">Commerce</SelectItem>
                    <SelectItem value="arts">Arts</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="targetExam">Target Exam</Label>
                <Select defaultValue="jee">
                  <SelectTrigger>
                    <SelectValue placeholder="Select target exam" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="jee">JEE Main & Advanced</SelectItem>
                    <SelectItem value="neet">NEET</SelectItem>
                    <SelectItem value="foundation">Foundation</SelectItem>
                    <SelectItem value="boards">Board Exams</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="school">School/College</Label>
                <Input 
                  id="school" 
                  placeholder="Enter school/college name"
                  defaultValue="Delhi Public School"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input 
                  id="city" 
                  placeholder="Enter city"
                  defaultValue="New Delhi"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preferences & Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Preferences & Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="testReminders">Test Reminders</Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified about upcoming tests and deadlines
                  </p>
                </div>
                <Switch id="testReminders" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="resultAlerts">Result Alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive notifications when results are published
                  </p>
                </div>
                <Switch id="resultAlerts" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="studyTips">Study Tips</Label>
                  <p className="text-sm text-muted-foreground">
                    Get personalized study tips and recommendations
                  </p>
                </div>
                <Switch id="studyTips" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="newsletter">Newsletter</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive updates about new features and courses
                  </p>
                </div>
                <Switch id="newsletter" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Study Goals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Study Goals
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="dailyGoal">Daily Study Goal (hours)</Label>
              <Select defaultValue="4">
                <SelectTrigger>
                  <SelectValue placeholder="Select daily goal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 hour</SelectItem>
                  <SelectItem value="2">2 hours</SelectItem>
                  <SelectItem value="3">3 hours</SelectItem>
                  <SelectItem value="4">4 hours</SelectItem>
                  <SelectItem value="5">5 hours</SelectItem>
                  <SelectItem value="6">6+ hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="weeklyTests">Weekly Test Goal</Label>
              <Select defaultValue="3">
                <SelectTrigger>
                  <SelectValue placeholder="Select weekly goal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 test per week</SelectItem>
                  <SelectItem value="2">2 tests per week</SelectItem>
                  <SelectItem value="3">3 tests per week</SelectItem>
                  <SelectItem value="5">5 tests per week</SelectItem>
                  <SelectItem value="daily">Daily practice</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="targetScore">Target Score (%)</Label>
              <Input 
                id="targetScore" 
                type="number" 
                min="0" 
                max="100" 
                placeholder="Enter target score"
                defaultValue="85"
              />
            </div>
          </CardContent>
        </Card>

        {/* Bio/Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="bio">Bio/About</Label>
              <Textarea 
                id="bio" 
                placeholder="Tell us about yourself, your goals, and aspirations..."
                defaultValue="Passionate JEE aspirant focused on getting into IIT. Love solving complex problems and enjoy mathematics."
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <TouchButton className="bg-primary hover:bg-primary/90">
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </TouchButton>
          <TouchButton variant="outline">
            Cancel
          </TouchButton>
        </div>
      </div>
    </AppLayout>
  );
};

export default Profile;