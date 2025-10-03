import React from 'react';
import { Clock, DollarSign, ChevronDown, ChevronRight, Play, AlertTriangle, Users } from 'lucide-react';
import TransportModeChip from './TransportModeChip';
import SegmentTimeline from './SegmentTimeline';

const RouteCard = ({ route, isExpanded, onClick, onStartJourney, rank, sortBy }) => {
  const getRankBadge = () => {
    const badges = {
      1: { text: 'FASTEST', color: 'bg-accent' },
      2: { text: 'CHEAPEST', color: 'bg-warning' },
      3: { text: 'BALANCED', color: 'bg-primary' }
    };
    
    if (rank <= 3) {
      const badge = badges[rank];
      return (
        <span className={`${badge.color} text-white text-xs font-bold px-2 py-1 rounded`}>
          {badge.text}
        </span>
      );
    }
    return null;
  };

  const getSavingsIndicator = () => {
    if (rank === 2 && route.savings) {
      return (
        <div className="text-accent text-sm font-medium">
          Save ${route.savings.toFixed(2)}
        </div>
      );
    }
    return null;
  };

  return (
    <div className={`card hover:shadow-card-hover transition-all duration-200 ${
      isExpanded ? 'ring-2 ring-accent/50' : ''
    }`}>
      <div onClick={onClick} className="cursor-pointer">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            {getRankBadge()}
            <div className="flex space-x-1">
              {route.segments.map((segment, index) => (
                <TransportModeChip 
                  key={index} 
                  mode={segment.transportMode}
                  size="sm"
                />
              ))}
            </div>
          </div>
          
          <div className="flex items-center text-text-muted">
            {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-text">
              <Clock className="w-4 h-4" />
              <span className="font-medium">{route.totalDuration} min</span>
            </div>
            
            <div className="flex items-center space-x-1 text-text">
              <DollarSign className="w-4 h-4" />
              <span className="font-medium">${route.totalCost.toFixed(2)}</span>
            </div>
          </div>
          
          {getSavingsIndicator()}
        </div>

        <div className="flex items-center justify-between text-sm text-text-muted">
          <span>{route.departureTime} → {route.arrivalTime}</span>
          
          <div className="flex items-center space-x-2">
            {route.liveStatus === 'delayed' && (
              <div className="flex items-center space-x-1 text-warning">
                <AlertTriangle className="w-4 h-4" />
                <span>Delayed</span>
              </div>
            )}
            
            {route.crowdingLevel && (
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span className={`
                  ${route.crowdingLevel === 'low' ? 'text-accent' : ''}
                  ${route.crowdingLevel === 'medium' ? 'text-warning' : ''}
                  ${route.crowdingLevel === 'high' ? 'text-danger' : ''}
                `}>
                  {route.crowdingLevel}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border animate-slide-up">
          <SegmentTimeline segments={route.segments} />
          
          <div className="flex space-x-3 mt-4">
            <button
              onClick={onStartJourney}
              className="btn-primary flex-1 flex items-center justify-center space-x-2"
            >
              <Play className="w-4 h-4" />
              <span>Start Journey</span>
            </button>
            
            <button className="btn-secondary">
              Share
            </button>
            
            <button className="btn-ghost">
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RouteCard;