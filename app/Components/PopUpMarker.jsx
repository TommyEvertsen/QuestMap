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
          <Marker
            key={markerType.id}
            position={marker.position}
            icon={icon}
          >
            <Popup>
              <div className="min-w-[180px]">
                <p className="mb-2 font-semibold">{markerType.label}</p>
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
              </div>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
}
