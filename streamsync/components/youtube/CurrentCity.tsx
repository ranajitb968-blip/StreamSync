"use client";

import { useEffect, useState } from "react";

export default function CurrentCity() {
  const [city, setCity] = useState("Detecting...");

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
          );

          const data = await res.json();

          const currentCity =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "Unknown";

          setCity(currentCity);
        } catch (error) {
          setCity("Location Error");
        }
      },
      () => {
        setCity("Permission Denied");
      }
    );
  }, []);

  return (
    <div className="text-lg font-semibold">
      📍 Current City: {city}
    </div>
  );
}