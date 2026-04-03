import { FinanceProvider, useFinance } from './context/FinanceContext';
import { ToastProvider } from './context/ToastContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function AppContent() {
  const { isDarkMode } = useFinance();

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <Layout>
        <Dashboard />
      </Layout>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <FinanceProvider>
          <AppContent />
        </FinanceProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;