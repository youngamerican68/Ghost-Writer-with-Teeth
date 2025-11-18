import { cookies } from 'next/headers';
import { v4 as uuidv4 } from 'uuid';
import { UserSession } from './types';

// TODO: Replace this in-memory store with a real database (e.g., Prisma with PostgreSQL)
// This is a simple implementation for MVP purposes
// In production, use Redis, PostgreSQL, or another persistent store

// In-memory session store (will reset on server restart)
const sessionStore = new Map<string, UserSession>();

const SESSION_COOKIE_NAME = 'ghostwriter_session';

// Get or create a session for the current user
export async function getOrCreateSession(): Promise<UserSession> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (sessionId && sessionStore.has(sessionId)) {
    return sessionStore.get(sessionId)!;
  }

  // Create new session
  const newSession: UserSession = {
    id: uuidv4(),
    isPro: false,
    freeAnalysisUsed: false,
    createdAt: new Date().toISOString(),
  };

  sessionStore.set(newSession.id, newSession);

  return newSession;
}

// Update session (e.g., after using free analysis or upgrading to pro)
export async function updateSession(session: UserSession): Promise<void> {
  sessionStore.set(session.id, session);
}

// Mark free analysis as used
export async function markFreeAnalysisUsed(sessionId: string): Promise<void> {
  const session = sessionStore.get(sessionId);
  if (session) {
    session.freeAnalysisUsed = true;
    sessionStore.set(sessionId, session);
  }
}

// Upgrade session to pro
export async function upgradeToProById(sessionId: string): Promise<void> {
  const session = sessionStore.get(sessionId);
  if (session) {
    session.isPro = true;
    sessionStore.set(sessionId, session);
  }
}

// Check if user can perform analysis
export async function canPerformAnalysis(sessionId: string): Promise<{
  allowed: boolean;
  reason?: string;
}> {
  const session = sessionStore.get(sessionId);

  if (!session) {
    return { allowed: false, reason: 'Session not found' };
  }

  if (session.isPro) {
    return { allowed: true };
  }

  if (!session.freeAnalysisUsed) {
    return { allowed: true };
  }

  return {
    allowed: false,
    reason: 'Free analysis used. Please upgrade to continue.',
  };
}

// Get session by ID
export async function getSessionById(sessionId: string): Promise<UserSession | null> {
  return sessionStore.get(sessionId) || null;
}

// TODO: Add these functions when integrating with a real database:
// - findUserByEmail(email: string): Promise<User | null>
// - createUser(email: string): Promise<User>
// - updateUserProStatus(userId: string, isPro: boolean): Promise<void>
// - getAnalysisHistory(userId: string): Promise<DocumentAnalysis[]>
// - saveAnalysis(analysis: DocumentAnalysis): Promise<void>
