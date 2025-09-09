import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { User } from "@shared/schema";

export function useAuth() {
  const { data: user, isLoading: loading, refetch, error } = useQuery<{ user: User } | null>({
    queryKey: ["/api/me"],
    retry: false,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
    refetchInterval: false,
    throwOnError: false,
  });

  const logout = async () => {
    try {
      await apiRequest("POST", "/api/logout");
      await refetch();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return {
    user: user?.user || null,
    loading,
    refetch,
    logout,
  };
}
