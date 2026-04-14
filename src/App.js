import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';

// --- PAGES ---
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Staff from './pages/Staff';
import AddStaff from './pages/AddStaff';
import Departments from './pages/Departments';
import Post from './pages/Post';
import Register from './pages/Register';

// --- COMPONENTS ---
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Allow session cookies for all requests
axios.defaults.withCredentials = true;

function App() {
  const [user, setUser] = useState(null);       // String: "Joanna"
  const [userRole, setUserRole] = useState(null); // Number: 1
  const [loading, setLoading] = useState(true);

  // --- 1. SESSION RECOVERY ---
  // Runs on page refresh to check if a session cookie exists on the server
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/login');
        
        if (res.data.loggedIn) {
          // FLATTENING LOGIC: Extract strings/numbers from the response object
          // This prevents the "Objects are not valid as React child" error
          setUser(res.data.user); 
          setUserRole(Number(res.data.postID));
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        setUser(null);
        setUserRole(null);
      } finally {
        // Delay slightly for a smoother transition from the loading screen
        setTimeout(() => setLoading(false), 800);
      }
    };
    checkAuth();
  }, []);

  // --- 2. LOGIN HANDLER ---
  const handleLogin = (userData) => {
    // Expected userData: { username: "Joanna", postID: 1 }
    setUser(userData.username);
    setUserRole(Number(userData.postID));
  };

  // --- 3. LOGOUT HANDLER ---
  const handleLogout = async () => {
    try {
      await axios.get('http://localhost:5000/api/logout');
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      // Clear local state regardless of server response
      setUser(null);
      setUserRole(null);
    }
  };

  // --- 4. LOADING STATE ---
  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-cyan-100 border-t-cyan-500 rounded-full animate-spin"></div>
        <p className="mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          St. Luke Medical Systems
        </p>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        
        {/* Only show Navigation UI if a user is logged in */}
        {user && <Navbar user={user} onLogout={handleLogout} />}

        <div className="flex">
          {/* Sidebar uses userRole to toggle between Staff and Admin views */}
          {user && <Sidebar userRole={userRole} onLogout={handleLogout} />}

          <main className={`flex-1 transition-all duration-300 ${user ? 'lg:ml-72 pt-20' : ''}`}>
            <Routes>
              {/* PUBLIC ROUTE: Login */}
              <Route 
                path="/login" 
                element={user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} 
              />

              {/* PROTECTED ROUTES: Requires any logged-in user */}
              <Route 
                path="/" 
                element={user ? <Dashboard /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/staff" 
                element={user ? <Staff /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/add-staff" 
                element={user ? <AddStaff /> : <Navigate to="/login" />} 
              />

              {/* ADMIN PROTECTED ROUTES: Check handled via Sidebar/Server, but UI gates here too */}
              <Route 
                path="/departments" 
                element={user && userRole === 1 ? <Departments /> : <Navigate to="/" />} 
              />
              <Route 
                path="/posts" 
                element={user && userRole === 1 ? <Post /> : <Navigate to="/" />} 
              />
              <Route 
                path="/register" 
                element={user && userRole === 1 ? <Register /> : <Navigate to="/" />} 
              />

              {/* FALLBACK: Redirect unknowns to Dashboard or Login */}
              <Route path="*" element={<Navigate to={user ? "/" : "/login"} />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;