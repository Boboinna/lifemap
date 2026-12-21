// Per-account data adapter backed by localStorage. Replace with Amplify Data (DynamoDB) and S3 uploads later.
const PREFIX = "lifemap.demo.account.v1:";

export const storage = {
  load(email: string): Record<string, unknown> | null {
    try {
      const raw = localStorage.getItem(PREFIX + email);
      return raw ? (JSON.parse(raw) as Record<string, unknown>) : null;
    } catch {
      return null;
    }
  },
  save(email: string, state: unknown): boolean {
    try {
      localStorage.setItem(PREFIX + email, JSON.stringify(state));
      return true;
    } catch {
      return false;
    }
  },
};
