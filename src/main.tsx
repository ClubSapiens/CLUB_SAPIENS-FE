import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'; 
import SignUp from './pages/signup/sign-up.tsx';
import { SignUpProfile } from './pages/signup/sign-up-profile.tsx';
import Login from './pages/login/login.tsx';
import { Toaster } from 'sonner';
import { SignUpSuccess } from './pages/signup/sign-up-success.tsx';
import Onboarding from './pages/onboarding/index.tsx';
import MatchingBoard from './pages/matching-board.tsx';
import { MyPage } from './pages/my-page.tsx';
import RoulettePage from './pages/roullet/index.tsx';
import ProtectedRoute from './auth/ProtectedRoute.tsx';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/home" element={<App />} /> 
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signup/profile" element={<SignUpProfile />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup/success" element={<SignUpSuccess />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <MatchingBoard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/myPage"
        element={
          <ProtectedRoute>
            <MyPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/roulette"
        element={
          <ProtectedRoute>
            <RoulettePage />
          </ProtectedRoute>
        }
      />
      <Route path="/how-to" element={<Onboarding />} />
    </Routes>
    <Toaster />
  </BrowserRouter>
);
