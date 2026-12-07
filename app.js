let userLocation = { lat: 27.6772, lng: 85.3168 };

const defaultDonors = [
  {
    id: 1,
    name: "Aarav Sharma",
    bloodGroup: "O-",
    status: "Available",
    verified: true,
    phone: "+977-9801122334",
    neighborhood: "Kirtipur",
    lat: 27.6795,
    lng: 85.2774,
    lastDonated: "4 months ago"
  },
  {
    id: 2,
    name: "Priya Adhikari",
    bloodGroup: "A+",
    status: "Available",
    verified: true,
    phone: "+977-9802233445",
    neighborhood: "Jawalakhel",
    lat: 27.6736,
    lng: 85.3139,
    lastDonated: "6 months ago"
  },
  {
    id: 3,
    name: "Rohan Thapa",
    bloodGroup: "B+",
    status: "Busy",
    verified: true,
    phone: "+977-9803344556",
    neighborhood: "Thapathali",
    lat: 27.6933,
    lng: 85.3188,
    lastDonated: "3 weeks ago"
  },
  {
    id: 4,
    name: "Sita Gurung",
    bloodGroup: "O+",
    status: "Available",
    verified: true,
    phone: "+977-9804455667",
    neighborhood: "Balkhu",
    lat: 27.6845,
    lng: 85.2977,
    lastDonated: "5 months ago"
  },
  {
    id: 5,
    name: "Nabin Karki",
    bloodGroup: "AB-",
    status: "Available",
    verified: false,
    phone: "+977-9805566778",
    neighborhood: "Maharajgunj",
    lat: 27.7361,
    lng: 85.3304,
    lastDonated: "Never"
  },
  {
    id: 6,
    name: "Anjali Shrestha",
    bloodGroup: "O-",
    status: "Available",
    verified: true,
    phone: "+977-9806677889",
    neighborhood: "Pulchowk",
    lat: 27.6782,
    lng: 85.3161,
    lastDonated: "7 months ago"
  }
];
let donors = JSON.parse(localStorage.getItem("lifepulse_donors")) || defaultDonors;


const map = L.map("map").setView([userLocation.lat, userLocation.lng], 13);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

let userMarker = null;
let donorMarkers = [];


function createMarkerIcon(color) {
  return L.divIcon({
    className: "custom-pin",
    html: `<div style="background:${color}; width:16px; height:16px; border-radius:50%; border:3px solid white; box-shadow:0 0 6px rgba(0,0,0,0.4);"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return +(R * c).toFixed(1);
}

function updateUserMarker() {
  if (userMarker) map.removeLayer(userMarker);
  userMarker = L.marker([userLocation.lat, userLocation.lng], {
    icon: createMarkerIcon("#2563eb")
  })
    .addTo(map)
    .bindPopup("<strong>Your / Hospital Location</strong>")
    .openPopup();
}

function renderApp() {
  const bloodVal = document.getElementById("bloodFilter").value;
  const statusVal = document.getElementById("statusFilter").value;
  const maxDist = parseFloat(document.getElementById("urgencyFilter").value);
  const verifiedOnly = document.getElementById("verifiedOnly").checked;

  donorMarkers.forEach((m) => map.removeLayer(m));
  donorMarkers = [];

 
  const filtered = donors
    .map((donor) => ({
      ...donor,
      distance: calculateDistance(userLocation.lat, userLocation.lng, donor.lat, donor.lng)
    }))
    .filter((donor) => {
      const matchBlood = bloodVal === "ALL" || donor.bloodGroup === bloodVal;
      const matchStatus = statusVal === "ALL" || donor.status === statusVal;
      const matchDist = donor.distance <= maxDist;
      const matchVerified = !verifiedOnly || donor.verified;
      return matchBlood && matchStatus && matchDist && matchVerified;
    })
    .sort((a, b) => a.distance - b.distance);

  document.getElementById("donorCount").textContent = `Showing ${filtered.length} donor(s)`;

  const listContainer = document.getElementById("donorList");
  listContainer.innerHTML = "";

  if (filtered.length === 0) {
    listContainer.innerHTML = `<p style="text-align:center; color:#64748b; margin-top:2rem;">No donors match your current filters. Try expanding the distance radius.</p>`;
    return;
  }

  filtered.forEach((donor) => {
    const isAvail = donor.status === "Available";
    const markerColor = isAvail ? "#16a34a" : "#64748b";

    
    const marker = L.marker([donor.lat, donor.lng], {
      icon: createMarkerIcon(markerColor)
    }).addTo(map);

    marker.bindPopup(`
      <strong>${donor.name}</strong> (${donor.bloodGroup})<br/>
      Status: <b>${donor.status}</b><br/>
      Distance: ${donor.distance} km<br/>
      Phone: <a href="tel:${donor.phone}">${donor.phone}</a>
    `);
    donorMarkers.push(marker);

  
    const card = document.createElement("div");
    card.className = "donor-card";
    card.innerHTML = `
      <div class="card-top">
        <div>
          <div class="donor-name">
            ${donor.name}
            ${donor.verified ? '<i class="fa-solid fa-circle-check verified-badge" title="Hospital Verified Donor"></i>' : ""}
          </div>
          <small style="color:#64748b;">${donor.neighborhood}</small>
        </div>
        <span class="blood-badge">${donor.bloodGroup}</span>
      </div>
      <div class="donor-meta">
        <span><i class="fa-solid fa-location-dot"></i> ${donor.distance} km away</span>
        <span><i class="fa-regular fa-clock"></i> Last: ${donor.lastDonated}</span>
      </div>
      <div class="card-actions">
        <span class="status-pill ${isAvail ? "status-available" : "status-busy"}">
          ${isAvail ? "● Available Now" : "● Unavailable"}
        </span>
        <button class="request-btn" ${!isAvail ? "disabled" : ""} onclick="dispatchAlert(event, '${donor.name}', '${donor.phone}')">
          <i class="fa-solid fa-bell"></i> Alert Donor
        </button>
      </div>
    `;

  
    card.addEventListener("click", () => {
      map.flyTo([donor.lat, donor.lng], 15);
      marker.openPopup();
    });

    listContainer.appendChild(card);
  });
}


function dispatchAlert(event, name, phone) {
  event.stopPropagation();
  showToast(`Emergency SMS & push alert dispatched to ${name} (${phone})`);
}


function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 4000);
}


document.getElementById("locateBtn").addEventListener("click", () => {
  if (!navigator.geolocation) {
    showToast("Geolocation is not supported by your browser.");
    return;
  }
  showToast("Acquiring GPS coordinates...");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      map.setView([userLocation.lat, userLocation.lng], 14);
      updateUserMarker();
      renderApp();
      showToast("Location updated! Distances recalculated.");
    },
    () => {
      showToast("Location access denied. Using default hospital coordinates.");
    }
  );
});


["bloodFilter", "statusFilter", "urgencyFilter", "verifiedOnly"].forEach((id) => {
  document.getElementById(id).addEventListener("change", renderApp);
});

// Modal Controls
document.getElementById("openBroadcastModal").addEventListener("click", () => {
  document.getElementById("broadcastModal").classList.remove("hidden");
});
document.getElementById("openRegisterModal").addEventListener("click", () => {
  document.getElementById("registerModal").classList.remove("hidden");
});
document.querySelectorAll(".close-modal").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).classList.add("hidden");
  });
});


document.getElementById("broadcastForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const hospital = document.getElementById("reqHospital").value;
  const blood = document.getElementById("reqBlood").value;
  const urgency = document.getElementById("reqUrgency").value;
  const phone = document.getElementById("reqPhone").value;

  
  const banner = document.getElementById("emergencyBanner");
  document.getElementById("bannerText").textContent =
    `${urgency} ALERT: ${blood} blood needed at ${hospital}. Contact: ${phone}`;
  banner.classList.remove("hidden");

  
  document.getElementById("statusFilter").value = "Available";
  renderApp();

  document.getElementById("broadcastModal").classList.add("hidden");
  showToast(`Emergency broadcast sent to nearby ${blood} donors!`);
});

document.getElementById("closeBanner").addEventListener("click", () => {
  document.getElementById("emergencyBanner").classList.add("hidden");
});

// Handle New Donor Registration
document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const center = map.getCenter();
  // Slight random offset so markers don't overlap directly on center
  const offsetLat = (Math.random() - 0.5) * 0.01;
  const offsetLng = (Math.random() - 0.5) * 0.01;

  const newDonor = {
    id: Date.now(),
    name: document.getElementById("donorName").value,
    bloodGroup: document.getElementById("donorBlood").value,
    status: document.getElementById("donorStatus").value,
    verified: true,
    phone: document.getElementById("donorPhone").value,
    neighborhood: document.getElementById("donorNeighborhood").value,
    lat: center.lat + offsetLat,
    lng: center.lng + offsetLng,
    lastDonated: "Eligible Now"
  };

  donors.push(newDonor);
  localStorage.setItem("lifepulse_donors", JSON.stringify(donors));

  document.getElementById("registerModal").classList.add("hidden");
  e.target.reset();
  renderApp();
  showToast(`${newDonor.name} added to the Verified Donor Network!`);
});

updateUserMarker();
renderApp();