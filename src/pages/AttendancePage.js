import React, { useState } from "react";

function Attendance({ user }) {
  const [message, setMessage] = useState("");

  const getLocationAndSend = (type) => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const payload = {
          userId: user.userId,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        const url =
          type === "checkin"
            ? "http://localhost:8080/api/attendance/checkin"
            : "http://localhost:8080/api/attendance/checkout";

        fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        })
          .then((res) => res.text())
          .then((data) => setMessage(data))
          .catch((err) => {
            console.error(err);
            setMessage("Error calling API");
          });
      },
      (error) => {
        console.error(error);
        alert("Location access denied");
      }
    );
  };

  return (
    <div style={{ padding: 50 }}>
      <h2>Welcome {user.name}</h2>

      <button onClick={() => getLocationAndSend("checkin")}>
        Check In
      </button>

      <br /><br />

      <button onClick={() => getLocationAndSend("checkout")}>
        Check Out
      </button>

      <br /><br />

      <h3>{message}</h3>
    </div>
  );
}

export default Attendance;