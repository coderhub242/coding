import { supabase } from '@/integrations/supabase/client';
import type { Database } from '@/integrations/supabase/types';

// Type definitions from database schema
export type Test = Database['public']['Tables']['tests']['Row'];
export type TestInsert = Database['public']['Tables']['tests']['Insert'];
export type Question = Database['public']['Tables']['questions']['Row'];
export type QuestionInsert = Database['public']['Tables']['questions']['Insert'];
export type TestResult = Database['public']['Tables']['test_results']['Row'];
export type TestParticipant = Database['public']['Tables']['test_participants']['Row'];
export type Batch = Database['public']['Tables']['batches']['Row'];
export type Course = Database['public']['Tables']['courses']['Row'];
export type AIQuizSession = Database['public']['Tables']['ai_quiz_sessions']['Row'];
export type BatchEnrollment = Database['public']['Tables']['batch_enrollments']['Row'];
export type CoursePurchase = Database['public']['Tables']['course_purchases']['Row'];

// Test Service Functions
export const testService = {
  // Get all available tests for students
  async getAvailableTests() {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .in('status', ['scheduled', 'active', 'completed'])
      .order('scheduled_at', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Get tests by type and stream
  async getTestsByTypeAndStream(type: 'weekly' | 'scholarship' | 'ai_quiz', stream: 'jee' | 'neet' | 'foundation') {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('type', type)
      .eq('stream', stream)
      .in('status', ['scheduled', 'active', 'completed'])
      .order('scheduled_at', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Get single test details
  async getTest(testId: string) {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('id', testId)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Register user for test
  async registerForTest(testId: string) {
    const { data, error } = await supabase
      .from('test_participants')
      .insert({
        test_id: testId,
        user_id: (await supabase.auth.getUser()).data.user!.id
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Start test (update participant status)
  async startTest(testId: string) {
    const { data, error } = await supabase
      .from('test_participants')
      .update({
        status: 'started',
        started_at: new Date().toISOString()
      })
      .eq('test_id', testId)
      .eq('user_id', (await supabase.auth.getUser()).data.user!.id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Submit test
  async submitTest(testId: string, answers: Record<string, string>) {
    const { data, error } = await supabase
      .from('test_participants')
      .update({
        status: 'submitted',
        submitted_at: new Date().toISOString()
      })
      .eq('test_id', testId)
      .eq('user_id', (await supabase.auth.getUser()).data.user!.id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Question Service Functions
export const questionService = {
  // Get questions for a test (only during active test)
  async getTestQuestions(testId: string) {
    const { data, error } = await supabase
      .from('questions')
      .select('id, question_text, question_image_url, options, subject, topic, marks, question_order')
      .eq('test_id', testId)
      .order('question_order', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Get question count for test
  async getQuestionCount(testId: string) {
    const { count, error } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .eq('test_id', testId);
    
    if (error) throw error;
    return count || 0;
  }
};

// Results Service Functions
export const resultsService = {
  // Get user's test results
  async getUserResults(userId?: string) {
    const user = userId || (await supabase.auth.getUser()).data.user?.id;
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('test_results')
      .select(`
        *,
        tests (
          title,
          type,
          stream,
          total_marks
        )
      `)
      .eq('user_id', user)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Get specific test result
  async getTestResult(testId: string) {
    const { data, error } = await supabase
      .from('test_results')
      .select(`
        *,
        tests (
          title,
          type,
          stream,
          total_marks
        )
      `)
      .eq('test_id', testId)
      .eq('user_id', (await supabase.auth.getUser()).data.user!.id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get leaderboard for test
  async getTestLeaderboard(testId: string, limit = 10) {
    const { data, error } = await supabase
      .from('test_results')
      .select(`
        total_score,
        percentage,
        rank_overall,
        profiles (
          name
        )
      `)
      .eq('test_id', testId)
      .order('rank_overall', { ascending: true })
      .limit(limit);
    
    if (error) throw error;
    return data;
  }
};

// Batch Service Functions
export const batchService = {
  // Get all active batches
  async getActiveBatches() {
    const { data, error } = await supabase
      .from('batches')
      .select('*')
      .in('status', ['upcoming', 'ongoing'])
      .order('start_date', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Get batches by stream
  async getBatchesByStream(stream: 'jee' | 'neet' | 'foundation') {
    const { data, error } = await supabase
      .from('batches')
      .select('*')
      .eq('stream', stream)
      .in('status', ['upcoming', 'ongoing'])
      .order('start_date', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  // Enroll in batch (lead generation)
  async enrollInBatch(batchId: string, enrollmentData: {
    student_name: string;
    parent_name?: string;
    contact_number: string;
    email?: string;
    current_class?: number;
    school_name?: string;
    inquiry_message?: string;
  }) {
    const { data, error } = await supabase
      .from('batch_enrollments')
      .insert({
        batch_id: batchId,
        user_id: (await supabase.auth.getUser()).data.user!.id,
        ...enrollmentData
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Course Service Functions
export const courseService = {
  // Get all active courses
  async getActiveCourses() {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Get courses by stream
  async getCoursesByStream(stream: 'jee' | 'neet' | 'foundation') {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('stream', stream)
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Purchase course
  async purchaseCourse(courseId: string, paymentId: string, amount: number) {
    const { data, error } = await supabase
      .from('course_purchases')
      .insert({
        course_id: courseId,
        user_id: (await supabase.auth.getUser()).data.user!.id,
        amount_paid: amount,
        payment_id: paymentId,
        payment_status: 'completed'
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get user's purchased courses
  async getUserPurchases() {
    const { data, error } = await supabase
      .from('course_purchases')
      .select(`
        *,
        courses (
          title,
          description,
          stream,
          duration_months,
          total_tests
        )
      `)
      .eq('user_id', (await supabase.auth.getUser()).data.user!.id)
      .eq('payment_status', 'completed')
      .order('purchased_at', { ascending: false });
    
    if (error) throw error;
    return data;
  }
};

// AI Quiz Service Functions
export const aiQuizService = {
  // Create AI quiz session
  async createQuizSession(sessionData: {
    stream: 'jee' | 'neet' | 'foundation';
    difficulty: 'easy' | 'medium' | 'hard';
    topic?: string;
    questions_data: any;
    total_questions: number;
  }) {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('ai_quiz_sessions')
      .insert({
        user_id: user.id,
        stream: sessionData.stream,
        difficulty: sessionData.difficulty,
        topic: sessionData.topic,
        questions_data: sessionData.questions_data,
        total_questions: sessionData.total_questions
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update quiz session with answers
  async updateQuizSession(sessionId: string, answers: any, score: number, timeToken: number) {
    const { data, error } = await supabase
      .from('ai_quiz_sessions')
      .update({
        user_answers: answers,
        score,
        time_taken_minutes: timeToken,
        completed_at: new Date().toISOString()
      })
      .eq('id', sessionId)
      .eq('user_id', (await supabase.auth.getUser()).data.user!.id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get user's quiz history
  async getUserQuizHistory() {
    const { data, error } = await supabase
      .from('ai_quiz_sessions')
      .select('*')
      .eq('user_id', (await supabase.auth.getUser()).data.user!.id)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  }
};

// Profile Service Functions
export const profileService = {
  // Get user profile
  async getProfile(userId?: string) {
    const user = userId || (await supabase.auth.getUser()).data.user?.id;
    if (!user) throw new Error('User not authenticated');

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update user profile
  async updateProfile(updates: Partial<Database['public']['Tables']['profiles']['Update']>) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', (await supabase.auth.getUser()).data.user!.id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Real-time subscription helpers
export const realtimeService = {
  // Subscribe to test updates
  subscribeToTest(testId: string, callback: (payload: any) => void) {
    return supabase
      .channel('test-updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tests',
          filter: `id=eq.${testId}`
        },
        callback
      )
      .subscribe();
  },

  // Subscribe to test results
  subscribeToResults(testId: string, callback: (payload: any) => void) {
    return supabase
      .channel('result-updates')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'test_results',
          filter: `test_id=eq.${testId}`
        },
        callback
      )
      .subscribe();
  },

  // Unsubscribe from channel
  unsubscribe(channel: any) {
    return supabase.removeChannel(channel);
  }
};