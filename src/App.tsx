import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import AdminDashboard from './pages/admin/Dashboard';
import FacultyManagement from './pages/admin/FacultyManagement';
import ExamsManagement from './pages/admin/ExamManagement';
import SubjectsManagement from './pages/admin/SubjectManagement';
import AnswerSheetUpload from './pages/admin/AnswerSheetUpload';
import Profile from './components/Profile';
import FacultyDashboard from './pages/faculty/Dashboard';
import FacultyExamSubjects from './pages/faculty/ExamSubjects';
import PDFChecker from './pages/faculty/PDFChecker';


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/faculty"
            element={
              <ProtectedRoute adminOnly>
                <FacultyManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/exams"
            element={
              <ProtectedRoute adminOnly>
                <ExamsManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/subjects"
            element={
              <ProtectedRoute adminOnly>
                <SubjectsManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/answer-sheets"
            element={
              <ProtectedRoute adminOnly>
                <AnswerSheetUpload />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/profile"
            element={
              <ProtectedRoute adminOnly>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Faculty Routes */}
          <Route
            path="/faculty/dashboard"
            element={
              <ProtectedRoute facultyOnly>
                <FacultyDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/faculty/exam/:examId"
            element={
              <ProtectedRoute facultyOnly>
                <FacultyExamSubjects />
              </ProtectedRoute>
            }
          />
          <Route
            path="/faculty/check/:id"
            element={
              <ProtectedRoute facultyOnly>
                <PDFChecker />
              </ProtectedRoute>
            }
          />
          <Route
            path="/faculty/profile"
            element={
              <ProtectedRoute facultyOnly>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;