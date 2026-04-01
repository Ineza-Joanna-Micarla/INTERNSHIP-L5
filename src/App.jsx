import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Cars from './pages/Cars';
import Services from './pages/Services'; 
import ServiceRecord from './pages/ServiceRecord';
import Payment from './pages/Payment';
import Reports from './pages/Reports';
// import Login from './pages/Login';   // Commented out for later
// import Signup from './pages/Signup'; // Commented out for later

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-950 text-slate-200 font-sans">
        {/* Sidebar is now always visible as auth logic is disabled */}
        <Sidebar />
        
        <main className="flex-1 ml-64 p-8">
          <Routes>
            {/* Authentication routes are commented out.
              You can re-enable these once you've fixed the backend services.
            */}
            {/* <Route path="/login" element={<Login />} /> */}
            {/* <Route path="/signup" element={<Signup />} /> */}

            {/* Main Application Routes */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/services" element={<Services />} />
            <Route path="/records" element={<ServiceRecord />} />
            <Route path="/payments" element={<Payment />} />
            <Route path="/reports" element={<Reports />} />
            
            {/* Catch-all redirect back to Dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;