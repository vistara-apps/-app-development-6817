export interface User {
  userId: string;
  email: string;
  companyName: string;
  subscriptionTier: 'basic' | 'professional' | 'enterprise';
}

export interface Job {
  jobId: string;
  clientId: string;
  clientName: string;
  address: string;
  serviceType: string;
  estimatedDuration: number; // in minutes
  assignedCrewId?: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled' | 'rescheduled';
  scheduledTime: Date;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Crew {
  crewId: string;
  crewName: string;
  vehicleType: string;
  capacity: number;
  isAvailable: boolean;
}

export interface Route {
  routeId: string;
  crewId: string;
  jobs: Job[];
  optimalOrder: string[]; // jobIds in optimal order
  estimatedStartTime: Date;
  estimatedEndTime: Date;
  totalDistance: number; // in miles
  totalDuration: number; // in minutes
  fuelConsumed: number; // in gallons
  emissions: number; // in kg CO2
  status: 'planned' | 'active' | 'completed';
}

export interface WeatherAlert {
  id: string;
  type: 'rain' | 'wind' | 'storm' | 'extreme_heat';
  severity: 'low' | 'medium' | 'high';
  message: string;
  affectedJobs: string[];
  suggestedAction: string;
}

export interface Analytics {
  totalRoutes: number;
  totalJobs: number;
  avgFuelConsumption: number;
  totalEmissions: number;
  efficiencyScore: number;
  costSavings: number;
}