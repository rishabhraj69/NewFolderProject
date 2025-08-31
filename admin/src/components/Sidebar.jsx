import React from "react";

const Sidebar = ({ setActivePage }) => {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>
      <ul>
        <li onClick={() => setActivePage("dashboard")}>Dashboard</li>
        <li onClick={() => setActivePage("records")}>Records</li>
        <li onClick={() => setActivePage("profit-loss")}>Profit/Loss</li>
      </ul>
    </div>
  );
};

export default Sidebar;
