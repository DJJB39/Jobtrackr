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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      ai_usage_logs: {
        Row: {
          created_at: string
          id: string
          job_id: string | null
          mode: string
          model: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          job_id?: string | null
          mode: string
          model?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          job_id?: string | null
          mode?: string
          model?: string
          user_id?: string
        }
        Relationships: []
      }
      interview_sessions: {
        Row: {
          answers: NonNullable<Json>
          completed_at: string | null
          created_at: string
          feedback: NonNullable<Json>
          id: string
          job_id: string | null
          mode: string
          model: string
          overall_feedback: string | null
          overall_score: number | null
          questions: NonNullable<Json>
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          completed_at?: string | null
          created_at?: string
          feedback?: NonNullable<Json>
          id?: string
          job_id?: string | null
          mode?: string
          model?: string
          overall_feedback?: string | null
          overall_score?: number | null
          questions?: NonNullable<Json>
          status?: string
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          completed_at?: string | null
          created_at?: string
          feedback?: NonNullable<Json>
          id?: string
          job_id?: string | null
          mode?: string
          model?: string
          overall_feedback?: string | null
          overall_score?: number | null
          questions?: NonNullable<Json>
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "interview_sessions_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "job_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      job_activity_log: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          id: string
          job_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          id?: string
          job_id: string
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          id?: string
          job_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_activity_log_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "job_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      job_applications: {
        Row: {
          ai_score: number | null
          ai_score_at: string | null
          ai_score_reasons: Json | null
          application_type: string
          ats_score: number | null
          close_date: string | null
          column_id: string
          company: string
          contacts: NonNullable<Json>
          created_at: string
          description: string | null
          events: NonNullable<Json>
          id: string
          imported_from: string | null
          links: NonNullable<Json>
          location: string | null
          next_steps: NonNullable<Json>
          notes: string
          resume_url: string | null
          role: string
          salary: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_score?: number | null
          ai_score_at?: string | null
          ai_score_reasons?: Json | null
          application_type?: string
          ats_score?: number | null
          close_date?: string | null
          column_id?: string
          company: string
          contacts?: NonNullable<Json>
          created_at?: string
          description?: string | null
          events?: NonNullable<Json>
          id?: string
          imported_from?: string | null
          links?: NonNullable<Json>
          location?: string | null
          next_steps?: NonNullable<Json>
          notes?: string
          resume_url?: string | null
          role: string
          salary?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_score?: number | null
          ai_score_at?: string | null
          ai_score_reasons?: Json | null
          application_type?: string
          ats_score?: number | null
          close_date?: string | null
          column_id?: string
          company?: string
          contacts?: NonNullable<Json>
          created_at?: string
          description?: string | null
          events?: NonNullable<Json>
          id?: string
          imported_from?: string | null
          links?: NonNullable<Json>
          location?: string | null
          next_steps?: NonNullable<Json>
          notes?: string
          resume_url?: string | null
          role?: string
          salary?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      public_roast_log: {
        Row: {
          created_at: string
          id: string
          ip_hash: string
          roast_date: string
          score: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ip_hash: string
          roast_date?: string
          score?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          ip_hash?: string
          roast_date?: string
          score?: number | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          paddle_customer_id: string
          paddle_subscription_id: string
          price_id: string
          product_id: string
          status: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          paddle_customer_id: string
          paddle_subscription_id: string
          price_id: string
          product_id: string
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          paddle_customer_id?: string
          paddle_subscription_id?: string
          price_id?: string
          product_id?: string
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_cvs: {
        Row: {
          assessment_jsonb: Json | null
          cleaned_score: number | null
          cleaned_text: string | null
          cleanup_diff_jsonb: Json | null
          created_at: string
          onboarding_completed: boolean
          original_score: number | null
          original_text: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_jsonb?: Json | null
          cleaned_score?: number | null
          cleaned_text?: string | null
          cleanup_diff_jsonb?: Json | null
          created_at?: string
          onboarding_completed?: boolean
          original_score?: number | null
          original_text?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          assessment_jsonb?: Json | null
          cleaned_score?: number | null
          cleaned_text?: string | null
          cleanup_diff_jsonb?: Json | null
          created_at?: string
          onboarding_completed?: boolean
          original_score?: number | null
          original_text?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          created_at: string
          email_reminders: boolean
          id: string
          preferred_model: string
          push_notifications: boolean
          push_subscription: Json | null
          updated_at: string
          user_id: string
          weekly_digest: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_reminders?: boolean
          id?: string
          preferred_model?: string
          push_notifications?: boolean
          push_subscription?: Json | null
          updated_at?: string
          user_id: string
          weekly_digest?: boolean
        }
        Update: {
          created_at?: string
          email_reminders?: boolean
          id?: string
          preferred_model?: string
          push_notifications?: boolean
          push_subscription?: Json | null
          updated_at?: string
          user_id?: string
          weekly_digest?: boolean
        }
        Relationships: []
      }
      user_stages: {
        Row: {
          color_class: string
          created_at: string
          id: string
          position: number
          stage_id: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color_class: string
          created_at?: string
          id?: string
          position: number
          stage_id: string
          title: string
          user_id: string
        }
        Update: {
          color_class?: string
          created_at?: string
          id?: string
          position?: number
          stage_id?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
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
