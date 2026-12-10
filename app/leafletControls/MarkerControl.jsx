"use client";

import { useEffect, useRef } from "react";
import { DomEvent } from "leaflet";
import MarkerMenu from "../Components/markerMenu";

export default function MarkerControl({ selectedMarker, onSelectMarker }) {
  const controlRef = useRef(null);

  useEffect(() => {
    const control = controlRef.current;
    if (!control) return;

    DomEvent.disableClickPropagation(control);
    DomEvent.disableScrollPropagation(control);
  }, []);

  return (
    <div ref={controlRef} className="absolute bottom-4 left-4 z-[1000]">
      <MarkerMenu
        selectedMarker={selectedMarker}
        onSelectMarker={onSelectMarker}
      />
    </div>
  );
}
