import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { NotificationBanner } from '../ui/NotificationBanner';
import { WeatherAlert } from '../../types';
import { Cloud, CloudRain, Wind, Sun, AlertTriangle } from 'lucide-react';

interface NotificationCenterProps {
  weatherAlerts: WeatherAlert[];
  onHandleWeatherRescheduling: (alertId: string, action: 'reschedule' | 'proceed' | 'cancel') => void;
  onDismissAlert: (alertId: string) => void;
}

export function NotificationCenter({ 
  weatherAlerts, 
  onHandleWeatherRescheduling, 
  onDismissAlert 
}: NotificationCenterProps) {
  const getWeatherIcon = (type: WeatherAlert['type']) => {
    switch (type) {
      case 'rain': return CloudRain;
      case 'wind': return Wind;
      case 'storm': return Cloud;
      case 'extreme_heat': return Sun;
      default: return AlertTriangle;
    }
  };

  const getAlertVariant = (severity: WeatherAlert['severity']): 'info' | 'warning' | 'success' => {
    switch (severity) {
      case 'high': return 'warning';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'info';
    }
  };

  const mockNotifications = [
    {
      id: 'notif_1',
      type: 'route_completed',
      title: 'Route Completed',
      message: 'Team Alpha completed Route 1 with 5 jobs finished on time.',
      time: '2 minutes ago',
      read: false
    },
    {
      id: 'notif_2', 
      type: 'customer_notification',
      title: 'Customer Notifications Sent',
      message: 'ETA updates sent to 8 customers for today\'s routes.',
      time: '15 minutes ago',
      read: false
    },
    {
      id: 'notif_3',
      type: 'efficiency_alert',
      title: 'Efficiency Milestone',
      message: 'You\'ve achieved 90% route efficiency this week!',
      time: '1 hour ago',
      read: true
    },
    {
      id: 'notif_4',
      type: 'system',
      title: 'System Update',
      message: 'Route optimization algorithm updated with improved traffic data.',
      time: '3 hours ago',
      read: true
    }
  ];

  return (
    <div className="space-y-lg">
      <div>
        <h2 className="text-heading">Notification Center</h2>
        <p className="text-caption text-muted">Weather alerts, route updates, and system notifications</p>
      </div>

      {/* Weather Alerts */}
      {weatherAlerts.length > 0 && (
        <div className="space-y-md">
          <h3 className="text-lg font-medium text-text">Weather Alerts</h3>
          {weatherAlerts.map((alert) => (
            <NotificationBanner
              key={alert.id}
              variant={getAlertVariant(alert.severity)}
              title={`${alert.type.charAt(0).toUpperCase() + alert.type.slice(1)} Alert`}
              message={`${alert.message} - ${alert.suggestedAction}`}
              onDismiss={() => onDismissAlert(alert.id)}
              actions={[
                {
                  label: 'Reschedule Jobs',
                  onClick: () => onHandleWeatherRescheduling(alert.id, 'reschedule'),
                  variant: 'primary'
                },
                {
                  label: 'Proceed Anyway',
                  onClick: () => onHandleWeatherRescheduling(alert.id, 'proceed'),
                  variant: 'secondary'
                }
              ]}
            />
          ))}
        </div>
      )}

      {/* General Notifications */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Notifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-md">
            {mockNotifications.map((notification) => (
              <div 
                key={notification.id}
                className={`p-4 border rounded-md transition-colors ${
                  notification.read 
                    ? 'border-muted/20 bg-surface' 
                    : 'border-primary/20 bg-primary/5'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className={`font-medium ${notification.read ? 'text-muted' : 'text-text'}`}>
                        {notification.title}
                      </h4>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-primary rounded-full" />
                      )}
                    </div>
                    <p className={`text-sm mt-1 ${notification.read ? 'text-muted' : 'text-text'}`}>
                      {notification.message}
                    </p>
                    <p className="text-xs text-muted mt-2">{notification.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Customer Communication Status */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Communication</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-md">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-700">24</div>
                <p className="text-caption text-green-600">SMS Sent Today</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-700">18</div>
                <p className="text-caption text-blue-600">Email Updates</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-700">95%</div>
                <p className="text-caption text-purple-600">Delivery Rate</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted/5 rounded-md">
                <div>
                  <p className="font-medium text-text">Morning ETA Updates</p>
                  <p className="text-caption text-muted">Sent to 8 customers at 8:00 AM</p>
                </div>
                <span className="text-sm text-green-600 font-medium">Delivered</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-muted/5 rounded-md">
                <div>
                  <p className="font-medium text-text">Weather Delay Notifications</p>
                  <p className="text-caption text-muted">Sent to 3 customers at 1:30 PM</p>
                </div>
                <span className="text-sm text-green-600 font-medium">Delivered</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-muted/5 rounded-md">
                <div>
                  <p className="font-medium text-text">Service Completion Updates</p>
                  <p className="text-caption text-muted">Sent to 5 customers at 4:15 PM</p>
                </div>
                <span className="text-sm text-green-600 font-medium">Delivered</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-md">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="font-medium text-text">Route Optimization</span>
                </div>
                <span className="text-sm text-green-600">Online</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-md">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="font-medium text-text">Weather API</span>
                </div>
                <span className="text-sm text-green-600">Online</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-md">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="font-medium text-text">SMS Service</span>
                </div>
                <span className="text-sm text-green-600">Online</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-md">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="font-medium text-text">Maps API</span>
                </div>
                <span className="text-sm text-green-600">Online</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}