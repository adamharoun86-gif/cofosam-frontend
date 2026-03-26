import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { ArrowLeft, Save, Stethoscope, FileText, Pill, Activity } from 'lucide-react'
import { Button } from './Button'
import toast from 'react-hot-toast'

const ConsultationFormPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('consultation')

  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm({
    defaultValues: {
      patient_id: '',
      patient_name: '',
      date: new Date().toISOString().split('T')[0],
      chief_complaint: '',
      history: '',
      examination: '',
      diagnosis: '',
      treatment: '',
      prescriptions: '',
      notes: '',
      follow_up: '',
      status: 'en_cours',
    }
  })

  // Charger les données en mode édition
  useEffect(() => {
    if (isEditing) {
      const consultationData = {
        patient_id: '1',
        patient_name: 'Mahamat Idriss',
        date: '2024-03-04',
        chief_complaint: 'Douleurs thoraciques et essoufflement',
        history: 'Antécédent d\'hypertension depuis 2022',
        examination: 'TA: 140/90 mmHg, FC: 88 bpm, SatO2: 97%',
        diagnosis: 'Hypertension artérielle non contrôlée',
        treatment: 'Augmentation du dosage de l\'antihypertenseur',
        prescriptions: 'Amlodipine 10mg, 1 comprimé par jour',
        notes: 'Patient à revoir dans 2 semaines',
        follow_up: '2024-03-18',
        status: 'terminee',
      }
      reset(consultationData)
    }
  }, [isEditing, reset])

  const onSubmit = async (data) => {
    setIsLoading(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success(isEditing ? 'Consultation mise à jour' : 'Consultation créée')
      navigate('/consultations')
    } catch (error) {
      toast.error('Une erreur est survenue')
    } finally {
      setIsLoading(false)
    }
  }

  const tabs = [
    { id: 'consultation', label: 'Consultation', icon: Stethoscope },
    { id: 'examination', label: 'Examen', icon: Activity },
    { id: 'prescription', label: 'Ordonnance', icon: Pill },
    { id: 'documents', label: 'Documents', icon: FileText },
  ]

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 text-secondary-600 hover:bg-secondary-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-secondary-900">
            {isEditing ? 'Modifier la consultation' : 'Nouvelle consultation'}
          </h2>
          <p className="text-secondary-600 mt-1">
            {isEditing ? 'Consultation #' + id : 'Enregistrer une nouvelle consultation'}
          </p>
        </div>
      </div>

      {/* Informations patient */}
      <div className="card bg-primary-50 border-primary-200">
        <div className="card-body">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm text-secondary-600">Patient</label>
              <input
                {...register('patient_name', { required: 'Patient requis' })}
                className="form-input mt-1"
                placeholder="Nom du patient"
                readOnly={isEditing}
              />
            </div>
            <div>
              <label className="text-sm text-secondary-600">Date de consultation</label>
              <input
                type="date"
                {...register('date', { required: 'Date requise' })}
                className="form-input mt-1"
              />
            </div>
            <div>
              <label className="text-sm text-secondary-600">Statut</label>
              <select {...register('status')} className="form-input mt-1">
                <option value="en_attente">En attente</option>
                <option value="en_cours">En cours</option>
                <option value="terminee">Terminée</option>
                <option value="annulee">Annulée</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Onglets */}
      <div className="border-b border-secondary-200">
        <nav className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 pb-4 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-secondary-600 hover:text-secondary-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Onglet Consultation */}
        {activeTab === 'consultation' && (
          <div className="space-y-6">
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Motif de consultation</h3>
              </div>
              <div className="card-body">
                <textarea
                  {...register('chief_complaint', { required: 'Motif requis' })}
                  rows={3}
                  className="form-input"
                  placeholder="Décrivez le motif de la consultation..."
                />
                {errors.chief_complaint && (
                  <p className="form-error">{errors.chief_complaint.message}</p>
                )}
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Histoire de la maladie</h3>
              </div>
              <div className="card-body">
                <textarea
                  {...register('history')}
                  rows={4}
                  className="form-input"
                  placeholder="Antécédents, histoire de la maladie actuelle..."
                />
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Diagnostic</h3>
              </div>
              <div className="card-body">
                <textarea
                  {...register('diagnosis')}
                  rows={3}
                  className="form-input"
                  placeholder="Diagnostic principal et secondaires..."
                />
              </div>
            </div>
          </div>
        )}

        {/* Onglet Examen */}
        {activeTab === 'examination' && (
          <div className="space-y-6">
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Examen clinique</h3>
              </div>
              <div className="card-body">
                <textarea
                  {...register('examination')}
                  rows={6}
                  className="form-input"
                  placeholder="Constantes vitales, examen physique..."
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="card p-4">
                <label className="text-sm text-secondary-600">Tension artérielle</label>
                <input type="text" placeholder="120/80" className="form-input mt-1" />
              </div>
              <div className="card p-4">
                <label className="text-sm text-secondary-600">Fréquence cardiaque</label>
                <input type="text" placeholder="72 bpm" className="form-input mt-1" />
              </div>
              <div className="card p-4">
                <label className="text-sm text-secondary-600">Température</label>
                <input type="text" placeholder="37.0°C" className="form-input mt-1" />
              </div>
              <div className="card p-4">
                <label className="text-sm text-secondary-600">Saturation O2</label>
                <input type="text" placeholder="98%" className="form-input mt-1" />
              </div>
            </div>
          </div>
        )}

        {/* Onglet Ordonnance */}
        {activeTab === 'prescription' && (
          <div className="space-y-6">
            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Traitement prescrit</h3>
              </div>
              <div className="card-body">
                <textarea
                  {...register('treatment')}
                  rows={4}
                  className="form-input"
                  placeholder="Description du traitement..."
                />
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Ordonnance détaillée</h3>
              </div>
              <div className="card-body">
                <textarea
                  {...register('prescriptions')}
                  rows={6}
                  className="form-input"
                  placeholder="Médicaments, posologie, durée..."
                />
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Recommandations</h3>
              </div>
              <div className="card-body">
                <textarea
                  {...register('notes')}
                  rows={3}
                  className="form-input"
                  placeholder="Conseils au patient, recommandations..."
                />
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h3 className="text-lg font-semibold text-secondary-900">Prochain rendez-vous</h3>
              </div>
              <div className="card-body">
                <input
                  type="date"
                  {...register('follow_up')}
                  className="form-input"
                />
              </div>
            </div>
          </div>
        )}

        {/* Onglet Documents */}
        {activeTab === 'documents' && (
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-secondary-900">Documents attachés</h3>
            </div>
            <div className="card-body">
              <div className="border-2 border-dashed border-secondary-300 rounded-lg p-8 text-center">
                <FileText className="w-12 h-12 text-secondary-400 mx-auto mb-4" />
                <p className="text-secondary-600">Glissez-déposez des fichiers ici</p>
                <p className="text-secondary-500 text-sm mt-1">ou</p>
                <Button variant="outline" className="mt-4">
                  Parcourir les fichiers
                </Button>
                <p className="text-secondary-400 text-xs mt-4">
                  Formats supportés: PDF, JPG, PNG (max 10MB)
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Boutons d'action */}
        <div className="flex items-center justify-end gap-4 mt-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
          >
            Annuler
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={isLoading}
            leftIcon={Save}
          >
            {isEditing ? 'Mettre à jour' : 'Enregistrer'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default ConsultationFormPage
