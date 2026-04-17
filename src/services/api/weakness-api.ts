import { apiClient } from "@/services/api/client";
import type { WeaknessDashboardResponse } from "@/types/weakness";

export function getWeaknessDashboard(userId: string) {
  const searchParams = new URLSearchParams({ userId });

  return apiClient<WeaknessDashboardResponse>(
    `/weakness-dashboard?${searchParams.toString()}`,
  );
}

