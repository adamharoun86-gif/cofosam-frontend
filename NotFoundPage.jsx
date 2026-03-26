import { Link } from 'react-router-dom'
import { Home, AlertCircle } from 'lucide-react'
import { Button } from './Button'

const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-secondary-50 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-danger-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-10 h-10 text-danger-600" />
        </div>
        
        <h1 className="text-6xl font-bold text-secondary-900 mb-2">404</h1>
        <h2 className="text-2xl font-semibold text-secondary-800 mb-4">
          Page non trouvée
        </h2>
        <p className="text-secondary-600 mb-8">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        
        <Link to="/">
          <Button variant="primary" leftIcon={Home}>
            Retour à l'accueil
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
