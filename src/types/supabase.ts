export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            users: {
                Row: {
                    id: string
                    email: string
                    full_name: string | null
                    avatar_url: string | null
                    major: string | null
                    university: string | null
                    bio: string | null
                    classes: string[] | null // Array of class tags e.g. ["CSE100", "MATH20C"]
                    is_public: boolean
                    created_at: string
                    streak_days: number
                    total_minutes: number
                }
                Insert: {
                    id: string
                    email: string
                    full_name?: string | null
                    avatar_url?: string | null
                    major?: string | null
                    university?: string | null
                    bio?: string | null
                    classes?: string[] | null
                    is_public?: boolean
                    created_at?: string
                    streak_days?: number
                    total_minutes?: number
                }
                Update: {
                    id?: string
                    email?: string
                    full_name?: string | null
                    avatar_url?: string | null
                    major?: string | null
                    university?: string | null
                    bio?: string | null
                    classes?: string[] | null
                    is_public?: boolean
                    created_at?: string
                    streak_days?: number
                    total_minutes?: number
                }
            }
            study_sessions: {
                Row: {
                    id: string
                    user_id: string
                    subject: string // Could be linked to a 'classes' table or just a string
                    task_description: string | null
                    start_time: string
                    end_time: string | null
                    duration_seconds: number | null
                    focus_length: number // Planned focus length
                    break_length: number // Planned break length
                    mode: 'lock' | 'chill'
                    video_url: string | null
                    thumbnail_url: string | null
                    status: 'active' | 'completed' | 'canceled'
                    created_at: string
                }
                Insert: {
                    id?: string
                    user_id: string
                    subject: string
                    task_description?: string | null
                    start_time?: string
                    end_time?: string | null
                    duration_seconds?: number | null
                    focus_length?: number
                    break_length?: number
                    mode?: 'lock' | 'chill'
                    video_url?: string | null
                    thumbnail_url?: string | null
                    status?: 'active' | 'completed' | 'canceled'
                    created_at?: string
                }
                Update: {
                    id?: string
                    user_id?: string
                    subject?: string
                    task_description?: string | null
                    start_time?: string
                    end_time?: string | null
                    duration_seconds?: number | null
                    focus_length?: number
                    break_length?: number
                    mode?: 'lock' | 'chill'
                    video_url?: string | null
                    thumbnail_url?: string | null
                    status?: 'active' | 'completed' | 'canceled'
                    created_at?: string
                }
            }
            conversations: {
                Row: {
                    id: string
                    is_group: boolean
                    name: string | null // For group chats
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    is_group?: boolean
                    name?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    is_group?: boolean
                    name?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            conversation_participants: {
                Row: {
                    conversation_id: string
                    user_id: string
                    joined_at: string
                }
                Insert: {
                    conversation_id: string
                    user_id: string
                    joined_at?: string
                }
                Update: {
                    conversation_id?: string
                    user_id?: string
                    joined_at?: string
                }
            }
            messages: {
                Row: {
                    id: string
                    conversation_id: string
                    sender_id: string
                    content: string
                    link_session_id: string | null // Optional link to a timelapse/session
                    is_read: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    conversation_id: string
                    sender_id: string
                    content: string
                    link_session_id?: string | null
                    is_read?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    conversation_id?: string
                    sender_id?: string
                    content?: string
                    link_session_id?: string | null
                    is_read?: boolean
                    created_at?: string
                }
            }
            follows: {
                Row: {
                    follower_id: string
                    following_id: string
                    created_at: string
                }
                Insert: {
                    follower_id: string
                    following_id: string
                    created_at?: string
                }
                Update: {
                    follower_id?: string
                    following_id?: string
                    created_at?: string
                }
            }
        }
    }
}
