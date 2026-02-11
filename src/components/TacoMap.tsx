import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import { tacoTrucks } from "../data/tacoTrucks";
import TruckPopup from "./TruckPopup";
import "leaflet/dist/leaflet.css";

const tacoIcon = L.divIcon({
  html: '<span style="font-size:2rem;line-height:1">🌮</span>',
  className: "taco-marker",
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [0, -16],
});

const NYC_CENTER: [number, number] = [40.735, -73.94];

export default function TacoMap() {
  return (
    <MapContainer
      center={NYC_CENTER}
      zoom={11}
      className="taco-map"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      {tacoTrucks.map((truck) => (
        <Marker key={truck.id} position={[truck.lat, truck.lng]} icon={tacoIcon}>
          <Popup>
            <TruckPopup truck={truck} />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
