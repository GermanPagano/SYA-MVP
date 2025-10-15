import { useState } from 'react';
import api from '../../services/api';
import { RUBROS, CIUDADES_ARGENTINA } from '../../utils/constants';

export default function ServiceRequestForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    ciudad: '',
    zona: '',
    rubro: '',
    descripcion: '',
    nombre: '',
    apellido: '',
    telefono: '',
    urgente: false
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await api.post('/service-requests', formData);
      setSuccess('¡Solicitud enviada exitosamente! Los prestadores serán notificados.');
      setFormData({
        ciudad: '',
        zona: '',
        rubro: '',
        descripcion: '',
        nombre: '',
        apellido: '',
        telefono: '',
        urgente: false
      });
      
      if (onSuccess) {
        onSuccess(response.data.serviceRequest);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error al enviar la solicitud');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">
        Solicitar un Servicio
      </h2>

      {error && (
        <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ciudad *
            </label>
            <select
              name="ciudad"
              required
              className="input-field"
              value={formData.ciudad}
              onChange={handleChange}
            >
              <option value="">Selecciona una ciudad</option>
              {CIUDADES_ARGENTINA.map(ciudad => (
                <option key={ciudad} value={ciudad}>{ciudad}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Zona/Barrio
            </label>
            <input
              name="zona"
              type="text"
              className="input-field"
              value={formData.zona}
              onChange={handleChange}
              placeholder="Ej: Palermo, Recoleta..."
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tipo de Servicio *
          </label>
          <select
            name="rubro"
            required
            className="input-field"
            value={formData.rubro}
            onChange={handleChange}
          >
            <option value="">Selecciona un rubro</option>
            {RUBROS.map(rubro => (
              <option key={rubro} value={rubro}>{rubro}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descripción del Servicio *
          </label>
          <textarea
            name="descripcion"
            required
            rows={4}
            className="input-field"
            value={formData.descripcion}
            onChange={handleChange}
            placeholder="Describe detalladamente qué necesitas..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre *
            </label>
            <input
              name="nombre"
              type="text"
              required
              className="input-field"
              value={formData.nombre}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Apellido *
            </label>
            <input
              name="apellido"
              type="text"
              required
              className="input-field"
              value={formData.apellido}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Teléfono *
            </label>
            <input
              name="telefono"
              type="tel"
              required
              className="input-field"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="1123456789"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <input
            name="urgente"
            type="checkbox"
            id="urgente"
            className="rounded text-primary-600 focus:ring-primary-500"
            checked={formData.urgente}
            onChange={handleChange}
          />
          <label htmlFor="urgente" className="text-sm font-medium text-gray-700">
            🚨 Servicio Urgente (Tu solicitud será destacada)
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Enviando...' : 'Enviar Solicitud'}
        </button>
      </form>
    </div>
  );
}