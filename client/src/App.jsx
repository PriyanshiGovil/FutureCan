import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from './firebase/config';

// Import Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import HistoryPage from './pages/HistoryPage';
import RewardsPage from './pages/RewardsPage';
import TipsPage from './pages/TipsPage';
import SettingsPage from './pages/SettingsPage';
import Spinner from './components/common/Spinner';

// --- NEW: Layout for Protected Pages ---
// This component will render the Navbar and Footer for all protected pages.
const ProtectedLayout = () => {
  // We can add Navbar and Footer here if they are common to all protected pages.
  // For this app, they are already inside each page, which is also fine.
  return <Outlet />; // Renders the child route element (e.g., HomePage)
};


// --- UPDATED: ProtectedRoute Logic ---
// If the user is NOT logged in, redirect them to the /login page.
const ProtectedRoute = () => {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen"><Spinner /></div>;
  }

  return user ? <Outlet /> : <Navigate to="/" />;
};


// --- NEW: PublicRoute Logic ---
// If the user IS logged in, redirect them away from login/signup to the /home page.
const PublicRoute = () => {
    const [user, loading] = useAuthState(auth);

    if (loading) {
        return <div className="flex items-center justify-center min-h-screen"><Spinner /></div>;
    }

    return user ? <Navigate to="/home" /> : <Outlet />;
};


function App() {
  return (
    <Router>
      <Routes>
        {/* --- Public Routes --- */}
        {/* Only accessible to non-logged-in users */}
        <Route element={<PublicRoute />}>
          <Route path="/" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        {/* --- Protected Routes --- */}
        {/* Only accessible to logged-in users */}
        <Route element={<ProtectedRoute />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/tips" element={<TipsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        
        {/* Fallback route to redirect any unknown URL */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;