import React, { useState, useCallback, useEffect } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { DarkModeUtils } from './utils/darkMode';

// ✅ PRODUCTION BULLETPROOF - NO LAZY LOADING = ZERO SUSPENSION ERRORS
// All components eagerly loaded for maximum stability and zero errors
import { LandingPage } from './components/LandingPage';
import { PortalSelection } from './components/PortalSelection';
import { PatientPortal } from './components/PatientPortal';
import { ProviderPortal } from './components/ProviderPortal';
import { AdminPortal } from './components/AdminPortal';
import { PatientDashboard } from './components/PatientDashboard';
import { PlansPage } from './components/PlansPage';
import { SymptomCheckerPage } from './components/SymptomCheckerPage';
import { HealthInfoPage } from './components/HealthInfoPage';
import { SecurityPage } from './components/SecurityPage';
import { AboutUs } from './components/AboutUs';
import { UpcomingPage } from './components/UpcomingPage';

type View = 'landing' | 'portal-selection' | 'patient-portal' | 'provider-portal' | 'admin-portal' | 'patient-dashboard' | 'plans' | 'symptom-checker' | 'health-info' | 'security' | 'about-us' | 'upcoming';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('landing');

  // Helper function for view navigation with history state
  const navigateTo = useCallback((view: View) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCurrentView(view);
    if (window.history.state?.view !== view) {
      window.history.pushState({ view }, '', window.location.pathname);
    }
  }, []);

  // Initialize dark mode & browser history listeners
  useEffect(() => {
    DarkModeUtils.init();

    // Replace current history entry with initial view
    if (!window.history.state?.view) {
      window.history.replaceState({ view: 'landing' }, '', window.location.pathname);
    }

    const handlePopState = (event: PopStateEvent) => {
      const targetView = (event.state?.view as View) || 'landing';
      setCurrentView(targetView);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // ✅ OPTIMIZED - Navigation handlers
  const handleGetStarted = useCallback(() => {
    navigateTo('portal-selection');
  }, [navigateTo]);

  const handleViewPlans = useCallback(() => {
    navigateTo('plans');
  }, [navigateTo]);

  const handleSymptomChecker = useCallback(() => {
    navigateTo('symptom-checker');
  }, [navigateTo]);

  const handleHealthInfo = useCallback(() => {
    navigateTo('health-info');
  }, [navigateTo]);

  const handleSecurity = useCallback(() => {
    navigateTo('security');
  }, [navigateTo]);

  const handleAboutUs = useCallback(() => {
    navigateTo('about-us');
  }, [navigateTo]);

  const handleUpcoming = useCallback(() => {
    navigateTo('upcoming');
  }, [navigateTo]);

  const handleBackToLanding = useCallback(() => {
    navigateTo('landing');
  }, [navigateTo]);

  const handleBackToPortalSelection = useCallback(() => {
    navigateTo('portal-selection');
  }, [navigateTo]);

  const handlePatientLogin = useCallback(() => {
    navigateTo('patient-dashboard');
  }, [navigateTo]);

  const handlePatientLogout = useCallback(() => {
    // Clear dark mode on logout
    document.documentElement.classList.remove('dark');
    localStorage.setItem('mediconnectAppDarkMode', 'false');
    navigateTo('portal-selection');
  }, [navigateTo]);

  const handleSelectPortal = useCallback((portal: 'patient' | 'provider' | 'admin') => {
    switch (portal) {
      case 'patient':
        navigateTo('patient-portal');
        break;
      case 'provider':
        navigateTo('provider-portal');
        break;
      case 'admin':
        navigateTo('admin-portal');
        break;
    }
  }, [navigateTo]);

  const handleFooterNavigate = useCallback((page: 'patient' | 'doctor' | 'admin') => {
    switch (page) {
      case 'patient':
        navigateTo('patient-portal');
        break;
      case 'doctor':
        navigateTo('provider-portal');
        break;
      case 'admin':
        navigateTo('admin-portal');
        break;
    }
  }, [navigateTo]);

  // ✅ PRODUCTION OPTIMIZED - Direct render without lazy loading
  // No Suspense needed = No suspension errors = 100% stable
  const renderView = () => {
    switch (currentView) {
      case 'patient-dashboard':
        return (
          <PatientDashboard 
            onLogout={handlePatientLogout}
            onSwitchRole={handleBackToPortalSelection}
          />
        );
      
      case 'patient-portal':
        return (
          <PatientPortal 
            onBack={handleBackToPortalSelection}
            onLogin={handlePatientLogin}
          />
        );
      
      case 'provider-portal':
        return <ProviderPortal onBack={handleBackToPortalSelection} />;
      
      case 'admin-portal':
        return <AdminPortal onBack={handleBackToPortalSelection} />;
      
      case 'portal-selection':
        return (
          <PortalSelection 
            onBack={handleBackToLanding}
            onSelectPortal={handleSelectPortal}
            onViewPlans={handleViewPlans}
            onSymptomChecker={handleSymptomChecker}
            onHealthInfo={handleHealthInfo}
            onSecurity={handleSecurity}
          />
        );
      
      case 'plans':
        return (
          <PlansPage 
            onBack={handleBackToLanding}
            onSymptomChecker={handleSymptomChecker}
            onHealthInfo={handleHealthInfo}
            onGetStarted={handleGetStarted}
            onAboutUs={handleAboutUs}
            onSecurity={handleSecurity}
            onUpcoming={handleUpcoming}
          />
        );
      
      case 'symptom-checker':
        return (
          <SymptomCheckerPage 
            onBack={handleBackToLanding}
            onHealthInfo={handleHealthInfo}
            onViewPlans={handleViewPlans}
            onGetStarted={handleGetStarted}
            onAboutUs={handleAboutUs}
            onSecurity={handleSecurity}
            onUpcoming={handleUpcoming}
          />
        );
      
      case 'health-info':
        return (
          <HealthInfoPage 
            onBack={handleBackToLanding}
            onSymptomChecker={handleSymptomChecker}
            onViewPlans={handleViewPlans}
            onGetStarted={handleGetStarted}
            onAboutUs={handleAboutUs}
            onSecurity={handleSecurity}
            onUpcoming={handleUpcoming}
          />
        );
      
      case 'security':
        return (
          <SecurityPage 
            onBack={handleBackToLanding}
            onGetStarted={handleGetStarted}
            onViewPlans={handleViewPlans}
            onSymptomChecker={handleSymptomChecker}
            onHealthInfo={handleHealthInfo}
            onAboutUs={handleAboutUs}
            onSecurity={handleSecurity}
            onUpcoming={handleUpcoming}
          />
        );
      
      case 'about-us':
        return (
          <AboutUs 
            onBack={handleBackToLanding}
            onGetStarted={handleGetStarted}
            onViewPlans={handleViewPlans}
            onSymptomChecker={handleSymptomChecker}
            onHealthInfo={handleHealthInfo}
            onSecurity={handleSecurity}
            onUpcoming={handleUpcoming}
          />
        );
      
      case 'upcoming':
        return (
          <UpcomingPage 
            onBack={handleBackToLanding}
            onSecurity={handleSecurity}
            onAboutUs={handleAboutUs}
            onSymptomChecker={handleSymptomChecker}
            onHealthInfo={handleHealthInfo}
            onViewPlans={handleViewPlans}
            onGetStarted={handleGetStarted}
            onUpcoming={handleUpcoming}
          />
        );
      
      case 'landing':
      default:
        return (
          <LandingPage 
            onGetStarted={handleGetStarted}
            onViewPlans={handleViewPlans}
            onSymptomChecker={handleSymptomChecker}
            onHealthInfo={handleHealthInfo}
            onSecurity={handleSecurity}
            onAboutUs={handleAboutUs}
            onNavigate={handleFooterNavigate}
            onUpcoming={handleUpcoming}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      {renderView()}
    </ErrorBoundary>
  );
}
