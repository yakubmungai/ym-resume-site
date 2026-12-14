/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { OsDesktop } from './os/OsDesktop';

// The studio carries its own WebGL fog and Lenis: keep it out of the portfolio's first load.
const Studio = lazy(() => import('./pages/Studio').then((m) => ({ default: m.Studio })));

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
        <Route path="/" element={<OsDesktop />} />
        <Route
          path="/studio"
          element={
            <Suspense fallback={<div className="min-h-screen bg-void" />}>
              <Studio />
            </Suspense>
          }
        />
      </Routes>
    </LanguageProvider>
  );
}

export default App;
