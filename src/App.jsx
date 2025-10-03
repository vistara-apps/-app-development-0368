import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import RouteSearch from './components/RouteSearch';
import RouteResults from './components/RouteResults';
import SavingsTracker from './components/SavingsTracker';
import NotificationCenter from './components/NotificationCenter';
import { mockRouteData } from './utils/mockData';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const { isConnected } = useAccount();
  const [currentView, setCurrentView] = useState('search');
  const [searchResults, setSearchResults] = useState([]);
  const [totalSavings, setTotalSavings] = useState(127.50);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'delay',
      title: 'Delay Predicted',
      message: 'Your 5:15 PM train predicted 12 min late. Tap for alternatives.',
      timestamp: new Date(),
      read: false
    }
  ]);

  const handleSearch = (searchData) => {
    // Simulate API call with mock data
    setTimeout(() => {
      const routes = mockRouteData.generateRoutes(searchData.origin, searchData.destination);
      setSearchResults(routes);
      setCurrentView('results');
    }, 1000);
  };

  const handleRouteSelect = (route) => {
    // Simulate starting journey
    const savings = Math.random() * 10 + 2; // $2-12 savings
    setTotalSavings(prev => prev + savings);
    
    // Add success notification
    const notification = {
      id: Date.now(),
      type: 'success',
      title: 'Journey Started',
      message: `Route activated. Estimated savings: $${savings.toFixed(2)}`,
      timestamp: new Date(),
      read: false
    };
    setNotifications(prev => [notification, ...prev]);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'search':
        return <RouteSearch onSearch={handleSearch} />;
      case 'results':
        return (
          <RouteResults 
            routes={searchResults}
            onRouteSelect={handleRouteSelect}
            onBack={() => setCurrentView('search')}
          />
        );
      case 'savings':
        return <SavingsTracker totalSavings={totalSavings} />;
      case 'notifications':
        return (
          <NotificationCenter 
            notifications={notifications}
            onNotificationRead={(id) => {
              setNotifications(prev => 
                prev.map(n => n.id === id ? { ...n, read: true } : n)
              );
            }}
          />
        );
      default:
        return <RouteSearch onSearch={handleSearch} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="max-w-md mx-auto">
        <Header 
          currentView={currentView}
          onViewChange={setCurrentView}
          totalSavings={totalSavings}
          unreadNotifications={notifications.filter(n => !n.read).length}
        />
        
        <main className="px-4 pb-safe-bottom">
          {renderCurrentView()}
        </main>
      </div>
    </div>
  );
}

export default App;