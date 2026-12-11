import type { AuthUser } from '../types';

const DUMMYJSON_DEMO_USERNAME = 'emilys';

/**
 * Display-profile alias applied strictly to the DummyJSON demo account (`emilys`)
 * paired with the `gajanthan` / `Gajanthan@123` demo login credential alias.
 * These are demo aliases — not newly registered DummyJSON credentials — and apply
 * consistently after both fresh login and startup `/auth/me` session restoration.
 */
const DEMO_DISPLAY_PROFILE = {
  firstName: 'Gajanthan',
  lastName: 'Sivaanbu',
  username: 'gajanthan',
  email: 'gajanthan.sivaanbu@example.com',
} as const;

export type UserDisplayProfile = {
  firstName: string;
  lastName: string;
  fullName: string;
  username: string;
  email?: string;
  initials: string;
  avatarUrl?: string;
};

function computeInitials(firstName: string, lastName: string, username?: string): string {
  const first = firstName.trim().charAt(0);
  const last = lastName.trim().charAt(0);
  const combined = `${first}${last}`.toUpperCase();
  if (combined.length > 0) {
    return combined;
  }
  return username?.trim().charAt(0).toUpperCase() || 'U';
}

/**
 * Resolves display profile details for an authenticated user.
 * Applies the demo profile alias strictly to the DummyJSON demo account (`emilys`)
 * while preserving real user IDs, tokens, and actual profile details for all other accounts.
 */
export function getUserDisplayProfile(user: AuthUser | null): UserDisplayProfile {
  if (!user) {
    return {
      firstName: '',
      lastName: '',
      fullName: 'CraveUp User',
      username: '',
      initials: 'U',
    };
  }

  const isDemoAccount = user.username.trim().toLowerCase() === DUMMYJSON_DEMO_USERNAME;

  if (isDemoAccount) {
    return {
      firstName: DEMO_DISPLAY_PROFILE.firstName,
      lastName: DEMO_DISPLAY_PROFILE.lastName,
      fullName: `${DEMO_DISPLAY_PROFILE.firstName} ${DEMO_DISPLAY_PROFILE.lastName}`,
      username: DEMO_DISPLAY_PROFILE.username,
      email: DEMO_DISPLAY_PROFILE.email,
      initials: 'GS',
      // Omit remote DummyJSON avatar so the GS initials avatar renders for the demo alias.
      avatarUrl: undefined,
    };
  }

  const firstName = user.firstName.trim();
  const lastName = user.lastName.trim();
  const fullName = `${firstName} ${lastName}`.trim() || user.username;
  const initials = computeInitials(firstName, lastName, user.username);

  return {
    firstName,
    lastName,
    fullName,
    username: user.username,
    ...(user.email ? { email: user.email } : {}),
    initials,
    ...(user.image ? { avatarUrl: user.image } : {}),
  };
}
