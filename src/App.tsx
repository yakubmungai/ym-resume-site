/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { HomePage } from './site/HomePage';
import { StudioPage } from './site/StudioPage';

// The desktop carries WebGL and a window manager: keep it out of the first load.
const OsDesktop = lazy(() => import('./os/OsDesktop').then((m) => ({ default: m.OsDesktop })));

/** Reset scroll when navigating between routes (the SPA keeps scroll position otherwise). */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <LanguageProvider>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route
          path="/os"
          element={
            <Suspense fallback={<div className="min-h-screen bg-os-bg" />}>
              <OsDesktop />
            </Suspense>
          }
        />
      </Routes>
    </LanguageProvider>
  );
}

export default App;
