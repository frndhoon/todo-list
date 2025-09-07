import { useState, useEffect, useCallback } from "react";

type UseGetProps = {
  url: string;
  headers?: { [key: string]: string }; // Record<string, string>과 동일
};

type UseGetResponse<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
};

export const useGet = <T>({ url, headers }: UseGetProps): UseGetResponse<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  // url, headers가 변경될 때마다 새로운 함수 객체 참조
  // 변경되지 않는다면, getData의 내부 로직이 변경된 건 없으므로 원래의 함수 객체 참조
  const getData = useCallback(async () => {
    // URL이 없으면 실행하지 않음
    if (!url) return;

    setData(null);
    setLoading(true);
    setError(null);

    try {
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

      const result = await response.json();
      setData(result);
      setLoading(false);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error("Unknown Error occurred")
      );
      setLoading(false);
    }
  }, [url, headers]);

  // getData가 변경될 때마다 실행
  useEffect(() => {
    // enabled가 true이고 url이 있을 때만 실행
    getData();
  }, [getData]);

  return { data, loading, error };
};
