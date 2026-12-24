import { backend } from "./backend";

export async function signInWithGoogle() {
  const { data, error } = await backend().auth.signIn.social({
    provider: "google",
    callbackURL: `${location.origin}/dashboard`,
  });
  if (error) throw error;
  if (data?.url) location.assign(data.url);
}

export async function getCurrentUser() {
  const { data } = await backend().auth.getSession();
  return data.session?.user ?? null;
}

export const signOut = () => backend().auth.signOut();