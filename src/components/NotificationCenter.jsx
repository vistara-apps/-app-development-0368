import React from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const NotificationCenter = ({ notifications, onNotificationRead }) => {
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'delay':
        return <AlertTriangle className="w-5 h-5 text-warning" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-accent" />;
      case 'info':
        return <Info className="w-5 h-5 text-primary" />;
      default:
        return <Bell className="w-5 h-5 text-text-muted" />;
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      onNotificationRead(notification.id);
    }
  };

  return (
    <div className="space-y-4 py-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Notifications</h2>
        <p className="text-text-muted">
          Stay updated on your routes
        </p>
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-12">
          <Bell className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Notifications</h3>
          <p className="text-text-muted">
            We'll notify you about delays and route updates
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => handleNotificationClick(notification)}
              className={`card cursor-pointer hover:bg-surface-elevated transition-colors duration-150 ${
                !notification.read ? 'border-accent' : ''
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className="mt-1">
                  {getNotificationIcon(notification.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-text">
                      {notification.title}
                    </h4>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-accent rounded-full" />
                    )}
                  </div>
                  
                  <p className="text-sm text-text-muted mb-2">
                    {notification.message}
                  </p>
                  
                  <div className="flex items-center space-x-1 text-xs text-text-muted">
                    <Clock className="w-3 h-3" />
                    <span>
                      {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card bg-primary/10 border-primary/20">
        <div className="flex items-center space-x-3">
          <Info className="w-5 h-5 text-primary" />
          <div className="flex-1">
            <h4 className="font-semibold text-text mb-1">Smart Alerts</h4>
            <p className="text-sm text-text-muted">
              Enable notifications to get delay predictions and alternative routes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationCenter;