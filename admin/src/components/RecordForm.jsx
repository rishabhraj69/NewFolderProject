import React, { useState } from "react";

const RecordForm = ({ onClose, setRecords, records }) => {
  const [formData, setFormData] = useState({
    date: "",
    vehicle: "",
    weight: "",
    rate: "",
    diesel: "",
    khuraki: "",
    total: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updated = { ...formData, [name]: value };
    const weight = parseFloat(updated.weight) || 0;
    const rate = parseFloat(updated.rate) || 0;
    const diesel = parseFloat(updated.diesel) || 0;
    const khuraki = parseFloat(updated.khuraki) || 0;
    updated.total = weight * rate - (diesel + khuraki);
    setFormData(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRecord = { ...formData, id: records.length + 1, addedBy: "Admin" };
    setRecords([...records, newRecord]);
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Add Record</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
          <input type="text" name="vehicle" placeholder="Vehicle No" value={formData.vehicle} onChange={handleChange} required />
          <input type="number" name="weight" placeholder="Weight" value={formData.weight} onChange={handleChange} required />
          <input type="number" name="rate" placeholder="Rate" value={formData.rate} onChange={handleChange} required />
          <input type="number" name="diesel" placeholder="Diesel" value={formData.diesel} onChange={handleChange} />
          <input type="number" name="khuraki" placeholder="Khuraki" value={formData.khuraki} onChange={handleChange} />
          <input type="number" name="total" placeholder="Total Amount" value={formData.total} readOnly />

          <div className="form-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecordForm;
