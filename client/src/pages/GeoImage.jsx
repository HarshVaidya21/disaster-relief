import { useEffect, useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Colored marker icons
const greenIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
  iconSize: [32, 32]
});

const yellowIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/yellow-dot.png",
  iconSize: [32, 32]
});

const redIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
  iconSize: [32, 32]
});

function GeoImage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/earthquakes")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  // choose icon based on magnitude
  const getIcon = (magnitude) => {
    if (magnitude >= 7) return redIcon;
    if (magnitude >= 5) return yellowIcon;
    return greenIcon;
  };

  return (
    <div style={{ height: "100vh" }}>
      <MapContainer
        center={[20, 77]}
        zoom={4}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {data.map((item, index) => (
          <Marker
            key={index}
            position={[item.latitude, item.longitude]}
            icon={getIcon(item.magnitude)}
          >
            <Popup>
              <b>{item.place}</b> <br />
              Magnitude: {item.magnitude} <br />
              Alert: {item.alert}
            </Popup>
          </Marker>
        ))}

      </MapContainer>
    </div>
  );
}

export default GeoImage;