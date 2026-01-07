// ============================
// CREATE RIDE (DRIVER)
// ============================
function createRide() {
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const vehicle = document.getElementById("vehicle").value;
  const time = document.getElementById("time").value;
  const price = Number(document.getElementById("price").value);

  if (!from || !to || !vehicle || !time || !price) {
    alert("Please fill all fields");
    return;
  }

  const rideData = {
    from,
    to,
    vehicle,
    time,
    price
  };

  fetch("http://localhost:5000/create-ride", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(rideData)
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message || "Ride created successfully!");

      // Clear form
      document.getElementById("from").value = "";
      document.getElementById("to").value = "";
      document.getElementById("vehicle").value = "";
      document.getElementById("time").value = "";
      document.getElementById("price").value = "";
    })
    .catch(() => {
      alert("Backend not running. Please start backend.");
    });
}

// ============================
// GET RIDES (PASSENGER)
// ============================
function getRides() {
  fetch("http://localhost:5000/rides")
    .then(res => res.json())
    .then(rides => {
      const ridesDiv = document.getElementById("rides");
      ridesDiv.innerHTML = "";

      if (rides.length === 0) {
        ridesDiv.innerHTML = "<p>No rides available</p>";
        return;
      }

      rides.forEach(ride => {
        const div = document.createElement("div");
        div.className = "card";
        div.style.marginTop = "15px";

        div.innerHTML = `
          <p><b>${ride.from}</b> → <b>${ride.to}</b></p>
          <p>Vehicle: ${ride.vehicle}</p>
          <p>Time: ${ride.time}</p>
          <p>Price: ₹${ride.price}</p>
        `;

        ridesDiv.appendChild(div);
      });
    })
    .catch(() => {
      alert("Backend not running. Please start backend.");
    });
}
