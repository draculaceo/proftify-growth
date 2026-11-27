import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import Home from '@/pages/home';
import { Redirect, useLocation, Router as WouterRouter } from 'wouter';
import { LocaleProvider, detectLocale, isLocale } from '@/i18n/locale';
import { Footer, Header, WhatsAppFloat } from '@/components/site-chrome';

const queryClient = new QueryClient();

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-[100dvh] overflow-x-clip">
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

/** Locale routing: "/" -> remembered locale; "/:lang/" -> home; anything else -> localized 404. */
function Router() {
  const [location] = useLocation();
  const segs = location.split('/').filter(Boolean);
  if (segs.length === 0) return <Redirect to={`/${detectLocale()}/${window.location.hash}`} replace />;
  const first = segs[0].toLowerCase();
  const locale = isLocale(first) ? first : detectLocale();
  const isHome = isLocale(first) && segs.length === 1;
  return (
    <LocaleProvider locale={locale} notFound={!isHome}>
      <Shell>
        <ErrorBoundary resetKey={location}>{isHome ? <Home /> : <NotFound />}</ErrorBoundary>
      </Shell>
    </LocaleProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
