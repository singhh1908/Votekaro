import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminPanel() {

  /* ========= FETCH LOGGED USER ========= */

  const activeUser =
    JSON.parse(localStorage.getItem("currentUser")) ||
    JSON.parse(sessionStorage.getItem("currentUser"));

  /* ========= STATES ========= */

  const [isElectionLive, setIsElectionLive] = useState(() => {
    const stored = localStorage.getItem("electionStatus");
    return stored ? JSON.parse(stored) : false;
  });

  const [score, setScore] = useState(() => {
    return localStorage.getItem("transparencyScore") || "";
  });

  const [newBooth, setNewBooth] = useState("");

  const [boothList, setBoothList] = useState(() => {
    return JSON.parse(localStorage.getItem("booths")) || [];
  });

  const [allUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });

  /* ========= ROUTE GUARD ========= */

  if (!activeUser) {
    return <Navigate to="/login" replace />;
  }

  if (activeUser.role !== "admin") {
    return <Navigate to={`/${activeUser.role}-dashboard`} replace />;
  }

  /* ========= HANDLERS ========= */

  const handleElectionToggle = () => {
    const updatedStatus = !isElectionLive;
    setIsElectionLive(updatedStatus);
    localStorage.setItem("electionStatus", JSON.stringify(updatedStatus));
  };

  const handleBoothAdd = () => {
    if (!newBooth.trim()) {
      alert("Booth name cannot be empty.");
      return;
    }

    const updatedList = [...boothList, newBooth];
    setBoothList(updatedList);
    localStorage.setItem("booths", JSON.stringify(updatedList));
    setNewBooth("");
  };

  const handleScoreUpdate = () => {
    if (!score) {
      alert("Please provide a valid score.");
      return;
    }

    localStorage.setItem("transparencyScore", score);
    alert("Transparency score updated successfully.");
  };

  /* ========= UI ========= */

  return (
    <div className="admin-container">

      <h1>Admin Dashboard - Welcome {activeUser.name} 👋</h1>

      {/* Election Control */}
      <div className="admin-section">
        <h3>Election Control Panel</h3>
        <p>
          Status:
          {isElectionLive ? " Live 🟢" : " Not Live 🔴"}
        </p>

        <button onClick={handleElectionToggle}>
          {isElectionLive ? "Stop Election" : "Start Election"}
        </button>
      </div>

      {/* Transparency Section */}
      <div className="admin-section">
        <h3>Manage Transparency Score</h3>

        <input
          type="number"
          value={score}
          onChange={(e) => setScore(e.target.value)}
          placeholder="Enter transparency value"
        />

        <button onClick={handleScoreUpdate}>
          Save Score
        </button>
      </div>

      {/* Booth Management */}
      <div className="admin-section">
        <h3>Polling Booth Management</h3>

        <input
          type="text"
          value={newBooth}
          onChange={(e) => setNewBooth(e.target.value)}
          placeholder="Add new booth"
        />

        <button onClick={handleBoothAdd}>
          Add
        </button>

        <div className="booth-list">
          {boothList.map((b, i) => (
            <p key={i}>• {b}</p>
          ))}
        </div>
      </div>

      {/* Users List */}
      <div className="admin-section">
        <h3>System Users</h3>

        {allUsers.length === 0 ? (
          <p>No registered accounts available.</p>
        ) : (
          allUsers.map((u, i) => (
            <div key={i} className="user-card">
              <p><strong>Name:</strong> {u.name || u.fullName}</p>
              <p><strong>Email:</strong> {u.email}</p>
              <p><strong>Role:</strong> {u.role}</p>
              <p><strong>Booth:</strong> {u.booth || "Unassigned"}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default AdminPanel;