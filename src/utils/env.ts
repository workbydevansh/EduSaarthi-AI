function normalizeUrl(value: string) {
  return value.replace(/\/+$/, "");
}

export const env = {
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "EduSaarthi AI",
  apiBaseUrl: normalizeUrl(
    process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000",
  ),
  defaultLanguage: process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE ?? "hinglish",
  demoUserId: process.env.NEXT_PUBLIC_DEMO_USER_ID ?? "demo-user",
};
