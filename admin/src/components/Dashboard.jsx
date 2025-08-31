import React, { useState } from "react";
import RecordTable from "./RecordTable";
import RecordForm from "./RecordForm";
import ProfitLossMeter from "./ProfitLossMeter";

const Dashboard = () => {
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Demo / initial records
  const [records, setRecords] = useState([
    { id: 1, date: "2025-08-31", vehicle: "MH12AB1234", weight: 10, rate: 250, diesel: 500, khuraki: 200, total: 2300, addedBy: "John" },
    { id: 2, date: "2025-08-30", vehicle: "MH12CD5678", weight: 12, rate: 300, diesel: 600, khuraki: 300, total: 3000, addedBy: "Alice" },
  ]);

  // Filter records based on search query
  const filteredData = records.filter(
    record =>
      record.vehicle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.total.toString().includes(searchQuery) ||
      record.addedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.date.includes(searchQuery)
  );

  return (
    <div className="dashboard">
      {/* Top actions */}
      <div className="dashboard-top">
        <button className="add-btn" onClick={() => setShowForm(true)}>Add Record</button>
        <input
          type="text"
          placeholder="Search by Vehicle / Total / Date / User"
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Record Entry Modal */}
      {showForm && (
        <RecordForm
          onClose={() => setShowForm(false)}
          setRecords={setRecords}
          records={records}
        />
      )}

      {/* Records Table */}
      <RecordTable data={filteredData} />

      {/* Profit / Loss Meter */}
      <h2 style={{ marginTop: "40px", color: "#ffffff" }}>Profit / Loss Meter</h2>
      <ProfitLossMeter data={filteredData} />
    </div>
  );
};

export default Dashboard;
