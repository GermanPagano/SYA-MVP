import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProviderDashboard from '../components/provider/ProviderDashboard';
import ServiceRequestForm from '../components/requester/ServiceRequestForm';

export default function Dashboard() {
  const { isAuthenticated, isProvider, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {isProvider ? (
        <ProviderDashboard />
      ) : (
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Bienvenido, {user.nombre}
          </h1>
          <ServiceRequestForm />
        </div>
      )}
    </div>
  );
}