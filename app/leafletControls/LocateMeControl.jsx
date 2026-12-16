"use client";

import { useEffect, useRef, useState } from "react";
import { DomEvent } from "leaflet";
import { useMap } from "react-leaflet";

export default function LocateMeControl() {
  const map = useMap();
  const controlRef = useRef(null);
  const [coordinates, setCoordinates] = useState(null);
  const [locationStatus, setLocationStatus] = useState("idle");

  useEffect(() => {
    const control = controlRef.current;
    if (control) {
      DomEvent.disableClickPropagation(control);
      DomEvent.disableScrollPropagation(control);
    }
  }, []);

  useEffect(() => {
    const handleLocationFound = (event) => {
      setCoordinates(event.latlng);
      setLocationStatus("found");
    };
    const handleLocationError = () => {
      setLocationStatus("unavailable");
    };

    map.on("locationfound", handleLocationFound);
    map.on("locationerror", handleLocationError);

    return () => {
      map.off("locationfound", handleLocationFound);
      map.off("locationerror", handleLocationError);
    };
  }, [map]);

  const handleLocate = () => {
    setLocationStatus("locating");
    if (!navigator.geolocation) {
      setLocationStatus("unavailable");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const latlng = {
          lat: coords.latitude,
          lng: coords.longitude,
        };
        setCoordinates(latlng);
        setLocationStatus("found");
        map.flyTo(latlng, Math.min(map.getZoom(), 16));
      },
      () => setLocationStatus("unavailable"),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  };

  const statusText = {
    idle: "Click to show location",
    locating: "Finding location...",
    unavailable: "Location unavailable",
  }[locationStatus];

  return (
    <div
      ref={controlRef}
      className="absolute right-2 top-2 z-[1000] flex max-w-[calc(100vw-16px)] flex-col items-center gap-1 sm:right-4 sm:top-4"
    >
      <button
        type="button"
        onClick={handleLocate}
        className="cursor-pointer rounded bg-white px-3 py-2 text-xl shadow hover:bg-gray-100"
        aria-label="Locate me"
        title="Locate me"
      >
        📍
      </button>
      <div
        aria-live="polite"
        className="max-w-full break-all rounded bg-white/95 px-2 py-1 text-center text-[10px] text-map-navy shadow sm:text-xs"
      >
        {coordinates ? (
          <span className="font-mono tabular-nums">
            {coordinates.lat.toFixed(5)}, {coordinates.lng.toFixed(5)}
          </span>
        ) : (
          statusText
        )}
      </div>
    </div>
  );
}
