import { useQuery } from 'react-query'
import { 
  Users, 
  Calendar, 
  Stethoscope, 
  TrendingUp,
  Activity,
  Clock
} from 'lucide-react'
import { useAuth } from './useAuth'

const DashboardPage = () => {
  const { user, hasRole } = useAuth()

  // Données simulées pour le dashboard
  const stats = [
    { name: 'Patients enregistrés', value: '1,284', change: '+12%', icon: Users, color: 'primary' },
    { name: 'Consultations aujourd\'hui', value: '48', change: '+5%', icon: Stethoscope, color: 'success' },
    { name: 'Rendez-vous', value: '156', change: '+8%', icon: Calendar, color: 'warning' },
    { name: 'Taux d\'occupation', value: '78%', change: '-3%', icon: TrendingUp, color: 'danger' },
  ]

  const recentActivities = [
    { id: 1, action: 'Nouveau patient enregistré', user: 'Fatima Ali', time: 'Il y a 5 min', type: 'patient' },
    { id: 2, action: 'Consultation terminée', user: 'Dr. Moussa', time: 'Il y a 12 min', type: 'consultation' },
    { id: 3, action: 'Rendez-vous confirmé', user: 'Amina Hassan', time: 'Il y a 25 min', type: 'appointment' },
    { id: 4, action: 'Ordonnance créée', user: 'Dr. Jean', time: 'Il y a 32 min', type: 'prescription' },
    { id: 5, action: 'Paiement reçu', user: 'System', time: 'Il y a 45 min', type: 'payment' },
  ]

  const upcomingAppointments = [
    { id: 1, patient: 'Mahamat Idriss', time: '09:00', doctor: 'Dr. Moussa', department: 'Médecine Générale' },
    { id: 2, patient: 'Hawa Abakar', time: '09:30', doctor: 'Dr. Fatima', department: 'Pédiatrie' },
    { id: 3, patient: 'Oumar Youssouf', time: '10:00', doctor: 'Dr. Jean', department: 'Cardiologie' },
    { id: 4, patient: 'Aicha Mahamat', time: '10:30', doctor: 'Dr. Moussa', department: 'Médecine Générale' },
  ]

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-secondary-900">
            Bonjour, {user?.name?.split(' ')[0] || 'Utilisateur'}
          </h2>
          <p className="text-secondary-600 mt-1">
            Voici un aperçu de l'activité de l'hôpital aujourd'hui
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-secondary-500">
            {new Date().toLocaleDateString('fr-FR', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600">{stat.name}</p>
                <p className="text-2xl font-bold text-secondary-900 mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-success-600' : 'text-danger-600'}`}>
                  {stat.change} ce mois
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-${stat.color}-100 flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Contenu principal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activités récentes */}
        <div className="card">
          <div className="card-header flex items-center justify-between">
            <h3 className="text-lg font-semibold text-secondary-900">Activités récentes</h3>
            <Activity className="w-5 h-5 text-secondary-400" />
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'patient' ? 'bg-primary-500' :
                    activity.type === 'consultation' ? 'bg-success-500' :
                    activity.type === 'appointment' ? 'bg-warning-500' :
                    activity.type === 'prescription' ? 'bg-info-500' :
                    'bg-secondary-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-secondary-900">{activity.action}</p>
                    <p className="text-xs text-secondary-500">par {activity.user}</p>
                  </div>
                  <span className="text-xs text-secondary-400">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Prochains rendez-vous */}
        <div className="card">
          <div className="card-header flex items-center justify-between">
            <h3 className="text-lg font-semibold text-secondary-900">Prochains rendez-vous</h3>
            <Clock className="w-5 h-5 text-secondary-400" />
          </div>
          <div className="card-body">
            <div className="space-y-3">
              {upcomingAppointments.map((appointment) => (
                <div 
                  key={appointment.id} 
                  className="flex items-center gap-4 p-3 rounded-lg bg-secondary-50 hover:bg-secondary-100 transition-colors"
                >
                  <div className="w-14 text-center">
                    <p className="text-sm font-bold text-primary-600">{appointment.time}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-secondary-900">{appointment.patient}</p>
                    <p className="text-xs text-secondary-500">
                      {appointment.doctor} • {appointment.department}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Graphique (placeholder) */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold text-secondary-900">Évolution des consultations</h3>
        </div>
        <div className="card-body">
          <div className="h-64 flex items-center justify-center bg-secondary-50 rounded-lg">
            <p className="text-secondary-500">Graphique des consultations (intégration Chart.js à venir)</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
