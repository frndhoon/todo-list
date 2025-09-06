import { useState } from "react";
import { HttpMethod } from "../types/http-method";

type useFetchProps = {
  url: string;
  method: HttpMethod;
};

export const useFetch = ({ url, method }) => {
  if (!url) {
    return new Error("URL not found.");
  }

  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
};
