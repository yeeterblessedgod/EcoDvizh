import React, { useState } from 'react';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { LandingPage } from './components/LandingPage';
import { CustomerDashboard } from './components/CustomerDashboard';
import { ExecutorDashboard } from './components/ExecutorDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { Loader2 } from 'lucide-react';
import { Toaster } from 'react-hot-toast';

const AppContent: React.FC = () => {
  const { user, userData, loading, signOut } = useAuth();
  const [showLanding, setShowLanding] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-cyan-500">
        <Loader2 className="animate-spin" size={40} />
      </div>
    );
  }

  // 1. Fully Authenticated with Role -> Show Specific Dashboard
  // Unless user explicitly requested to see the Landing Page
  if (user && userData?.role && !showLanding) {
    // Admin Role Check
    if (userData.role === 'admin' || showAdminPanel) {
        return <AdminDashboard onGoToLanding={() => setShowLanding(true)} onBack={() => setShowAdminPanel(false)} />;
    }

    if (userData.role === 'customer') {
        return <CustomerDashboard onGoToLanding={() => setShowLanding(true)} onSwitchToAdmin={() => setShowAdminPanel(true)} />;
    } else if (userData.role === 'executor') {
        return <ExecutorDashboard onGoToLanding={() => setShowLanding(true)} onSwitchToAdmin={() => setShowAdminPanel(true)} />;
    }
    // Fallback for unknown roles (e.g. support)
    return <CustomerDashboard onGoToLanding={() => setShowLanding(true)} />;
  }

  // 2. Fallback: Show Landing Page
  // Pass callback to return to dashboard if user is logged in
  // If user is logged in but has no role (e.g. wiped DB), show AuthModal to recreate profile
  const shouldOpenAuth = !!user && !userData?.role;

  return (
    <>
      <LandingPage 
        onGoToDashboard={() => setShowLanding(false)} 
        initialAuthModalOpen={shouldOpenAuth}
      />
    </>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Toaster position="top-center" reverseOrder={false} />
      <AppContent />
    </AuthProvider>
  );
};

export default App;