import { useState } from "react";

export default function useLocation() {
  const [myLocation, setMyLocation] = useState(null);
  const [locationError, setLocationError] = useState("");

  const getMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setMyLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });

        setLocationError("");
      },
      () => {
        setLocationError("Location permission denied.");
      },
    );
  };

  return {
    myLocation,
    locationError,
    getMyLocation,
  };
}
