import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import CommunityCleanlinessEvents from "./CommunityCleanlinessEvents";
import { trucks, neighborhoods, complaints } from './constant.js';

function Dashboard() {

  const impact = { co2_saved: 120.5 };

function getDate(date) {
  const dateObject = new Date(date);
  if (isNaN(dateObject)) {
    return "";
  }
  const dateOfMonth = dateObject.getDate();
  const fullMonthName = dateObject.toLocaleString('en-US', { month: 'long' });

  return `${dateOfMonth} ${fullMonthName}`;
}



  const greenIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  const redIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });

  return (
    <div style={{ padding: "24px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "16px", color: "#1f2937" }}>
        Cleanora Dashboard
      </h1>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "32px", marginBottom: "32px" }}>

        <div style={{ width: "65%" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "8px", color: "#374151" }}>
            Live Collection Map
          </h2>
          <MapContainer center={[28.6, 77.2]} zoom={12} style={{ height: "300px", width: "100%", border: "2px solid #e5e7eb", borderRadius: "8px" }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {trucks.map(truck => (
              <Marker 
                key={truck.id} 
                position={[truck.gps_lat, truck.gps_long]}
                icon={truck.missed_pickup ? redIcon : greenIcon}
              >
                <Popup>
                  Truck ID: {truck.id}<br/>
                  Missed Pickup: {truck.missed_pickup ? "Yes" : "No"}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div style={{ width: "30%" }}>
          <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "8px", color: "#374151" }}>
            Recycling Leaderboard
          </h2>
          <div style={{ backgroundColor: "#ffffff", border: "1px solid #d1d5db", borderRadius: "8px", padding: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
            {neighborhoods.map(nb => (
              <div key={nb.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #e5e7eb" }}>
                <span style={{ fontWeight: "500", color: "#374151" }}>{nb.name}</span>
                <span style={{ color: "#10b981", fontWeight: "bold" }}>{nb.recycling_rate}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: "32px" }}>
        <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px", color: "#374151" }}>
          Complaints Tracker
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", backgroundColor: "#ffffff", border: "1px solid #d1d5db", borderRadius: "8px", borderCollapse: "collapse", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
            <thead style={{ backgroundColor: "#f9fafb" }}>
              <tr>
                <th style={{ padding: "12px 24px", textAlign: "left", fontSize: "12px", fontWeight: "500", color: "#6b7280", textTransform: "uppercase", borderBottom: "1px solid #e5e7eb" }}>ID</th>
                <th style={{ padding: "12px 24px", textAlign: "left", fontSize: "12px", fontWeight: "500", color: "#6b7280", textTransform: "uppercase", borderBottom: "1px solid #e5e7eb" }}>Citizen Name</th>
                <th style={{ padding: "12px 24px", textAlign: "left", fontSize: "12px", fontWeight: "500", color: "#6b7280", textTransform: "uppercase", borderBottom: "1px solid #e5e7eb" }}>Description</th>
                <th style={{ padding: "12px 24px", textAlign: "left", fontSize: "12px", fontWeight: "500", color: "#6b7280", textTransform: "uppercase", borderBottom: "1px solid #e5e7eb" }}>Neighborhood</th>
                <th style={{ padding: "12px 24px", textAlign: "left", fontSize: "12px", fontWeight: "500", color: "#6b7280", textTransform: "uppercase", borderBottom: "1px solid #e5e7eb" }}>Date</th>
                <th style={{ padding: "12px 24px", textAlign: "left", fontSize: "12px", fontWeight: "500", color: "#6b7280", textTransform: "uppercase", borderBottom: "1px solid #e5e7eb" }}>Status</th>
                 
              </tr>
            </thead>
            <tbody>
              {complaints.map(complaint => {
                const getStatusStyle = (status) => {
                  const baseStyle = {
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: "600",
                    border: "none",
                    cursor: "pointer"
                  };
                  
                  switch(status) {
                    case 'pending':
                      return { ...baseStyle, backgroundColor: "#fef3c7", color: "#92400e" };
                    case 'in_progress':
                      return { ...baseStyle, backgroundColor: "#dbeafe", color: "#1e40af" };
                    case 'resolved':
                      return { ...baseStyle, backgroundColor: "#d1fae5", color: "#065f46" };
                    default:
                      return baseStyle;
                  }
                };

                return (
                  <tr key={complaint.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                    <td style={{ padding: "16px 24px", fontSize: "14px", color: "#111827" }}>{complaint.id}</td>
                    <td style={{ padding: "16px 24px", fontSize: "14px", fontWeight: "500", color: "#111827" }}>{complaint.citizen_name}</td>
                    <td style={{ padding: "16px 24px", fontSize: "14px", color: "#111827" }}>{complaint.description}</td>
                    <td style={{ padding: "16px 24px", fontSize: "14px", color: "#111827" }}>{complaint.neighborhood}</td>
                    <td style={{ padding: "16px 24px", fontSize: "14px", color: "#111827" }}>{getDate(complaint.Date)}</td>
                    <td style={{ padding: "16px 24px" }}>
                      <select 
                        defaultValue={complaint.status}
                        style={getStatusStyle(complaint.status)}
                      >
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      <CommunityCleanlinessEvents/>

      <div style={{ backgroundColor: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "8px", padding: "24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px", color: "#166534" }}>
          Green Impact Meter
        </h2>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div>
            <div style={{ fontSize: "36px", fontWeight: "bold", color: "#059669", marginBottom: "8px" }}>
              {impact.co2_saved} kg
            </div>
            <div style={{ fontSize: "18px", color: "#047857", marginBottom: "8px" }}>
              CO₂ Saved
            </div>
            <div style={{ fontSize: "14px", color: "#065f46" }}>
              Equivalent to planting {Math.round(impact.co2_saved / 21.77)} trees*
            </div>
            <div style={{ fontSize: "12px", color: "#10b981", marginTop: "4px" }}>
              *Average tree absorbs 21.77 kg CO₂ per year
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;