import React, { Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { I18nProvider } from './context/I18nContext';
import { EmulatorProvider } from './context/EmulatorContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { usePathname } from './lib/router';
import { SHORTCUTS_ROUTE, legalKeyForPath } from './config/site';

// Las páginas legales (texto y parser) van en un trozo aparte: la portada no las descarga.
const LegalPage = lazy(() => import('./pages/LegalPage'));
const ShortcutsPage = lazy(() => import('./pages/ShortcutsPage'));

export const App: React.FC = () => {
  const pathname = usePathname();
  const legalKey = legalKeyForPath(pathname);

  return (
    <ThemeProvider>
      <I18nProvider>
        <EmulatorProvider>
          <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 dark:bg-[#080b0a] dark:text-[#f3f6f4] transition-colors duration-300">
            <Header />
            <main className="flex-1">
              {legalKey ? (
                <Suspense fallback={null}>
                  <LegalPage docKey={legalKey} />
                </Suspense>
              ) : pathname === SHORTCUTS_ROUTE ? (
                <Suspense fallback={null}>
                  <ShortcutsPage />
                </Suspense>
              ) : (
                <HomePage />
              )}
            </main>
            <Footer />
          </div>
        </EmulatorProvider>
      </I18nProvider>
    </ThemeProvider>
  );
};

export default App;
