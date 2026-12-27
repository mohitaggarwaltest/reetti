/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.tsx';
import { DataProvider } from './context/DataContext.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { EnquiryModal } from './components/EnquiryModal.tsx';

// Pages
import { Home } from './pages/Home.tsx';
import { About } from './pages/About.tsx';
import { Services } from './pages/Services.tsx';
import { Gallery } from './pages/Gallery.tsx';
import { Reviews } from './pages/Reviews.tsx';
import { Contact } from './pages/Contact.tsx';
import { Login } from './pages/Login.tsx';
import { Signup } from './pages/Signup.tsx';
import { UserDashboard } from './pages/UserDashboard.tsx';
import { AdminDashboard } from './pages/AdminDashboard.tsx';

// Protected Route for Authenticated Users
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF9F0]">
        <div className="animate-spin text-2xl text-[#790D25]">🌸</div>
      </div>
    );
  }
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

// Admin Route Protected with role == 'admin'
const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, isAdmin, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF9F0]">
        <div className="animate-spin text-2xl text-[#790D25]">🌸</div>
      </div>
    );
  }
  if (!currentUser || !isAdmin) {
    return <Navigate to="/login?tab=admin" replace />;
  }
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string>('');
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location.pathname, location.search]);

  const handleOpenEnquiryModal = (serviceTitle?: string) => {
    if (serviceTitle) {
      setPrefilledService(serviceTitle);
    } else {
      setPrefilledService('');
    }
    setEnquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F0] text-[#32131C]">
      {/* Top Navbar */}
      <Navbar onOpenEnquiryModal={() => handleOpenEnquiryModal()} />

      {/* Main Page Routes */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home onOpenEnquiryModal={handleOpenEnquiryModal} />} />
          <Route path="/about" element={<About onOpenEnquiryModal={() => handleOpenEnquiryModal()} />} />
          <Route path="/services" element={<Services onOpenEnquiryModal={handleOpenEnquiryModal} />} />
          <Route path="/gallery" element={<Gallery onOpenEnquiryModal={handleOpenEnquiryModal} />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Royal Footer */}
      <Footer />

      {/* Universal Pre-filled Enquiry & Booking Modal */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        prefilledService={prefilledService}
      />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <AppContent />
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
