import { useState, useEffect } from "react";
import apiClient from "@/libs/api/axios";

interface Province {
  id: number;
  name: string;
}

interface City {
  id: number;
  name: string;
}

export default function useProvincesAndCities() {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState({
    provinces: true,
    cities: false,
  });
  const [error, setError] = useState<string | null>(null);

  const fetchProvinces = async () => {
    try {
      setLoading((prev) => ({ ...prev, provinces: true }));
      const response = await apiClient.get("/provinces");
      setProvinces(response.data.result.data);
      setError(null);
    } catch (err) {
      setError("حدث خطأ أثناء جلب قائمة المحافظات");
      console.error("Error fetching provinces:", err);
    } finally {
      setLoading((prev) => ({ ...prev, provinces: false }));
    }
  };

  const fetchCities = async (provinceId: number) => {
    if (!provinceId) {
      setCities([]);
      return;
    }

    try {
      setLoading((prev) => ({ ...prev, cities: true }));
      const response = await apiClient.get(`/provinces/${provinceId}/cities`);
      setCities(response.data.result.data);
      setError(null);
    } catch (err) {
      setError("حدث خطأ أثناء جلب قائمة المدن");
      console.error("Error fetching cities:", err);
    } finally {
      setLoading((prev) => ({ ...prev, cities: false }));
    }
  };

  useEffect(() => {
    fetchProvinces();
  }, []);

  return {
    provinces,
    cities,
    loading,
    error,
    fetchCities,
  };
}
