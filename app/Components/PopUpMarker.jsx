import { useState } from "react";
import { Marker, Popup, useMapEvents } from "react-leaflet";
import { divIcon } from "leaflet";
import { markerTypes } from "./markerMenu";

export default function PopUpMarker({ selectedMarker }) {
  const [markers, setMarkers] = useState({});
  useMapEvents({
    click(event) {
      setMarkers((existingMarkers) => ({
        ...existingMarkers,
        [selectedMarker]: {
          position: event.latlng,
          text: existingMarkers[selectedMarker]?.text ?? "",
        },
      }));
    },
  });

  function updateMarkerText(markerId, text) {
    setMarkers((existingMarkers) => ({
      ...existingMarkers,
      [markerId]: { ...existingMarkers[markerId], text },
    }));
  }

  function removeMarker(markerId) {
    setMarkers((existingMarkers) => {
      const remainingMarkers = { ...existingMarkers };
      delete remainingMarkers[markerId];
      return remainingMarkers;
    });
  }

  return (
    <>
      {markerTypes.map((markerType) => {
        const marker = markers[markerType.id];
        if (!marker) return null;

        const icon = divIcon({
          className: "quest-map-div-icon",
          html: `<span class="quest-marker-badge" style="--marker-color: ${markerType.color}"><span>${markerType.symbol}</span></span>`,
          iconSize: [36, 36],
          iconAnchor: [18, 36],
          popupAnchor: [0, -32],
        });

        return (
          <Marker key={markerType.id} position={marker.position} icon={icon}>
            <Popup>
              <div className="w-[min(260px,calc(100vw-80px))]">
                <p className="mb-2 font-semibold">{markerType.label}</p>
                <p className="mb-3 text-xs">
                  <span className="block font-medium text-map-navy/70">
                    Coordinates
                  </span>
                  <span className="font-mono tabular-nums">
                    {marker.position.lat.toFixed(5)},{" "}
                    {marker.position.lng.toFixed(5)}
                  </span>
                </p>
                <label
                  htmlFor={`marker-text-${markerType.id}`}
                  className="mb-1 block text-sm"
                >
                  Add text
                </label>
                <textarea
                  id={`marker-text-${markerType.id}`}
                  value={marker.text}
                  onChange={(event) =>
                    updateMarkerText(markerType.id, event.target.value)
                  }
                  placeholder="Write something about this marker"
                  rows={4}
                  className="w-full resize-y rounded border p-2 text-sm"
                />
                <button
                  type="button"
                  disabled
                  title="Database saving will be connected later"
                  className="mt-2 w-full cursor-not-allowed rounded bg-forest-green/50 px-3 py-2 text-sm font-semibold text-white"
                >
                  Save marker (coming soon)
                </button>
                <button
                  type="button"
                  onClick={() => removeMarker(markerType.id)}
                  className="mt-2 w-full rounded bg-danger px-3 py-2 text-sm font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger"
                >
                  Remove marker
                </button>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
}
