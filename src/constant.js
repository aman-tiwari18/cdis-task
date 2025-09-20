 export const trucks = [
    { id: 1, gps_lat: 28.6, gps_long: 77.2, missed_pickup: false },
    { id: 2, gps_lat: 28.61, gps_long: 77.22, missed_pickup: true },
    { id: 3, gps_lat: 28.605, gps_long: 77.205, missed_pickup: false },
    { id: 4, gps_lat: 28.615, gps_long: 77.215, missed_pickup: false },
    { id: 5, gps_lat: 28.595, gps_long: 77.195, missed_pickup: true },
    { id: 6, gps_lat: 28.620, gps_long: 77.210, missed_pickup: false },
    { id: 7, gps_lat: 28.590, gps_long: 77.225, missed_pickup: false },
    { id: 8, gps_lat: 28.625, gps_long: 77.190, missed_pickup: true },
    { id: 9, gps_lat: 28.585, gps_long: 77.235, missed_pickup: false },
    { id: 10, gps_lat: 28.630, gps_long: 77.185, missed_pickup: false },
  ];

 export const neighborhoods = [
    { id: 1, name: "East Cleanora", recycling_rate: 35 },
    { id: 2, name: "West Cleanora", recycling_rate: 20 },
    { id: 3, name: "North Cleanora", recycling_rate: 45 },
    { id: 4, name: "South Cleanora", recycling_rate: 28 },
  ];



 export const complaints = [
    { id: 1, citizen_name: "John", description: "Overflowing bin", status: "pending", neighborhood: "East Cleanora", Date : "01/02/25" },
    { id: 2, citizen_name: "Sarah", description: "Missed garbage collection for 3 days", status: "resolved", neighborhood: "West Cleanora",Date : "01/04/25" },
    { id: 3, citizen_name: "Michael", description: "Broken recycling bin lid", status: "in_progress", neighborhood: "East Cleanora",Date : "01/06/25" },
    { id: 4, citizen_name: "Priya", description: "Truck arrived too early, missed pickup", status: "pending", neighborhood: "South Cleanora",Date : "07/02/25" },
    { id: 5, citizen_name: "David", description: "Recyclables mixed with regular waste", status: "pending", neighborhood: "North Cleanora",Date : "5/2/25" },
    { id: 6, citizen_name: "Anita", description: "Bad smell from garbage area", status: "in_progress", neighborhood: "West Cleanora",Date : "1/2/25" },
    { id: 7, citizen_name: "Robert", description: "Need additional bins for apartment complex", status: "resolved", neighborhood: "East Cleanora",Date : "1/11/25" },
    { id: 8, citizen_name: "Meera", description: "Garbage scattered by stray animals", status: "pending", neighborhood: "South Cleanora",Date : "4/2/25" },
  ];