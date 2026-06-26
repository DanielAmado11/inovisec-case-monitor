import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "./index.css";
import FocusMap from "../../../components/Map/FocusMap";

const MapView = ({ cases, onSelectCase, selectedCase }) => {
  return (
    <MapContainer
      center={[4.648, -74.247]}
      zoom={11}
      style={{ height: "100vh" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      <FocusMap selectedCase={selectedCase} />

      {cases &&
        cases.map((e) => (
          <Marker
            key={e.id}
            position={[e.latitude, e.longitude]}
            eventHandlers={{
              click: () => {
                onSelectCase(e);
              },
            }}
          />
        ))}
    </MapContainer>
  );
};

export default MapView;
