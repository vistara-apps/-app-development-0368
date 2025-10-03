import React from 'react';
import { Clock, MapPin } from 'lucide-react';
import TransportModeChip from './TransportModeChip';

const SegmentTimeline = ({ segments }) => {
  return (
    <div className="space-y-3">
      {segments.map((segment, index) => (
        <div key={index} className="flex items-center space-x-3">
          <TransportModeChip mode={segment.transportMode} size="sm" />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-text">
                  {segment.provider}
                </span>
                {segment.liveVehiclePosition && (
                  <span className="text-xs bg-accent text-white px-2 py-1 rounded">
                    Live
                  </span>
                )}
              </div>
              
              <div className="text-sm text-text-muted">
                ${segment.cost.toFixed(2)}
              </div>
            </div>
            
            <div className="flex items-center justify-between text-xs text-text-muted">
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{segment.departureTime} - {segment.arrivalTime}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <span>{segment.duration} min</span>
                {segment.crowdingLevel && (
                  <span className={`
                    px-1 py-0.5 rounded text-xs
                    ${segment.crowdingLevel === 'low' ? 'bg-accent/20 text-accent' : ''}
                    ${segment.crowdingLevel === 'medium' ? 'bg-warning/20 text-warning' : ''}
                    ${segment.crowdingLevel === 'high' ? 'bg-danger/20 text-danger' : ''}
                  `}>
                    {segment.crowdingLevel}
                  </span>
                )}
              </div>
            </div>
            
            {segment.delayPrediction && segment.delayPrediction > 0 && (
              <div className="text-xs text-warning mt-1">
                Predicted delay: {segment.delayPrediction} min
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SegmentTimeline;