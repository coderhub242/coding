import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TouchButton } from "@/components/ui/touch-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { X, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useEnrollment, EnrollmentData } from "@/contexts/EnrollmentContext";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

const enrollmentSchema = z.object({
  studentName: z.string().trim().min(1, "Student name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  contactNumber: z.string().trim().min(10, "Phone number must be at least 10 digits").max(15, "Phone number must be less than 15 digits"),
  parentName: z.string().trim().max(100, "Parent name must be less than 100 characters").optional(),
  currentClass: z.string().optional(),
  schoolName: z.string().trim().max(200, "School name must be less than 200 characters").optional(),
  inquiryMessage: z.string().trim().max(1000, "Message must be less than 1000 characters").optional(),
});

type EnrollmentFormData = z.infer<typeof enrollmentSchema>;

interface EnrollmentFormProps {
  enrollmentData: EnrollmentData;
}

export function EnrollmentForm({ enrollmentData }: EnrollmentFormProps) {
  const { user } = useAuth();
  const { closeEnrollment } = useEnrollment();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState<EnrollmentFormData>({
    studentName: "",
    email: "",
    contactNumber: "",
    parentName: "",
    currentClass: "",
    schoolName: "",
    inquiryMessage: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: keyof EnrollmentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = (): boolean => {
    try {
      enrollmentSchema.parse(formData);
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Validation Error",
        description: "Please correct the errors below",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const enrollmentPayload = {
        user_id: user?.id || null,
        student_name: formData.studentName,
        email: formData.email || null,
        contact_number: formData.contactNumber,
        parent_name: formData.parentName || null,
        current_class: formData.currentClass ? parseInt(formData.currentClass) : null,
        school_name: formData.schoolName || null,
        inquiry_message: formData.inquiryMessage || null,
        batch_id: enrollmentData.type === 'batch' ? String(enrollmentData.id) : null,
        status: 'pending'
      };

      const { error } = await supabase
        .from('batch_enrollments')
        .insert([enrollmentPayload]);

      if (error) {
        throw error;
      }

      setShowSuccess(true);
    } catch (error) {
      console.error('Enrollment error:', error);
      toast({
        title: "Submission Failed",
        description: "Please try again or contact support",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (showSuccess) {
      // Reset form when closing success modal
      setFormData({
        studentName: "",
        email: "",
        contactNumber: "",
        parentName: "",
        currentClass: "",
        schoolName: "",
        inquiryMessage: "",
      });
      setShowSuccess(false);
    }
    closeEnrollment();
  };

  if (showSuccess) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground">
              Enrollment Request Submitted!
            </h3>
            <p className="text-muted-foreground">
              Thank you for your interest in <strong>{enrollmentData.title}</strong>. 
              Our counselor will contact you within 24 hours to discuss the enrollment process.
            </p>
            <TouchButton
              onClick={handleClose}
              className="w-full bg-primary hover:bg-primary/90"
            >
              Continue Exploring
            </TouchButton>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Enroll in {enrollmentData.title}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Fill in your details and our team will reach out to you
              </p>
            </div>
            <TouchButton
              variant="ghost"
              size="sm"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              <X className="h-4 w-4" />
            </TouchButton>
          </div>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Student Details */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Student Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="studentName">Student Name *</Label>
                  <Input
                    id="studentName"
                    value={formData.studentName}
                    onChange={(e) => handleInputChange("studentName", e.target.value)}
                    placeholder="Enter student name"
                    className={errors.studentName ? "border-destructive" : ""}
                  />
                  {errors.studentName && (
                    <p className="text-sm text-destructive">{errors.studentName}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="Enter email address"
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="contactNumber">Phone Number *</Label>
                  <Input
                    id="contactNumber"
                    value={formData.contactNumber}
                    onChange={(e) => handleInputChange("contactNumber", e.target.value)}
                    placeholder="Enter phone number"
                    className={errors.contactNumber ? "border-destructive" : ""}
                  />
                  {errors.contactNumber && (
                    <p className="text-sm text-destructive">{errors.contactNumber}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="currentClass">Current Class</Label>
                  <Select value={formData.currentClass} onValueChange={(value) => handleInputChange("currentClass", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6">6th Grade</SelectItem>
                      <SelectItem value="7">7th Grade</SelectItem>
                      <SelectItem value="8">8th Grade</SelectItem>
                      <SelectItem value="9">9th Grade</SelectItem>
                      <SelectItem value="10">10th Grade</SelectItem>
                      <SelectItem value="11">11th Grade</SelectItem>
                      <SelectItem value="12">12th Grade</SelectItem>
                      <SelectItem value="13">Dropper/Graduate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Parent/Guardian Details */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Parent/Guardian Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="parentName">Parent/Guardian Name</Label>
                  <Input
                    id="parentName"
                    value={formData.parentName}
                    onChange={(e) => handleInputChange("parentName", e.target.value)}
                    placeholder="Enter parent/guardian name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="schoolName">School Name</Label>
                  <Input
                    id="schoolName"
                    value={formData.schoolName}
                    onChange={(e) => handleInputChange("schoolName", e.target.value)}
                    placeholder="Enter school name"
                  />
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">Additional Information</h3>
              <div className="space-y-2">
                <Label htmlFor="inquiryMessage">Message (Optional)</Label>
                <Textarea
                  id="inquiryMessage"
                  value={formData.inquiryMessage}
                  onChange={(e) => handleInputChange("inquiryMessage", e.target.value)}
                  placeholder="Any specific questions or requirements..."
                  rows={3}
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="space-y-4">
              <TouchButton
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {isSubmitting ? "Submitting..." : "Submit Enrollment Request"}
              </TouchButton>
              
              <p className="text-xs text-muted-foreground text-center">
                By submitting this form, you agree to be contacted by our counseling team. 
                We respect your privacy and will not share your information with third parties.
              </p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}