import React, { useState } from 'react';
import { ArrowLeft, Clock, DollarSign, MapPin, Zap, TrendingDown } from 'lucide-react';
import RouteCard from './RouteCard';
import TransportModeChip from './TransportModeChip';

const RouteResults = ({ routes, onRouteSelect, onBack }) => {
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [sortBy, setSortBy] = useState('balanced');

  const sortOptions = [
    { id: 'fastest', label: 'Fastest', icon: Zap },
    { id: 'cheapest', label: 'Cheapest', icon: TrendingDown },
    { id: 'balanced', label: 'Balanced', icon: Clock }
  ];

  const sortedRoutes = [...routes].sort((a, b) => {
    switch (sortBy) {
      case 'fastest':
        return a.totalDuration - b.totalDuration;
      case 'cheapest':
        return a.totalCost - b.totalCost;
      default:
        return (a.totalDuration * 0.6 + a.totalCost * 0.4) - (b.totalDuration * 0.6 + b.totalCost * 0.4);
    }
  });

  const handleRouteClick = (route) => {
    setSelectedRoute(selectedRoute?.routeId === route.routeId ? null : route);
  };

  const handleStartJourney = (route) => {
    onRouteSelect(route);
  };

  return (
    <div className="space-y-4 py-4">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-text-muted hover:text-text"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        
        <h2 className="text-lg font-semibold">Routes Found</h2>
        <div className="w-16" /> {/* Spacer for alignment */}
      </div>

      <div className="flex space-x-2 overflow-x-auto pb-2">
        {sortOptions.map((option) => {
          const Icon = option.icon;
          const isActive = sortBy === option.id;
          
          return (
            <button
              key={option.id}
              onClick={() => setSortBy(option.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap ${
                isActive
                  ? 'bg-accent text-white'
                  : 'bg-surface text-text-muted hover:bg-surface-elevated'
              } transition-colors duration-150`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {sortedRoutes.map((route, index) => (
          <RouteCard
            key={route.routeId}
            route={route}
            isExpanded={selectedRoute?.routeId === route.routeId}
            onClick={() => handleRouteClick(route)}
            onStartJourney={() => handleStartJourney(route)}
            rank={index + 1}
            sortBy={sortBy}
          />
        ))}
      </div>

      {sortedRoutes.length === 0 && (
        <div className="text-center py-12">
          <MapPin className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Routes Found</h3>
          <p className="text-text-muted">
            Try adjusting your search or check back later
          </p>
        </div>
      )}
    </div>
  );
};

export default RouteResults;