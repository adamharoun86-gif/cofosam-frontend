import { useState } from 'react'
import { useQuery } from 'react-query'
import { Link } from 'react-router-dom'
import { 
  Search, 
  Plus, 
  Filter, 
  MoreHorizontal,
  Eye,
  Edit,
  FileText,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { Button } from './Button'
import { Input } from './Input'
import { patientService } from './patientService'
import { useAuth } from './useAuth'

const PatientListPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const { hasRole } = useAuth()

  // Données simulées pour le développement
  const patients = [
    { id: 1, first_name: 'Mahamat', last_name: 'Idriss', age: 34, gender: 'M', phone: '+235 66 12 34 56', last_visit: '2024-03-01', status: 'active' },
    { id: 2, first_name: 'Hawa', last_name: 'Abakar', age: 28, gender: 'F', phone: '+235 77 23 45 67', last_visit: '2024-02-28', status: 'active' },
    { id: 3, first_name: 'Oumar', last_name: 'Youssouf', age: 45, gender: 'M', phone: '+235 90 34 56 78', last_visit: '2024-02-25', status: 'inactive' },
    { id: 4, first_name: 'Aicha', last_name: 'Mahamat', age: 22, gender: 'F', phone: '+235 66 45 67 89', last_visit: '2024-03-03', status: 'active' },
    { id: 5, first_name: 'Issa', last_name: 'Brahim', age: 56, gender: 'M', phone: '+235 77 56 78 90', last_visit: '2024-02-20', status: 'active' },
    { id: 6, first_name: 'Khadija', last_name: 'Adam', age: 31, gender: 'F', phone: '+235 90 67 89 01', last_visit: '2024-03-02', status: 'active' },
    { id: 7, first_name: 'Abdel', last_name: 'Kader', age: 42, gender: 'M', phone: '+235 66 78 90 12', last_visit: '2024-02-15', status: 'inactive' },
    { id: 8, first_name: 'Mariam', last_name: 'Ousmane', age: 29, gender: 'F', phone: '+235 77 89 01 23', last_visit: '2024-03-04', status: 'active' },
  ]

  const filteredPatients = patients.filter(patient => 
    patient.first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.last_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.phone.includes(searchQuery)
  )

  const itemsPerPage = 5
  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage)
  const paginatedPatients = filteredPatients.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-secondary-900">Gestion des Patients</h2>
          <p className="text-secondary-600 mt-1">
            {patients.length} patients enregistrés
          </p>
        </div>
        {hasRole(['Directeur', 'Administrateur', 'Réception']) && (
          <Link to="/patients/new">
            <Button leftIcon={Plus}>
              Nouveau patient
            </Button>
          </Link>
        )}
      </div>

      {/* Filtres et recherche */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="text"
              placeholder="Rechercher un patient..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-secondary-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
            />
          </div>
          <Button variant="outline" leftIcon={Filter}>
            Filtres
          </Button>
        </div>
      </div>

      {/* Tableau des patients */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary-200">
            <thead className="bg-secondary-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-600 uppercase tracking-wider">
                  Dernière visite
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
              {paginatedPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-secondary-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                        <span className="text-sm font-medium text-primary-700">
                          {patient.first_name[0]}{patient.last_name[0]}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-secondary-900">
                          {patient.first_name} {patient.last_name}
                        </div>
                        <div className="text-sm text-secondary-500">
                          {patient.age} ans • {patient.gender === 'M' ? 'Homme' : 'Femme'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">{patient.phone}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-secondary-900">
                      {new Date(patient.last_visit).toLocaleDateString('fr-FR')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      patient.status === 'active' 
                        ? 'bg-success-100 text-success-800' 
                        : 'bg-secondary-100 text-secondary-800'
                    }`}>
                      {patient.status === 'active' ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link 
                        to={`/patients/${patient.id}`}
                        className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                        title="Voir"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      {hasRole(['Directeur', 'Administrateur', 'Réception']) && (
                        <Link 
                          to={`/patients/${patient.id}/edit`}
                          className="p-2 text-secondary-600 hover:text-warning-600 hover:bg-warning-50 rounded-lg transition-colors"
                          title="Modifier"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                      )}
                      <button 
                        className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                        title="Dossier médical"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                    </div>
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
            {Math.min(currentPage * itemsPerPage, filteredPatients.length)} sur{' '}
            {filteredPatients.length} patients
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-secondary-300 text-secondary-600 hover:bg-secondary-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm text-secondary-600">
              Page {currentPage} sur {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-secondary-300 text-secondary-600 hover:bg-secondary-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PatientListPage
