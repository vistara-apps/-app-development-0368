import React from 'react';
import { Bus, Train, Zap, Car, Bike, Footprints } from 'lucide-react';

const TransportModeChip = ({ mode, size = 'md', showLabel = false }) => {
  const modeConfig = {
    bus: { icon: Bus, label: 'Bus', color: 'bg-transit-bus' },
    train: { icon: Train, label: 'Train', color: 'bg-transit-train' },
    metro: { icon: Zap, label: 'Metro', color: 'bg-transit-metro' },
    rideshare: { icon: Car, label: 'Ride', color: 'bg-transit-rideshare' },
    bike: { icon: Bike, label: 'Bike', color: 'bg-transit-bike' },
    walk: { icon: Footprints, label: 'Walk', color: 'bg-transit-walk' }
  };

  const config = modeConfig[mode] || modeConfig.bus;
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  };

  const iconSizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <div className={`${config.color} ${sizeClasses[size]} rounded-lg flex items-center justify-center ${
      showLabel ? 'px-2 space-x-1' : ''
    }`}>
      <Icon className={`${iconSizeClasses[size]} text-white`} />
      {showLabel && (
        <span className="text-white text-xs font-medium">{config.label}</span>
      )}
    </div>
  );
};

export default TransportModeChip;