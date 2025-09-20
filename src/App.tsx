import React from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './components/features/Dashboard';
import { RouteOptimization } from './components/features/RouteOptimization';
import { JobManagement } from './components/features/JobManagement';
import { Analytics } from './components/features/Analytics';
import { NotificationCenter } from './components/features/NotificationCenter';
import { useAppState } from './hooks/useAppState';

function App() {
  const {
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
  } = useAppState();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            analytics={analytics}
            routes={routes}
            weatherAlerts={weatherAlerts}
          />
        );
      case 'routes':
        return (
          <RouteOptimization
            jobs={jobs}
            crews={crews}
            routes={routes}
            onOptimizeRoute={optimizeRoute}
          />
        );
      case 'jobs':
        return (
          <JobManagement
            jobs={jobs}
            crews={crews}
            onAddJob={addJob}
            onUpdateJob={updateJob}
          />
        );
      case 'analytics':
        return (
          <Analytics
            analytics={analytics}
            routes={routes}
          />
        );
      case 'notifications':
        return (
          <NotificationCenter
            weatherAlerts={weatherAlerts}
            onHandleWeatherRescheduling={handleWeatherRescheduling}
            onDismissAlert={dismissWeatherAlert}
          />
        );
      default:
        return <Dashboard analytics={analytics} routes={routes} weatherAlerts={weatherAlerts} />;
    }
  };

  return (
    <AppLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppLayout>
  );
}

export default App;