import { useState, useCallback } from 'react';
import { User, Job, Crew, Route, WeatherAlert, Analytics } from '../types';
import { mockJobs, mockCrews, mockRoutes, mockUser, mockWeatherAlerts, mockAnalytics } from '../data/mockData';

export function useAppState() {
  const [user] = useState<User>(mockUser);
  const [jobs, setJobs] = useState<Job[]>(mockJobs);
  const [crews, setCrews] = useState<Crew[]>(mockCrews);
  const [routes, setRoutes] = useState<Route[]>(mockRoutes);
  const [weatherAlerts, setWeatherAlerts] = useState<WeatherAlert[]>(mockWeatherAlerts);
  const [analytics] = useState<Analytics>(mockAnalytics);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'routes' | 'jobs' | 'analytics' | 'notifications'>('dashboard');

  const addJob = useCallback((job: Omit<Job, 'jobId'>) => {
    const newJob: Job = {
      ...job,
      jobId: `job_${Date.now()}`,
    };
    setJobs(prev => [...prev, newJob]);
  }, []);

  const updateJob = useCallback((jobId: string, updates: Partial<Job>) => {
    setJobs(prev => prev.map(job => 
      job.jobId === jobId ? { ...job, ...updates } : job
    ));
  }, []);

  const optimizeRoute = useCallback((crewId: string, jobIds: string[]) => {
    // Mock route optimization algorithm
    const selectedJobs = jobs.filter(job => jobIds.includes(job.jobId));
    const totalDuration = selectedJobs.reduce((sum, job) => sum + job.estimatedDuration, 0);
    const totalDistance = jobIds.length * 5.2; // Mock calculation
    const fuelConsumed = totalDistance * 0.15; // Mock calculation
    const emissions = fuelConsumed * 8.887; // kg CO2 per gallon

    const newRoute: Route = {
      routeId: `route_${Date.now()}`,
      crewId,
      jobs: selectedJobs,
      optimalOrder: jobIds,
      estimatedStartTime: new Date(),
      estimatedEndTime: new Date(Date.now() + totalDuration * 60000),
      totalDistance,
      totalDuration,
      fuelConsumed,
      emissions,
      status: 'planned'
    };

    setRoutes(prev => [...prev, newRoute]);
    
    // Update job assignments
    jobIds.forEach(jobId => {
      updateJob(jobId, { assignedCrewId: crewId, status: 'scheduled' });
    });

    return newRoute;
  }, [jobs, updateJob]);

  const handleWeatherRescheduling = useCallback((alertId: string, action: 'reschedule' | 'proceed' | 'cancel') => {
    const alert = weatherAlerts.find(a => a.id === alertId);
    if (!alert) return;

    if (action === 'reschedule') {
      alert.affectedJobs.forEach(jobId => {
        const job = jobs.find(j => j.jobId === jobId);
        if (job) {
          const newTime = new Date(job.scheduledTime.getTime() + 24 * 60 * 60 * 1000); // Reschedule for next day
          updateJob(jobId, { 
            scheduledTime: newTime, 
            status: 'rescheduled' 
          });
        }
      });
    }

    setWeatherAlerts(prev => prev.filter(a => a.id !== alertId));
  }, [jobs, updateJob, weatherAlerts]);

  const dismissWeatherAlert = useCallback((alertId: string) => {
    setWeatherAlerts(prev => prev.filter(a => a.id !== alertId));
  }, []);

  return {
    user,
    jobs,
    crews,
    routes,
    weatherAlerts,
    analytics,
    activeTab,
    setActiveTab,
    addJob,
    updateJob,
    optimizeRoute,
    handleWeatherRescheduling,
    dismissWeatherAlert,
  };
}