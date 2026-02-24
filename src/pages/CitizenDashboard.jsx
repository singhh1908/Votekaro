import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CitizenDashboard.css";

function CitizenPanel() {

  const router = useNavigate();
  const [section, setSection] = useState("home");

  const loggedUser =
    JSON.parse(localStorage.getItem("currentUser")) ||
    JSON.parse(sessionStorage.getItem("currentUser"));

  const [issueList, setIssueList] = useState(
    JSON.parse(localStorage.getItem("reports")) || []
  );

  const [chatList, setChatList] = useState([]);
  const [message, setMessage] = useState("");

  const [issueForm, setIssueForm] = useState({
    subject: "",
    category: "",
    details: "",
    reportDate: ""
  });

  /* ================= HANDLERS ================= */

  const logoutUser = () => {
    localStorage.removeItem("currentUser");
    sessionStorage.removeItem("currentUser");
    router("/login");
  };

  const openFormPage = () => {
    router("/citizen-form");
  };

  const handleInputChange = (e) => {
    setIssueForm({
      ...issueForm,
      [e.target.name]: e.target.value
    });
  };

  const submitIssue = (e) => {
    e.preventDefault();

    const newEntry = {
      ...issueForm,
      userEmail: loggedUser?.email,
      status: "Under Review"
    };

    const updated = [...issueList, newEntry];
    setIssueList(updated);
    localStorage.setItem("reports", JSON.stringify(updated));

    alert("Your issue has been submitted successfully.");

    setIssueForm({
      subject: "",
      category: "",
      details: "",
      reportDate: ""
    });

    setSection("myReports");
  };

  const postMessage = () => {
    if (!message.trim()) return;

    setChatList([
      ...chatList,
      {
        user: loggedUser?.fullName || "User",
        text: message
      }
    ]);

    setMessage("");
  };

  const totalMyIssues = issueList.filter(
    (r) => r.userEmail === loggedUser?.email
  ).length;

  /* ================= UI ================= */

  return (
    <div className="citizen-layout">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>Citizen Dashboard</h2>
        <ul>
          <li onClick={() => setSection("home")}>Home</li>
          <li onClick={() => setSection("status")}>Election Status</li>
          <li onClick={() => setSection("report")}>Submit Issue</li>
          <li onClick={() => setSection("myReports")}>My Submissions</li>
          <li onClick={() => setSection("discussion")}>Community Chat</li>
          <li onClick={() => setSection("alerts")}>Alerts</li>
          <li onClick={() => setSection("profile")}>My Profile</li>
          <li onClick={openFormPage}>Application Form</li>
          <li onClick={logoutUser}>Sign Out</li>
        </ul>
      </div>

      {/* MAIN AREA */}
      <div className="main-content">

        <div className="topbar">
          Hello {loggedUser?.fullName || "Citizen"} 👋
        </div>

        {/* ================= HOME DASHBOARD ================= */}
        {section === "home" && (
          <div className="dashboard-wrapper">

            <div className="cards">
              <div className="card">🗳 Election Ongoing</div>
              <div className="card">📄 My Issues: {totalMyIssues}</div>
              <div className="card">📊 Transparency Index: 92%</div>
              <div className="card">🏫 Assigned Booth: Govt School</div>
            </div>

            <div className="dashboard-row">
              <div className="dashboard-box">
                <h3>Voter Participation</h3>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: "68%" }}
                  ></div>
                </div>
                <p>68% turnout recorded</p>
              </div>

              <div className="dashboard-box">
                <h3>Quick Access</h3>
                <button onClick={() => setSection("report")}>
                  Submit Issue
                </button>
                <button onClick={() => setSection("status")}>
                  View Election Status
                </button>
                <button onClick={openFormPage}>
                  Application Form
                </button>
              </div>
            </div>

            <div className="dashboard-section">
              <h3>Latest Updates</h3>
              <ul className="activity-list">
                <li>🟢 Your complaint is being processed</li>
                <li>📢 Election schedule released</li>
                <li>🔔 Transparency index updated</li>
              </ul>
            </div>

            <div className="countdown-box">
              <h3>Countdown to Election</h3>
              <h1>15 Days Remaining</h1>
              <p>Election Date: 25 April 2026</p>
            </div>

          </div>
        )}

        {/* ================= REPORT ISSUE ================= */}
        {section === "report" && (
          <div className="section-box">
            <h2>Submit Election Issue</h2>

            <form className="report-form" onSubmit={submitIssue}>
              <input
                type="text"
                name="subject"
                placeholder="Issue Subject"
                value={issueForm.subject}
                onChange={handleInputChange}
                required
              />

              <select
                name="category"
                value={issueForm.category}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Category</option>
                <option>EVM Issue</option>
                <option>Booth Issue</option>
                <option>Voter List Problem</option>
                <option>Illegal Activity</option>
              </select>

              <textarea
                name="details"
                rows="4"
                placeholder="Describe your issue"
                value={issueForm.details}
                onChange={handleInputChange}
                required
              />

              <input
                type="date"
                name="reportDate"
                value={issueForm.reportDate}
                onChange={handleInputChange}
                required
              />

              <button type="submit">Submit</button>
            </form>
          </div>
        )}

        {/* ================= PROFILE ================= */}
        {section === "profile" && (
          <div className="section-box">
            <h2>Profile Information</h2>
            <p><strong>Name:</strong> {loggedUser?.fullName}</p>
            <p><strong>Email:</strong> {loggedUser?.email}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default CitizenPanel;