import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ServiceRequestForm from '../components/requester/ServiceRequestForm';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Conectamos personas con profesionales
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          La plataforma más fácil para encontrar servicios o conseguir clientes
        </p>
        {!isAuthenticated && (
          <div className="flex justify-center space-x-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-3">
              Registrarse Gratis
            </Link>
            <Link to="/login" className="btn-secondary text-lg px-8 py-3">
              Iniciar Sesión
            </Link>
          </div>
        )}
      </div>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="card text-center">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-xl font-bold mb-2">Encuentra Profesionales</h3>
          <p className="text-gray-600">
            Publica tu necesidad y recibe respuestas de profesionales calificados
          </p>
        </div>
        <div className="card text-center">
          <div className="text-4xl mb-4">⭐</div>
          <h3 className="text-xl font-bold mb-2">Calificaciones Reales</h3>
          <p className="text-gray-600">
            Sistema de puntuación confiable para elegir los mejores servicios
          </p>
        </div>
        <div className="card text-center">
          <div className="text-4xl mb-4">💬</div>
          <h3 className="text-xl font-bold mb-2">Contacto Directo</h3>
          <p className="text-gray-600">
            Comunícate directamente por WhatsApp con los prestadores
          </p>
        </div>
      </div>

      {/* Service Request Form */}
      <div className="max-w-3xl mx-auto">
        <ServiceRequestForm />
      </div>

      {/* CTA for Providers */}
      <div className="mt-12 bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg p-8 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">
          ¿Eres un Profesional?
        </h2>
        <p className="text-xl mb-6">
          Regístrate y empieza a recibir solicitudes de clientes hoy mismo
        </p>
        {!isAuthenticated && (
          <Link to="/register" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-block">
            Registrarse como Prestador
          </Link>
        )}
      </div>
    </div>
  );
}