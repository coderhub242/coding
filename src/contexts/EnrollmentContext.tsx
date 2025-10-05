import React, { createContext, useContext, useState, ReactNode } from 'react';

export type EnrollmentType = 'batch' | 'course';

export interface EnrollmentData {
  type: EnrollmentType;
  id: string | number;
  title: string;
  price?: string;
}

interface EnrollmentContextType {
  isOpen: boolean;
  enrollmentData: EnrollmentData | null;
  openEnrollment: (data: EnrollmentData) => void;
  closeEnrollment: () => void;
}

const EnrollmentContext = createContext<EnrollmentContextType | undefined>(undefined);

export function useEnrollment() {
  const context = useContext(EnrollmentContext);
  if (context === undefined) {
    throw new Error('useEnrollment must be used within an EnrollmentProvider');
  }
  return context;
}

interface EnrollmentProviderProps {
  children: ReactNode;
}

export function EnrollmentProvider({ children }: EnrollmentProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [enrollmentData, setEnrollmentData] = useState<EnrollmentData | null>(null);

  const openEnrollment = (data: EnrollmentData) => {
    setEnrollmentData(data);
    setIsOpen(true);
  };

  const closeEnrollment = () => {
    setIsOpen(false);
    setEnrollmentData(null);
  };

  return (
    <EnrollmentContext.Provider
      value={{
        isOpen,
        enrollmentData,
        openEnrollment,
        closeEnrollment,
      }}
    >
      {children}
    </EnrollmentContext.Provider>
  );
}