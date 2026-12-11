import type { AuthUser } from '../types';

const DEMO_USERNAME = 'emilys';
const DEMO_FIRST_NAME = 'Gajanthan';
const DEMO_LAST_NAME = 'Sivaanbu';

export type UserDisplayProfile = {
  firstName: string;
  lastName: string;
  fullName: string;
  initials: string;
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
 * Resolves the UI display name for an authenticated user.
 * Applies the customized demo display name strictly to the DummyJSON demo account (`emilys`)
 * while preserving real user IDs, credentials, tokens, and actual names for all other accounts.
 */
export function getUserDisplayProfile(user: AuthUser | null): UserDisplayProfile {
  if (!user) {
    return {
      firstName: '',
      lastName: '',
      fullName: 'CraveUp User',
      initials: 'U',
    };
  }

  const isDemoAccount = user.username.trim().toLowerCase() === DEMO_USERNAME;
  const firstName = isDemoAccount ? DEMO_FIRST_NAME : user.firstName.trim();
  const lastName = isDemoAccount ? DEMO_LAST_NAME : user.lastName.trim();
  const fullName = `${firstName} ${lastName}`.trim() || user.username;
  const initials = computeInitials(firstName, lastName, user.username);

  return {
    firstName,
    lastName,
    fullName,
    initials,
  };
}
