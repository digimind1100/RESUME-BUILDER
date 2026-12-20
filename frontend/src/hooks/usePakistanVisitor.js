import { useEffect, useState } from "react";

const getCountryCodeFromGeoData = (data) => {
  const detectedCountry =
    data?.country_code ||
    data?.countryCode ||
    data?.country;

  if (detectedCountry) {
    return String(detectedCountry).toUpperCase();
  }

  if (
    data?.country_name === "Pakistan" ||
    data?.countryName === "Pakistan" ||
    data?.timezone === "Asia/Karachi" ||
    data?.currency === "PKR"
  ) {
    return "PK";
  }

  return "";
};

export default function usePakistanVisitor() {
  const [countryCode, setCountryCode] = useState("");
  const [isDetecting, setIsDetecting] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const geoEndpoints = [
      "https://ipapi.co/json/",
      "https://ipwho.is/",
    ];

    const detectCountry = async () => {
      try {
        for (const endpoint of geoEndpoints) {
          try {
            const response = await fetch(endpoint, {
              signal: controller.signal,
            });

            if (!response.ok) continue;

            const data = await response.json();
            const detectedCountry = getCountryCodeFromGeoData(data);

            if (detectedCountry) {
              setCountryCode(detectedCountry);
              return;
            }
          } catch (error) {
            if (error.name === "AbortError") return;

            console.warn("Country detection failed:", error);
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsDetecting(false);
        }
      }
    };

    detectCountry();

    return () => controller.abort();
  }, []);

  return {
    countryCode,
    isDetecting,
    isPakistanVisitor: countryCode === "PK",
  };
}
