import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { ExplorePage } from './pages/ExplorePage';
import { CreateRequestPage } from './pages/CreateRequestPage';
import { ProfilePage } from './pages/ProfilePage';
import { 
  OnboardingPage, 
  RequestDetailPage, 
  InteractionPage, 
  LeaderboardPage, 
  AICenterPage, 
  NotificationsPage 
} from './pages/index';

// Mock auth hook - will be replaced by real logic
const useAuth = () => ({
  user: { name: 'Alex' }, // Simulate logged in for dev
  loading: false
});

export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <div className="flex items-center justify-center h-screen bg-zinc-50 font-bold tracking-tight text-zinc-400 uppercase text-xs">Loading Helplytics...</div>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        
        {/* Protected Routes */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/create-request" element={<CreateRequestPage />} />
          <Route path="/request-detail" element={<RequestDetailPage />} />
          <Route path="/interaction" element={<InteractionPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/ai-center" element={<AICenterPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
