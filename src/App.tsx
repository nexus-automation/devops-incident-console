import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import CalmRoom from './pages/CalmRoom';
import TroubleshootingHub from './pages/TroubleshootingHub';
import PracticeArena from './pages/PracticeArena';
import MentalModels from './pages/MentalModels';
import Settings from './pages/Settings';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/calm" element={<CalmRoom />} />
          <Route path="/hub" element={<TroubleshootingHub />} />
          <Route path="/practice" element={<PracticeArena />} />
          <Route path="/models" element={<MentalModels />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
      <Toaster position="top-right" richColors />
    </BrowserRouter>
  );
}

export default App;
