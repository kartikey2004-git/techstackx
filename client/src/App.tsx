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
import { Skeleton } from "./components/ui/skeleton";
import { useAppDispatch } from "./store/hooks";
import { AuthRoute } from "./components/AuthRoute";

function AppLoadingSkeleton() {
  return (
    <div className='flex min-h-screen flex-col'>
      <div className='border-b bg-card/95 px-4 py-2.5'>
        <div className='mx-auto flex w-full max-w-6xl items-center justify-between'>
          <Skeleton className='h-6 w-28 rounded-md' />
          <Skeleton className='h-8 w-40 rounded-full' />
          <Skeleton className='h-8 w-20 rounded-md' />
        </div>
      </div>
      <div className='mx-auto flex w-full max-w-6xl flex-1 flex-col gap-4 px-4 py-12'>
        <Skeleton className='h-8 w-2/3 rounded-md' />
        <Skeleton className='h-4 w-1/2 rounded-md' />
        <div className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          <Skeleton className='h-48 rounded-lg' />
          <Skeleton className='h-48 rounded-lg' />
          <Skeleton className='h-48 rounded-lg' />
        </div>
      </div>
    </div>
  );
}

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
    <AppLoadingSkeleton />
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
