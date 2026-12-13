import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Index from './Index';
import Report from './Report';
import Track from './Track';
import About from './About';
import SafetyTips from './SafetyTips';
import Emergency from './Emergency';
import NearbyServices from './NearbyServices';
import './App.css';

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/report" element={<Report />} />
        <Route path="/track" element={<Track />} />
        <Route path="/about" element={<About />} />
        <Route path="/safety-tips" element={<SafetyTips />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/nearby-services" element={<NearbyServices />} />
      </Routes>
    </div>
  );
}

export default App;
