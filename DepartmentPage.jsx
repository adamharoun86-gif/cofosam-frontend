import { useState } from 'react'
import { 
  Plus, 
  Building2, 
  Users, 
  Edit, 
  Trash2,
  ChevronRight,
  Stethoscope
} from 'lucide-react'
import { Button } from './Button'

const DepartmentPage = () => {
  const [selectedDepartment, setSelectedDepartment] = useState(null)

  // Données simulées des départements
  const departments = [
    { 
      id: 1, 
      name: 'Médecine Générale', 
      code: 'MG',
      description: 'Consultations générales et premiers soins',
      head: 'Dr. Moussa Hassan',
      staff_count: 8,
      patient_count: 156,
      status: 'active'
    },
    { 
      id: 2, 
      name: 'Pédiatrie', 
      code: 'PED',
      description: 'Soins médicaux pour enfants et nourrissons',
      head: 'Dr. Fatima Ali',
      staff_count: 12,
      patient_count: 89,
      status: 'active'
    },
    { 
      id: 3, 
      name: 'Cardiologie', 
      code: 'CAR',
      description: 'Diagnostic et traitement des maladies cardiaques',
      head: 'Dr. Jean Martin',
      staff_count: 6,
      patient_count: 45,
      status: 'active'
    },
    { 
      id: 4, 
      name: 'Chirurgie', 
      code: 'CHI',
      description: 'Interventions chirurgicales',
      head: 'Dr. Abdel Kader',
      staff_count: 15,
      patient_count: 32,
      status: 'active'
    },
    { 
      id: 5, 
      name: 'Maternité', 
      code: 'MAT',
      description: 'Soins prénatals, accouchement et post-natals',
      head: 'Dr. Amina Ousmane',
      staff_count: 20,
      patient_count: 78,
      status: 'active'
    },
    { 
      id: 6, 
      name: 'Laboratoire', 
      code: 'LAB',
      description: 'Analyses médicales et tests diagnostiques',
      head: 'M. Issa Brahim',
      staff_count: 10,
      patient_count: 0,
      status: 'active'
    },
    { 
      id: 7, 
      name: 'Radiologie', 
      code: 'RAD',
      description: 'Imagerie médicale',
      head: 'Mme Khadija Adam',
      staff_count: 7,
      patient_count: 0,
      status: 'active'
    },
    { 
      id: 8, 
      name: 'Pharmacie', 
      code: 'PHA',
      description: 'Dispensation des médicaments',
      head: 'Mme Salma Idriss',
      staff_count: 5,
      patient_count: 0,
      status: 'active'
    },
  ]

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-secondary-900">Départements</h2>
          <p className="text-secondary-600 mt-1">
            Gestion des départements et services de l'hôpital
          </p>
        </div>
        <Button leftIcon={Plus}>
          Nouveau département
        </Button>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <p className="text-sm text-secondary-600">Total départements</p>
          <p className="text-2xl font-bold text-primary-600 mt-1">{departments.length}</p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-secondary-600">Personnel total</p>
          <p className="text-2xl font-bold text-success-600 mt-1">
            {departments.reduce((acc, d) => acc + d.staff_count, 0)}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-secondary-600">Patients actifs</p>
          <p className="text-2xl font-bold text-warning-600 mt-1">
            {departments.reduce((acc, d) => acc + d.patient_count, 0)}
          </p>
        </div>
        <div className="card p-4">
          <p className="text-sm text-secondary-600">Départements actifs</p>
          <p className="text-2xl font-bold text-secondary-600 mt-1">
            {departments.filter(d => d.status === 'active').length}
          </p>
        </div>
      </div>

      {/* Liste des départements */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((department) => (
          <div 
            key={department.id} 
            className="card hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => setSelectedDepartment(department)}
          >
            <div className="card-body">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    className="p-2 text-secondary-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    onClick={(e) => {
                      e.stopPropagation()
                      // Edit action
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    className="p-2 text-secondary-600 hover:text-danger-600 hover:bg-danger-50 rounded-lg transition-colors"
                    onClick={(e) => {
                      e.stopPropagation()
                      // Delete action
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-lg font-semibold text-secondary-900">{department.name}</h3>
                <p className="text-sm text-secondary-500 mt-1">{department.code}</p>
                <p className="text-sm text-secondary-600 mt-2 line-clamp-2">
                  {department.description}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-secondary-200">
                <div className="flex items-center gap-2 text-sm text-secondary-600">
                  <Stethoscope className="w-4 h-4" />
                  <span>Chef: {department.head}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-sm text-secondary-600">
                    <Users className="w-4 h-4" />
                    <span>{department.staff_count}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-secondary-600">
                    <Building2 className="w-4 h-4" />
                    <span>{department.patient_count} patients</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-secondary-400" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DepartmentPage
