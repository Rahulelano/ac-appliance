import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { FloatingActions } from '@/components/site/FloatingActions';

// Import components from routes
// We will need to update these components to use standard React Router hooks if they use TanStack Router hooks.
import IndexPage from './routes/index';
import AboutPage from './routes/about';
import ContactPage from './routes/contact';
import DistrictsIndex from './routes/districts.index';
import DistrictDetail from './routes/districts.$district';
import CityDetail from './routes/districts.$district.$city';
import ServiceDetail from './routes/services.$service';
import ServiceDistrictDetail from './routes/services.$service.$district';

const queryClient = new QueryClient();

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<IndexPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/districts" element={<DistrictsIndex />} />
            <Route path="/districts/:district" element={<DistrictDetail />} />
            <Route path="/districts/:district/:city" element={<CityDetail />} />
            <Route path="/services/:service" element={<ServiceDetail />} />
            <Route path="/services/:service/:district" element={<ServiceDistrictDetail />} />
            <Route path="*" element={
              <div className="flex min-h-screen items-center justify-center bg-background px-4">
                <div className="max-w-md text-center">
                  <h1 className="text-7xl font-bold text-foreground">404</h1>
                  <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    The page you're looking for doesn't exist or has been moved.
                  </p>
                  <div className="mt-6">
                    <a
                      href="/"
                      className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Go home
                    </a>
                  </div>
                </div>
              </div>
            } />
          </Routes>
        </Layout>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
