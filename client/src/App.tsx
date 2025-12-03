import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { LandDetail } from './components/LandDetail';
import { AdminDashboard } from './components/AdminDashboard';
import { Toaster } from './components/ui/sonner';

type Page = 'login' | 'dashboard' | 'landDetail' | 'adminDashboard';
type UserRole = 'admin' | 'penyuluh';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [selectedLandId, setSelectedLandId] = useState<number | null>(null);
  const [userRole, setUserRole] = useState<UserRole>('penyuluh');

  const handleLogin = (role: UserRole = 'penyuluh') => {
    setUserRole(role);
    if (role === 'admin') {
      setCurrentPage('adminDashboard');
    } else {
      setCurrentPage('dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentPage('login');
    setUserRole('penyuluh');
  };

  const handleSelectLand = (landId: number) => {
    setSelectedLandId(landId);
    setCurrentPage('landDetail');
  };

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
    setSelectedLandId(null);
  };

  return (
    <>
      {currentPage === 'login' && <LoginPage onLogin={handleLogin} />}
      {currentPage === 'dashboard' && (
        <Dashboard onSelectLand={handleSelectLand} onLogout={handleLogout} />
      )}
      {currentPage === 'landDetail' && selectedLandId && (
        <LandDetail landId={selectedLandId} onBack={handleBackToDashboard} />
      )}
      {currentPage === 'adminDashboard' && (
        <AdminDashboard onLogout={handleLogout} />
      )}
      <Toaster />
    </>
  );
}
