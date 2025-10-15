import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { RUBROS } from '../../utils/constants';

export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    nombre: '',
    apellido: '',
    telefono: '',
    userType: 'solicitante',
    rubros: []
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleRubroChange = (e) => {
    const { value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      rubros: checked 
        ? [...prev.rubros, value]
        : prev.rubros.filter(r => r !== value)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await register(formData);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Crear Cuenta
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
              Inicia sesión aquí
            </Link>
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded relative">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nombre *
              </label>
              <input
                name="nombre"
                type="text"
                required
                className="input-field mt-1"
                value={formData.nombre}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Apellido *
              </label>
              <input
                name="apellido"
                type="text"
                required
                className="input-field mt-1"
                value={formData.apellido}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email *
              </label>
              <input
                name="email"
                type="email"
                required
                className="input-field mt-1"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Teléfono *
              </label>
              <input
                name="telefono"
                type="tel"
                required
                className="input-field mt-1"
                value={formData.telefono}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Contraseña *
              </label>
              <input
                name="password"
                type="password"
                required
                minLength={6}
                className="input-field mt-1"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Tipo de Usuario *
              </label>
              <select
                name="userType"
                required
                className="input-field mt-1"
                value={formData.userType}
                onChange={handleChange}
              >
                <option value="solicitante">Solicitante de Servicios</option>
                <option value="prestador">Prestador de Servicios</option>
              </select>
            </div>
          </div>

          {formData.userType === 'prestador' && (
            <div className="card">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Rubros en los que trabajas (selecciona al menos uno) *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-h-60 overflow-y-auto">
                {RUBROS.map(rubro => (
                  <label key={rubro} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      value={rubro}
                      checked={formData.rubros.includes(rubro)}
                      onChange={handleRubroChange}
                      className="rounded text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm">{rubro}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Registrando...' : 'Crear Cuenta'}
          </button>
        </form>
      </div>
    </div>
  );
}