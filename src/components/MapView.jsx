import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import 'leaflet/dist/leaflet.css';

const scoreColour = (score) => {
  if (score >= 75) return '#22c55e';  // green  - Excellent
  if (score >= 55) return '#eab308';  // yellow - Good
  if (score >= 35) return '#f97316';  // orange - Fair
  return '#ef4444';                   // red    - Poor
};

// Auto-pan map to first property when results load
function FlyTo({ data }) {
  const map = useMap();
  useEffect(() => {
    if (data?.properties?.length) {
      const p = data.properties[0];
      if (p.lat && p.lng) map.flyTo([p.lat, p.lng], 15);
    }
  }, [data, map]);
  return null;
}

export default function MapView({ data, onSelectProperty }) {
  const centre = [51.5074, -0.1278];

  return (
    <MapContainer center={centre} zoom={13} className="h-full w-full">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='© OpenStreetMap contributors'
      />
      <FlyTo data={data} />

      {data?.properties?.map((prop, i) => (         // ← top_properties → properties
        prop.lat && prop.lng ? (
          <CircleMarker
            key={i}
            center={[prop.lat, prop.lng]}
            radius={12}
            fillColor={scoreColour(prop.score)}      // ← colour by score
            color="white"
            weight={2}
            fillOpacity={0.85}
            eventHandlers={{ click: () => onSelectProperty(prop) }}
          >
            <Popup>
              <strong>{prop.address}</strong><br />
              Score: <strong>{prop.score} ({prop.rating})</strong><br />
              EPC: <strong>{prop.epc_band}</strong><br />
              Flood: <strong>{prop.flood_zone}</strong>
            </Popup>
          </CircleMarker>
        ) : null
      ))}
    </MapContainer>
  );
}