import { createRoot } from 'react-dom/client';

import App from './App';
import { ErrorBoundary } from '@/components/error-boundary';
import { resetTracingProgress } from '@/modules/alphabet-tracing/lib/progress';

import './index.css';

// Wipe tracing progress on every website (re)load so completed letters
// do not persist across restarts.
resetTracingProgress();

createRoot(document.getElementById('root')!, {
  // Keeps caught errors off reportError(), which would raise the dev overlay.
  onCaughtError: (error, errorInfo) => {
    console.error(error, errorInfo.componentStack);
  },
}).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
);
