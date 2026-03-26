import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Plus, 
  Search, 
  Filter,
  Calendar,
  User,
  ChevronLeft,
  ChevronRight,
  Eye
} from 'lucide-react'
import { Button } from './Button'

const ConsultationListPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState('all')

  // Données simulées
  const consultations = [
    { id: 1, patient: 'Mahamat Idriss', age: 34, date: '2024-03-04', time: '09:00', doctor: 'Dr. Moussa', department: 'Médecine Générale', status: 'en_cours', type: 'Consultation' },
    { id: 2, patient: 'Hawa Abakar', age: 28, date: '2024-03-04', time: '09:30', doctor: 'Dr. Fatima', department: 'Pédiatrie', status: 'terminee', type: 'Suivi' },
    { id: 3, patient: 'Oumar Youssouf', age: 45, date: '2024-03-04', time: '10:00', doctor: 'Dr. Jean', department: 'Cardiologie', status: 'en_attente', type: 'Urgence' },
    { id: 4, patient: 'Aicha Mahamat', age: 22, date: '2024-03-04', time: '10:30', doctor: 'Dr. Moussa', department: 'Médecine Générale', status: 'en_attente', type: 'Consultation' },
    { id: 5, patient: 'Issa Brahim', age: 56, date: '2024-03-04', time: '11:00', doctor: 'Dr. Fatima', department: 'Pédiatrie', status: 'en_attente', type: 'Contrôle' },
    { id: 6, patient: 'Khadija Adam', age: 31, date: '2024-03-03', time: '14:00', doctor: 'Dr. Jean', department: 'Cardiologie', status: 'terminee', type: 'Consultation' },
    { id: 7, patient: 'Abdel Kader', age: 42, date: '2024-03-03', time: '15:30', doctor: 'Dr. Moussa', department: 'Médecine Générale', status: 'terminee', type: 'Suivi' },
    { id: 8, patient: 'Mariam Ousmane', age: 29, date: '2024-03-03', time: '16:00', doctor: 'Dr. Fatima', department: 'Pédiatrie', status: 'annulee', type: 'Consultation' },
  ]

  const filteredConsultations = consultations.filter(consultation => {
    const matchesSearch = consultation.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         consultation.doctor.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || consultation.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const itemsPerPage = 5
  const totalPages = Math.ceil(filteredConsultations.length / itemsPerPage)
  const paginatedConsultations = filteredConsultations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const getStatusBadge = (status) => {
    const styles = {
      en_attente: 'bg-warning-100 text-warning-800',
      en_cours: 'bg-primary-100 text-primary-800',
      terminee: 'bg-success-100 text-success-800',
      annulee: 'bg-danger-100 text-danger-800',
    }
    const labels = {
      en_attente: 'En attente',
      en_cours: 'En cours',
      terminee: 'Terminée',
      annulee: 'Annulée',
    }
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
        {labels[status]}
      </span>
    )
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-secondary-900">Consultations</h2>
          <p className="text-secondary-600 mt-1">
            Gérez les consultations et les visites des patients
          </p>
        </div>
        <Link to="/consultations/new">
          <Button leftIcon={Plus}>
            Nouvelle consultation
          </Button>
        </Link>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'En attente', value: consultations.filter(c => c.status === 'en_attente').length, color: 'warning' },
          { label: 'En cours', value: consultations.filter(c => c.status === 'en_cours').length, color: 'primary' },
          { label: 'Terminées', value: consultations.filter(c => c.status === 'terminee').length, color: 'success' },
          { label: 'Total aujourd\'hui', value: consultations.filter(c => c.date === '2024-03-04').length, color: 'secondary' },
        ].map((stat, index) => (
          <div key={index} className="card p-4">
            <p className="text-sm text-secondary-600">{stat.label}</p>
            <p className={`text-2xl font-bold text-${stat.color}-600 mt-1`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filtres */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="text"
              placeholder="Rechercher un patient ou un médecin..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-secondary-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-lg border border-secondary-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
          >
            <option value="all">Tous les statuts</option>
            <option value="en_attente">En attente</option>
            <option value="en_cours">En cours</option>
            <option value="terminee">Terminées</option>
            <option value="annulee">Annulées</option>
          </select>
          <Button variant="outline" leftIcon={Filter}>
            Filtres avancés
          </Button>
        </div>
      </div>

      {/* Tableau */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200">
            <thead className="bg-secondary-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                  Date & Heure
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                  Médecin
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-secondary-200">
              {paginatedConsultations.map((consultation) => (
                <tr key={consultation.id} className="hover:bg-secondary-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                        <User className="w-4 h-4 text-primary-600" />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-secondary-900">{consultation.patient}</div>
                        <div className="text-sm text-secondary-500">{consultation.age} ans</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-secondary-400" />
                      <div>
                        <div className="text-sm text-secondary-900">
                          {new Date(consultation.date).toLocaleDateString('fr-FR')}
                        </div>
                        <div className="text-sm text-secondary-500">{consultation.time}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">{consultation.doctor}</div>
                    <div className="text-sm text-secondary-500">{consultation.department}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-secondary-900">{consultation.type}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(consultation.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <Link 
                      to={`/consultations/${consultation.id}`}
                      className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-secondary-200 flex items-center justify-between">
          <div className="text-sm text-secondary-600">
            Affichage de {(currentPage - 1) * itemsPerPage + 1} à{' '}
            {Math.min(currentPage * itemsPerPage, filteredConsultations.length)} sur{' '}
            {filteredConsultations.length} consultations
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-secondary-300 text-secondary-600 hover:bg-secondary-50 disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm text-secondary-600">
              Page {currentPage} sur {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-secondary-300 text-secondary-600 hover:bg-secondary-50 disabled:opacity-50"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConsultationListPage
