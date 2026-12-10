import React from 'react';
import Index from './Index';
import Report from './Report';
import './App.css';

function App() {
  const pathname = window.location.pathname;
  const isReportPage = pathname === '/report.html' || pathname.endsWith('/report.html');

  return (
    <div className="App">
      {isReportPage ? <Report /> : <Index />}
    </div>
  );
}

export default App;
