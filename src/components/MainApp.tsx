import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import SwipeCards from './SwipeCards';
import Matches from './Matches';
import MyAnimals from './MyAnimals';
import Messaging from './Messaging';
import Footer from './Footer';
import { Heart, Flame, User, LogOut, MessageCircle } from 'lucide-react';

type View = 'swipe' | 'matches' | 'animals' | 'messages';

interface MainAppProps {
  setCurrentPage?: (page: 'main' | 'privacy' | 'terms') => void;
}

export default function MainApp({ setCurrentPage }: MainAppProps) {
  const [currentView, setCurrentView] = useState<View>('swipe');
  const [hasNewMatches, setHasNewMatches] = useState(false);
  const [unreadMessageCount, setUnreadMessageCount] = useState(0);
  const { user, signOut } = useAuth();

  useEffect(() => {
    if (!user) return;

    const checkUnreadMessages = async () => {
      const { data: unreadCount, error } = await supabase
        .from('messages')
        .select('*', { count: 'exact', head: true })
        .eq('recipient_id', user.id)
        .is('read_at', null);

      if (!error && unreadCount !== null) {
        setUnreadMessageCount(unreadCount);
      }
    };

    checkUnreadMessages();

    const subscription = supabase
      .channel(`user:${user.id}:messages`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `recipient_id=eq.${user.id}`,
        },
        () => {
          checkUnreadMessages();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [user]);

  const handleSignOut = async () => {
    if (confirm('Are you sure you want to sign out?')) {
      await signOut();
    }
  };

  const handleViewMatches = () => {
    setCurrentView('matches');
    setHasNewMatches(false);
  };

  const handleViewMessages = () => {
    setCurrentView('messages');
    setUnreadMessageCount(0);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 flex flex-col">
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
                AnimalDateFinder
              </span>
            </div>

            <button
              onClick={handleSignOut}
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 pb-4">
        {currentView === 'swipe' && <SwipeCards />}
        {currentView === 'matches' && <Matches />}
        {currentView === 'messages' && <Messaging onMessageRead={() => setUnreadMessageCount(0)} />}
        {currentView === 'animals' && <MyAnimals />}
      </main>

      <Footer
        onPrivacyClick={() => setCurrentPage?.('privacy')}
        onTermsClick={() => setCurrentPage?.('terms')}
      />

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40">
        <div className="max-w-md mx-auto px-2 sm:px-4">
          <div className="flex items-center justify-around h-20">
            <button
              onClick={() => setCurrentView('swipe')}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition ${
                currentView === 'swipe'
                  ? 'text-pink-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Flame className={`w-6 h-6 sm:w-7 sm:h-7 ${currentView === 'swipe' ? 'fill-pink-600' : ''}`} />
              <span className="text-xs font-medium">Swipe</span>
            </button>

            <button
              onClick={handleViewMatches}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition relative ${
                currentView === 'matches'
                  ? 'text-pink-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Heart className={`w-6 h-6 sm:w-7 sm:h-7 ${currentView === 'matches' ? 'fill-pink-600' : ''}`} />
              {hasNewMatches && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
              <span className="text-xs font-medium">Matches</span>
            </button>

            <button
              onClick={handleViewMessages}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition relative ${
                currentView === 'messages'
                  ? 'text-pink-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <MessageCircle className={`w-6 h-6 sm:w-7 sm:h-7 ${currentView === 'messages' ? 'fill-pink-600' : ''}`} />
              {unreadMessageCount > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadMessageCount > 9 ? '9+' : unreadMessageCount}
                </span>
              )}
              <span className="text-xs font-medium">Messages</span>
            </button>

            <button
              onClick={() => setCurrentView('animals')}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition ${
                currentView === 'animals'
                  ? 'text-pink-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <User className={`w-6 h-6 sm:w-7 sm:h-7 ${currentView === 'animals' ? 'fill-pink-600' : ''}`} />
              <span className="text-xs font-medium">My Animals</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
