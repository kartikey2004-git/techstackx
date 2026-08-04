import { useState, useEffect } from "react";
import { Route, Navigate, Routes } from "react-router-dom";
import { attemptGetUser } from "./store/thunks/user";

import {
  ConfirmPage,
  HomePage,
  ProfilePage,
  LoginPage,
  ResetPasswordRequestPage,
  ResetPasswordPage,
  LogoutPage,
  RegisterPage,
  HealthPage,
  CharactersPage,
} from "./pages";
import { ProtectedRoute, NavBar, Footer } from "./components";
import { useAppDispatch } from "./store/hooks";
import { AuthRoute } from "./components/AuthRoute";

export default function App() {
  const [loading, setLoading] = useState(true);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(attemptGetUser())
      .then(() => {
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [dispatch]);

  return loading ? (
    <p>Loading....</p>
  ) : (
    <div className='flex min-h-screen flex-col'>
      <NavBar />
      <main className='flex-1'>
        <Routes>
          <Route path='/healthcheck' element={<HealthPage />} />
          <Route path='/home' element={<HomePage />} />
          <Route
            path='/characters'
            element={
              <ProtectedRoute>
                <CharactersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path='/account/confirm/:token'
            element={
              <AuthRoute>
                <ConfirmPage />
              </AuthRoute>
            }
          />
          <Route
            path='/register'
            element={
              <AuthRoute>
                <RegisterPage />
              </AuthRoute>
            }
          />
          <Route
            path='/login'
            element={
              <AuthRoute>
                <LoginPage />
              </AuthRoute>
            }
          />
          <Route
            path='/login/forgot'
            element={
              <AuthRoute>
                <ResetPasswordRequestPage />
              </AuthRoute>
            }
          />
          <Route
            path='/login/reset/:token'
            element={
              <AuthRoute>
                <ResetPasswordPage />
              </AuthRoute>
            }
          />
          <Route
            path='/logout'
            element={
              <ProtectedRoute>
                <LogoutPage />
              </ProtectedRoute>
            }
          />
          <Route
            path='/my-profile'
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route path='/' element={<Navigate to='/home' replace />} />
          <Route element={<Navigate to='/home' replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
