import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DocProvider } from './contexts/DocContext';
import { WorkspaceProvider } from './contexts/WorkspaceContext';
import { AuthProvider } from './contexts/AuthContext';
import { MainLayout } from './components/Layout/MainLayout';
import { DocRenderer } from './components/Doc/DocRenderer';
import { HomePage } from './components/Home/HomePage';
import { DocEditor } from './components/Doc/DocEditor';
import { TagSearchPage } from './components/Search/TagSearchPage';
import { LoginPage } from './components/Auth/LoginPage';
import { ProtectedRoute } from './components/Auth/ProtectedRoute';
import { ProfilePage } from './components/Auth/ProfilePage';
import { ForcePasswordChangePage } from './components/Auth/ForcePasswordChangePage';
import { AdminPanelPage } from './components/Admin/AdminPanelPage';

const App = () => {
  return (
    <AuthProvider>
      <WorkspaceProvider>
        <DocProvider>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/change-password"
              element={
                <ProtectedRoute allowDuringPasswordReset>
                  <ForcePasswordChangePage />
                </ProtectedRoute>
              }
            />
            
            {/* Main App Layout */}
            <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
              <Route index element={<HomePage />} />
              <Route path="docs/:docId" element={<DocRenderer />} />
              <Route path="tags" element={<TagSearchPage />} />
              <Route path="tags/:tag" element={<TagSearchPage />} />
              <Route path="profile" element={<ProfilePage />} />
              <Route
                path="admin"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminPanelPage />
                  </ProtectedRoute>
                }
              />
            </Route>
            
            {/* Editor Layout (Full Screen) */}
            <Route
              path="/edit/:docId"
              element={
                <ProtectedRoute requiredRole="editor">
                  <DocEditor />
                </ProtectedRoute>
              }
            />
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HashRouter>
        </DocProvider>
      </WorkspaceProvider>
    </AuthProvider>
  );
};

export default App;