import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './components/Dashboard';
import LogInteraction from './components/LogInteraction';
import HCPProfile from './components/HCPProfile';
import InteractionHistory from './components/InteractionHistory';

function App() {
  return (
    <div className="flex h-screen bg-[#0F172A] text-[#F1F5F9]">
      <Sidebar />
      <main className="flex-1 ml-[240px] overflow-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/log" element={<LogInteraction />} />
          <Route path="/hcps" element={<HCPProfile />} />
          <Route path="/history" element={<InteractionHistory />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
