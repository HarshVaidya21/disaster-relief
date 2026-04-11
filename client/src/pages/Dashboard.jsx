import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const [data, setData] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:5000/disasters")
            .then(res => setData(res.data))
            .catch(err => console.log(err));
    }, []);
    const calculatePriority = (magnitude) => {
        if (magnitude >= 7) return "High";
        if (magnitude >= 5) return "Medium";
        return "Low";
    };

    return (
        <div className="dashboard">

            {/* Navbar */}
            <nav className="navbar">
                <div className="logo">Disaster Relief</div>

                <ul className="nav-links">
                    <li onClick={() => { navigate("/dashboard") }}>Home</li>
                    <li onClick={() => {
                        navigate("/geo")
                    }}>Geo Image</li>
                    <li>Resource Allocation</li>
                    <li>Available Resources</li>
                </ul>

                <div className="profile-icon">P</div>
            </nav>

            {/* Table Section */}
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Place</th>
                            <th>year</th>
                            <th>Magnitude</th>
                            <th>type</th>
                            <th>Total affected</th>
                            <th>Total deaths</th>
                            <th>Latitude</th>
                            <th>Longitude</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item, index) => (
                            <tr key={index}>
                                <td>{item.country}</td>
                                <td>{item.year}</td>
                                <td>{item.magnitude}</td>
                                <td>{item.disaster_type}</td>
                                <td>{item.total_affected}</td>
                                <td>{item.total_deaths}</td>
                                <td>{item.latitude}</td>
                                <td>{item.longitude}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default Dashboard;