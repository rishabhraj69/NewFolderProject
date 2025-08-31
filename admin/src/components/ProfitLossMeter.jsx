import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

const ProfitLossMeter = ({ data }) => {
  const chartData = data.map(record => ({
    vehicle: record.vehicle,
    profit: (record.total || 0) - ((record.diesel || 0) + (record.khuraki || 0))
  }));

  return (
    <div style={{ width: "100%", height: "400px", marginTop: "30px" }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
          <XAxis dataKey="vehicle" fontSize={18} stroke="#ffffff" />
          <YAxis fontSize={18} stroke="#ffffff" />
          <Tooltip wrapperStyle={{ fontSize: "16px", color: "#000" }} />
          <Legend wrapperStyle={{ fontSize: "18px", color: "#ffffff" }} />
          <Bar dataKey="profit" fill="#2563eb" barSize={50} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProfitLossMeter;
