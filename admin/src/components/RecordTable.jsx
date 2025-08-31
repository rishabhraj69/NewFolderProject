import React from "react";

const RecordTable = ({ data, setRecords }) => {
  if (!data || data.length === 0) {
    return <p style={{ color: "white", textAlign: "center" }}>No records found.</p>;
  }

  // Delete record
  const handleDelete = (index) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this record?");
    if (!confirmDelete) return;

    setRecords(prev => prev.filter((_, i) => i !== index));
  };

  // Edit record (simple prompt example)
  const handleEdit = (index) => {
    const record = data[index];
    const newVehicle = prompt("Enter Vehicle Number", record.vehicle);
    const newWeight = parseFloat(prompt("Enter Weight", record.weight)) || 0;
    const newRate = parseFloat(prompt("Enter Rate", record.rate)) || 0;
    const newDiesel = parseFloat(prompt("Enter Diesel", record.diesel)) || 0;
    const newKhuraki = parseFloat(prompt("Enter Khuraki", record.khuraki)) || 0;

    const newTotal = newWeight * newRate - newDiesel - newKhuraki;

    setRecords(prev => {
      const updated = [...prev];
      updated[index] = {
        ...record,
        vehicle: newVehicle,
        weight: newWeight,
        rate: newRate,
        diesel: newDiesel,
        khuraki: newKhuraki,
        total: newTotal
      };
      return updated;
    });
  };

  return (
    <table className="record-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Vehicle</th>
          <th>Weight</th>
          <th>Rate</th>
          <th>Total</th>
          <th>Diesel</th>
          <th>Khuraki</th>
          <th>Added By</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map((record, index) => (
          <tr key={index}>
            <td>{record.date || "-"}</td>
            <td>{record.vehicle || "-"}</td>
            <td>{record.weight || 0}</td>
            <td>{record.rate || 0}</td>
            <td>{record.total || 0}</td>
            <td>{record.diesel || 0}</td>
            <td>{record.khuraki || 0}</td>
            <td>{record.addedBy || "-"}</td>
            <td>
              <button className="edit-btn" onClick={() => handleEdit(index)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(index)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default RecordTable;
