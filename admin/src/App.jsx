import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import "./app.css";

const App = () => {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="app-container">
      <Sidebar setActivePage={setActivePage} />
      <div className="main-content">
        <Header title={activePage.charAt(0).toUpperCase() + activePage.slice(1)} />
        <div className="content-area">
          {activePage === "dashboard" && <Dashboard />}
        </div>
      </div>
    </div>
  );
};

export default App;
