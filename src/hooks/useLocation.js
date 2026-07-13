import { useState } from "react";

export default function useLocation() {
  const [myLocation, setMyLocation] = useState(null);
  const [locationError, setLocationError] = useState("");

  const [nearbyOnly, setNearbyOnly] = useState(false);

  const [radiusKm, setRadiusKm] = useState(5);

  const findMyLocation = () => {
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

        setNearbyOnly(true);

        setLocationError("");
      },
      () => {
        setLocationError("Location permission denied.");
      },
    );
  };

  const clearNearbyFilter = () => {
    setNearbyOnly(false);
  };

  return {
    myLocation,

    nearbyOnly,

    radiusKm,

    locationError,

    findMyLocation,

    clearNearbyFilter,

    setRadiusKm,
  };
}
