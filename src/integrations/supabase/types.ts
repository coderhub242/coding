export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ai_quiz_sessions: {
        Row: {
          completed_at: string | null
          created_at: string
          difficulty: Database["public"]["Enums"]["question_difficulty"]
          id: string
          lead_status: string | null
          questions_data: Json
          score: number | null
          stream: Database["public"]["Enums"]["exam_stream"]
          time_taken_minutes: number | null
          topic: string | null
          total_questions: number
          updated_at: string
          user_answers: Json | null
          user_id: string | null
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          difficulty: Database["public"]["Enums"]["question_difficulty"]
          id?: string
          lead_status?: string | null
          questions_data: Json
          score?: number | null
          stream: Database["public"]["Enums"]["exam_stream"]
          time_taken_minutes?: number | null
          topic?: string | null
          total_questions: number
          updated_at?: string
          user_answers?: Json | null
          user_id?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          difficulty?: Database["public"]["Enums"]["question_difficulty"]
          id?: string
          lead_status?: string | null
          questions_data?: Json
          score?: number | null
          stream?: Database["public"]["Enums"]["exam_stream"]
          time_taken_minutes?: number | null
          topic?: string | null
          total_questions?: number
          updated_at?: string
          user_answers?: Json | null
          user_id?: string | null
        }
        Relationships: []
      }
      batch_enrollments: {
        Row: {
          batch_id: string | null
          contact_number: string
          created_at: string
          current_class: number | null
          email: string | null
          enrolled_at: string | null
          id: string
          inquiry_message: string | null
          parent_name: string | null
          school_name: string | null
          status: string | null
          student_name: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          batch_id?: string | null
          contact_number: string
          created_at?: string
          current_class?: number | null
          email?: string | null
          enrolled_at?: string | null
          id?: string
          inquiry_message?: string | null
          parent_name?: string | null
          school_name?: string | null
          status?: string | null
          student_name: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          batch_id?: string | null
          contact_number?: string
          created_at?: string
          current_class?: number | null
          email?: string | null
          enrolled_at?: string | null
          id?: string
          inquiry_message?: string | null
          parent_name?: string | null
          school_name?: string | null
          status?: string | null
          student_name?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "batch_enrollments_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "batches"
            referencedColumns: ["id"]
          },
        ]
      }
      batches: {
        Row: {
          available_seats: number | null
          batch_image_url: string | null
          class_standard: number | null
          created_at: string
          description: string | null
          duration_months: number | null
          end_date: string | null
          faculty_image_url: string | null
          faculty_name: string | null
          features: Json | null
          fees: number | null
          id: string
          name: string
          schedule: Json | null
          start_date: string | null
          status: Database["public"]["Enums"]["batch_status"]
          stream: Database["public"]["Enums"]["exam_stream"]
          total_seats: number | null
          updated_at: string
        }
        Insert: {
          available_seats?: number | null
          batch_image_url?: string | null
          class_standard?: number | null
          created_at?: string
          description?: string | null
          duration_months?: number | null
          end_date?: string | null
          faculty_image_url?: string | null
          faculty_name?: string | null
          features?: Json | null
          fees?: number | null
          id?: string
          name: string
          schedule?: Json | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["batch_status"]
          stream: Database["public"]["Enums"]["exam_stream"]
          total_seats?: number | null
          updated_at?: string
        }
        Update: {
          available_seats?: number | null
          batch_image_url?: string | null
          class_standard?: number | null
          created_at?: string
          description?: string | null
          duration_months?: number | null
          end_date?: string | null
          faculty_image_url?: string | null
          faculty_name?: string | null
          features?: Json | null
          fees?: number | null
          id?: string
          name?: string
          schedule?: Json | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["batch_status"]
          stream?: Database["public"]["Enums"]["exam_stream"]
          total_seats?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      course_purchases: {
        Row: {
          amount_paid: number
          course_id: string | null
          created_at: string
          expires_at: string | null
          id: string
          payment_id: string | null
          payment_status: string | null
          purchased_at: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          amount_paid: number
          course_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          payment_id?: string | null
          payment_status?: string | null
          purchased_at?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount_paid?: number
          course_id?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          payment_id?: string | null
          payment_status?: string | null
          purchased_at?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_purchases_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          class_standard: number | null
          created_at: string
          description: string | null
          duration_months: number
          features: Json | null
          id: string
          is_active: boolean | null
          price: number
          stream: Database["public"]["Enums"]["exam_stream"]
          syllabus: Json | null
          title: string
          total_tests: number
          updated_at: string
        }
        Insert: {
          class_standard?: number | null
          created_at?: string
          description?: string | null
          duration_months: number
          features?: Json | null
          id?: string
          is_active?: boolean | null
          price?: number
          stream: Database["public"]["Enums"]["exam_stream"]
          syllabus?: Json | null
          title: string
          total_tests: number
          updated_at?: string
        }
        Update: {
          class_standard?: number | null
          created_at?: string
          description?: string | null
          duration_months?: number
          features?: Json | null
          id?: string
          is_active?: boolean | null
          price?: number
          stream?: Database["public"]["Enums"]["exam_stream"]
          syllabus?: Json | null
          title?: string
          total_tests?: number
          updated_at?: string
        }
        Relationships: []
      }
      manthan_registrations: {
        Row: {
          address: string | null
          class_standard: number
          created_at: string
          email: string | null
          exam_date: string
          id: string
          parent_name: string | null
          phone: string
          registration_status: string | null
          school_name: string | null
          stream: string
          student_name: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          address?: string | null
          class_standard: number
          created_at?: string
          email?: string | null
          exam_date?: string
          id?: string
          parent_name?: string | null
          phone: string
          registration_status?: string | null
          school_name?: string | null
          stream: string
          student_name: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          address?: string | null
          class_standard?: number
          created_at?: string
          email?: string | null
          exam_date?: string
          id?: string
          parent_name?: string | null
          phone?: string
          registration_status?: string | null
          school_name?: string | null
          stream?: string
          student_name?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          class_standard: number | null
          created_at: string | null
          id: string
          name: string
          notification_preferences: Json | null
          phone: string | null
          profile_image_url: string | null
          stream: string | null
          target_exam: string | null
          updated_at: string | null
        }
        Insert: {
          class_standard?: number | null
          created_at?: string | null
          id: string
          name: string
          notification_preferences?: Json | null
          phone?: string | null
          profile_image_url?: string | null
          stream?: string | null
          target_exam?: string | null
          updated_at?: string | null
        }
        Update: {
          class_standard?: number | null
          created_at?: string | null
          id?: string
          name?: string
          notification_preferences?: Json | null
          phone?: string | null
          profile_image_url?: string | null
          stream?: string | null
          target_exam?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      questions: {
        Row: {
          correct_answer: string
          created_at: string
          difficulty: Database["public"]["Enums"]["question_difficulty"]
          explanation: string | null
          id: string
          marks: number
          negative_marks: number | null
          options: Json
          question_image_url: string | null
          question_order: number | null
          question_text: string
          subject: string
          test_id: string | null
          topic: string | null
          updated_at: string
        }
        Insert: {
          correct_answer: string
          created_at?: string
          difficulty?: Database["public"]["Enums"]["question_difficulty"]
          explanation?: string | null
          id?: string
          marks?: number
          negative_marks?: number | null
          options: Json
          question_image_url?: string | null
          question_order?: number | null
          question_text: string
          subject: string
          test_id?: string | null
          topic?: string | null
          updated_at?: string
        }
        Update: {
          correct_answer?: string
          created_at?: string
          difficulty?: Database["public"]["Enums"]["question_difficulty"]
          explanation?: string | null
          id?: string
          marks?: number
          negative_marks?: number | null
          options?: Json
          question_image_url?: string | null
          question_order?: number | null
          question_text?: string
          subject?: string
          test_id?: string | null
          topic?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      test_participants: {
        Row: {
          id: string
          registered_at: string
          started_at: string | null
          status: string | null
          submitted_at: string | null
          test_id: string | null
          user_id: string | null
        }
        Insert: {
          id?: string
          registered_at?: string
          started_at?: string | null
          status?: string | null
          submitted_at?: string | null
          test_id?: string | null
          user_id?: string | null
        }
        Update: {
          id?: string
          registered_at?: string
          started_at?: string | null
          status?: string | null
          submitted_at?: string | null
          test_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "test_participants_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      test_results: {
        Row: {
          answers: Json | null
          correct_answers: number
          created_at: string
          id: string
          incorrect_answers: number
          participant_id: string | null
          percentage: number
          percentile: number | null
          rank_overall: number | null
          rank_stream: number | null
          subject_wise_scores: Json | null
          test_id: string | null
          time_taken_minutes: number | null
          total_marks: number
          total_score: number
          unanswered: number
          updated_at: string
          user_id: string | null
        }
        Insert: {
          answers?: Json | null
          correct_answers?: number
          created_at?: string
          id?: string
          incorrect_answers?: number
          participant_id?: string | null
          percentage?: number
          percentile?: number | null
          rank_overall?: number | null
          rank_stream?: number | null
          subject_wise_scores?: Json | null
          test_id?: string | null
          time_taken_minutes?: number | null
          total_marks: number
          total_score?: number
          unanswered?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          answers?: Json | null
          correct_answers?: number
          created_at?: string
          id?: string
          incorrect_answers?: number
          participant_id?: string | null
          percentage?: number
          percentile?: number | null
          rank_overall?: number | null
          rank_stream?: number | null
          subject_wise_scores?: Json | null
          test_id?: string | null
          time_taken_minutes?: number | null
          total_marks?: number
          total_score?: number
          unanswered?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "test_results_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "test_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "test_results_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      tests: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          duration_minutes: number
          end_time: string | null
          id: string
          instructions: string | null
          negative_marking: boolean | null
          negative_marks_per_question: number | null
          scheduled_at: string | null
          start_time: string | null
          status: Database["public"]["Enums"]["test_status"]
          stream: Database["public"]["Enums"]["exam_stream"]
          syllabus: string | null
          title: string
          total_marks: number
          total_questions: number
          type: Database["public"]["Enums"]["test_type"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_minutes: number
          end_time?: string | null
          id?: string
          instructions?: string | null
          negative_marking?: boolean | null
          negative_marks_per_question?: number | null
          scheduled_at?: string | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["test_status"]
          stream: Database["public"]["Enums"]["exam_stream"]
          syllabus?: string | null
          title: string
          total_marks?: number
          total_questions?: number
          type: Database["public"]["Enums"]["test_type"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_minutes?: number
          end_time?: string | null
          id?: string
          instructions?: string | null
          negative_marking?: boolean | null
          negative_marks_per_question?: number | null
          scheduled_at?: string | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["test_status"]
          stream?: Database["public"]["Enums"]["exam_stream"]
          syllabus?: string | null
          title?: string
          total_marks?: number
          total_questions?: number
          type?: Database["public"]["Enums"]["test_type"]
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          assigned_at: string | null
          assigned_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          assigned_at?: string | null
          assigned_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string | null
          assigned_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "teacher" | "student"
      batch_status: "upcoming" | "ongoing" | "completed"
      exam_stream: "jee" | "neet" | "foundation"
      question_difficulty: "easy" | "medium" | "hard"
      test_status: "draft" | "scheduled" | "active" | "completed" | "cancelled"
      test_type: "weekly" | "scholarship" | "ai_quiz"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "teacher", "student"],
      batch_status: ["upcoming", "ongoing", "completed"],
      exam_stream: ["jee", "neet", "foundation"],
      question_difficulty: ["easy", "medium", "hard"],
      test_status: ["draft", "scheduled", "active", "completed", "cancelled"],
      test_type: ["weekly", "scholarship", "ai_quiz"],
    },
  },
} as const
