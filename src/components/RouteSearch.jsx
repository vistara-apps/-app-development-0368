import React, { useState } from 'react';
import { MapPin, Clock, Search, Target } from 'lucide-react';

const RouteSearch = ({ onSearch }) => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureTime, setDepartureTime] = useState('now');
  const [isSearching, setIsSearching] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!origin || !destination) return;
    
    setIsSearching(true);
    await onSearch({ origin, destination, departureTime });
    setIsSearching(false);
  };

  const popularDestinations = [
    { name: 'Downtown Station', type: 'train' },
    { name: 'Airport Terminal', type: 'bus' },
    { name: 'University Campus', type: 'metro' },
    { name: 'Mall Plaza', type: 'bus' }
  ];

  return (
    <div className="space-y-6 py-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Find Your Route</h2>
        <p className="text-text-muted">
          Compare all transit options in real-time
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-4">
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-accent" />
            <input
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="From (current location)"
              className="input pl-11 w-full"
            />
          </div>
          
          <div className="relative">
            <Target className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-primary" />
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Where to?"
              className="input pl-11 w-full"
            />
          </div>

          <div className="relative">
            <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
            <select
              value={departureTime}
              onChange={(e) => setDepartureTime(e.target.value)}
              className="input pl-11 w-full appearance-none"
            >
              <option value="now">Leave now</option>
              <option value="custom">Choose time</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={!origin || !destination || isSearching}
          className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {isSearching ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Scanning 47 transit options...</span>
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              <span>Find Routes</span>
            </>
          )}
        </button>
      </form>

      <div>
        <h3 className="text-lg font-semibold mb-3">Popular Destinations</h3>
        <div className="grid grid-cols-2 gap-3">
          {popularDestinations.map((dest, index) => (
            <button
              key={index}
              onClick={() => setDestination(dest.name)}
              className="card hover:bg-surface-elevated transition-colors duration-150 text-left"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full bg-transit-${dest.type}`} />
                <span className="text-sm font-medium">{dest.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RouteSearch;