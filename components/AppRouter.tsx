'use client'

import { useApp } from './AppProvider'
import HomePage from './pages/HomePage'
import IRCS from './pages/IRCSPortal'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import PaymentPage from './pages/PaymentPage'
import ReceiptPage from './pages/ReceiptPage'
import DashboardPage from './pages/DashboardPage'
import AdminLoginPage from './pages/AdminLoginPage'
import DepartmentLoginPage from './pages/DepartmentLoginPage'
import AdminDashboard from './pages/AdminDashboard'
import DepartmentDashboard from './pages/DepartmentDashboard'

export function AppRouter() {
  const { state } = useApp()

  switch (state.currentPage) {
    case 'home':
      return <IRCS />
    case 'register':
      return <RegisterPage />
    case 'login':
      return <LoginPage />
    case 'payment':
      return <PaymentPage />
    case 'receipt':
      return <ReceiptPage />
    case 'dashboard':
      return <DashboardPage />
    case 'admin-login':
      return <AdminLoginPage />
    case 'department-login':
      return <DepartmentLoginPage />
    case 'admin-dashboard':
      return <AdminDashboard />
    case 'department-dashboard':
      return <DepartmentDashboard />
    default:
      return <IRCS />
  }
}
