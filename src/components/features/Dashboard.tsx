import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Analytics, Route, WeatherAlert } from '../../types';
import { TrendingUp, Fuel, Leaf, DollarSign, MapPin, Clock } from 'lucide-react';

interface DashboardProps {
  analytics: Analytics;
  routes: Route[];
  weatherAlerts: WeatherAlert[];
}

export function Dashboard({ analytics, routes, weatherAlerts }: DashboardProps) {
  const activeRoutes = routes.filter(route => route.status === 'active');
  const plannedRoutes = routes.filter(route => route.status === 'planned');

  const statCards = [
    {
      title: 'Routes Today',
      value: plannedRoutes.length,
      change: '+12%',
      icon: MapPin,
      color: 'text-primary'
    },
    {
      title: 'Efficiency Score',
      value: `${analytics.efficiencyScore}%`,
      change: '+5%',
      icon: TrendingUp,
      color: 'text-accent'
    },
    {
      title: 'Fuel Saved',
      value: `${analytics.avgFuelConsumption.toFixed(1)}gal`,
      change: '-8%',
      icon: Fuel,
      color: 'text-green-500'
    },
    {
      title: 'CO₂ Reduced',
      value: `${(analytics.totalEmissions / 1000).toFixed(1)}t`,
      change: '-15%',
      icon: Leaf,
      color: 'text-emerald-500'
    }
  ];

  return (
    <div className="space-y-lg">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-md">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-caption text-muted">{stat.title}</p>
                    <p className="text-2xl font-bold text-text">{stat.value}</p>
                    <p className="text-xs text-green-600">{stat.change} from last week</p>
                  </div>
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Active Routes and Weather Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-md">
        {/* Active Routes */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Routes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-md">
            {plannedRoutes.length === 0 ? (
              <p className="text-muted text-center py-8">No routes planned for today</p>
            ) : (
              plannedRoutes.map((route) => (
                <div
                  key={route.routeId}
                  className="flex items-center justify-between p-3 bg-muted/5 rounded-md"
                >
                  <div className="space-y-1">
                    <p className="font-medium text-text">
                      Route {route.routeId.split('_')[1]}
                    </p>
                    <p className="text-caption text-muted">
                      {route.jobs.length} jobs • {route.totalDistance.toFixed(1)} miles
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="flex items-center text-caption text-muted">
                      <Clock className="w-3 h-3 mr-1" />
                      {Math.round(route.totalDuration / 60)}h {route.totalDuration % 60}m
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      route.status === 'planned' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {route.status}
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Weather Alerts */}
        <Card>
          <CardHeader>
            <CardTitle>Weather Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-md">
            {weatherAlerts.length === 0 ? (
              <p className="text-muted text-center py-8">No weather alerts</p>
            ) : (
              weatherAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-md border-l-4 ${
                    alert.severity === 'high'
                      ? 'border-red-500 bg-red-50'
                      : alert.severity === 'medium'
                      ? 'border-yellow-500 bg-yellow-50'
                      : 'border-blue-500 bg-blue-50'
                  }`}
                >
                  <div className="space-y-1">
                    <p className="font-medium text-text capitalize">
                      {alert.type} Alert
                    </p>
                    <p className="text-caption text-muted">{alert.message}</p>
                    <p className="text-xs text-muted">
                      Affects {alert.affectedJobs.length} jobs
                    </p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
            <button className="p-4 text-left bg-muted/5 rounded-md hover:bg-muted/10 transition-colors">
              <MapPin className="w-6 h-6 text-primary mb-2" />
              <p className="font-medium text-text">Optimize Routes</p>
              <p className="text-caption text-muted">Create efficient routes for today</p>
            </button>
            <button className="p-4 text-left bg-muted/5 rounded-md hover:bg-muted/10 transition-colors">
              <Calendar className="w-6 h-6 text-accent mb-2" />
              <p className="font-medium text-text">Add Job</p>
              <p className="text-caption text-muted">Schedule new lawn care service</p>
            </button>
            <button className="p-4 text-left bg-muted/5 rounded-md hover:bg-muted/10 transition-colors">
              <TrendingUp className="w-6 h-6 text-green-500 mb-2" />
              <p className="font-medium text-text">View Reports</p>
              <p className="text-caption text-muted">Analyze performance metrics</p>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}