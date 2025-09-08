type UseGetResponse<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
};

type UseGetQueryResponse<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void; // 수동 재호출 기능 추가
};

export { type UseGetResponse, type UseGetQueryResponse };
