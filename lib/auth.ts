// Backend seam for the real app. Replace these stubs with Amplify Auth (getCurrentUser, signIn, signUp, signOut).
export type AppUser = { id: string; email: string; name: string };

export async function getCurrentUser(): Promise<AppUser | null> {
  return null;
}
