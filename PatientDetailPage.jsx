import { useParams, useNavigate, Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  Edit, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  User,
  FileText,
  Activity,
  Printer
} from 'lucide-react'
import { Button } from './Button'
import { useAuth } from './useAuth'

const PatientDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { hasRole } = useAuth()

  // Données simulées du patient
  const patient = {
    id: 1,
    first_name: 'Mahamat',
    last_name: 'Idriss',
    date_of_birth: '1990-01-15',
    age: 34,
    gender: 'M',
    phone: '+235 66 12 34 56',
    email: 'mahamat.idriss@email.com',
    address: 'Quartier Diguel, N\'Djamena',
    emergency_contact: 'Mariam Idriss',
    emergency_phone: '+235 77 98 76 54',
    blood_type: 'O+',
    allergies: 'Aucune allergie connue',
    medical_history: 'Hypertension légère diagnostiquée en 2022. Traitement en cours.',
    created_at: '2023-01-10',
    updated_at: '2024-03-01',
  }

  // Historique des consultations simulé
  const consultations = [
    { id: 1, date: '2024-03-01', doctor: 'Dr. Moussa', department: 'Médecine Générale', diagnosis: 'Hypertension', status: 'Terminée' },
    { id: 2, date: '2024-02-15', doctor: 'Dr. Fatima', department: 'Cardiologie', diagnosis: 'Contrôle routine', status: 'Terminée' },
    { id: 3, date: '2024-01-20', doctor: 'Dr. Moussa', department: 'Médecine Générale', diagnosis: 'Grippe', status: 'Terminée' },
  ]

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 text-secondary-600 hover:bg-secondary-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-secondary-900">
              {patient.first_name} {patient.last_name}
            </h2>
            <p className="text-secondary-600 mt-1">
              Patient #{patient.id.toString().padStart(6, '0')} • {patient.age} ans • {patient.gender === 'M' ? 'Homme' : 'Femme'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" leftIcon={Printer}>
            Imprimer
          </Button>
          {hasRole(['Directeur', 'Administrateur', 'Réception']) && (
            <Link to={`/patients/${id}/edit`}>
              <Button leftIcon={Edit}>
                Modifier
              </Button>
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations personnelles */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-secondary-900">Informations personnelles</h3>
            </div>
            <div className="card-body space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-secondary-500">Date de naissance</p>
                  <p className="text-sm font-medium text-secondary-900">
                    {new Date(patient.date_of_birth).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-success-600" />
                </div>
                <div>
                  <p className="text-sm text-secondary-500">Téléphone</p>
                  <p className="text-sm font-medium text-secondary-900">{patient.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-warning-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-warning-600" />
                </div>
                <div>
                  <p className="text-sm text-secondary-500">Email</p>
                  <p className="text-sm font-medium text-secondary-900">{patient.email || 'Non renseigné'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-danger-100 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-danger-600" />
                </div>
                <div>
                  <p className="text-sm text-secondary-500">Adresse</p>
                  <p className="text-sm font-medium text-secondary-900">{patient.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact d'urgence */}
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-secondary-900">Contact d'urgence</h3>
            </div>
            <div className="card-body space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-secondary-600" />
                </div>
                <div>
                  <p className="text-sm text-secondary-500">Nom</p>
                  <p className="text-sm font-medium text-secondary-900">{patient.emergency_contact}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary-100 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-secondary-600" />
                </div>
                <div>
                  <p className="text-sm text-secondary-500">Téléphone</p>
                  <p className="text-sm font-medium text-secondary-900">{patient.emergency_phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Informations médicales */}
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-secondary-900">Informations médicales</h3>
            </div>
            <div className="card-body space-y-4">
              <div>
                <p className="text-sm text-secondary-500">Groupe sanguin</p>
                <p className="text-lg font-semibold text-danger-600">{patient.blood_type}</p>
              </div>

              <div>
                <p className="text-sm text-secondary-500">Allergies</p>
                <p className="text-sm font-medium text-secondary-900">{patient.allergies}</p>
              </div>

              <div>
                <p className="text-sm text-secondary-500">Antécédents médicaux</p>
                <p className="text-sm font-medium text-secondary-900">{patient.medical_history}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Historique des consultations */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="card-header flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-secondary-900">Historique des consultations</h3>
              </div>
              <span className="text-sm text-secondary-500">{consultations.length} consultations</span>
            </div>
            <div className="card-body">
              <div className="space-y-4">
                {consultations.map((consultation) => (
                  <div 
                    key={consultation.id} 
                    className="p-4 rounded-lg bg-secondary-50 hover:bg-secondary-100 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex flex-col items-center justify-center shadow-sm">
                          <span className="text-xs text-secondary-500">
                            {new Date(consultation.date).toLocaleDateString('fr-FR', { month: 'short' })}
                          </span>
                          <span className="text-lg font-bold text-primary-600">
                            {new Date(consultation.date).getDate()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-secondary-900">{consultation.doctor}</p>
                          <p className="text-sm text-secondary-500">{consultation.department}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Activity className="w-4 h-4 text-primary-500" />
                            <span className="text-sm text-secondary-700">{consultation.diagnosis}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        consultation.status === 'Terminée' 
                          ? 'bg-success-100 text-success-800' 
                          : 'bg-warning-100 text-warning-800'
                      }`}>
                        {consultation.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {consultations.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-secondary-300 mx-auto mb-4" />
                  <p className="text-secondary-500">Aucune consultation enregistrée</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PatientDetailPage
