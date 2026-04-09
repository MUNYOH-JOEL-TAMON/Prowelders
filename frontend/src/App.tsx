import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import './i18n/config';
import Navbar from './components/navigation/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';
import Home from './pages/Home';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Profile from './pages/Profile';
import WelderProfile from './pages/WelderProfile';
import Portfolio from './pages/Portfolio';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-[#111111] text-white">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            
            {/* Placeholder routes - will be implemented later */}
            <Route path="/marketplace" element={<Marketplace />} />
            {/* Authenticated Routes */}
            <Route path="/my-projects" element={<ProtectedRoute allowedRoles={['client']}><div className="p-8 text-center">My Projects - Coming Soon</div></ProtectedRoute>} />
            <Route path="/post-project" element={<ProtectedRoute allowedRoles={['client']}><div className="p-8 text-center">Post Project - Coming Soon</div></ProtectedRoute>} />
            <Route path="/my-bids" element={<ProtectedRoute allowedRoles={['welder']}><div className="p-8 text-center">My Bids - Coming Soon</div></ProtectedRoute>} />
            <Route path="/portfolio" element={<ProtectedRoute allowedRoles={['welder']}><Portfolio /></ProtectedRoute>} />
            <Route path="/messages" element={<ProtectedRoute><div className="p-8 text-center">Messages - Coming Soon</div></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/welder/:id" element={<ProtectedRoute><WelderProfile /></ProtectedRoute>} />
            
            {/* 404 */}
            <Route path="*" element={<div className="p-8 text-center"><h1 className="text-2xl font-bold">404 - Page Not Found</h1></div>} />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
