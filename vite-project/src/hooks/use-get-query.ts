import { useQuery } from "@tanstack/react-query";

import { type UseGetQueryResponse } from "../types/api";

type UseGetProps = {
  url: string;
  headers?: { [key: string]: string };
  enabled?: boolean; // React Query의 enabled 옵션 추가
};

export const useGetQuery = <T>({
  url,
  headers,
  enabled = true,
}: UseGetProps): UseGetQueryResponse<T> => {
  const { data, isLoading, error, refetch } = useQuery({
    // 캐싱: url과 headers를 기반으로 고유한 쿼리 키 생성
    queryKey: ["get", url, headers],

    // 데이터 fetching 함수
    queryFn: async () => {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      return response.json();
    },

    // 조건부 실행: url이 있고 enabled가 true일 때만 실행
    enabled: !!url && enabled,

    // 캐싱 옵션들
    staleTime: 5 * 60 * 1000, // 5분간 fresh 상태 유지
    gcTime: 10 * 60 * 1000, // 10분간 캐시 보관 (구 cacheTime)

    // 에러 처리: 자동 재시도 설정
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),

    // 백그라운드에서 자동 refetch
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });

  return {
    data: data ?? null,
    loading: isLoading,
    error: error as Error | null,
    refetch: () => refetch(),
  };
};
