"use client";

import { useState } from "react";
import { MapContainer, TileLayer, LayersControl } from "react-leaflet";
import MarkerControl from "../leafletControls/MarkerControl";
import PopUpMarker from "./PopUpMarker";
import LocateMeControl from "../leafletControls/LocateMeControl";
import StartCurrentLocation from "../../lib/StartCurrentLocation";
import CommentForm from "./commentForm";
import "leaflet/dist/leaflet.css";

export default function Map() {
  const [selectedMarker, setSelectedMarker] = useState("quest");

  return (
    <MapContainer
      center={[51.505, -0.09]}
      zoom={13}
      scrollWheelZoom={true}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <PopUpMarker selectedMarker={selectedMarker} />
      <StartCurrentLocation />
      <LocateMeControl />
      <MarkerControl
        selectedMarker={selectedMarker}
        onSelectMarker={setSelectedMarker}
      />
      <CommentForm />
    </MapContainer>
  );
}
