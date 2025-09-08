type UseGetResponse<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
};

export { type UseGetResponse };
