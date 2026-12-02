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
      adoption_inquiries: {
        Row: {
          created_at: string
          id: string
          inquirer_email: string
          inquirer_name: string
          inquirer_phone: string | null
          message: string
          pet_id: string
          shelter_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          inquirer_email: string
          inquirer_name: string
          inquirer_phone?: string | null
          message: string
          pet_id: string
          shelter_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          inquirer_email?: string
          inquirer_name?: string
          inquirer_phone?: string | null
          message?: string
          pet_id?: string
          shelter_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "adoption_inquiries_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "shelter_adoptable_pets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "adoption_inquiries_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "adoption_inquiries_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "adoption_inquiries_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters_public"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliate_inquiries: {
        Row: {
          audience: string
          created_at: string
          email: string
          full_name: string
          id: string
          message: string | null
          phone: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience: string
          created_at?: string
          email: string
          full_name: string
          id?: string
          message?: string | null
          phone: string
          status?: string
          updated_at?: string
        }
        Update: {
          audience?: string
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          message?: string | null
          phone?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          session_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_chat_sessions: {
        Row: {
          created_at: string
          id: string
          pet_breed: string | null
          pet_name: string | null
          title: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          pet_breed?: string | null
          pet_name?: string | null
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          pet_breed?: string | null
          pet_name?: string | null
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_proactive_alerts: {
        Row: {
          alert_type: string
          created_at: string
          data: Json | null
          expires_at: string | null
          id: string
          is_dismissed: boolean
          is_read: boolean
          message: string
          priority: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          created_at?: string
          data?: Json | null
          expires_at?: string | null
          id?: string
          is_dismissed?: boolean
          is_read?: boolean
          message: string
          priority?: string
          title: string
          user_id: string
        }
        Update: {
          alert_type?: string
          created_at?: string
          data?: Json | null
          expires_at?: string | null
          id?: string
          is_dismissed?: boolean
          is_read?: boolean
          message?: string
          priority?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          created_at: string
          entity_id: string | null
          entity_name: string | null
          entity_type: string | null
          event_type: string
          id: string
          metadata: Json | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_id?: string | null
          entity_name?: string | null
          entity_type?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          entity_id?: string | null
          entity_name?: string | null
          entity_type?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          user_id?: string | null
        }
        Relationships: []
      }
      app_secrets: {
        Row: {
          key: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author_avatar_url: string | null
          author_name: string | null
          business_id: string | null
          category: Database["public"]["Enums"]["blog_category"]
          content_el: string | null
          content_en: string
          cover_image_url: string | null
          created_at: string
          created_by: string | null
          excerpt_el: string | null
          excerpt_en: string | null
          id: string
          published_at: string | null
          reading_minutes: number
          seo_description_el: string | null
          seo_description_en: string | null
          seo_title_el: string | null
          seo_title_en: string | null
          shelter_id: string | null
          slug: string
          status: Database["public"]["Enums"]["blog_status"]
          title_el: string | null
          title_en: string
          updated_at: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          author_avatar_url?: string | null
          author_name?: string | null
          business_id?: string | null
          category?: Database["public"]["Enums"]["blog_category"]
          content_el?: string | null
          content_en: string
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          excerpt_el?: string | null
          excerpt_en?: string | null
          id?: string
          published_at?: string | null
          reading_minutes?: number
          seo_description_el?: string | null
          seo_description_en?: string | null
          seo_title_el?: string | null
          seo_title_en?: string | null
          shelter_id?: string | null
          slug: string
          status?: Database["public"]["Enums"]["blog_status"]
          title_el?: string | null
          title_en: string
          updated_at?: string
          view_count?: number
        }
        Update: {
          author_avatar_url?: string | null
          author_name?: string | null
          business_id?: string | null
          category?: Database["public"]["Enums"]["blog_category"]
          content_el?: string | null
          content_en?: string
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          excerpt_el?: string | null
          excerpt_en?: string | null
          id?: string
          published_at?: string | null
          reading_minutes?: number
          seo_description_el?: string | null
          seo_description_en?: string | null
          seo_title_el?: string | null
          seo_title_en?: string | null
          shelter_id?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["blog_status"]
          title_el?: string | null
          title_en?: string
          updated_at?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "blog_posts_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_posts_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_posts_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_posts_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_posts_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_posts_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters_public"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_email_campaigns: {
        Row: {
          completed_at: string | null
          created_at: string
          html: string
          id: string
          sender: string
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          html: string
          id?: string
          sender: string
          status?: string
          subject: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          html?: string
          id?: string
          sender?: string
          status?: string
          subject?: string
        }
        Relationships: []
      }
      bulk_email_recipients: {
        Row: {
          campaign_id: string
          created_at: string
          email: string
          error: string | null
          id: string
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          email: string
          error?: string | null
          id?: string
          sent_at?: string | null
          status?: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          email?: string
          error?: string | null
          id?: string
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "bulk_email_recipients_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "bulk_email_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      business_birthday_settings: {
        Row: {
          business_id: string
          created_at: string
          custom_message: string | null
          days_before_reminder: number
          enabled: boolean
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          custom_message?: string | null
          days_before_reminder?: number
          enabled?: boolean
          id?: string
          updated_at?: string
        }
        Update: {
          business_id?: string
          created_at?: string
          custom_message?: string | null
          days_before_reminder?: number
          enabled?: boolean
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_birthday_settings_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: true
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_birthday_settings_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: true
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_birthday_settings_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: true
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      business_hours: {
        Row: {
          business_id: string
          close_time: string | null
          created_at: string
          day_of_week: number
          id: string
          is_closed: boolean
          open_time: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          close_time?: string | null
          created_at?: string
          day_of_week: number
          id?: string
          is_closed?: boolean
          open_time?: string | null
          updated_at?: string
        }
        Update: {
          business_id?: string
          close_time?: string | null
          created_at?: string
          day_of_week?: number
          id?: string
          is_closed?: boolean
          open_time?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_hours_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_hours_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_hours_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      business_locations: {
        Row: {
          address: string | null
          business_id: string
          city: string
          created_at: string
          display_order: number | null
          google_maps_url: string | null
          id: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          business_id: string
          city: string
          created_at?: string
          display_order?: number | null
          google_maps_url?: string | null
          id?: string
          phone?: string | null
        }
        Update: {
          address?: string | null
          business_id?: string
          city?: string
          created_at?: string
          display_order?: number | null
          google_maps_url?: string | null
          id?: string
          phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_locations_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_locations_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_locations_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      business_photos: {
        Row: {
          business_id: string
          caption: string | null
          created_at: string
          display_order: number | null
          id: string
          photo_url: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          caption?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          photo_url: string
        }
        Update: {
          business_id?: string
          caption?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          photo_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_photos_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_photos_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_photos_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      business_reviews: {
        Row: {
          business_id: string
          created_at: string
          id: string
          rating: number
          review_text: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          id?: string
          rating: number
          review_text?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          business_id?: string
          created_at?: string
          id?: string
          rating?: number
          review_text?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_reviews_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_reviews_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_reviews_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      businesses: {
        Row: {
          address: string | null
          business_name: string
          categories: string[] | null
          category: Database["public"]["Enums"]["business_category"]
          city: string | null
          created_at: string
          description: string | null
          email: string
          facebook_url: string | null
          google_maps_url: string | null
          id: string
          instagram_url: string | null
          is_hidden: boolean
          logo_url: string | null
          phone: string | null
          tiktok_url: string | null
          updated_at: string
          user_id: string
          verification_status: Database["public"]["Enums"]["verification_status"]
          verified_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          business_name: string
          categories?: string[] | null
          category: Database["public"]["Enums"]["business_category"]
          city?: string | null
          created_at?: string
          description?: string | null
          email: string
          facebook_url?: string | null
          google_maps_url?: string | null
          id?: string
          instagram_url?: string | null
          is_hidden?: boolean
          logo_url?: string | null
          phone?: string | null
          tiktok_url?: string | null
          updated_at?: string
          user_id: string
          verification_status?: Database["public"]["Enums"]["verification_status"]
          verified_at?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          business_name?: string
          categories?: string[] | null
          category?: Database["public"]["Enums"]["business_category"]
          city?: string | null
          created_at?: string
          description?: string | null
          email?: string
          facebook_url?: string | null
          google_maps_url?: string | null
          id?: string
          instagram_url?: string | null
          is_hidden?: boolean
          logo_url?: string | null
          phone?: string | null
          tiktok_url?: string | null
          updated_at?: string
          user_id?: string
          verification_status?: Database["public"]["Enums"]["verification_status"]
          verified_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      community_answer_photos: {
        Row: {
          answer_id: string
          caption: string | null
          created_at: string
          display_order: number | null
          id: string
          photo_url: string
        }
        ComputedFields: never
        Insert: {
          answer_id: string
          caption?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          photo_url: string
        }
        Update: {
          answer_id?: string
          caption?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          photo_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_answer_photos_answer_id_fkey"
            columns: ["answer_id"]
            isOneToOne: false
            referencedRelation: "community_answers"
            referencedColumns: ["id"]
          },
        ]
      }
      community_answers: {
        Row: {
          content: string
          created_at: string
          downvotes: number | null
          id: string
          is_accepted: boolean | null
          is_anonymous: boolean
          is_hidden: boolean
          is_verified_pro: boolean | null
          question_id: string
          updated_at: string
          upvotes: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          downvotes?: number | null
          id?: string
          is_accepted?: boolean | null
          is_anonymous?: boolean
          is_hidden?: boolean
          is_verified_pro?: boolean | null
          question_id: string
          updated_at?: string
          upvotes?: number | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          downvotes?: number | null
          id?: string
          is_accepted?: boolean | null
          is_anonymous?: boolean
          is_hidden?: boolean
          is_verified_pro?: boolean | null
          question_id?: string
          updated_at?: string
          upvotes?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "community_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      community_categories: {
        Row: {
          created_at: string
          description: string | null
          display_order: number | null
          icon: string | null
          id: string
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number | null
          icon?: string | null
          id?: string
          name?: string
          slug?: string
        }
        Relationships: []
      }
      community_expert_stats: {
        Row: {
          accepted_answers: number | null
          expertise_areas: string[] | null
          id: string
          is_verified_professional: boolean | null
          professional_credentials: string | null
          professional_title: string | null
          reputation_score: number | null
          total_answers: number | null
          total_upvotes: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_answers?: number | null
          expertise_areas?: string[] | null
          id?: string
          is_verified_professional?: boolean | null
          professional_credentials?: string | null
          professional_title?: string | null
          reputation_score?: number | null
          total_answers?: number | null
          total_upvotes?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          accepted_answers?: number | null
          expertise_areas?: string[] | null
          id?: string
          is_verified_professional?: boolean | null
          professional_credentials?: string | null
          professional_title?: string | null
          reputation_score?: number | null
          total_answers?: number | null
          total_upvotes?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      community_helped: {
        Row: {
          created_at: string
          id: string
          question_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          question_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_helped_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "community_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      community_question_followers: {
        Row: {
          created_at: string
          id: string
          question_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          question_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_question_followers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "community_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      community_question_photos: {
        Row: {
          caption: string | null
          created_at: string
          display_order: number | null
          id: string
          photo_url: string
          question_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          photo_url: string
          question_id: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          photo_url?: string
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_question_photos_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "community_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      community_questions: {
        Row: {
          animal_type: string | null
          breed_tags: string[] | null
          category_id: string
          content: string
          created_at: string
          helped_count: number | null
          id: string
          is_anonymous: boolean
          is_featured: boolean | null
          is_hidden: boolean
          is_pinned: boolean | null
          pet_id: string | null
          status: string
          title: string
          updated_at: string
          urgency: string
          user_id: string
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          animal_type?: string | null
          breed_tags?: string[] | null
          category_id: string
          content: string
          created_at?: string
          helped_count?: number | null
          id?: string
          is_anonymous?: boolean
          is_featured?: boolean | null
          is_hidden?: boolean
          is_pinned?: boolean | null
          pet_id?: string | null
          status?: string
          title: string
          updated_at?: string
          urgency?: string
          user_id: string
          view_count?: number | null
        }
        Update: {
          animal_type?: string | null
          breed_tags?: string[] | null
          category_id?: string
          content?: string
          created_at?: string
          helped_count?: number | null
          id?: string
          is_anonymous?: boolean
          is_featured?: boolean | null
          is_hidden?: boolean
          is_pinned?: boolean | null
          pet_id?: string | null
          status?: string
          title?: string
          updated_at?: string
          urgency?: string
          user_id?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "community_questions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "community_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_questions_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      community_reports: {
        Row: {
          answer_id: string | null
          created_at: string
          details: string | null
          id: string
          question_id: string
          reason: string
          reporter_user_id: string
          resolved_at: string | null
          resolved_by: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          answer_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          question_id: string
          reason: string
          reporter_user_id: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
        }
        Update: {
          answer_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          question_id?: string
          reason?: string
          reporter_user_id?: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_reports_answer_id_fkey"
            columns: ["answer_id"]
            isOneToOne: false
            referencedRelation: "community_answers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_reports_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "community_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      community_saved_questions: {
        Row: {
          created_at: string
          id: string
          question_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          question_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          question_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_saved_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "community_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      community_votes: {
        Row: {
          answer_id: string
          created_at: string
          id: string
          user_id: string
          vote_type: string
        }
        ComputedFields: never
        Insert: {
          answer_id: string
          created_at?: string
          id?: string
          user_id: string
          vote_type: string
        }
        Update: {
          answer_id?: string
          created_at?: string
          id?: string
          user_id?: string
          vote_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_votes_answer_id_fkey"
            columns: ["answer_id"]
            isOneToOne: false
            referencedRelation: "community_answers"
            referencedColumns: ["id"]
          },
        ]
      }
      email_verification_tokens: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          id: string
          token: string
          user_id: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          token: string
          user_id: string
          verified_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          token?: string
          user_id?: string
          verified_at?: string | null
        }
        Relationships: []
      }
      favorite_offers: {
        Row: {
          created_at: string
          id: string
          offer_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          offer_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          offer_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorite_offers_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "offers"
            referencedColumns: ["id"]
          },
        ]
      }
      health_reminder_deliveries: {
        Row: {
          created_at: string
          days_until: number
          event_date: string
          id: string
          owner_user_id: string
          record_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          days_until: number
          event_date: string
          id?: string
          owner_user_id: string
          record_id: string
        }
        Update: {
          created_at?: string
          days_until?: number
          event_date?: string
          id?: string
          owner_user_id?: string
          record_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "health_reminder_deliveries_record_id_fkey"
            columns: ["record_id"]
            isOneToOne: false
            referencedRelation: "pet_health_records"
            referencedColumns: ["id"]
          },
        ]
      }
      lost_pet_alert_photos: {
        Row: {
          alert_id: string
          created_at: string
          display_order: number | null
          id: string
          photo_position: number | null
          photo_url: string
        }
        ComputedFields: never
        Insert: {
          alert_id: string
          created_at?: string
          display_order?: number | null
          id?: string
          photo_position?: number | null
          photo_url: string
        }
        Update: {
          alert_id?: string
          created_at?: string
          display_order?: number | null
          id?: string
          photo_position?: number | null
          photo_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "lost_pet_alert_photos_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "lost_pet_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lost_pet_alert_photos_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "lost_pet_alerts_public"
            referencedColumns: ["id"]
          },
        ]
      }
      lost_pet_alerts: {
        Row: {
          additional_info: string | null
          alert_type: string
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          id: string
          last_seen_date: string
          last_seen_latitude: number | null
          last_seen_location: string
          last_seen_longitude: number | null
          microchip_status: string
          owner_user_id: string
          pet_breed: string | null
          pet_description: string
          pet_id: string | null
          pet_name: string
          pet_photo_url: string | null
          pet_type: string | null
          resolved_at: string | null
          reward_offered: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          additional_info?: string | null
          alert_type?: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          last_seen_date: string
          last_seen_latitude?: number | null
          last_seen_location: string
          last_seen_longitude?: number | null
          microchip_status?: string
          owner_user_id: string
          pet_breed?: string | null
          pet_description: string
          pet_id?: string | null
          pet_name: string
          pet_photo_url?: string | null
          pet_type?: string | null
          resolved_at?: string | null
          reward_offered?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          additional_info?: string | null
          alert_type?: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          last_seen_date?: string
          last_seen_latitude?: number | null
          last_seen_location?: string
          last_seen_longitude?: number | null
          microchip_status?: string
          owner_user_id?: string
          pet_breed?: string | null
          pet_description?: string
          pet_id?: string | null
          pet_name?: string
          pet_photo_url?: string | null
          pet_type?: string | null
          resolved_at?: string | null
          reward_offered?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lost_pet_alerts_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      lost_pet_notification_preferences: {
        Row: {
          cities: string[]
          created_at: string
          enabled: boolean
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cities?: string[]
          created_at?: string
          enabled?: boolean
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cities?: string[]
          created_at?: string
          enabled?: boolean
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      lost_pet_sightings: {
        Row: {
          alert_id: string
          created_at: string
          description: string | null
          id: string
          photo_url: string | null
          reporter_user_id: string
          sighting_date: string
          sighting_latitude: number | null
          sighting_location: string
          sighting_longitude: number | null
        }
        ComputedFields: never
        Insert: {
          alert_id: string
          created_at?: string
          description?: string | null
          id?: string
          photo_url?: string | null
          reporter_user_id: string
          sighting_date: string
          sighting_latitude?: number | null
          sighting_location: string
          sighting_longitude?: number | null
        }
        Update: {
          alert_id?: string
          created_at?: string
          description?: string | null
          id?: string
          photo_url?: string | null
          reporter_user_id?: string
          sighting_date?: string
          sighting_latitude?: number | null
          sighting_location?: string
          sighting_longitude?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lost_pet_sightings_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "lost_pet_alerts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lost_pet_sightings_alert_id_fkey"
            columns: ["alert_id"]
            isOneToOne: false
            referencedRelation: "lost_pet_alerts_public"
            referencedColumns: ["id"]
          },
        ]
      }
      member_number_sequences: {
        Row: {
          current_value: number
          year: number
        }
        ComputedFields: never
        Insert: {
          current_value?: number
          year: number
        }
        Update: {
          current_value?: number
          year?: number
        }
        Relationships: []
      }
      membership_expiry_notifications: {
        Row: {
          days_until_expiry: number
          id: string
          membership_id: string
          notification_type: string
          sent_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          days_until_expiry: number
          id?: string
          membership_id: string
          notification_type: string
          sent_at?: string
          user_id: string
        }
        Update: {
          days_until_expiry?: number
          id?: string
          membership_id?: string
          notification_type?: string
          sent_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "membership_expiry_notifications_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "memberships"
            referencedColumns: ["id"]
          },
        ]
      }
      membership_shares: {
        Row: {
          id: string
          joined_at: string
          membership_id: string
          shared_with_user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          joined_at?: string
          membership_id: string
          shared_with_user_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          membership_id?: string
          shared_with_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "membership_shares_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "memberships"
            referencedColumns: ["id"]
          },
        ]
      }
      memberships: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          is_active: boolean
          max_pets: number
          member_number: string
          pet_breed: string | null
          pet_name: string | null
          plan_type: string
          share_code: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          is_active?: boolean
          max_pets?: number
          member_number: string
          pet_breed?: string | null
          pet_name?: string | null
          plan_type?: string
          share_code?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          is_active?: boolean
          max_pets?: number
          member_number?: string
          pet_breed?: string | null
          pet_name?: string | null
          plan_type?: string
          share_code?: string | null
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          data: Json | null
          id: string
          message: string
          push_sent_at: string | null
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: Json | null
          id?: string
          message: string
          push_sent_at?: string | null
          read?: boolean
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: Json | null
          id?: string
          message?: string
          push_sent_at?: string | null
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      offer_redemptions: {
        Row: {
          business_id: string
          id: string
          member_name: string | null
          member_number: string | null
          membership_id: string
          offer_id: string
          pet_id: string | null
          pet_names: string | null
          redeemed_at: string
          redeemed_by_user_id: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          id?: string
          member_name?: string | null
          member_number?: string | null
          membership_id: string
          offer_id: string
          pet_id?: string | null
          pet_names?: string | null
          redeemed_at?: string
          redeemed_by_user_id: string
        }
        Update: {
          business_id?: string
          id?: string
          member_name?: string | null
          member_number?: string | null
          membership_id?: string
          offer_id?: string
          pet_id?: string | null
          pet_names?: string | null
          redeemed_at?: string
          redeemed_by_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "offer_redemptions_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offer_redemptions_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offer_redemptions_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offer_redemptions_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "memberships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offer_redemptions_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offer_redemptions_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      offers: {
        Row: {
          business_id: string
          created_at: string
          description: string | null
          discount_type: string
          discount_value: number | null
          id: string
          is_active: boolean
          is_limited_time: boolean | null
          limited_time_label: string | null
          max_redemptions: number | null
          offer_type: string
          pet_type: string | null
          redemption_frequency: string | null
          redemption_scope: string | null
          terms: string | null
          title: string
          updated_at: string
          valid_days: number[] | null
          valid_from: string | null
          valid_hours_end: string | null
          valid_hours_start: string | null
          valid_until: string | null
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          description?: string | null
          discount_type: string
          discount_value?: number | null
          id?: string
          is_active?: boolean
          is_limited_time?: boolean | null
          limited_time_label?: string | null
          max_redemptions?: number | null
          offer_type?: string
          pet_type?: string | null
          redemption_frequency?: string | null
          redemption_scope?: string | null
          terms?: string | null
          title: string
          updated_at?: string
          valid_days?: number[] | null
          valid_from?: string | null
          valid_hours_end?: string | null
          valid_hours_start?: string | null
          valid_until?: string | null
        }
        Update: {
          business_id?: string
          created_at?: string
          description?: string | null
          discount_type?: string
          discount_value?: number | null
          id?: string
          is_active?: boolean
          is_limited_time?: boolean | null
          limited_time_label?: string | null
          max_redemptions?: number | null
          offer_type?: string
          pet_type?: string | null
          redemption_frequency?: string | null
          redemption_scope?: string | null
          terms?: string | null
          title?: string
          updated_at?: string
          valid_days?: number[] | null
          valid_from?: string | null
          valid_hours_end?: string | null
          valid_hours_start?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "offers_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offers_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offers_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      pet_documents: {
        Row: {
          created_at: string
          document_url: string
          file_name: string
          file_type: string | null
          id: string
          owner_user_id: string
          pet_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_url: string
          file_name: string
          file_type?: string | null
          id?: string
          owner_user_id: string
          pet_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          document_url?: string
          file_name?: string
          file_type?: string | null
          id?: string
          owner_user_id?: string
          pet_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pet_documents_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      pet_friendly_place_ratings: {
        Row: {
          created_at: string
          id: string
          photo_url: string | null
          photo_url_2: string | null
          place_id: string
          rating: number
          review_text: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          photo_url?: string | null
          photo_url_2?: string | null
          place_id: string
          rating: number
          review_text?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          photo_url?: string | null
          photo_url_2?: string | null
          place_id?: string
          rating?: number
          review_text?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pet_friendly_place_ratings_place_id_fkey"
            columns: ["place_id"]
            isOneToOne: false
            referencedRelation: "pet_friendly_places"
            referencedColumns: ["id"]
          },
        ]
      }
      pet_friendly_place_requests: {
        Row: {
          area: string | null
          city: string | null
          created_at: string
          description: string | null
          google_maps_url: string
          id: string
          phone: string | null
          place_name: string
          place_type: string
          status: string
          submitted_by: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          area?: string | null
          city?: string | null
          created_at?: string
          description?: string | null
          google_maps_url: string
          id?: string
          phone?: string | null
          place_name: string
          place_type: string
          status?: string
          submitted_by?: string
          website?: string | null
        }
        Update: {
          area?: string | null
          city?: string | null
          created_at?: string
          description?: string | null
          google_maps_url?: string
          id?: string
          phone?: string | null
          place_name?: string
          place_type?: string
          status?: string
          submitted_by?: string
          website?: string | null
        }
        Relationships: []
      }
      pet_friendly_places: {
        Row: {
          added_by_user_id: string | null
          address: string | null
          area: string | null
          business_id: string | null
          city: string | null
          created_at: string
          description: string | null
          google_maps_url: string | null
          id: string
          is_24_hour: boolean | null
          is_emergency: boolean | null
          latitude: number
          longitude: number
          name: string
          phone: string | null
          place_type: string
          rating: number | null
          submitted_by: string | null
          updated_at: string
          verified: boolean | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          added_by_user_id?: string | null
          address?: string | null
          area?: string | null
          business_id?: string | null
          city?: string | null
          created_at?: string
          description?: string | null
          google_maps_url?: string | null
          id?: string
          is_24_hour?: boolean | null
          is_emergency?: boolean | null
          latitude: number
          longitude: number
          name: string
          phone?: string | null
          place_type: string
          rating?: number | null
          submitted_by?: string | null
          updated_at?: string
          verified?: boolean | null
          website?: string | null
        }
        Update: {
          added_by_user_id?: string | null
          address?: string | null
          area?: string | null
          business_id?: string | null
          city?: string | null
          created_at?: string
          description?: string | null
          google_maps_url?: string | null
          id?: string
          is_24_hour?: boolean | null
          is_emergency?: boolean | null
          latitude?: number
          longitude?: number
          name?: string
          phone?: string | null
          place_type?: string
          rating?: number | null
          submitted_by?: string | null
          updated_at?: string
          verified?: boolean | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pet_friendly_places_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pet_friendly_places_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pet_friendly_places_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      pet_health_records: {
        Row: {
          clinic_name: string | null
          created_at: string
          date_administered: string | null
          description: string | null
          document_url: string | null
          id: string
          next_due_date: string | null
          notes: string | null
          owner_user_id: string
          pet_id: string
          preferred_time: string | null
          record_type: string
          reminder_days_before: number[] | null
          reminder_interval_days: number | null
          reminder_interval_type: string | null
          title: string
          updated_at: string
          veterinarian_name: string | null
        }
        ComputedFields: never
        Insert: {
          clinic_name?: string | null
          created_at?: string
          date_administered?: string | null
          description?: string | null
          document_url?: string | null
          id?: string
          next_due_date?: string | null
          notes?: string | null
          owner_user_id: string
          pet_id: string
          preferred_time?: string | null
          record_type: string
          reminder_days_before?: number[] | null
          reminder_interval_days?: number | null
          reminder_interval_type?: string | null
          title: string
          updated_at?: string
          veterinarian_name?: string | null
        }
        Update: {
          clinic_name?: string | null
          created_at?: string
          date_administered?: string | null
          description?: string | null
          document_url?: string | null
          id?: string
          next_due_date?: string | null
          notes?: string | null
          owner_user_id?: string
          pet_id?: string
          preferred_time?: string | null
          record_type?: string
          reminder_days_before?: number[] | null
          reminder_interval_days?: number | null
          reminder_interval_type?: string | null
          title?: string
          updated_at?: string
          veterinarian_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pet_health_records_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      pets: {
        Row: {
          age_years: number | null
          birthday: string | null
          birthday_locked: boolean | null
          covered_at: string | null
          created_at: string
          gender: string | null
          id: string
          is_covered: boolean
          membership_id: string
          notes: string | null
          owner_user_id: string
          pet_breed: string | null
          pet_name: string
          pet_type: string
          photo_url: string | null
        }
        ComputedFields: never
        Insert: {
          age_years?: number | null
          birthday?: string | null
          birthday_locked?: boolean | null
          covered_at?: string | null
          created_at?: string
          gender?: string | null
          id?: string
          is_covered?: boolean
          membership_id: string
          notes?: string | null
          owner_user_id: string
          pet_breed?: string | null
          pet_name: string
          pet_type?: string
          photo_url?: string | null
        }
        Update: {
          age_years?: number | null
          birthday?: string | null
          birthday_locked?: boolean | null
          covered_at?: string | null
          created_at?: string
          gender?: string | null
          id?: string
          is_covered?: boolean
          membership_id?: string
          notes?: string | null
          owner_user_id?: string
          pet_breed?: string | null
          pet_name?: string
          pet_type?: string
          photo_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pets_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "memberships"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          anonymous_handle: string | null
          avatar_url: string | null
          created_at: string
          deletion_requested_at: string | null
          deletion_scheduled_for: string | null
          email: string
          email_verified: boolean | null
          full_name: string | null
          id: string
          login_count: number | null
          onboarding_tour_seen_at: string | null
          phone: string | null
          preferred_city: string | null
          preferred_language: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          anonymous_handle?: string | null
          avatar_url?: string | null
          created_at?: string
          deletion_requested_at?: string | null
          deletion_scheduled_for?: string | null
          email: string
          email_verified?: boolean | null
          full_name?: string | null
          id?: string
          login_count?: number | null
          onboarding_tour_seen_at?: string | null
          phone?: string | null
          preferred_city?: string | null
          preferred_language?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          anonymous_handle?: string | null
          avatar_url?: string | null
          created_at?: string
          deletion_requested_at?: string | null
          deletion_scheduled_for?: string | null
          email?: string
          email_verified?: boolean | null
          full_name?: string | null
          id?: string
          login_count?: number | null
          onboarding_tour_seen_at?: string | null
          phone?: string | null
          preferred_city?: string | null
          preferred_language?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      promo_codes: {
        Row: {
          code: string
          created_at: string
          created_by: string
          description: string | null
          discount_type: string
          discount_value: number | null
          expires_at: string | null
          id: string
          is_active: boolean
          usage_limit: number | null
          used_count: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          created_by: string
          description?: string | null
          discount_type: string
          discount_value?: number | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          usage_limit?: number | null
          used_count?: number
        }
        Update: {
          code?: string
          created_at?: string
          created_by?: string
          description?: string | null
          discount_type?: string
          discount_value?: number | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          usage_limit?: number | null
          used_count?: number
        }
        Relationships: []
      }
      promo_memberships: {
        Row: {
          expires_at: string
          granted_at: string
          granted_by: string
          id: string
          membership_id: string | null
          notes: string | null
          promo_code_id: string | null
          reason: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          expires_at: string
          granted_at?: string
          granted_by: string
          id?: string
          membership_id?: string | null
          notes?: string | null
          promo_code_id?: string | null
          reason: string
          user_id: string
        }
        Update: {
          expires_at?: string
          granted_at?: string
          granted_by?: string
          id?: string
          membership_id?: string | null
          notes?: string | null
          promo_code_id?: string | null
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promo_memberships_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "memberships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "promo_memberships_promo_code_id_fkey"
            columns: ["promo_code_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      push_tokens: {
        Row: {
          created_at: string
          id: string
          platform: string
          token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          platform?: string
          token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      rating_prompts: {
        Row: {
          business_id: string
          created_at: string
          dismissed: boolean
          id: string
          prompt_after: string
          prompted_at: string | null
          redemption_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          created_at?: string
          dismissed?: boolean
          id?: string
          prompt_after: string
          prompted_at?: string | null
          redemption_id: string
          user_id: string
        }
        Update: {
          business_id?: string
          created_at?: string
          dismissed?: boolean
          id?: string
          prompt_after?: string
          prompted_at?: string | null
          redemption_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rating_prompts_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rating_prompts_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rating_prompts_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rating_prompts_redemption_id_fkey"
            columns: ["redemption_id"]
            isOneToOne: true
            referencedRelation: "offer_redemptions"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_codes: {
        Row: {
          code: string
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          created_at: string
          id: string
          referral_code: string
          referred_user_id: string
          referrer_user_id: string
          reward_given_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          referral_code: string
          referred_user_id: string
          referrer_user_id: string
          reward_given_at?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          referral_code?: string
          referred_user_id?: string
          referrer_user_id?: string
          reward_given_at?: string | null
          status?: string
        }
        Relationships: []
      }
      sent_birthday_offers: {
        Row: {
          business_id: string
          discount_type: string
          discount_value: number
          expires_at: string | null
          id: string
          message: string
          owner_name: string | null
          owner_user_id: string
          pet_id: string
          pet_name: string
          redeemed_at: string | null
          redeemed_by_business_id: string | null
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          business_id: string
          discount_type?: string
          discount_value: number
          expires_at?: string | null
          id?: string
          message: string
          owner_name?: string | null
          owner_user_id: string
          pet_id: string
          pet_name: string
          redeemed_at?: string | null
          redeemed_by_business_id?: string | null
          sent_at?: string
        }
        Update: {
          business_id?: string
          discount_type?: string
          discount_value?: number
          expires_at?: string | null
          id?: string
          message?: string
          owner_name?: string | null
          owner_user_id?: string
          pet_id?: string
          pet_name?: string
          redeemed_at?: string | null
          redeemed_by_business_id?: string | null
          sent_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sent_birthday_offers_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sent_birthday_offers_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sent_birthday_offers_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sent_birthday_offers_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sent_birthday_offers_redeemed_by_business_id_fkey"
            columns: ["redeemed_by_business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sent_birthday_offers_redeemed_by_business_id_fkey"
            columns: ["redeemed_by_business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sent_birthday_offers_redeemed_by_business_id_fkey"
            columns: ["redeemed_by_business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
        ]
      }
      shelter_adoptable_pet_photos: {
        Row: {
          created_at: string
          display_order: number | null
          id: string
          pet_id: string
          photo_url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order?: number | null
          id?: string
          pet_id: string
          photo_url: string
        }
        Update: {
          created_at?: string
          display_order?: number | null
          id?: string
          pet_id?: string
          photo_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "shelter_adoptable_pet_photos_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "shelter_adoptable_pets"
            referencedColumns: ["id"]
          },
        ]
      }
      shelter_adoptable_pets: {
        Row: {
          age: string | null
          breed: string | null
          created_at: string
          description: string | null
          gender: string | null
          id: string
          is_available: boolean
          name: string
          pet_type: string
          photo_url: string | null
          shelter_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age?: string | null
          breed?: string | null
          created_at?: string
          description?: string | null
          gender?: string | null
          id?: string
          is_available?: boolean
          name: string
          pet_type?: string
          photo_url?: string | null
          shelter_id: string
          updated_at?: string
        }
        Update: {
          age?: string | null
          breed?: string | null
          created_at?: string
          description?: string | null
          gender?: string | null
          id?: string
          is_available?: boolean
          name?: string
          pet_type?: string
          photo_url?: string | null
          shelter_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shelter_adoptable_pets_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shelter_adoptable_pets_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shelter_adoptable_pets_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters_public"
            referencedColumns: ["id"]
          },
        ]
      }
      shelter_photos: {
        Row: {
          caption: string | null
          created_at: string
          display_order: number | null
          id: string
          photo_url: string
          shelter_id: string
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          photo_url: string
          shelter_id: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          display_order?: number | null
          id?: string
          photo_url?: string
          shelter_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shelter_photos_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shelter_photos_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shelter_photos_shelter_id_fkey"
            columns: ["shelter_id"]
            isOneToOne: false
            referencedRelation: "shelters_public"
            referencedColumns: ["id"]
          },
        ]
      }
      shelters: {
        Row: {
          address: string | null
          animals_in_care_type: string
          city: string | null
          contact_name: string
          cover_photo_position: number | null
          cover_photo_url: string | null
          created_at: string
          description: string | null
          dogs_helped_count: number | null
          dogs_in_care: string | null
          donation_link: string | null
          email: string
          facebook_url: string | null
          id: string
          instagram_url: string | null
          is_hidden: boolean
          location: string
          logo_url: string | null
          mission_statement: string | null
          phone: string | null
          shelter_name: string
          tiktok_url: string | null
          updated_at: string
          user_id: string | null
          verification_status: Database["public"]["Enums"]["verification_status"]
          verified_at: string | null
          website: string | null
          years_operating: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          animals_in_care_type?: string
          city?: string | null
          contact_name: string
          cover_photo_position?: number | null
          cover_photo_url?: string | null
          created_at?: string
          description?: string | null
          dogs_helped_count?: number | null
          dogs_in_care?: string | null
          donation_link?: string | null
          email: string
          facebook_url?: string | null
          id?: string
          instagram_url?: string | null
          is_hidden?: boolean
          location: string
          logo_url?: string | null
          mission_statement?: string | null
          phone?: string | null
          shelter_name: string
          tiktok_url?: string | null
          updated_at?: string
          user_id?: string | null
          verification_status?: Database["public"]["Enums"]["verification_status"]
          verified_at?: string | null
          website?: string | null
          years_operating?: string | null
        }
        Update: {
          address?: string | null
          animals_in_care_type?: string
          city?: string | null
          contact_name?: string
          cover_photo_position?: number | null
          cover_photo_url?: string | null
          created_at?: string
          description?: string | null
          dogs_helped_count?: number | null
          dogs_in_care?: string | null
          donation_link?: string | null
          email?: string
          facebook_url?: string | null
          id?: string
          instagram_url?: string | null
          is_hidden?: boolean
          location?: string
          logo_url?: string | null
          mission_statement?: string | null
          phone?: string | null
          shelter_name?: string
          tiktok_url?: string | null
          updated_at?: string
          user_id?: string | null
          verification_status?: Database["public"]["Enums"]["verification_status"]
          verified_at?: string | null
          website?: string | null
          years_operating?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          price_id: string | null
          product_id: string | null
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string | null
          product_id?: string | null
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          price_id?: string | null
          product_id?: string | null
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      support_conversations: {
        Row: {
          category: string | null
          created_at: string
          id: string
          metadata: Json | null
          priority: string
          resolved_at: string | null
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          priority?: string
          resolved_at?: string | null
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          metadata?: Json | null
          priority?: string
          resolved_at?: string | null
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      support_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          is_read: boolean
          sender_id: string | null
          sender_type: string
        }
        ComputedFields: never
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          is_read?: boolean
          sender_id?: string | null
          sender_type: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          is_read?: boolean
          sender_id?: string | null
          sender_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "support_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          achievement_data: Json | null
          achievement_type: string
          id: string
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_data?: Json | null
          achievement_type: string
          id?: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          achievement_data?: Json | null
          achievement_type?: string
          id?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_activity_tracking: {
        Row: {
          activity_data: Json | null
          activity_type: string
          created_at: string
          id: string
          page_path: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_data?: Json | null
          activity_type: string
          created_at?: string
          id?: string
          page_path?: string | null
          user_id: string
        }
        Update: {
          activity_data?: Json | null
          activity_type?: string
          created_at?: string
          id?: string
          page_path?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vaccination_reminders: {
        Row: {
          created_at: string
          id: string
          owner_user_id: string
          pet_health_record_id: string
          reminder_date: string
          reminder_sent: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          owner_user_id: string
          pet_health_record_id: string
          reminder_date: string
          reminder_sent?: boolean
        }
        Update: {
          created_at?: string
          id?: string
          owner_user_id?: string
          pet_health_record_id?: string
          reminder_date?: string
          reminder_sent?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "vaccination_reminders_pet_health_record_id_fkey"
            columns: ["pet_health_record_id"]
            isOneToOne: false
            referencedRelation: "pet_health_records"
            referencedColumns: ["id"]
          },
        ]
      }
      verification_attempts: {
        Row: {
          attempted_member_id: string
          business_id: string
          created_at: string
          id: string
          ip_address: string | null
          success: boolean
        }
        ComputedFields: never
        Insert: {
          attempted_member_id: string
          business_id: string
          created_at?: string
          id?: string
          ip_address?: string | null
          success?: boolean
        }
        Update: {
          attempted_member_id?: string
          business_id?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          success?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "verification_attempts_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "verification_attempts_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_directory"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "verification_attempts_business_id_fkey"
            columns: ["business_id"]
            isOneToOne: false
            referencedRelation: "businesses_public"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      businesses_directory: {
        Row: {
          address: string | null
          business_name: string | null
          categories: string[] | null
          category: Database["public"]["Enums"]["business_category"] | null
          city: string | null
          created_at: string | null
          description: string | null
          facebook_url: string | null
          google_maps_url: string | null
          id: string | null
          instagram_url: string | null
          logo_url: string | null
          tiktok_url: string | null
          updated_at: string | null
          verification_status:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          business_name?: string | null
          categories?: string[] | null
          category?: Database["public"]["Enums"]["business_category"] | null
          city?: string | null
          created_at?: string | null
          description?: string | null
          facebook_url?: string | null
          google_maps_url?: string | null
          id?: string | null
          instagram_url?: string | null
          logo_url?: string | null
          tiktok_url?: string | null
          updated_at?: string | null
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          business_name?: string | null
          categories?: string[] | null
          category?: Database["public"]["Enums"]["business_category"] | null
          city?: string | null
          created_at?: string | null
          description?: string | null
          facebook_url?: string | null
          google_maps_url?: string | null
          id?: string | null
          instagram_url?: string | null
          logo_url?: string | null
          tiktok_url?: string | null
          updated_at?: string | null
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      businesses_public: {
        Row: {
          address: string | null
          business_name: string | null
          categories: string[] | null
          category: Database["public"]["Enums"]["business_category"] | null
          city: string | null
          created_at: string | null
          description: string | null
          email: string | null
          facebook_url: string | null
          google_maps_url: string | null
          id: string | null
          instagram_url: string | null
          logo_url: string | null
          phone: string | null
          tiktok_url: string | null
          updated_at: string | null
          verification_status:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          business_name?: string | null
          categories?: string[] | null
          category?: Database["public"]["Enums"]["business_category"] | null
          city?: string | null
          created_at?: string | null
          description?: string | null
          email?: string | null
          facebook_url?: string | null
          google_maps_url?: string | null
          id?: string | null
          instagram_url?: string | null
          logo_url?: string | null
          phone?: string | null
          tiktok_url?: string | null
          updated_at?: string | null
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at?: string | null
          website?: string | null
        }
        Update: {
          address?: string | null
          business_name?: string | null
          categories?: string[] | null
          category?: Database["public"]["Enums"]["business_category"] | null
          city?: string | null
          created_at?: string | null
          description?: string | null
          email?: string | null
          facebook_url?: string | null
          google_maps_url?: string | null
          id?: string | null
          instagram_url?: string | null
          logo_url?: string | null
          phone?: string | null
          tiktok_url?: string | null
          updated_at?: string | null
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at?: string | null
          website?: string | null
        }
        Relationships: []
      }
      community_answers_public: {
        Row: {
          author_avatar_url: string | null
          author_is_verified_professional: boolean | null
          author_name: string | null
          author_professional_title: string | null
          content: string | null
          created_at: string | null
          downvotes: number | null
          id: string | null
          is_accepted: boolean | null
          is_anonymous: boolean | null
          is_hidden: boolean | null
          is_mine: boolean | null
          is_verified_pro: boolean | null
          question_id: string | null
          updated_at: string | null
          upvotes: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      community_expert_stats_public: {
        Row: {
          accepted_answers: number | null
          expertise_areas: string[] | null
          id: string | null
          is_verified_professional: boolean | null
          professional_title: string | null
          reputation_score: number | null
          total_answers: number | null
          total_upvotes: number | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      community_questions_public: {
        Row: {
          animal_type: string | null
          author_avatar_url: string | null
          author_name: string | null
          breed_tags: string[] | null
          category_id: string | null
          content: string | null
          created_at: string | null
          helped_count: number | null
          id: string | null
          is_anonymous: boolean | null
          is_featured: boolean | null
          is_hidden: boolean | null
          is_mine: boolean | null
          is_pinned: boolean | null
          pet_id: string | null
          status: string | null
          title: string | null
          updated_at: string | null
          urgency: string | null
          user_id: string | null
          view_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      lost_pet_alerts_public: {
        Row: {
          additional_info: string | null
          alert_type: string | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string | null
          id: string | null
          last_seen_date: string | null
          last_seen_latitude: number | null
          last_seen_location: string | null
          last_seen_longitude: number | null
          microchip_status: string | null
          owner_user_id: string | null
          pet_breed: string | null
          pet_description: string | null
          pet_id: string | null
          pet_name: string | null
          pet_photo_url: string | null
          pet_type: string | null
          resolved_at: string | null
          reward_offered: string | null
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          additional_info?: string | null
          alert_type?: string | null
          contact_email?: never
          contact_phone?: never
          created_at?: string | null
          id?: string | null
          last_seen_date?: string | null
          last_seen_latitude?: number | null
          last_seen_location?: string | null
          last_seen_longitude?: number | null
          microchip_status?: string | null
          owner_user_id?: string | null
          pet_breed?: string | null
          pet_description?: string | null
          pet_id?: string | null
          pet_name?: string | null
          pet_photo_url?: string | null
          pet_type?: string | null
          resolved_at?: string | null
          reward_offered?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          additional_info?: string | null
          alert_type?: string | null
          contact_email?: never
          contact_phone?: never
          created_at?: string | null
          id?: string | null
          last_seen_date?: string | null
          last_seen_latitude?: number | null
          last_seen_location?: string | null
          last_seen_longitude?: number | null
          microchip_status?: string | null
          owner_user_id?: string | null
          pet_breed?: string | null
          pet_description?: string | null
          pet_id?: string | null
          pet_name?: string | null
          pet_photo_url?: string | null
          pet_type?: string | null
          resolved_at?: string | null
          reward_offered?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lost_pet_alerts_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "pets"
            referencedColumns: ["id"]
          },
        ]
      }
      pet_friendly_place_ratings_public: {
        Row: {
          created_at: string | null
          id: string | null
          photo_url: string | null
          photo_url_2: string | null
          place_id: string | null
          rating: number | null
          review_text: string | null
          reviewer_name: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "pet_friendly_place_ratings_place_id_fkey"
            columns: ["place_id"]
            isOneToOne: false
            referencedRelation: "pet_friendly_places"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles_limited: {
        Row: {
          avatar_url: string | null
          full_name: string | null
          preferred_city: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          full_name?: string | null
          preferred_city?: string | null
          user_id?: string | null
        }
        Update: {
          avatar_url?: string | null
          full_name?: string | null
          preferred_city?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      profiles_public: {
        Row: {
          anonymous_handle: string | null
          avatar_url: string | null
          full_name: string | null
          preferred_city: string | null
          user_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      shelters_directory: {
        Row: {
          address: string | null
          city: string | null
          cover_photo_position: number | null
          cover_photo_url: string | null
          created_at: string | null
          description: string | null
          dogs_helped_count: number | null
          dogs_in_care: string | null
          donation_link: string | null
          facebook_url: string | null
          id: string | null
          instagram_url: string | null
          is_hidden: boolean | null
          location: string | null
          logo_url: string | null
          mission_statement: string | null
          shelter_name: string | null
          tiktok_url: string | null
          updated_at: string | null
          verification_status:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at: string | null
          website: string | null
          years_operating: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          cover_photo_position?: number | null
          cover_photo_url?: string | null
          created_at?: string | null
          description?: string | null
          dogs_helped_count?: number | null
          dogs_in_care?: string | null
          donation_link?: string | null
          facebook_url?: string | null
          id?: string | null
          instagram_url?: string | null
          is_hidden?: boolean | null
          location?: string | null
          logo_url?: string | null
          mission_statement?: string | null
          shelter_name?: string | null
          tiktok_url?: string | null
          updated_at?: string | null
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at?: string | null
          website?: string | null
          years_operating?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          cover_photo_position?: number | null
          cover_photo_url?: string | null
          created_at?: string | null
          description?: string | null
          dogs_helped_count?: number | null
          dogs_in_care?: string | null
          donation_link?: string | null
          facebook_url?: string | null
          id?: string | null
          instagram_url?: string | null
          is_hidden?: boolean | null
          location?: string | null
          logo_url?: string | null
          mission_statement?: string | null
          shelter_name?: string | null
          tiktok_url?: string | null
          updated_at?: string | null
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at?: string | null
          website?: string | null
          years_operating?: string | null
        }
        Relationships: []
      }
      shelters_public: {
        Row: {
          address: string | null
          animals_in_care_type: string | null
          city: string | null
          contact_name: string | null
          cover_photo_position: number | null
          cover_photo_url: string | null
          created_at: string | null
          description: string | null
          dogs_helped_count: number | null
          dogs_in_care: string | null
          donation_link: string | null
          email: string | null
          facebook_url: string | null
          id: string | null
          instagram_url: string | null
          is_hidden: boolean | null
          location: string | null
          logo_url: string | null
          mission_statement: string | null
          phone: string | null
          shelter_name: string | null
          tiktok_url: string | null
          updated_at: string | null
          user_id: string | null
          verification_status:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at: string | null
          website: string | null
          years_operating: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          animals_in_care_type?: string | null
          city?: string | null
          contact_name?: string | null
          cover_photo_position?: number | null
          cover_photo_url?: string | null
          created_at?: string | null
          description?: string | null
          dogs_helped_count?: number | null
          dogs_in_care?: string | null
          donation_link?: string | null
          email?: string | null
          facebook_url?: string | null
          id?: string | null
          instagram_url?: string | null
          is_hidden?: boolean | null
          location?: string | null
          logo_url?: string | null
          mission_statement?: string | null
          phone?: string | null
          shelter_name?: string | null
          tiktok_url?: string | null
          updated_at?: string | null
          user_id?: string | null
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at?: string | null
          website?: string | null
          years_operating?: string | null
        }
        Update: {
          address?: string | null
          animals_in_care_type?: string | null
          city?: string | null
          contact_name?: string | null
          cover_photo_position?: number | null
          cover_photo_url?: string | null
          created_at?: string | null
          description?: string | null
          dogs_helped_count?: number | null
          dogs_in_care?: string | null
          donation_link?: string | null
          email?: string | null
          facebook_url?: string | null
          id?: string | null
          instagram_url?: string | null
          is_hidden?: boolean | null
          location?: string | null
          logo_url?: string | null
          mission_statement?: string | null
          phone?: string | null
          shelter_name?: string | null
          tiktok_url?: string | null
          updated_at?: string | null
          user_id?: string | null
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at?: string | null
          website?: string | null
          years_operating?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      business_can_view_membership: {
        Args: { _business_user_id: string; _membership_id: string }
        Returns: boolean
      }
      business_can_view_pet: {
        Args: { _business_user_id: string; _pet_id: string }
        Returns: boolean
      }
      can_edit_pet_birthday: { Args: { _pet_id: string }; Returns: boolean }
      can_view_lost_pet_contact: {
        Args: { alert_id: string; alert_owner_id: string }
        Returns: boolean
      }
      community_answer_display: {
        Args: Record<PropertyKey, never>
        Returns: {
          author_avatar_url: string
          author_is_verified_professional: boolean
          author_name: string
          author_professional_title: string
          content: string
          created_at: string
          downvotes: number
          id: string
          is_accepted: boolean
          is_anonymous: boolean
          is_hidden: boolean
          is_mine: boolean
          is_verified_pro: boolean
          question_id: string
          updated_at: string
          upvotes: number
        }[]
      }
      community_expert_stats_display: {
        Args: Record<PropertyKey, never>
        Returns: {
          accepted_answers: number
          expertise_areas: string[]
          id: string
          is_verified_professional: boolean
          professional_title: string
          reputation_score: number
          total_answers: number
          total_upvotes: number
          updated_at: string
          user_id: string
        }[]
      }
      community_profile_display: {
        Args: Record<PropertyKey, never>
        Returns: {
          anonymous_handle: string
          avatar_url: string
          full_name: string
          preferred_city: string
          user_id: string
        }[]
      }
      community_question_display: {
        Args: Record<PropertyKey, never>
        Returns: {
          animal_type: string
          author_avatar_url: string
          author_name: string
          breed_tags: string[]
          category_id: string
          content: string
          created_at: string
          helped_count: number
          id: string
          is_anonymous: boolean
          is_featured: boolean
          is_hidden: boolean
          is_mine: boolean
          is_pinned: boolean
          pet_id: string
          status: string
          title: string
          updated_at: string
          urgency: string
          user_id: string
          view_count: number
        }[]
      }
      create_family_invite_notification: {
        Args: { _invitee_user_id: string; _share_code: string }
        Returns: undefined
      }
      dispatch_health_reminders: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      generate_member_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_member_share_code: {
        Args: { member_name: string }
        Returns: string
      }
      generate_referral_code: { Args: { user_name: string }; Returns: string }
      generate_share_code: { Args: Record<PropertyKey, never>; Returns: string }
      get_business_customer_names: {
        Args: { _user_ids: string[] }
        Returns: {
          full_name: string
          user_id: string
        }[]
      }
      has_active_subscription: {
        Args: { check_env?: string; user_uuid: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      health_reminder_occurrence: {
        Args: {
          current_time_utc: string
          days_before: number[]
          due_date: string
          interval_type: string
          preferred_time: string
          record_type: string
        }
        Returns: {
          days_until: number
          event_date: string
        }[]
      }
      increment_blog_view: { Args: { _slug: string }; Returns: undefined }
      is_membership_owner: {
        Args: { _membership_id: string; _user_id: string }
        Returns: boolean
      }
      is_membership_shared_with: {
        Args: { _membership_id: string; _user_id: string }
        Returns: boolean
      }
      is_privileged_caller: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      public_city_businesses: {
        Args: Record<PropertyKey, never>
        Returns: {
          business_name: string
          categories: string[]
          category: Database["public"]["Enums"]["business_category"]
          city: string
          description: string
          id: string
          logo_url: string
        }[]
      }
      public_city_directory_businesses: {
        Args: Record<PropertyKey, never>
        Returns: {
          address: string
          business_name: string
          categories: string[]
          category: Database["public"]["Enums"]["business_category"]
          city: string
          description: string
          facebook_url: string
          google_maps_url: string
          id: string
          instagram_url: string
          logo_url: string
          phone: string
          tiktok_url: string
          website: string
        }[]
      }
      user_has_membership_access: {
        Args: { _membership_id: string; _user_id: string }
        Returns: boolean
      }
      user_owns_membership: { Args: { _user_id: string }; Returns: boolean }
      user_redeemed_at_business: {
        Args: { _business_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "member" | "business" | "admin" | "shelter"
      blog_category: "interview" | "guide" | "news" | "story"
      blog_status: "draft" | "published"
      business_category:
        | "trainer"
        | "pet_shop"
        | "hotel"
        | "grooming"
        | "vet"
        | "daycare"
        | "food"
        | "accessories"
        | "other"
        | "physio"
        | "pet_transport"
        | "pet_photography"
        | "dog_walking"
        | "pet_insurance"
        | "pet_cemetery"
        | "pet_food_supplier"
      verification_status: "pending" | "approved" | "rejected"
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
    Enums: {
      app_role: ["member", "business", "admin", "shelter"],
      blog_category: ["interview", "guide", "news", "story"],
      blog_status: ["draft", "published"],
      business_category: [
        "trainer",
        "pet_shop",
        "hotel",
        "grooming",
        "vet",
        "daycare",
        "food",
        "accessories",
        "other",
        "physio",
        "pet_transport",
        "pet_photography",
        "dog_walking",
        "pet_insurance",
        "pet_cemetery",
        "pet_food_supplier",
      ],
      verification_status: ["pending", "approved", "rejected"],
    },
  },
} as const
