// src/types/database.ts
// TypeScript types matching the Supabase schema

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id:               string
          username:         string | null
          full_name:        string | null
          bio:              string | null
          avatar_url:       string | null
          created_at:       string
          updated_at:       string
          total_xp:         number
          level:            number
          current_streak:   number
          longest_streak:   number
          last_active_date: string
          books_completed:  number
          quizzes_passed:   number
          points_balance:   number
          title:            string
        }
        Insert: Partial<Database['public']['Tables']['profiles']['Row']> & { id: string }
        Update: Partial<Database['public']['Tables']['profiles']['Row']>
      }
      bible_books: {
        Row: {
          id:              string
          slug:            string
          name:            string
          testament:       'old' | 'new'
          book_number:     number
          category:        string
          chapters:        number
          is_free:         boolean
          unlock_cost:     number
          summary:         string | null
          key_characters:  string[] | null
          key_events:      string[] | null
          key_lessons:     string[] | null
          timeline_text:   string | null
          xp_reward:       number
          quiz_xp_reward:  number
          created_at:      string
        }
        Insert: Omit<Database['public']['Tables']['bible_books']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['bible_books']['Insert']>
      }
      quizzes: {
        Row: {
          id:            string
          book_id:       string
          question:      string
          options:       string[]
          correct_index: number
          explanation:   string | null
          created_at:    string
        }
        Insert: Omit<Database['public']['Tables']['quizzes']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['quizzes']['Insert']>
      }
      user_progress: {
        Row: {
          id:             string
          user_id:        string
          book_id:        string
          is_unlocked:    boolean
          is_read:        boolean
          read_at:        string | null
          progress_pct:   number
          quiz_passed:    boolean
          quiz_score:     number
          quiz_attempts:  number
          xp_earned:      number
          is_favorited:   boolean
          created_at:     string
          updated_at:     string
        }
        Insert: Omit<Database['public']['Tables']['user_progress']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['user_progress']['Insert']>
      }
      streak_log: {
        Row: {
          id:          string
          user_id:     string
          log_date:    string
          xp_earned:   number
          books_read:  number
          quizzes_done: number
          created_at:  string
        }
        Insert: Omit<Database['public']['Tables']['streak_log']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['streak_log']['Insert']>
      }
      xp_transactions: {
        Row: {
          id:           string
          user_id:      string
          amount:       number
          reason:       string
          reference_id: string | null
          created_at:   string
        }
        Insert: Omit<Database['public']['Tables']['xp_transactions']['Row'], 'id' | 'created_at'>
        Update: never
      }
      badges: {
        Row: {
          id:              string
          slug:            string
          name:            string
          description:     string | null
          icon_emoji:      string | null
          condition_type:  string
          condition_value: number
          xp_reward:       number
          created_at:      string
        }
        Insert: Omit<Database['public']['Tables']['badges']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['badges']['Insert']>
      }
      user_badges: {
        Row: {
          id:        string
          user_id:   string
          badge_id:  string
          earned_at: string
        }
        Insert: Omit<Database['public']['Tables']['user_badges']['Row'], 'id'>
        Update: never
      }
      challenges: {
        Row: {
          id:             string
          title:          string
          description:    string | null
          icon_emoji:     string | null
          challenge_type: string
          target_books:   string[] | null
          target_count:   number
          xp_reward:      number
          badge_id:       string | null
          starts_at:      string | null
          ends_at:        string | null
          is_active:      boolean
          created_at:     string
        }
        Insert: Omit<Database['public']['Tables']['challenges']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['challenges']['Insert']>
      }
      user_challenges: {
        Row: {
          id:           string
          user_id:      string
          challenge_id: string
          progress:     number
          is_completed: boolean
          completed_at: string | null
          xp_earned:    number
          created_at:   string
        }
        Insert: Omit<Database['public']['Tables']['user_challenges']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['user_challenges']['Insert']>
      }
      saved_verses: {
        Row: {
          id:              string
          user_id:         string
          book_id:         string
          verse_reference: string
          verse_text:      string
          note:            string | null
          saved_at:        string
        }
        Insert: Omit<Database['public']['Tables']['saved_verses']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['saved_verses']['Insert']>
      }
    }
    Views: {
      leaderboard: {
        Row: {
          id:              string
          username:        string | null
          full_name:       string | null
          avatar_url:      string | null
          total_xp:        number
          level:           number
          current_streak:  number
          books_completed: number
          title:           string
          rank:            number
        }
      }
    }
    Functions: {
      add_xp: {
        Args: { p_user_id: string; p_amount: number; p_reason: string; p_ref_id?: string }
        Returns: void
      }
      update_streak: {
        Args: { p_user_id: string }
        Returns: number
      }
    }
  }
}

// Convenience type aliases
export type Profile        = Database['public']['Tables']['profiles']['Row']
export type BibleBook      = Database['public']['Tables']['bible_books']['Row']
export type Quiz           = Database['public']['Tables']['quizzes']['Row']
export type UserProgress   = Database['public']['Tables']['user_progress']['Row']
export type StreakLog       = Database['public']['Tables']['streak_log']['Row']
export type XPTransaction  = Database['public']['Tables']['xp_transactions']['Row']
export type Badge          = Database['public']['Tables']['badges']['Row']
export type UserBadge      = Database['public']['Tables']['user_badges']['Row']
export type Challenge      = Database['public']['Tables']['challenges']['Row']
export type UserChallenge  = Database['public']['Tables']['user_challenges']['Row']
export type SavedVerse     = Database['public']['Tables']['saved_verses']['Row']
export type LeaderboardRow = Database['public']['Views']['leaderboard']['Row']

// Extended types with joins
export type BookWithProgress = BibleBook & {
  user_progress?: UserProgress | null
}

export type ChallengeWithProgress = Challenge & {
  user_challenges?: UserChallenge | null
}

export type BadgeWithStatus = Badge & {
  earned: boolean
  earned_at?: string
}
