import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, DollarSign, Search, Route } from 'lucide-react';

const Header = ({ currentView, onViewChange, totalSavings, unreadNotifications }) => {
  const navItems = [
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'savings', icon: DollarSign, label: 'Savings' },
    { id: 'notifications', icon: Bell, label: 'Alerts', badge: unreadNotifications }
  ];

  return (
    <header className="bg-surface border-b border-border">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Route className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-text">RouteWise</h1>
            <p className="text-xs text-text-muted">Your pocket transit genius</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="text-right mr-2">
            <p className="text-sm font-medium text-accent">${totalSavings.toFixed(2)}</p>
            <p className="text-xs text-text-muted">saved</p>
          </div>
          <ConnectButton 
            chainStatus="none"
            accountStatus={{
              smallScreen: 'avatar',
              largeScreen: 'avatar'
            }}
            showBalance={false}
          />
        </div>
      </div>
      
      <nav className="flex border-t border-border">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex-1 flex flex-col items-center py-3 px-2 relative ${
                isActive 
                  ? 'text-accent bg-accent/10' 
                  : 'text-text-muted hover:text-text hover:bg-surface-elevated'
              } transition-colors duration-150`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger text-white text-xs rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};

export default Header;