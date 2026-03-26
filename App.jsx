import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './useAuth'
import { Suspense, lazy } from 'react'
import { LoadingScreen } from './LoadingScreen'

const LoginPage = lazy(() => import('./LoginPage'))
const DashboardPage = lazy(() => import('./DashboardPage'))
const PatientListPage = lazy(() => import('./PatientListPage'))
const PatientFormPage = lazy(() => import('./PatientFormPage'))
const PatientDetailPage = lazy(() => import('./PatientDetailPage'))
const ConsultationListPage = lazy(() => import('./ConsultationListPage'))
const ConsultationFormPage = lazy(() => import('./ConsultationFormPage'))
const UserManagementPage = lazy(() => import('./UserManagementPage'))
const DepartmentPage = lazy(() => import('./DepartmentPage'))
const NotFoundPage = lazy(() => import('./NotFoundPage'))
const MainLayout = lazy(() => import('./MainLayout'))
const AuthLayout = lazy(() => import('./AuthLayout'))

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated, isLoading } = useAuth()
  if (isLoading) return <LoadingScreen />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) return <Navigate to="/dashboard" replace />
  return children
}

function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>
        <Route element={<MainLayout />}>
          <Route path="/" element={<ProtectedRoute><Navigate to="/dashboard" replace /></ProtectedRoute>} />
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/patients" element={<ProtectedRoute><PatientListPage /></ProtectedRoute>} />
          <Route path="/patients/new" element={<ProtectedRoute><PatientFormPage /></ProtectedRoute>} />
          <Route path="/patients/:id" element={<ProtectedRoute><PatientDetailPage /></ProtectedRoute>} />
          <Route path="/patients/:id/edit" element={<ProtectedRoute><PatientFormPage /></ProtectedRoute>} />
          <Route path="/consultations" element={<ProtectedRoute><ConsultationListPage /></ProtectedRoute>} />
          <Route path="/consultations/new" element={<ProtectedRoute><ConsultationFormPage /></ProtectedRoute>} />
          <Route path="/consultations/:id" element={<ProtectedRoute><ConsultationFormPage /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute><UserManagementPage /></ProtectedRoute>} />
          <Route path="/admin/departments" element={<ProtectedRoute><DepartmentPage /></ProtectedRoute>} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

export default App
