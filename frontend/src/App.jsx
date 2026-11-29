import React, { useState, Suspense, lazy, Component } from 'react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';
import HeroSection from './components/home/HeroSection';
import ProblemFraming from './components/home/ProblemFraming';
import LoginView from './components/auth/LoginView';

// Lazy-load heavy views (including Recharts) so initial Login & Overview load fast
const EstimatorView = lazy(() => import('./components/estimator/EstimatorView'));
const SimulatorView = lazy(() => import('./components/simulator/SimulatorView'));
const ComparisonView = lazy(() => import('./components/comparison/ComparisonView'));
const AnalyticsView = lazy(() => import('./components/analytics/AnalyticsView'));
const HistoryView = lazy(() => import('./components/history/HistoryView'));
const AboutUsView = lazy(() => import('./components/about/AboutUsView'));

class TabErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-xl mx-auto my-16 p-6 rounded-3xl bg-white dark:bg-[#0F1412] border border-[#E5E7EB] dark:border-[#1F2622] text-center space-y-4">
          <h2 className="font-serif text-xl font-bold text-[#111827] dark:text-[#FFFFFF]">
            Unable to load this section
          </h2>
          <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#9CA3AF]">
            A network interruption or update occurred while loading this view. Please reload to continue.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#1B4332] dark:bg-[#52B788] text-white dark:text-[#000000] cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function TabLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-3 text-xs font-mono text-[#6B7280] dark:text-[#9CA3AF]">
      <div className="w-7 h-7 rounded-full border-2 border-[#E5E7EB] dark:border-[#1F2622] border-t-[#1B4332] dark:border-t-[#52B788] animate-spin" />
      <span>Loading module...</span>
    </div>
  );
}

function getInitialTab() {
  try {
    const hasProfile = localStorage.getItem('medcost_user_profile');
    const hasGuest = localStorage.getItem('medcost_guest_active');
    if (hasProfile || hasGuest) {
      return 'overview';
    }
  } catch (e) {}
  // First-time visit on a new device or deployment: require login/guest selection first
  return 'login';
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [visitedTabs, setVisitedTabs] = useState(() => new Set([getInitialTab()]));
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [intakeData, setIntakeData] = useState(null);

  const handleTabChange = (tabId) => {
    setVisitedTabs((prev) => {
      if (prev.has(tabId)) return prev;
      const next = new Set(prev);
      next.add(tabId);
      return next;
    });
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Trigger lightweight resize event so Recharts can re-verify container dimensions
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 50);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFA] dark:bg-[#000000] font-sans text-[#111827] dark:text-[#FFFFFF] transition-colors duration-200">
      {/* Minimal Header with Hamburger Toggle & Status */}
      <Navbar 
        onOpenSidebar={() => setSidebarOpen(true)} 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
      />

      {/* Premium Left Sidebar Drawer */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeTab={activeTab}
        onSelectTab={handleTabChange}
      />

      {/* Main Content Area - Lazily loads heavy tabs on first visit, then retains mounted views */}
      <main className="flex-grow">
        <div className={activeTab === 'overview' ? 'block' : 'hidden'}>
          <HeroSection onExploreClick={handleTabChange} />
          <ProblemFraming onNavigate={handleTabChange} />
        </div>

        <TabErrorBoundary>
          {visitedTabs.has('estimator') && (
            <div className={activeTab === 'estimator' ? 'block' : 'hidden'}>
              <Suspense fallback={<TabLoader />}>
                <EstimatorView intakeData={intakeData} />
              </Suspense>
            </div>
          )}

          {visitedTabs.has('simulator') && (
            <div className={activeTab === 'simulator' ? 'block' : 'hidden'}>
              <Suspense fallback={<TabLoader />}>
                <SimulatorView onNavigateToEstimator={() => handleTabChange('estimator')} />
              </Suspense>
            </div>
          )}

          {visitedTabs.has('comparison') && (
            <div className={activeTab === 'comparison' ? 'block' : 'hidden'}>
              <Suspense fallback={<TabLoader />}>
                <ComparisonView onNavigateToEstimator={() => handleTabChange('estimator')} />
              </Suspense>
            </div>
          )}

          {visitedTabs.has('analytics') && (
            <div className={activeTab === 'analytics' ? 'block' : 'hidden'}>
              <Suspense fallback={<TabLoader />}>
                <AnalyticsView />
              </Suspense>
            </div>
          )}

          {visitedTabs.has('history') && (
            <div className={activeTab === 'history' ? 'block' : 'hidden'}>
              <Suspense fallback={<TabLoader />}>
                <HistoryView onNavigateToEstimator={() => handleTabChange('estimator')} />
              </Suspense>
            </div>
          )}

          {visitedTabs.has('about') && (
            <div className={activeTab === 'about' ? 'block' : 'hidden'}>
              <Suspense fallback={<TabLoader />}>
                <AboutUsView onNavigate={handleTabChange} />
              </Suspense>
            </div>
          )}
        </TabErrorBoundary>

        <div className={activeTab === 'login' ? 'block' : 'hidden'}>
          <LoginView 
            onComplete={() => handleTabChange('overview')} 
            onNavigateToEstimator={(healthProfile) => {
              setIntakeData(healthProfile);
              handleTabChange('estimator');
            }} 
          />
        </div>
      </main>

      {/* Clinical Footer */}
      <Footer />
    </div>
  );
}
