import { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from ./useAuth
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  Calendar,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  UserCircle,
  HeartPulse,
  Building2,
  Pill
} from 'lucide-react'

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { user, logout, hasRole } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const navigation = [
    { name: 'Tableau de bord', href: '/dashboard', icon: LayoutDashboard, roles: [] },
    { name: 'Patients', href: '/patients', icon: Users, roles: [] },
    { name: 'Consultations', href: '/consultations', icon: Stethoscope, roles: ['Directeur', 'Médecin', 'Chef département'] },
    { name: 'Rendez-vous', href: '/appointments', icon: Calendar, roles: ['Directeur', 'Médecin', 'Réception'] },
    { name: 'Pharmacie', href: '/pharmacy', icon: Pill, roles: ['Directeur', 'Pharmacien'] },
    { name: 'Départements', href: '/admin/departments', icon: Building2, roles: ['Directeur', 'Administrateur'] },
    { name: 'Utilisateurs', href: '/admin/users', icon: UserCircle, roles: ['Directeur', 'Administrateur'] },
    { name: 'Paramètres', href: '/settings', icon: Settings, roles: [] },
  ]

  const filteredNavigation = navigation.filter(item => 
    item.roles.length === 0 || hasRole(item.roles)
  )

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/')

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Sidebar mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div 
            className="fixed inset-0 bg-secondary-900/50 transition-opacity" 
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl">
            <SidebarContent 
              navigation={filteredNavigation} 
              isActive={isActive}
              onClose={() => setSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Sidebar desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-col flex-1 min-h-0 bg-white border-r border-secondary-200">
          <SidebarContent 
            navigation={filteredNavigation} 
            isActive={isActive}
          />
        </div>
      </div>

      {/* Contenu principal */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-secondary-200 shadow-sm">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            {/* Bouton menu mobile */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-secondary-600 hover:bg-secondary-100"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Titre de la page */}
            <h1 className="text-xl font-semibold text-secondary-900">
              {filteredNavigation.find(item => isActive(item.href))?.name || 'HGRN-SIH'}
            </h1>

            {/* Menu utilisateur */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary-100 transition-colors"
              >
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <UserCircle className="w-5 h-5 text-primary-600" />
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-secondary-900">{user?.name}</p>
                  <p className="text-xs text-secondary-500">{user?.role}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-secondary-500" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-secondary-200 py-1">
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50"
                    onClick={() => setUserMenuOpen(false)}
                  >
                    <UserCircle className="w-4 h-4" />
                    Mon profil
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-danger-600 hover:bg-danger-50"
                  >
                    <LogOut className="w-4 h-4" />
                    Déconnexion
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Contenu de la page */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

const SidebarContent = ({ navigation, isActive, onClose }) => {
  return (
    <>
      {/* Logo */}
      <div className="flex items-center gap-3 h-16 px-6 border-b border-secondary-200">
        <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
          <HeartPulse className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-secondary-900">HGRN-SIH</h2>
          <p className="text-xs text-secondary-500">N'Djamena</p>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="ml-auto lg:hidden p-2 text-secondary-500 hover:text-secondary-700"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const active = isActive(item.href)
          return (
            <Link
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-secondary-700 hover:bg-secondary-100'
              }`}
            >
              <item.icon className={`w-5 h-5 ${active ? 'text-primary-600' : 'text-secondary-500'}`} />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-secondary-200">
        <p className="text-xs text-secondary-500 text-center">
          © {new Date().getFullYear()} HGRN N'Djamena
        </p>
        <p className="text-xs text-secondary-400 text-center mt-1">
          Version 1.0.0
        </p>
      </div>
    </>
  )
}

export default MainLayout
