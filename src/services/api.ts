import { supabase } from "@/lib/supabase"
import type { Database } from "@/types/supabase"

type Profile = Database['public']['Tables']['users']['Row']
type Session = Database['public']['Tables']['study_sessions']['Row']
type Conversation = Database['public']['Tables']['conversations']['Row']
type Message = Database['public']['Tables']['messages']['Row']

/**
 * AUTH & PROFILE
 */
export const AuthService = {
    // POST /api/auth/login
    async signInWithEmail(email: string) {
        // return supabase.auth.signInWithOtp({ email })
        console.log("Mock: SignIn Email", email)
        return { error: null }
    },
    async signInWithGoogle() {
        // return supabase.auth.signInWithOAuth({ provider: 'google' })
        console.log("Mock: Google Sign In")
    },
    async signOut() {
        // return supabase.auth.signOut()
        console.log("Mock: Sign Out")
    },
    // POST /api/auth/signup
    async signUp(email: string, password: string, profileData: Partial<Profile>) {
        /*
        const { data, error } = await supabase.auth.signUp({ email, password })
        if (data.user) {
             await supabase.from('users').insert({ id: data.user.id, email, ...profileData })
        }
        return { data, error }
        */
        console.log("Mock: Signup", email, profileData)
        return { data: { user: { id: "new_user" } }, error: null }
    }
}

export const ProfileService = {
    // GET /api/profile/me
    async getMe() {
        // const { data: { user } } = await supabase.auth.getUser()
        // return supabase.from('users').select('*').eq('id', user.id).single()
        console.log("Mock: Get Me")
        return { data: { id: "user_123", full_name: "Alex", total_minutes: 120, streak_days: 5 }, error: null }
    },
    // PATCH /api/profile/me
    async updateMe(updates: Partial<Profile>) {
        // const { data: { user } } = await supabase.auth.getUser()
        // return supabase.from('users').update(updates).eq('id', user.id)
        console.log("Mock: Update Me", updates)
        return { error: null }
    }
}

/**
 * POMODORO & SESSIONS
 */
export const SessionService = {
    // POST /api/sessions
    async startSession(details: { subject: string, focusLength: number, breakLength: number, mode: 'lock' | 'chill' }) {
        // const { data: { user } } = await supabase.auth.getUser()
        // return supabase.from('study_sessions').insert({ ...details, user_id: user.id, start_time: new Date(), status: 'active' }).select().single()
        console.log("Mock: Start Session", details)
        return { data: { id: "session_new", ...details, start_time: new Date().toISOString() }, error: null }
    },

    // PATCH /api/sessions/:id/end
    async endSession(sessionId: string, status: 'completed' | 'canceled') {
        const endTime = new Date()
        // Calculate duration...
        // return supabase.from('study_sessions').update({ status, end_time: endTime }).eq('id', sessionId)
        console.log("Mock: End Session", sessionId, status)
        return { error: null }
    },

    // GET /api/sessions/me
    async getMyRecentSessions() {
        // const { data: { user } } = await supabase.auth.getUser()
        // return supabase.from('study_sessions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10)
        console.log("Mock: Get Recent Sessions")
        return { data: [], error: null }
    },

    // POST /api/sessions/:id/video
    async uploadRecording(sessionId: string, videoBlob: Blob) {
        // const { data, error } = await supabase.storage.from('timelapses').upload(`${sessionId}.webm`, videoBlob)
        // const publicUrl = supabase.storage.from('timelapses').getPublicUrl(`${sessionId}.webm`).data.publicUrl
        // await supabase.from('study_sessions').update({ video_url: publicUrl }).eq('id', sessionId)
        console.log("Mock: Upload Video", videoBlob.size)
        return { error: null }
    }
}

/**
 * SOCIAL & FEED
 */
export const SocialService = {
    // GET /api/status/feed
    async getFeed() {
        // Complex query: select sessions where user_id is in (follows) OR subject in (my_classes)
        console.log("Mock: Get Social Feed")
        return { data: [], error: null }
    },

    // POST /api/status - Handled via Start/End Session naturally, or explicit update
    async updateStatus(subject: string, isStudying: boolean) {
        console.log("Mock: Update Status", subject, isStudying)
    },

    // GET /api/users/search?query=
    async searchUsers(query: string) {
        // return supabase.from('users').select('*').ilike('full_name', `%${query}%`)
        console.log("Mock: Search Users", query)
        return { data: [], error: null }
    }
}

/**
 * CHAT
 */
export const ChatService = {
    // POST /api/conversations
    async createConversation(participantIds: string[]) {
        // 1. Create conversation
        // 2. Add participants
        console.log("Mock: Create Conversation", participantIds)
        return { data: { id: "conv_123" }, error: null }
    },

    // GET /api/conversations
    async getMyConversations() {
        // Join conversations with participants/last message
        console.log("Mock: Get Conversations")
        return { data: [], error: null }
    },

    // GET /api/conversations/:id/messages
    async getMessages(conversationId: string, page = 0) {
        // return supabase.from('messages').select('*').eq('conversation_id', conversationId).range(...)
        console.log("Mock: Get Messages", conversationId)
        return { data: [], error: null }
    },

    // POST /api/conversations/:id/messages
    async sendMessage(conversationId: string, content: string, linkSessionId?: string) {
        // return supabase.from('messages').insert({ conversation_id: conversationId, content, link_session_id: linkSessionId })
        console.log("Mock: Send Message", conversationId, content)
        return { error: null }
    }
}
