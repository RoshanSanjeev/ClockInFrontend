# Backend Integration Guide

This frontend is designed to be connected to a Node.js + Supabase backend. Below is the architecture and integration points.

## Technology Stack

- **Frontend**: Next.js 14, Tailwind CSS, Shadcn UI, Lucide React
- **Backend (Target)**: Node.js, Supabase (Auth, Postgres, Storage)

## Architecture

The frontend communicates with the backend via the Service Layer defined in `src/services/api.ts`.
Direct Supabase calls are abstracted here to allow for easy swapping or middleware injection.

### 1. Database Schema

The frontend uses types generated from the expected database schema. See `src/types/supabase.ts`.

**Core Tables:**
- `users`: Profiles with major, classes, bio.
- `study_sessions`: Detailed session log with planned focus/break lengths and mode.
- `conversations`: Group/Direct chat metadata.
- `conversation_participants`: Join table for chats.
- `messages`: Chat messages with optional links to sessions.
- `follows`: Social graph.

### 2. Service Layer (API)

We have mapped the following conceptual routes to `src/services/api.ts`:

**Auth & Profile** (`AuthService`, `ProfileService`):
- `signInWithEmail`, `signInWithGoogle` (POST /api/auth/login)
- `signUp` (POST /api/auth/signup) - *Backend needs to implement trigger for profile creation.*
- `getMe` (GET /api/profile/me)
- `updateMe` (PATCH /api/profile/me)

**Sessions & Timelapse** (`SessionService`):
- `startSession` (POST /api/sessions)
- `endSession` (PATCH /api/sessions/:id/end)
- `getMyRecentSessions` (GET /api/sessions/me)
- `uploadRecording` (POST /api/sessions/:id/video) - *Uses Supabase Storage bucket 'timelapses'.*

**Social & Feed** (`SocialService`):
- `getFeed` (GET /api/status/feed)
- `searchUsers` (GET /api/users/search)
- `updateStatus` (POST /api/status)

**Chat** (`ChatService`):
- `createConversation` (POST /api/conversations)
- `getMyConversations` (GET /api/conversations)
- `getMessages` (GET /api/conversations/:id/messages)
- `sendMessage` (POST /api/conversations/:id/messages)

## Directory Structure

- `src/app`: Routes (Next.js App Router).
- `src/components`: UI Components (Shadcn + Custom).
- `src/lib`: Utilities and Supabase client init.
- `src/services`: API abstraction layer.
- `src/types`: TypeScript definitions (DB schema).

## Running Locally

1. `npm install`
2. `npm run dev`
