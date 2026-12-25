/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import { useEffect, useState } from "react";
import { AxiosRequestConfig, AxiosResponse } from "axios";

export const useApi = <T>(
  config: AxiosRequestConfig,
  initialData?: T,
): {
  data: T | null;
  error: any;
  loading: boolean;
  refetch: () => Promise<void>;
} => {
  const [data, setData] = useState<T | null>(initialData || null);
  const [error, setError] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response: AxiosResponse<T> = await axios(config);
      setData(response.data);
      setError(null);
    } catch (err) {
      setError(err);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [JSON.stringify(config)]);

  return { data, error, loading, refetch: fetchData };
};
