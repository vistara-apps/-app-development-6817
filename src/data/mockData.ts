import { User, Job, Crew, Route, WeatherAlert, Analytics } from '../types';

export const mockUser: User = {
  userId: 'user_1',
  email: 'john@greenlawncare.com',
  companyName: 'Green Lawn Care Co.',
  subscriptionTier: 'professional'
};

export const mockJobs: Job[] = [
  {
    jobId: 'job_1',
    clientId: 'client_1',
    clientName: 'Smith Residence',
    address: '123 Oak Street, Springfield, IL',
    serviceType: 'Lawn Mowing',
    estimatedDuration: 45,
    assignedCrewId: 'crew_1',
    status: 'scheduled',
    scheduledTime: new Date(2024, 0, 15, 9, 0),
    coordinates: { lat: 39.7817, lng: -89.6501 }
  },
  {
    jobId: 'job_2',
    clientId: 'client_2',
    clientName: 'Johnson Property',
    address: '456 Maple Ave, Springfield, IL',
    serviceType: 'Hedge Trimming',
    estimatedDuration: 30,
    assignedCrewId: 'crew_1',
    status: 'scheduled',
    scheduledTime: new Date(2024, 0, 15, 10, 30),
    coordinates: { lat: 39.7901, lng: -89.6440 }
  },
  {
    jobId: 'job_3',
    clientId: 'client_3',
    clientName: 'Wilson Estate',
    address: '789 Pine Road, Springfield, IL',
    serviceType: 'Full Service',
    estimatedDuration: 90,
    status: 'scheduled',
    scheduledTime: new Date(2024, 0, 15, 13, 0),
    coordinates: { lat: 39.7990, lng: -89.6350 }
  },
  {
    jobId: 'job_4',
    clientId: 'client_4',
    clientName: 'Davis Home',
    address: '321 Elm Street, Springfield, IL',
    serviceType: 'Fertilization',
    estimatedDuration: 25,
    status: 'scheduled',
    scheduledTime: new Date(2024, 0, 15, 15, 0),
    coordinates: { lat: 39.7750, lng: -89.6600 }
  }
];

export const mockCrews: Crew[] = [
  {
    crewId: 'crew_1',
    crewName: 'Team Alpha',
    vehicleType: 'Pickup Truck',
    capacity: 8,
    isAvailable: true
  },
  {
    crewId: 'crew_2',
    crewName: 'Team Beta',
    vehicleType: 'Van',
    capacity: 6,
    isAvailable: true
  },
  {
    crewId: 'crew_3',
    crewName: 'Team Gamma',
    vehicleType: 'Trailer Setup',
    capacity: 12,
    isAvailable: false
  }
];

export const mockRoutes: Route[] = [
  {
    routeId: 'route_1',
    crewId: 'crew_1',
    jobs: mockJobs.slice(0, 2),
    optimalOrder: ['job_1', 'job_2'],
    estimatedStartTime: new Date(2024, 0, 15, 9, 0),
    estimatedEndTime: new Date(2024, 0, 15, 11, 15),
    totalDistance: 12.5,
    totalDuration: 135,
    fuelConsumed: 1.875,
    emissions: 16.66,
    status: 'planned'
  }
];

export const mockWeatherAlerts: WeatherAlert[] = [
  {
    id: 'alert_1',
    type: 'rain',
    severity: 'medium',
    message: 'Heavy rain expected between 2-4 PM today',
    affectedJobs: ['job_3', 'job_4'],
    suggestedAction: 'Reschedule affected jobs to tomorrow morning'
  }
];

export const mockAnalytics: Analytics = {
  totalRoutes: 156,
  totalJobs: 892,
  avgFuelConsumption: 12.3,
  totalEmissions: 1247.8,
  efficiencyScore: 87,
  costSavings: 2340
};