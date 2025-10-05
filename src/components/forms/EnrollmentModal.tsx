import { useEnrollment } from "@/contexts/EnrollmentContext";
import { EnrollmentForm } from "./EnrollmentForm";

export function EnrollmentModal() {
  const { isOpen, enrollmentData } = useEnrollment();

  if (!isOpen || !enrollmentData) {
    return null;
  }

  return <EnrollmentForm enrollmentData={enrollmentData} />;
}