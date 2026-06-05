import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Files from './pages/Files';
import Map from './pages/Map';
import Settings from './pages/Settings';
import Me from './pages/Me';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      {/* Global Toast Notification Container */}
      <Toaster 
        position="top-right" 
        reverseOrder={false}
        toastOptions={{
          style: {
            fontFamily: 'system-ui, sans-serif',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          },
          success: {
            style: {
              background: '#10b981',
              color: '#ffffff',
            },
            iconTheme: {
              primary: '#ffffff',
              secondary: '#10b981',
            },
          },
          error: {
            style: {
              background: '#ef4444',
              color: '#ffffff',
            },
            iconTheme: {
              primary: '#ffffff',
              secondary: '#ef4444',
            },
          },
        }}
      />
      
      <Routes>
        {/* Route Guard checking actual state */}
        <Route 
          path="/" 
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />} 
        />
        
        {/* Login Route - Pass the setter function down */}
        <Route path="/login" element={<Login onLoginSuccess={() => setIsAuthenticated(true)} />} />
        
        {/* Dashboard Route - Protected by state */}
        <Route 
          path="/dashboard" 
          element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" replace />} 
        />

        {/* Files Route - Protected by state */}
        <Route 
          path="/files" 
          element={isAuthenticated ? <Files /> : <Navigate to="/login" replace />} 
        />

        {/* Map Route - Protected by state */}
        <Route
          path="/map"
          element={isAuthenticated ? <Map /> : <Navigate to="/login" replace />}
        />

        {/* Settings Route - Protected by state */}
        <Route
          path="/settings"
          element={isAuthenticated ? <Settings /> : <Navigate to="/login" replace />}
        />

        {/* Profile Route - Protected by state */}
        <Route
          path="/me"
          element={isAuthenticated ? <Me /> : <Navigate to="/login" replace />}
        />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}