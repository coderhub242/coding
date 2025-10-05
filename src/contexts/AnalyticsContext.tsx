import React, { createContext, useContext, useEffect } from 'react';
import { analytics, initializeAnalytics } from '@/utils/analytics';
import { useAuth } from './AuthContext';
import { useLocation } from 'react-router-dom';

interface AnalyticsContextType {
  track: (eventName: string, properties?: Record<string, any>) => Promise<void>;
  trackTestStarted: (testId: string, testType: string) => Promise<void>;
  trackTestCompleted: (testId: string, score: number, timeSpent: number) => Promise<void>;
  trackQuizGenerated: (stream: string, difficulty: string, topic: string) => Promise<void>;
  trackCourseView: (courseId: string, courseName: string) => Promise<void>;
  trackCoursePurchase: (courseId: string, amount: number) => Promise<void>;
  trackBatchEnrollment: (batchId: string, batchName: string) => Promise<void>;
  trackError: (error: string) => Promise<void>;
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

export const useAnalytics = () => {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within AnalyticsProvider');
  }
  return context;
};

interface AnalyticsProviderProps {
  children: React.ReactNode;
}

export const AnalyticsProvider: React.FC<AnalyticsProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const location = useLocation();

  // Initialize analytics on mount
  useEffect(() => {
    initializeAnalytics().catch(console.error);
  }, []);

  // Track user identification
  useEffect(() => {
    if (user) {
      analytics.identify(user.id, {
        email: user.email,
        phone: user.phone,
        created_at: user.created_at
      });
    }
  }, [user]);

  // Track page views
  useEffect(() => {
    const pageName = getPageName(location.pathname);
    analytics.page(pageName, {
      path: location.pathname,
      search: location.search
    });
  }, [location]);

  const track = async (eventName: string, properties: Record<string, any> = {}) => {
    await analytics.track(eventName, properties, user?.id);
  };

  const trackTestStarted = async (testId: string, testType: string) => {
    await analytics.trackTestStarted(testId, testType, user?.id || '');
  };

  const trackTestCompleted = async (testId: string, score: number, timeSpent: number) => {
    await analytics.trackTestCompleted(testId, score, timeSpent, user?.id || '');
  };

  const trackQuizGenerated = async (stream: string, difficulty: string, topic: string) => {
    await analytics.trackQuizGenerated(stream, difficulty, topic, user?.id);
  };

  const trackCourseView = async (courseId: string, courseName: string) => {
    await analytics.trackCourseView(courseId, courseName, user?.id);
  };

  const trackCoursePurchase = async (courseId: string, amount: number) => {
    await analytics.trackCoursePurchase(courseId, amount, user?.id || '');
  };

  const trackBatchEnrollment = async (batchId: string, batchName: string) => {
    await analytics.trackBatchEnrollment(batchId, batchName, user?.id);
  };

  const trackError = async (error: string) => {
    await analytics.trackError(error, location.pathname, user?.id);
  };

  const value: AnalyticsContextType = {
    track,
    trackTestStarted,
    trackTestCompleted,
    trackQuizGenerated,
    trackCourseView,
    trackCoursePurchase,
    trackBatchEnrollment,
    trackError,
  };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
};

// Helper function to get readable page names
function getPageName(pathname: string): string {
  const routes: Record<string, string> = {
    '/': 'Home',
    '/dashboard': 'Dashboard',
    '/tests': 'Tests',
    '/courses': 'Courses',
    '/ai-quiz': 'AI Quiz',
    '/profile': 'Profile',
    '/results': 'Results',
    '/batches': 'Batches',
    '/about': 'About',
    '/auth': 'Authentication'
  };

  // Check for exact matches first
  if (routes[pathname]) {
    return routes[pathname];
  }

  // Handle dynamic routes
  if (pathname.startsWith('/tests/')) {
    return 'Test Interface';
  }
  if (pathname.startsWith('/results/')) {
    return 'Test Results';
  }
  if (pathname.startsWith('/admin')) {
    return 'Admin Panel';
  }

  return 'Unknown Page';
}