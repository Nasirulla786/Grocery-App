"use client";

import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icon in Next.js (bundler breaks Leaflet's default icon paths)
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

const DEFAULT_CENTER: [number, number] = [20.5937, 78.9629]; // India fallback

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
}

interface CheckoutMapProps {
  position: [number, number] | undefined;
  loading?: boolean;
}

export default function CheckoutMap({ position, loading }: CheckoutMapProps) {
  const center = position ?? DEFAULT_CENTER;

  if (loading) {
    return (
      <div className="w-full h-64 rounded-2xl overflow-hidden bg-lime-50 border border-lime-200 flex items-center justify-center">
        <p className="text-lime-700 text-sm">Getting your location...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-64 rounded-2xl overflow-hidden z-0">
      <MapContainer
        key={position ? position.join(",") : "default"}
        center={center}
        zoom={13}
        scrollWheelZoom={true}
        className="w-full h-full rounded-2xl"
        style={{ minHeight: 256 }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <Marker position={center} icon={DefaultIcon}>
          <Popup>{position ? "Your current location" : "Default location — allow access to see your position"}</Popup>
        </Marker>
        {position && <MapUpdater center={position} />}
      </MapContainer>
    </div>
  );
}
