import React from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth, hasRequiredRole } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import { Loader2, ShieldAlert, ArrowLeft } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
  allowDuringPasswordReset?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
  allowDuringPasswordReset = false,
}) => {
  const { user, role, mustChangePassword, isReady } = useAuth();
  const location = useLocation();

  if (!isReady) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-white dark:bg-slate-950">
        <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
      </div>
    );
  }

  if (!user) {
    // Redirect to login page, but save the current location they were trying to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (mustChangePassword && !allowDuringPasswordReset) {
    return <Navigate to="/change-password" replace />;
  }

  if (requiredRole && !hasRequiredRole(role, requiredRole)) {
    return (
      <div className="h-full min-h-[60vh] w-full flex items-center justify-center p-6 bg-white dark:bg-slate-950">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center shadow-lg">
          <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Access Denied
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            This page requires <span className="font-semibold capitalize">{requiredRole}</span> privileges.
            Your current role is <span className="font-semibold capitalize">{role}</span>.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
