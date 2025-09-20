import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Analytics as AnalyticsType, Route } from '../../types';
import { TrendingUp, TrendingDown, Fuel, Leaf, DollarSign, Clock, MapPin, Target } from 'lucide-react';

interface AnalyticsProps {
  analytics: AnalyticsType;
  routes: Route[];
}

export function Analytics({ analytics, routes }: AnalyticsProps) {
  const totalFuelConsumed = routes.reduce((sum, route) => sum + route.fuelConsumed, 0);
  const totalEmissions = routes.reduce((sum, route) => sum + route.emissions, 0);
  const totalDistance = routes.reduce((sum, route) => sum + route.totalDistance, 0);
  const avgRouteEfficiency = routes.length > 0 ? totalDistance / routes.length : 0;

  const performanceMetrics = [
    {
      title: 'Total Routes Completed',
      value: analytics.totalRoutes,
      change: '+12%',
      trend: 'up',
      icon: MapPin,
      color: 'text-primary'
    },
    {
      title: 'Jobs Completed',
      value: analytics.totalJobs,
      change: '+18%',
      trend: 'up',
      icon: Target,
      color: 'text-accent'
    },
    {
      title: 'Average Fuel per Route',
      value: `${analytics.avgFuelConsumption.toFixed(1)} gal`,
      change: '-8%',
      trend: 'down',
      icon: Fuel,
      color: 'text-green-500'
    },
    {
      title: 'CO₂ Emissions Reduced',
      value: `${(analytics.totalEmissions / 1000).toFixed(1)}t`,
      change: '-15%',
      trend: 'down',
      icon: Leaf,
      color: 'text-emerald-500'
    },
    {
      title: 'Cost Savings',
      value: `$${analytics.costSavings.toLocaleString()}`,
      change: '+22%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Efficiency Score',
      value: `${analytics.efficiencyScore}%`,
      change: '+5%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-500'
    }
  ];

  const weeklyData = [
    { day: 'Mon', routes: 8, efficiency: 85 },
    { day: 'Tue', routes: 12, efficiency: 92 },
    { day: 'Wed', routes: 10, efficiency: 88 },
    { day: 'Thu', routes: 15, efficiency: 94 },
    { day: 'Fri', routes: 11, efficiency: 90 },
    { day: 'Sat', routes: 6, efficiency: 87 },
    { day: 'Sun', routes: 3, efficiency: 82 }
  ];

  return (
    <div className="space-y-lg">
      <div>
        <h2 className="text-heading">Analytics Dashboard</h2>
        <p className="text-caption text-muted">Track performance and efficiency metrics</p>
      </div>

      {/* Performance Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
        {performanceMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
          const trendColor = metric.trend === 'up' 
            ? metric.title.includes('Emissions') || metric.title.includes('Fuel') 
              ? 'text-green-600' 
              : 'text-green-600'
            : 'text-green-600';

          return (
            <Card key={index}>
              <CardContent className="p-md">
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`w-6 h-6 ${metric.color}`} />
                  <div className={`flex items-center text-sm ${trendColor}`}>
                    <TrendIcon className="w-4 h-4 mr-1" />
                    {metric.change}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-text">{metric.value}</p>
                  <p className="text-caption text-muted">{metric.title}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-md">
        {/* Weekly Route Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Route Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weeklyData.map((data, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 text-caption text-muted">{data.day}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-text">{data.routes} routes</span>
                        <span className="text-sm text-muted">{data.efficiency}%</span>
                      </div>
                      <div className="w-full bg-muted/20 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${data.efficiency}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Environmental Impact */}
        <Card>
          <CardHeader>
            <CardTitle>Environmental Impact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-md">
            <div className="grid grid-cols-2 gap-md text-center">
              <div className="p-4 bg-green-50 rounded-lg">
                <Fuel className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-700">{totalFuelConsumed.toFixed(1)}</p>
                <p className="text-caption text-green-600">Gallons Saved</p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-lg">
                <Leaf className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-emerald-700">{(totalEmissions / 1000).toFixed(1)}</p>
                <p className="text-caption text-emerald-600">Tons CO₂ Reduced</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Fuel Efficiency</span>
                  <span>92%</span>
                </div>
                <div className="w-full bg-muted/20 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Route Optimization</span>
                  <span>87%</span>
                </div>
                <div className="w-full bg-muted/20 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Time Efficiency</span>
                  <span>94%</span>
                </div>
                <div className="w-full bg-muted/20 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '94%' }} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Routes Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Routes Performance</CardTitle>
        </CardHeader>
        <CardContent>
          {routes.length === 0 ? (
            <p className="text-muted text-center py-8">No route data available</p>
          ) : (
            <div className="space-y-md">
              {routes.slice(0, 5).map((route, index) => (
                <div key={route.routeId} className="flex items-center justify-between p-3 bg-muted/5 rounded-md">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-text">Route {route.routeId.split('_')[1]}</p>
                      <p className="text-caption text-muted">{route.jobs.length} jobs completed</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <p className="text-sm font-medium text-text">{route.totalDistance.toFixed(1)} mi</p>
                      <p className="text-xs text-muted">Distance</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text">{route.fuelConsumed.toFixed(1)} gal</p>
                      <p className="text-xs text-muted">Fuel</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text">{Math.round(route.totalDuration / 60)}h</p>
                      <p className="text-xs text-muted">Duration</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}