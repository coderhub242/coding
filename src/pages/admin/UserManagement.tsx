import { useState } from "react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  Search, 
  Filter, 
  Download,
  Mail,
  Phone,
  Users,
  UserCheck,
  UserX,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  MessageSquare,
  GraduationCap,
  Calendar,
  TrendingUp
} from "lucide-react";

const UserManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const students = [
    {
      id: 1,
      name: "Arjun Sharma",
      email: "arjun.sharma@email.com",
      phone: "+91 9876543210",
      class: "12th",
      batch: "JEE 2025",
      enrolledDate: "2024-01-15",
      lastLogin: "2 hours ago",
      status: "Active",
      testsAttempted: 15,
      avgScore: 85,
      rank: 23,
      city: "Delhi"
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya.patel@email.com",
      phone: "+91 9876543211",
      class: "12th",
      batch: "NEET 2025",
      enrolledDate: "2024-01-10",
      lastLogin: "1 day ago",
      status: "Active",
      testsAttempted: 12,
      avgScore: 92,
      rank: 8,
      city: "Mumbai"
    },
    {
      id: 3,
      name: "Rahul Kumar",
      email: "rahul.kumar@email.com",
      phone: "+91 9876543212",
      class: "11th",
      batch: "Foundation",
      enrolledDate: "2024-01-08",
      lastLogin: "3 days ago",
      status: "Inactive",
      testsAttempted: 8,
      avgScore: 67,
      rank: 145,
      city: "Bangalore"
    },
    {
      id: 4,
      name: "Sneha Reddy",
      email: "sneha.reddy@email.com",
      phone: "+91 9876543213",
      class: "12th",
      batch: "JEE 2025",
      enrolledDate: "2024-01-05",
      lastLogin: "5 hours ago",
      status: "Active",
      testsAttempted: 20,
      avgScore: 78,
      rank: 45,
      city: "Hyderabad"
    }
  ];

  const batches = ["JEE 2025", "NEET 2025", "Foundation", "JEE 2026"];
  const statuses = ["Active", "Inactive", "Suspended"];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.phone.includes(searchQuery);
    const matchesBatch = selectedBatch === "all" || student.batch === selectedBatch;
    const matchesStatus = selectedStatus === "all" || student.status === selectedStatus;
    
    return matchesSearch && matchesBatch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-emerald-500 text-white";
      case "Inactive": return "bg-orange-500 text-white";
      case "Suspended": return "bg-destructive text-destructive-foreground";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const totalStats = {
    totalStudents: students.length,
    activeStudents: students.filter(s => s.status === "Active").length,
    newThisMonth: 25,
    avgPerformance: 78
  };

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-foreground">User Management</h1>
            <p className="text-muted-foreground">
              Manage student accounts, enrollments, and performance
            </p>
          </div>
          
          <div className="flex gap-2">
            <TouchButton variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </TouchButton>
            <TouchButton>
              <Mail className="h-4 w-4 mr-2" />
              Send Notifications
            </TouchButton>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{totalStats.totalStudents}</div>
              <div className="text-xs text-muted-foreground">Total Students</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <UserCheck className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{totalStats.activeStudents}</div>
              <div className="text-xs text-muted-foreground">Active Students</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-8 w-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{totalStats.newThisMonth}</div>
              <div className="text-xs text-muted-foreground">New This Month</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <GraduationCap className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{totalStats.avgPerformance}%</div>
              <div className="text-xs text-muted-foreground">Avg Performance</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, email, or phone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Batch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Batches</SelectItem>
                  {batches.map(batch => (
                    <SelectItem key={batch} value={batch}>{batch}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  {statuses.map(status => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <TouchButton variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </TouchButton>
            </div>
          </CardContent>
        </Card>

        {/* Students List */}
        <Card>
          <CardHeader>
            <CardTitle>Students ({filteredStudents.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredStudents.map((student) => (
              <div key={student.id} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {getInitials(student.name)}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-lg">{student.name}</h4>
                        <Badge className={getStatusColor(student.status)}>
                          {student.status}
                        </Badge>
                        <Badge variant="outline">{student.batch}</Badge>
                        <Badge variant="secondary">{student.class}</Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {student.email}
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {student.phone}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Enrolled: {student.enrolledDate}
                        </div>
                      </div>
                      
                      <div className="text-xs text-muted-foreground">
                        Last login: {student.lastLogin} • {student.city}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-1">
                    <TouchButton variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </TouchButton>
                    <TouchButton variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </TouchButton>
                    <TouchButton variant="ghost" size="sm">
                      <MessageSquare className="h-4 w-4" />
                    </TouchButton>
                    <TouchButton variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </TouchButton>
                  </div>
                </div>
                
                {/* Performance Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-3 border-t">
                  <div className="text-center">
                    <div className="text-lg font-semibold text-primary">{student.testsAttempted}</div>
                    <div className="text-xs text-muted-foreground">Tests Attempted</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-accent">{student.avgScore}%</div>
                    <div className="text-xs text-muted-foreground">Average Score</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-emerald-600">#{student.rank}</div>
                    <div className="text-xs text-muted-foreground">Current Rank</div>
                  </div>
                  <div className="text-center">
                    <TouchButton size="sm" variant="outline">
                      View Profile
                    </TouchButton>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Batch Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Batch Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {batches.map((batch) => {
                const batchStudents = students.filter(s => s.batch === batch);
                const activeCount = batchStudents.filter(s => s.status === "Active").length;
                const avgScore = batchStudents.reduce((sum, s) => sum + s.avgScore, 0) / batchStudents.length || 0;
                
                return (
                  <div key={batch} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="space-y-1">
                      <h4 className="font-semibold">{batch}</h4>
                      <div className="text-sm text-muted-foreground">
                        {batchStudents.length} total students • {activeCount} active
                      </div>
                    </div>
                    
                    <div className="text-right space-y-1">
                      <div className="font-semibold text-primary">{Math.round(avgScore)}%</div>
                      <div className="text-xs text-muted-foreground">Avg Score</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default UserManagement;