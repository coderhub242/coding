import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryProvider } from "@/contexts/QueryProvider";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { EnrollmentProvider } from "@/contexts/EnrollmentContext";
import { EnrollmentModal } from "@/components/forms/EnrollmentModal";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AdminProtectedRoute } from "@/components/auth/AdminProtectedRoute";

import { AppLayout } from "@/components/layout/AppLayout";
import { AdminLayout } from "@/components/layout/AdminLayout";

// Public Pages
import Index from "./pages/Index";
import AuthPage from "./pages/AuthPage";
import Batches from "./pages/Batches";
import BatchDetail from "./pages/BatchDetail";
import About from "./pages/About";

// Protected Pages
import Dashboard from "./pages/Dashboard";
import Tests from "./pages/Tests";
import TestInterface from "./pages/TestInterface";
import Courses from "./pages/Courses";
import AIQuiz from "./pages/AIQuiz";
import AIQuizSetup from "./pages/AIQuizSetup";
import AIQuizTake from "./pages/AIQuizTake";
import Leaderboard from "./pages/Leaderboard";
import AIQuizResults from "./pages/AIQuizResults";
import Results from "./pages/Results";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import AdminDashboard from "./pages/admin/AdminDashboard";
import QuestionManagement from "./pages/admin/QuestionManagement";
import TestManagement from "./pages/admin/TestManagement";
import ResultsManagement from "./pages/admin/ResultsManagement";
import UserManagement from "./pages/admin/UserManagement";
import AdminAuth from "./pages/admin/AdminAuth";
import BulkUpload from "./pages/admin/BulkUpload";
import AdminSettings from "./pages/admin/AdminSettings";
import CreateQuestion from "./pages/admin/CreateQuestion";
import CreateTest from "./pages/admin/CreateTest";
import UploadResults from "./pages/admin/UploadResults";
import NotFound from "./pages/NotFound";

const App = () => (
  <QueryProvider>
    <TooltipProvider>
      <BrowserRouter>
        <AuthProvider>
          <EnrollmentProvider>
            <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/batches" element={<Batches />} />
            <Route path="/batches/:id" element={<BatchDetail />} />
            <Route path="/about" element={<About />} />
            
            {/* Admin Auth Route */}
            <Route path="/admin/auth" element={<AdminAuth />} />
            
            {/* Redirect routes for tests */}
            <Route path="/tests/weekly" element={
              <ProtectedRoute>
                <AppLayout>
                  <Tests />
                </AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/tests/scholarship" element={
              <ProtectedRoute>
                <AppLayout>
                  <Tests />
                </AppLayout>
              </ProtectedRoute>
            } />
            
            {/* Protected Student Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <AppLayout>
                  <Dashboard />
                </AppLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/tests" element={
              <ProtectedRoute>
                <AppLayout>
                  <Tests />
                </AppLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/tests/take/:testId" element={
              <ProtectedRoute>
                <AppLayout showBottomNav={false}>
                  <TestInterface />
                </AppLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/courses" element={
              <ProtectedRoute>
                <AppLayout>
                  <Courses />
                </AppLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/ai-quiz" element={
              <ProtectedRoute>
                <AppLayout>
                  <AIQuiz />
                </AppLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/ai-quiz/setup" element={
              <ProtectedRoute>
                <AIQuizSetup />
              </ProtectedRoute>
            } />
            
            <Route path="/ai-quiz/take" element={
              <ProtectedRoute>
                <AIQuizTake />
              </ProtectedRoute>
            } />
            
            <Route path="/ai-quiz/results" element={
              <ProtectedRoute>
                <AIQuizResults />
              </ProtectedRoute>
            } />
            
            <Route path="/leaderboard" element={
              <ProtectedRoute>
                <AppLayout>
                  <Leaderboard />
                </AppLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/results" element={
              <ProtectedRoute>
                <AppLayout>
                  <Results />
                </AppLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/profile" element={
              <ProtectedRoute>
                <AppLayout>
                  <Profile />
                </AppLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/settings" element={
              <ProtectedRoute>
                <AppLayout>
                  <Settings />
                </AppLayout>
              </ProtectedRoute>
            } />
            
            {/* Protected Admin Routes */}
            <Route path="/admin" element={
              <AdminProtectedRoute>
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              </AdminProtectedRoute>
            } />
            
            <Route path="/admin/questions" element={
              <AdminProtectedRoute>
                <AdminLayout>
                  <QuestionManagement />
                </AdminLayout>
              </AdminProtectedRoute>
            } />
            
            <Route path="/admin/questions/create" element={
              <AdminProtectedRoute>
                <CreateQuestion />
              </AdminProtectedRoute>
            } />
            
            <Route path="/admin/tests" element={
              <AdminProtectedRoute>
                <AdminLayout>
                  <TestManagement />
                </AdminLayout>
              </AdminProtectedRoute>
            } />
            
            <Route path="/admin/tests/create" element={
              <AdminProtectedRoute>
                <CreateTest />
              </AdminProtectedRoute>
            } />
            
            <Route path="/admin/results" element={
              <AdminProtectedRoute>
                <AdminLayout>
                  <ResultsManagement />
                </AdminLayout>
              </AdminProtectedRoute>
            } />
            
            <Route path="/admin/results/upload" element={
              <AdminProtectedRoute>
                <UploadResults />
              </AdminProtectedRoute>
            } />
            
            <Route path="/admin/users" element={
              <AdminProtectedRoute>
                <AdminLayout>
                  <UserManagement />
                </AdminLayout>
              </AdminProtectedRoute>
            } />
            
            <Route path="/admin/settings" element={
              <AdminProtectedRoute>
                <AdminLayout>
                  <AdminSettings />
                </AdminLayout>
              </AdminProtectedRoute>
            } />
            
            <Route path="/admin/bulk-upload" element={
              <AdminProtectedRoute>
                <AdminLayout>
                  <BulkUpload />
                </AdminLayout>
              </AdminProtectedRoute>
            } />
            
            {/* Catch all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
            <EnrollmentModal />
          </EnrollmentProvider>
        </AuthProvider>
      </BrowserRouter>
      <Toaster />
      <Sonner />
    </TooltipProvider>
  </QueryProvider>
);

export default App;