import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { ArrowLeft, Save, User } from 'lucide-react'
import { Button } from './Button'
import { Input } from './Input'
import toast from 'react-hot-toast'

const PatientFormPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      first_name: '',
      last_name: '',
      date_of_birth: '',
      gender: '',
      phone: '',
      email: '',
      address: '',
      emergency_contact: '',
      emergency_phone: '',
      blood_type: '',
      allergies: '',
      medical_history: '',
    }
  })

  // Charger les données du patient en mode édition
  useEffect(() => {
    if (isEditing) {
      // Simuler le chargement des données
      const patientData = {
        first_name: 'Mahamat',
        last_name: 'Idriss',
        date_of_birth: '1990-01-15',
        gender: 'M',
        phone: '+235 66 12 34 56',
        email: 'mahamat.idriss@email.com',
        address: 'Quartier Diguel, N\'Djamena',
        emergency_contact: 'Mariam Idriss',
        emergency_phone: '+235 77 98 76 54',
        blood_type: 'O+',
        allergies: 'Aucune',
        medical_history: 'Hypertension légère',
      }
      reset(patientData)
    }
  }, [isEditing, reset])

  const onSubmit = async (data) => {
    setIsLoading(true)
    
    try {
      // Simuler l'appel API
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success(isEditing ? 'Patient mis à jour avec succès' : 'Patient créé avec succès')
      navigate('/patients')
    } catch (error) {
      toast.error('Une erreur est survenue')
    } finally {
      setIsLoading(false)
    }
  }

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
            {isEditing ? 'Modifier le patient' : 'Nouveau patient'}
          </h2>
          <p className="text-secondary-600 mt-1">
            {isEditing ? 'Mettez à jour les informations du patient' : 'Remplissez le formulaire pour enregistrer un nouveau patient'}
          </p>
        </div>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Informations personnelles */}
        <div className="card">
          <div className="card-header flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
              <User className="w-4 h-4 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-secondary-900">Informations personnelles</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="form-label">Prénom *</label>
                <input
                  {...register('first_name', { required: 'Le prénom est requis' })}
                  className="form-input"
                  placeholder="Prénom du patient"
                />
                {errors.first_name && (
                  <p className="form-error">{errors.first_name.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">Nom *</label>
                <input
                  {...register('last_name', { required: 'Le nom est requis' })}
                  className="form-input"
                  placeholder="Nom du patient"
                />
                {errors.last_name && (
                  <p className="form-error">{errors.last_name.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">Date de naissance *</label>
                <input
                  type="date"
                  {...register('date_of_birth', { required: 'La date de naissance est requise' })}
                  className="form-input"
                />
                {errors.date_of_birth && (
                  <p className="form-error">{errors.date_of_birth.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">Genre *</label>
                <select
                  {...register('gender', { required: 'Le genre est requis' })}
                  className="form-input"
                >
                  <option value="">Sélectionnez le genre</option>
                  <option value="M">Homme</option>
                  <option value="F">Femme</option>
                </select>
                {errors.gender && (
                  <p className="form-error">{errors.gender.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">Téléphone *</label>
                <input
                  {...register('phone', { required: 'Le téléphone est requis' })}
                  className="form-input"
                  placeholder="+235 XX XX XX XX"
                />
                {errors.phone && (
                  <p className="form-error">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">Email</label>
                <input
                  type="email"
                  {...register('email')}
                  className="form-input"
                  placeholder="patient@email.com"
                />
              </div>

              <div className="md:col-span-2">
                <label className="form-label">Adresse</label>
                <textarea
                  {...register('address')}
                  rows={3}
                  className="form-input"
                  placeholder="Adresse complète du patient"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Contact d'urgence */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-secondary-900">Contact d'urgence</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="form-label">Nom du contact</label>
                <input
                  {...register('emergency_contact')}
                  className="form-input"
                  placeholder="Nom du contact d'urgence"
                />
              </div>

              <div>
                <label className="form-label">Téléphone du contact</label>
                <input
                  {...register('emergency_phone')}
                  className="form-input"
                  placeholder="+235 XX XX XX XX"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Informations médicales */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-secondary-900">Informations médicales</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="form-label">Groupe sanguin</label>
                <select {...register('blood_type')} className="form-input">
                  <option value="">Sélectionnez le groupe sanguin</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>

              <div>
                <label className="form-label">Allergies</label>
                <input
                  {...register('allergies')}
                  className="form-input"
                  placeholder="Liste des allergies"
                />
              </div>

              <div className="md:col-span-2">
                <label className="form-label">Antécédents médicaux</label>
                <textarea
                  {...register('medical_history')}
                  rows={4}
                  className="form-input"
                  placeholder="Antécédents médicaux importants"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="flex items-center justify-end gap-4">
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

export default PatientFormPage
