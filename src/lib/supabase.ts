// Supabase Client Configuration
// Fill in your Supabase credentials from: https://supabase.com/dashboard/project/YOUR_PROJECT/settings/api

import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ⚠️ FILL THESE IN FROM YOUR SUPABASE DASHBOARD
const SUPABASE_URL = 'YOUR_SUPABASE_URL'; // e.g., https://xxxxx.supabase.co
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY'; // The "anon public" key

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});

// Helper to check if Supabase is configured
export const isSupabaseConfigured = () => {
    return !SUPABASE_URL.includes('YOUR_') && !SUPABASE_ANON_KEY.includes('YOUR_');
};

// Database types (for TypeScript)
export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    created_at: string;
                    subscription_status: string;
                    subscription_expires_at: string | null;
                    platform: string | null;
                    store_transaction_id: string | null;
                    enforcement_mode: string;
                    current_streak: number;
                    longest_streak: number;
                    total_time_saved_minutes: number;
                };
                Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at'>;
                Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
            };
            blocked_items: {
                Row: {
                    id: string;
                    user_id: string;
                    item_type: string;
                    item_identifier: string;
                    schedule_enabled: boolean;
                    schedule_start_time: string | null;
                    schedule_end_time: string | null;
                    schedule_days: number[] | null;
                    created_at: string;
                };
                Insert: Omit<Database['public']['Tables']['blocked_items']['Row'], 'id' | 'created_at'>;
                Update: Partial<Database['public']['Tables']['blocked_items']['Insert']>;
            };
            daily_logs: {
                Row: {
                    id: string;
                    user_id: string;
                    log_date: string;
                    blocks_triggered: number;
                    overrides_used: number;
                    time_saved_minutes: number;
                };
                Insert: Omit<Database['public']['Tables']['daily_logs']['Row'], 'id'>;
                Update: Partial<Database['public']['Tables']['daily_logs']['Insert']>;
            };
        };
    };
}
