import { ReactNode } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./components/AuthContext";
import { BottomNav } from "./components/BottomNav";
import { HomeScreen } from "./screens/HomeScreen";
import { DirectoryScreen } from "./screens/DirectoryScreen";
import { ScanScreen } from "./screens/ScanScreen";
import { LegendsScreen } from "./screens/LegendsScreen";
import { AlertScreen } from "./screens/AlertScreen";
import { DatabaseScreen } from "./screens/DatabaseScreen";
import { LoginScreen } from "./screens/LoginScreen";
import { SignupScreen } from "./screens/SignupScreen";
import { ForgotPasswordScreen } from "./screens/ForgotPasswordScreen";

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <main className="flex-1 overflow-y-auto pb-16 overflow-x-hidden">
        {children}
      </main>
      <BottomNav />
    </>
  );
}

function AppContent() {
  const { isAuthenticated } = useAuth();
  
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-0 md:p-4 font-sans">
      <div className="w-full max-w-md bg-cream shadow-2xl relative flex flex-col overflow-hidden md:rounded-[2.5rem] md:h-[850px] border border-gray-300">
        <Routes>
          {/* Public Auth Routes */}
          <Route path="/login" element={!isAuthenticated ? <LoginScreen /> : <Navigate to="/" replace />} />
          <Route path="/signup" element={!isAuthenticated ? <SignupScreen /> : <Navigate to="/" replace />} />
          <Route path="/forgot-password" element={!isAuthenticated ? <ForgotPasswordScreen /> : <Navigate to="/" replace />} />
          
          {/* Protected Main Routes */}
          <Route path="/" element={<ProtectedRoute><MainLayout><HomeScreen /></MainLayout></ProtectedRoute>} />
          <Route path="/directory" element={<ProtectedRoute><MainLayout><DirectoryScreen /></MainLayout></ProtectedRoute>} />
          <Route path="/scan" element={<ProtectedRoute><MainLayout><ScanScreen /></MainLayout></ProtectedRoute>} />
          <Route path="/legends" element={<ProtectedRoute><MainLayout><LegendsScreen /></MainLayout></ProtectedRoute>} />
          <Route path="/alert" element={<ProtectedRoute><MainLayout><AlertScreen /></MainLayout></ProtectedRoute>} />
          <Route path="/database" element={<ProtectedRoute><MainLayout><DatabaseScreen /></MainLayout></ProtectedRoute>} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  );
}
