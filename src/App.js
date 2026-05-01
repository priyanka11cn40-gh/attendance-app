import React, { useState } from "react";
import Login from "./pages/LoginPage";
import Attendance from "./pages/AttendancePage";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      {!user ? (
        <Login onLogin={setUser} />
      ) : (
        <Attendance user={user} />
      )}
    </div>
  );
}

export default App;