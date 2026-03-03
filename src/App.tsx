import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Auth from './components/Auth';
import MainApp from './components/MainApp';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsAndConditions from './components/TermsAndConditions';

type Page = 'main' | 'privacy' | 'terms';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('main');

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-orange-100 flex items-center justify-center">
        <div className="text-gray-500 text-lg">Loading...</div>
      </div>
    );
  }

  if (currentPage === 'privacy') {
    return (
      <PrivacyPolicy onBack={() => setCurrentPage('main')} />
    );
  }

  if (currentPage === 'terms') {
    return (
      <TermsAndConditions onBack={() => setCurrentPage('main')} />
    );
  }

  return user ? <MainApp setCurrentPage={setCurrentPage} /> : <Auth setCurrentPage={setCurrentPage} />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
