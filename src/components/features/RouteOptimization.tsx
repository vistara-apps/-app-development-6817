import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { Button } from '../ui/Button';
import { Route, Job, Crew } from '../../types';
import { MapPin, Clock, Fuel, Navigation, CheckCircle } from 'lucide-react';

interface RouteOptimizationProps {
  jobs: Job[];
  crews: Crew[];
  routes: Route[];
  onOptimizeRoute: (crewId: string, jobIds: string[]) => Route;
}

export function RouteOptimization({ jobs, crews, routes, onOptimizeRoute }: RouteOptimizationProps) {
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);
  const [selectedCrew, setSelectedCrew] = useState<string>('');
  const [optimizedRoute, setOptimizedRoute] = useState<Route | null>(null);

  const unassignedJobs = jobs.filter(job => !job.assignedCrewId && job.status === 'scheduled');
  const availableCrews = crews.filter(crew => crew.isAvailable);

  const handleJobToggle = (jobId: string) => {
    setSelectedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const handleOptimize = () => {
    if (selectedCrew && selectedJobs.length > 0) {
      const route = onOptimizeRoute(selectedCrew, selectedJobs);
      setOptimizedRoute(route);
      setSelectedJobs([]);
      setSelectedCrew('');
    }
  };

  const canOptimize = selectedCrew && selectedJobs.length > 0;

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading">Route Optimization</h2>
          <p className="text-caption text-muted">Create efficient routes for your lawn care crews</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-md">
        {/* Job Selection */}
        <Card>
          <CardHeader>
            <CardTitle>Unassigned Jobs ({unassignedJobs.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-md max-h-96 overflow-y-auto">
            {unassignedJobs.map((job) => (
              <div
                key={job.jobId}
                className={`p-3 border rounded-md cursor-pointer transition-colors ${
                  selectedJobs.includes(job.jobId)
                    ? 'border-primary bg-primary/5'
                    : 'border-muted/30 hover:border-muted/50'
                }`}
                onClick={() => handleJobToggle(job.jobId)}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <p className="font-medium text-text">{job.clientName}</p>
                    <p className="text-caption text-muted">{job.address}</p>
                    <div className="flex items-center text-caption text-muted">
                      <Clock className="w-3 h-3 mr-1" />
                      {job.estimatedDuration}min • {job.serviceType}
                    </div>
                  </div>
                  {selectedJobs.includes(job.jobId) && (
                    <CheckCircle className="w-5 h-5 text-primary" />
                  )}
                </div>
              </div>
            ))}
            {unassignedJobs.length === 0 && (
              <p className="text-muted text-center py-8">All jobs are assigned</p>
            )}
          </CardContent>
        </Card>

        {/* Crew Selection & Optimization */}
        <Card>
          <CardHeader>
            <CardTitle>Select Crew</CardTitle>
          </CardHeader>
          <CardContent className="space-y-md">
            {availableCrews.map((crew) => (
              <div
                key={crew.crewId}
                className={`p-3 border rounded-md cursor-pointer transition-colors ${
                  selectedCrew === crew.crewId
                    ? 'border-primary bg-primary/5'
                    : 'border-muted/30 hover:border-muted/50'
                }`}
                onClick={() => setSelectedCrew(crew.crewId)}
              >
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-medium text-text">{crew.crewName}</p>
                    <p className="text-caption text-muted">
                      {crew.vehicleType} • Capacity: {crew.capacity}
                    </p>
                  </div>
                  {selectedCrew === crew.crewId && (
                    <CheckCircle className="w-5 h-5 text-primary" />
                  )}
                </div>
              </div>
            ))}

            <div className="pt-md border-t border-muted/20">
              <div className="space-y-md">
                <div className="text-sm">
                  <p className="text-muted">Selected Jobs: {selectedJobs.length}</p>
                  <p className="text-muted">
                    Est. Duration: {
                      selectedJobs.reduce((total, jobId) => {
                        const job = jobs.find(j => j.jobId === jobId);
                        return total + (job?.estimatedDuration || 0);
                      }, 0)
                    } minutes
                  </p>
                </div>
                <Button
                  onClick={handleOptimize}
                  disabled={!canOptimize}
                  className="w-full"
                  icon={Navigation}
                >
                  Optimize Route
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Route Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Optimized Route</CardTitle>
          </CardHeader>
          <CardContent>
            {optimizedRoute ? (
              <div className="space-y-md">
                <div className="grid grid-cols-2 gap-md text-sm">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-primary" />
                      <span>{optimizedRoute.totalDistance.toFixed(1)} miles</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-accent" />
                      <span>{Math.round(optimizedRoute.totalDuration / 60)}h {optimizedRoute.totalDuration % 60}m</span>
                    </div>
                    <div className="flex items-center">
                      <Fuel className="w-4 h-4 mr-2 text-green-500" />
                      <span>{optimizedRoute.fuelConsumed.toFixed(1)} gal</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-muted">Emissions:</p>
                    <p className="text-lg font-semibold text-text">
                      {optimizedRoute.emissions.toFixed(1)} kg CO₂
                    </p>
                  </div>
                </div>

                <div className="border-t border-muted/20 pt-md">
                  <p className="text-sm font-medium text-text mb-2">Route Order:</p>
                  <div className="space-y-2">
                    {optimizedRoute.jobs.map((job, index) => (
                      <div key={job.jobId} className="flex items-center text-sm">
                        <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs mr-2">
                          {index + 1}
                        </div>
                        <span className="text-text">{job.clientName}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <Navigation className="w-12 h-12 text-muted mx-auto mb-2" />
                <p className="text-muted">Select jobs and crew to optimize route</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Existing Routes */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Routes</CardTitle>
        </CardHeader>
        <CardContent>
          {routes.length === 0 ? (
            <p className="text-muted text-center py-8">No routes created yet</p>
          ) : (
            <div className="space-y-md">
              {routes.map((route) => (
                <div key={route.routeId} className="p-4 border border-muted/30 rounded-md">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-medium text-text">Route {route.routeId.split('_')[1]}</h4>
                      <p className="text-caption text-muted">
                        {crews.find(c => c.crewId === route.crewId)?.crewName}
                      </p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                      route.status === 'planned' 
                        ? 'bg-blue-100 text-blue-800' 
                        : route.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {route.status}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted">Jobs</p>
                      <p className="font-medium">{route.jobs.length}</p>
                    </div>
                    <div>
                      <p className="text-muted">Distance</p>
                      <p className="font-medium">{route.totalDistance.toFixed(1)} mi</p>
                    </div>
                    <div>
                      <p className="text-muted">Duration</p>
                      <p className="font-medium">{Math.round(route.totalDuration / 60)}h {route.totalDuration % 60}m</p>
                    </div>
                    <div>
                      <p className="text-muted">Fuel</p>
                      <p className="font-medium">{route.fuelConsumed.toFixed(1)} gal</p>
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