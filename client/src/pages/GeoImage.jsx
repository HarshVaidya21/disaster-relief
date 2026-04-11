import { useEffect, useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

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
    axios.get("http://localhost:5000/disasters")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  const getIcon = (magnitude) => {
    if (magnitude >= 7) return redIcon;
    if (magnitude >= 5) return yellowIcon;
    return greenIcon;
  };

  const validData = data.filter(
  item =>
    item.latitude !== null &&
    item.longitude !== null
);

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

        {validData.map((item, index) => (
          <Marker
            key={index}
            position={[item.latitude, item.longitude]}
            icon={getIcon(item.magnitude)}
          >
            <Popup>
              <ResourcePopup item={item} />
            </Popup>
          </Marker>
        ))}

      </MapContainer>
    </div>
  );
}

function ResourcePopup({ item }) {
  const [resource, setResource] = useState(null);

  const handleResourceAllocation = async () => {
    try {
      const res = await axios.post("http://localhost:5000/allocate", {
        magnitude: item.magnitude,
        alert: item.alert,
        time: item.time
      });

      setResource(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <b>{item.country}</b> <br />
      Magnitude: {item.magnitude} <br />
      Alert: {item.alert} <br /><br />

      <button onClick={handleResourceAllocation}>
        🚑 Resource Allocation
      </button>

      {resource && (
        <div style={{ marginTop: "10px" }}>
          <b>Allocation</b> <br />
          Priority: {resource.priority} <br />
          {resource.allocation}
        </div>
      )}
    </div>
  );
}

export default GeoImage;