import React, { useState, useCallback, Suspense, lazy } from 'react';
import { Navbar } from './components/landing/Navbar';
import { Hero } from './components/landing/Hero';
import { DashboardPreview } from './components/landing/DashboardPreview';
import { TrustedCompanies } from './components/landing/TrustedCompanies';
import { Features } from './components/landing/Features';
import { Pricing } from './components/landing/Pricing';
import { Testimonials } from './components/landing/Testimonials';
import { FAQ } from './components/landing/FAQ';
import { CTA } from './components/landing/CTA';
import { Footer } from './components/landing/Footer';
import { Cpu } from 'lucide-react';

// Lazy load the heavy DashboardWorkspace dashboard component to optimize bundle size and page speed
const DashboardWorkspace = lazy(() => 
  import('./components/dashboard/DashboardWorkspace').then(module => ({ default: module.DashboardWorkspace }))
);

type ViewMode = 'landing' | 'app';

// Premium loading fallback for code splitting
const LoadingFallback = () => (
  <div 
    className="fixed inset-0 z-[100] bg-oceanic flex flex-col items-center justify-center"
    role="alert"
    aria-busy="true"
  >
    <div className="flex flex-col items-center gap-4">
      <div className="w-16 h-16 rounded-2xl bg-nocturnal border-2 border-forsythia flex items-center justify-center animate-pulse">
        <Cpu className="w-8 h-8 text-forsythia" />
      </div>
      <span className="font-mono text-xs font-bold uppercase tracking-widest text-mint animate-pulse">
        Configuring Sandbox...
      </span>
    </div>
  </div>
);

export function App() {
  const [view, setView] = useState<ViewMode>('landing');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Memoize transition function to prevent rendering cycles
  const navigateTo = useCallback((targetView: ViewMode) => {
    setIsTransitioning(true);
    // Page transition duration: 350ms
    setTimeout(() => {
      setView(targetView);
      window.scrollTo({ top: 0 });
      setIsTransitioning(false);
    }, 350);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-forsythia/35 selection:text-arctic">
      {/* 350ms Screen transition overlay */}
      <div 
        className={`fixed inset-0 z-[100] bg-oceanic pointer-events-none flex flex-col items-center justify-center transition-all duration-350 ${
          isTransitioning 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-95 translate-y-4'
        }`}
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-nocturnal border-2 border-forsythia flex items-center justify-center animate-pulse">
            <Cpu className="w-8 h-8 text-forsythia" />
          </div>
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-mint animate-pulse">
            Loading Workspace...
          </span>
        </div>
      </div>

      {view === 'landing' ? (
        <div className="transition-opacity duration-300">
          <Navbar onLaunchApp={() => navigateTo('app')} />
          
          <main>
            {/* Hero & Statistics */}
            <Hero onLaunchApp={() => navigateTo('app')} />
            
            {/* Interactive Preview Canvas */}
            <DashboardPreview />
            
            {/* Social Proof */}
            <TrustedCompanies />
            
            {/* Bento Grid (Collapses to Accordion on mobile) */}
            <Features />
            
            {/* Pricing Section (USD/EUR/INR dynamic currency & frequency toggle) */}
            <Pricing />
            
            {/* Testimonials */}
            <Testimonials />
            
            {/* FAQ Accordions */}
            <FAQ />
            
            {/* Call to Action banner */}
            <CTA onLaunchApp={() => navigateTo('app')} />
          </main>

          <Footer />
        </div>
      ) : (
        <div className="transition-opacity duration-300">
          <Suspense fallback={<LoadingFallback />}>
            <DashboardWorkspace onBackToLanding={() => navigateTo('landing')} />
          </Suspense>
        </div>
      )}
    </div>
  );
}

export default App;
