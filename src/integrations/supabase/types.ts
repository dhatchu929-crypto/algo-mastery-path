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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          value: number
        }
        Insert: {
          key: string
          value: number
        }
        Update: {
          key?: string
          value?: number
        }
        Relationships: []
      }
      certificates: {
        Row: {
          certificate_id: string
          completion_date: string
          created_at: string
          final_attempt_id: string | null
          id: string
          score: number
          total: number
          user_id: string
        }
        Insert: {
          certificate_id: string
          completion_date?: string
          created_at?: string
          final_attempt_id?: string | null
          id?: string
          score: number
          total: number
          user_id: string
        }
        Update: {
          certificate_id?: string
          completion_date?: string
          created_at?: string
          final_attempt_id?: string | null
          id?: string
          score?: number
          total?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificates_final_attempt_id_fkey"
            columns: ["final_attempt_id"]
            isOneToOne: false
            referencedRelation: "final_attempts"
            referencedColumns: ["id"]
          },
        ]
      }
      final_answers: {
        Row: {
          attempt_id: string
          correct_answer: string
          id: string
          is_correct: boolean
          question_id: string
          selected_answer: string | null
        }
        Insert: {
          attempt_id: string
          correct_answer: string
          id?: string
          is_correct: boolean
          question_id: string
          selected_answer?: string | null
        }
        Update: {
          attempt_id?: string
          correct_answer?: string
          id?: string
          is_correct?: boolean
          question_id?: string
          selected_answer?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "final_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "final_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "final_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      final_attempts: {
        Row: {
          created_at: string
          id: string
          passed: boolean
          score: number
          total: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          passed: boolean
          score: number
          total: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          passed?: boolean
          score?: number
          total?: number
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          kind: string
          read: boolean
          title: string
          user_id: string
        }
        Insert: {
          body?: string
          created_at?: string
          id?: string
          kind?: string
          read?: boolean
          title: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          kind?: string
          read?: boolean
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          college: string
          created_at: string
          department: string
          email: string
          full_name: string
          id: string
          phone: string | null
          register_no: string
          updated_at: string
          year_of_study: string
        }
        Insert: {
          college: string
          created_at?: string
          department: string
          email: string
          full_name: string
          id: string
          phone?: string | null
          register_no: string
          updated_at?: string
          year_of_study: string
        }
        Update: {
          college?: string
          created_at?: string
          department?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string | null
          register_no?: string
          updated_at?: string
          year_of_study?: string
        }
        Relationships: []
      }
      questions: {
        Row: {
          correct_index: number
          created_at: string
          difficulty: string
          explanation: string
          id: string
          options: string[]
          stem: string
          unit_id: number
        }
        Insert: {
          correct_index: number
          created_at?: string
          difficulty?: string
          explanation?: string
          id?: string
          options: string[]
          stem: string
          unit_id: number
        }
        Update: {
          correct_index?: number
          created_at?: string
          difficulty?: string
          explanation?: string
          id?: string
          options?: string[]
          stem?: string
          unit_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "questions_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      test_answers: {
        Row: {
          attempt_id: string
          correct_answer: string
          id: string
          is_correct: boolean
          question_id: string
          selected_answer: string | null
        }
        Insert: {
          attempt_id: string
          correct_answer: string
          id?: string
          is_correct: boolean
          question_id: string
          selected_answer?: string | null
        }
        Update: {
          attempt_id?: string
          correct_answer?: string
          id?: string
          is_correct?: boolean
          question_id?: string
          selected_answer?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "test_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "test_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "test_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      test_attempts: {
        Row: {
          created_at: string
          id: string
          passed: boolean
          score: number
          total: number
          unit_id: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          passed: boolean
          score: number
          total: number
          unit_id: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          passed?: boolean
          score?: number
          total?: number
          unit_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "test_attempts_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      topic_progress: {
        Row: {
          completed_at: string
          topic_id: number
          user_id: string
        }
        Insert: {
          completed_at?: string
          topic_id: number
          user_id: string
        }
        Update: {
          completed_at?: string
          topic_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "topic_progress_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "topics"
            referencedColumns: ["id"]
          },
        ]
      }
      topics: {
        Row: {
          id: number
          slug: string
          sort_order: number
          title: string
          unit_id: number
        }
        Insert: {
          id?: number
          slug: string
          sort_order: number
          title: string
          unit_id: number
        }
        Update: {
          id?: number
          slug?: string
          sort_order?: number
          title?: string
          unit_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "topics_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "units"
            referencedColumns: ["id"]
          },
        ]
      }
      units: {
        Row: {
          id: number
          summary: string
          title: string
        }
        Insert: {
          id: number
          summary: string
          title: string
        }
        Update: {
          id?: number
          summary?: string
          title?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_stats: { Args: never; Returns: Json }
      best_unit_score: {
        Args: { _uid: string; _unit: number }
        Returns: number
      }
      email_for_register_no: { Args: { _reg: string }; Returns: string }
      final_unlocked: { Args: { _uid: string }; Returns: boolean }
      get_attempt_review: {
        Args: { _attempt: string; _final?: boolean }
        Returns: {
          correct_answer: string
          explanation: string
          is_correct: boolean
          options: string[]
          selected_answer: string
          stem: string
        }[]
      }
      get_final_questions: {
        Args: never
        Returns: {
          difficulty: string
          id: string
          options: string[]
          stem: string
          unit_id: number
        }[]
      }
      get_progress: { Args: never; Returns: Json }
      get_test_questions: {
        Args: { _unit: number }
        Returns: {
          difficulty: string
          id: string
          options: string[]
          stem: string
        }[]
      }
      is_admin: { Args: { _uid: string }; Returns: boolean }
      register_no_available: { Args: { _reg: string }; Returns: boolean }
      setting: { Args: { _key: string }; Returns: number }
      submit_final_test: { Args: { _answers: Json }; Returns: Json }
      submit_unit_test: {
        Args: { _answers: Json; _unit: number }
        Returns: Json
      }
      unit_unlocked: { Args: { _uid: string; _unit: number }; Returns: boolean }
      verify_certificate: {
        Args: { _cert: string }
        Returns: {
          certificate_id: string
          college: string
          completion_date: string
          department: string
          full_name: string
          register_no: string
          score: number
          total: number
        }[]
      }
    }
    Enums: {
      [_ in never]: never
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
