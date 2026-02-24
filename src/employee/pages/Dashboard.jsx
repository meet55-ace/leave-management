import "./dashboard.css";
import { useState, useEffect } from "react";
import { FiUser, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";

export default function Dashboard() {
  const leaves = [
    {
      name: "Meet Padaliya",
      type: "Full Day",
      date: "16 Jan 2026",
      reason: "Trip with friends",
      status: "Approved",
    },
    {
      name: "Meet Padaliya",
      type: "Full Day",
      date: "29 Dec 2025",
      reason: "Going to village",
      status: "Approved",
    },
    {
      name: "Meet Padaliya",
      type: "Half Day",
      date: "05 Nov 2025",
      reason: "Family function",
      status: "Pending",
    },
  ];

  const [showModal, setShowModal] = useState(false);
  const [leaveType, setLeaveType] = useState("full");



  const navigate = useNavigate();





  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "employee") {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div className="dashboard">
      {/* Header */}
    <Header/>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <p>Total Leaves</p>
          <h2>3.5</h2>
        </div>
        <div className="stat-card green">
          <p>Paid Leaves</p>
          <h2>1</h2>
        </div>
        <div className="stat-card red">
          <p>Unpaid Leaves</p>
          <h2>3</h2>
        </div>
        <div className="stat-card">
          <p>Club Holidays</p>
          <h2>1 / 2</h2>
        </div>
      </div>

      {/* Leave Table */}
      <div className="leave-section">
        <div className="section-head">
          <h3>Leave Requests</h3>
          <button className="btn-apply" onClick={() => setShowModal(true)}>
            + Apply Leave
          </button>
        </div>

        {/* Table Head */}
        {/* Table Head */}
        <div className="table-head">
          <span>Employee</span>
          <span>Type</span>
          <span>Date</span>
          <span>Reason</span>
          <span>Status</span>
        </div>

        {/* Rows */}
        {leaves.map((leave, i) => (
          <div className="leave-card" key={i}>
            <div>
              <h4>{leave.name}</h4>
            </div>

            <span
              className={`type ${leave.type === "Full Day" ? "full" : "half"}`}
            >
              {leave.type}
            </span>

            <p>{leave.date}</p>

            <p className="reason">{leave.reason}</p>

            <span
              className={`status ${
                leave.status === "Approved"
                  ? "approved"
                  : leave.status === "Pending"
                    ? "pending"
                    : "rejected"
              }`}
            >
              {leave.status}
            </span>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="modal-header">
              <h3>Apply Leave</h3>
              <span className="modal-close" onClick={() => setShowModal(false)}>
                ×
              </span>
            </div>

            {/* Radio Buttons */}
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  value="full"
                  checked={leaveType === "full"}
                  onChange={() => setLeaveType("full")}
                />
                Full Day
              </label>

              <label>
                <input
                  type="radio"
                  value="half"
                  checked={leaveType === "half"}
                  onChange={() => setLeaveType("half")}
                />
                Half Day
              </label>
            </div>

            {leaveType === "full" && (
              <>
                <div className="form-group">
                  <label>From Date</label>
                  <input type="date" />
                </div>

                <div className="form-group">
                  <label>To Date</label>
                  <input type="date" />
                </div>
              </>
            )}

            {leaveType === "half" && (
              <>
                <div className="form-group">
                  <label>Select Half</label>
                  <select>
                    <option>First Half</option>
                    <option>Second Half</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Date</label>
                  <input type="date" />
                </div>
              </>
            )}

            <div className="form-group">
              <label>Reason</label>
              <textarea rows="3"></textarea>
            </div>

            <div className="modal-actions">
              <button
                className="btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
              <button className="btn-primary">Add Leave</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
  
}
