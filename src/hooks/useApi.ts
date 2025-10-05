import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { testService, questionService, resultsService, batchService, courseService, aiQuizService, profileService } from '@/services/database';

// Test Queries
export const useTests = () => {
  return useQuery({
    queryKey: ['tests'],
    queryFn: testService.getAvailableTests,
  });
};

export const useTest = (testId: string) => {
  return useQuery({
    queryKey: ['test', testId],
    queryFn: () => testService.getTest(testId),
    enabled: !!testId,
  });
};

export const useTestsByType = (type: 'weekly' | 'scholarship' | 'ai_quiz', stream: 'jee' | 'neet' | 'foundation') => {
  return useQuery({
    queryKey: ['tests', type, stream],
    queryFn: () => testService.getTestsByTypeAndStream(type, stream),
  });
};

// Test Mutations
export const useRegisterForTest = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: testService.registerForTest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tests'] });
    },
  });
};

export const useStartTest = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: testService.startTest,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tests'] });
    },
  });
};

export const useSubmitTest = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ testId, answers }: { testId: string; answers: Record<string, string> }) =>
      testService.submitTest(testId, answers),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tests'] });
      queryClient.invalidateQueries({ queryKey: ['results'] });
    },
  });
};

// Question Queries
export const useTestQuestions = (testId: string) => {
  return useQuery({
    queryKey: ['questions', testId],
    queryFn: () => questionService.getTestQuestions(testId),
    enabled: !!testId,
  });
};

export const useQuestionCount = (testId: string) => {
  return useQuery({
    queryKey: ['questionCount', testId],
    queryFn: () => questionService.getQuestionCount(testId),
    enabled: !!testId,
  });
};

// Results Queries
export const useUserResults = () => {
  return useQuery({
    queryKey: ['results'],
    queryFn: () => resultsService.getUserResults(),
  });
};

export const useTestResult = (testId: string) => {
  return useQuery({
    queryKey: ['result', testId],
    queryFn: () => resultsService.getTestResult(testId),
    enabled: !!testId,
  });
};

export const useTestLeaderboard = (testId: string, limit = 10) => {
  return useQuery({
    queryKey: ['leaderboard', testId, limit],
    queryFn: () => resultsService.getTestLeaderboard(testId, limit),
    enabled: !!testId,
  });
};

// Batch Queries
export const useBatches = () => {
  return useQuery({
    queryKey: ['batches'],
    queryFn: batchService.getActiveBatches,
  });
};

export const useBatchesByStream = (stream: 'jee' | 'neet' | 'foundation') => {
  return useQuery({
    queryKey: ['batches', stream],
    queryFn: () => batchService.getBatchesByStream(stream),
  });
};

// Batch Mutations
export const useEnrollInBatch = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ batchId, enrollmentData }: { 
      batchId: string; 
      enrollmentData: any;
    }) => batchService.enrollInBatch(batchId, enrollmentData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
    },
  });
};

// Course Queries
export const useCourses = () => {
  return useQuery({
    queryKey: ['courses'],
    queryFn: courseService.getActiveCourses,
  });
};

export const useCoursesByStream = (stream: 'jee' | 'neet' | 'foundation') => {
  return useQuery({
    queryKey: ['courses', stream],
    queryFn: () => courseService.getCoursesByStream(stream),
  });
};

export const useUserPurchases = () => {
  return useQuery({
    queryKey: ['purchases'],
    queryFn: courseService.getUserPurchases,
  });
};

// Course Mutations
export const usePurchaseCourse = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ courseId, paymentId, amount }: { 
      courseId: string; 
      paymentId: string; 
      amount: number;
    }) => courseService.purchaseCourse(courseId, paymentId, amount),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      queryClient.invalidateQueries({ queryKey: ['purchases'] });
    },
  });
};

// AI Quiz Queries
export const useQuizHistory = () => {
  return useQuery({
    queryKey: ['quizHistory'],
    queryFn: aiQuizService.getUserQuizHistory,
  });
};

// AI Quiz Mutations
export const useCreateQuizSession = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: aiQuizService.createQuizSession,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizHistory'] });
    },
  });
};

export const useUpdateQuizSession = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ sessionId, answers, score, timeToken }: { 
      sessionId: string; 
      answers: any; 
      score: number; 
      timeToken: number;
    }) => aiQuizService.updateQuizSession(sessionId, answers, score, timeToken),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizHistory'] });
    },
  });
};

// Profile Queries
export const useProfile = (userId?: string) => {
  return useQuery({
    queryKey: ['profile', userId],
    queryFn: () => profileService.getProfile(userId),
  });
};

// Profile Mutations
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: profileService.updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });
};