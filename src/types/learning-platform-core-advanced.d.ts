declare module "@learning-platform/core/advanced" {
  /** Minimal client surface hubs rely on after createSupabaseClient. */
  export type LearningPlatformSupabaseClient = {
    auth: {
      getSession: () => Promise<{
        data: { session: { access_token?: string } | null };
      }>;
    };
  };

  export function createSupabaseClient(
    config: { projectUrl: string; publishableKey: string; hubCode: string },
    dependencies?: { createClient?: unknown; client?: unknown; authStorage?: unknown }
  ): LearningPlatformSupabaseClient;
  export function createAuthStorageKey(projectUrl: string, hubCode: string): string;
  export function createFormativeMarkingService(options?: {
    auth?: { isSignedIn?: () => boolean };
    api?: { markFormativeResponse?: (payload: unknown) => Promise<unknown> };
    crypto?: Crypto;
    resolveFormativeContract?: unknown;
  }): {
    markBlock: (input: Record<string, unknown>) => Promise<{
      completed?: boolean;
      correct?: boolean | null;
      status?: string;
      score?: { correct: number; total: number };
      requiresReview?: boolean;
    }>;
  };
}
