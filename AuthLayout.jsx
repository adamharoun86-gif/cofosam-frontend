import { Outlet } from 'react-router-dom'
import { HeartPulse } from 'lucide-react'

const AuthLayout = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4 shadow-lg">
          <HeartPulse className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">COFOSAM ERP</h1>
        <p className="text-gray-600 mt-1">Complexe de Formation Sanitaire</p>
        <p className="text-sm text-gray-500">La Merveille - N'Djamena</p>
      </div>
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <Outlet />
      </div>
      <div className="text-center mt-6 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} COFOSAM N'Djamena</p>
      </div>
    </div>
  </div>
)

export default AuthLayout
