import React from "react";

function CommunityCleanlinessEvents() {
  const cleanlinessEvents = [
    {
      id: 1,
      title: "Plastic-Free Week",
      description: "Avoid single-use plastics and earn bonus points for eco-friendly alternatives",
      startDate: "2025-09-25",
      endDate: "2025-10-01",
      points: 150,
      participants: 234,
      status: "active",
      icon: "🌱"
    },
    {
      id: 2,
      title: "Park Beautification Day",
      description: "Plant trees, clean areas, and paint benches to beautify our community parks",
      startDate: "2025-09-30",
      endDate: "2025-09-30",
      points: 200,
      participants: 89,
      status: "upcoming",
      icon: "🌳"
    },
    {
      id: 3,
      title: "Street Art & Clean Streets",
      description: "Create beautiful murals while keeping our streets spotless and vibrant",
      startDate: "2025-10-05",
      endDate: "2025-10-07",
      points: 175,
      participants: 156,
      status: "upcoming",
      icon: "🎨"
    },
    {
      id: 4,
      title: "Zero Waste Challenge",
      description: "Minimize waste generation and maximize recycling for a week",
      startDate: "2025-09-10",
      endDate: "2025-09-16",
      points: 180,
      participants: 312,
      status: "completed",
      icon: "♻️"
    }
  ];

  const getStatusStyle = (status) => {
    switch(status) {
      case 'active':
        return { backgroundColor: "#dcfce7", color: "#166534", border: "1px solid #bbf7d0" };
      case 'upcoming':
        return { backgroundColor: "#dbeafe", color: "#1e40af", border: "1px solid #93c5fd" };
      case 'completed':
        return { backgroundColor: "#f3f4f6", color: "#6b7280", border: "1px solid #d1d5db" };
      default:
        return { backgroundColor: "#f3f4f6", color: "#6b7280", border: "1px solid #d1d5db" };
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'active': return 'Active Now';
      case 'upcoming': return 'Coming Soon';
      case 'completed': return 'Completed';
      default: return status;
    }
  };

  return (
    <div style={{ marginBottom: "32px" }}>
      <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px", color: "#374151" }}>
        🏆 Community Cleanliness Events
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
        {cleanlinessEvents.map(event => (
          <div key={event.id} style={{ 
            backgroundColor: "#ffffff", 
            border: "1px solid #e5e7eb", 
            borderRadius: "12px", 
            padding: "20px", 
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            transition: "transform 0.2s ease"
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "24px" }}>{event.icon}</span>
                <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#111827", margin: 0 }}>
                  {event.title}
                </h3>
              </div>
              <span style={{ 
                ...getStatusStyle(event.status),
                padding: "4px 8px", 
                borderRadius: "12px", 
                fontSize: "12px", 
                fontWeight: "500"
              }}>
                {getStatusText(event.status)}
              </span>
            </div>

            <p style={{ fontSize: "14px", color: "#6b7280", marginBottom: "16px", lineHeight: "1.4" }}>
              {event.description}
            </p>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <div>
                <span style={{ fontSize: "12px", color: "#9ca3af", textTransform: "uppercase", fontWeight: "500" }}>
                  Duration
                </span>
                <div style={{ fontSize: "14px", color: "#374151", fontWeight: "500" }}>
                  {new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: "12px", color: "#9ca3af", textTransform: "uppercase", fontWeight: "500" }}>
                  Reward
                </span>
                <div style={{ fontSize: "16px", color: "#059669", fontWeight: "bold" }}>
                  {event.points} pts
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ fontSize: "14px", color: "#6b7280" }}>👥 {event.participants} participants</span>
              </div>
              <button style={{
                backgroundColor: event.status === 'active' ? "#059669" : event.status === 'upcoming' ? "#2563eb" : "#9ca3af",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                padding: "6px 12px",
                fontSize: "12px",
                fontWeight: "500",
                cursor: event.status === 'completed' ? 'not-allowed' : 'pointer',
                opacity: event.status === 'completed' ? 0.6 : 1
              }}>
                {event.status === 'active' ? 'Join Now' : event.status === 'upcoming' ? 'Register' : 'Completed'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CommunityCleanlinessEvents;