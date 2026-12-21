// Local session adapter. Replace with Amplify Auth (signIn, signUp, signOut, getCurrentUser) in the backend phase.
export type Session = { email: string };
const KEY = "lifemap.demo.session.v1";

export const auth = {
  key: (email: string) => email.trim().toLowerCase(),
  getSession(): Session | null {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as Session) : null;
    } catch {
      return null;
    }
  },
  set(email: string) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ email }));
    } catch {}
  },
  clear() {
    try {
      localStorage.removeItem(KEY);
    } catch {}
  },
};
