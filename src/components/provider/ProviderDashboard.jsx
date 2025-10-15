import { useState, useEffect } from 'react';
import api from '../../services/api';
import ServiceRequestCard from './ServiceRequestCard';

// Provincias (podés mover esto a un constants.js si ya lo tenés)
const PROVINCES = [
  'Buenos Aires','CABA','Catamarca','Chaco','Chubut','Córdoba','Corrientes','Entre Ríos','Formosa',
  'Jujuy','La Pampa','La Rioja','Mendoza','Misiones','Neuquén','Río Negro','Salta','San Juan',
  'San Luis','Santa Cruz','Santa Fe','Santiago del Estero','Tierra del Fuego','Tucumán'
];

export default function ProviderDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // disponibles / trabajos & modal
  const [available, setAvailable] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [selected, setSelected]   = useState(null);
  const [showModal, setShowModal] = useState(false);

  // filtros
  const [province, setProvince] = useState('');
  const [urgent, setUrgent] = useState(false);
  const [showAll, setShowAll] = useState(false); // 👈 por defecto OFF → matchea mis rubros
  const [selectedRubros, setSelectedRubros] = useState([]); // subconjunto de mis rubros

  useEffect(() => {
    loadDashboard().then(() => {
      fetchAvailable();
      loadMyRequests();
    });
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/providers/dashboard');
      setDashboard(response.data);
      setSelectedRubros(response.data?.user?.rubros || []); // por defecto todos marcados
    } catch (err) {
      setError(err.response?.data?.error || 'Error al cargar el dashboard');
    } finally {
      setLoading(false);
    }
  };

  const loadMyRequests = async () => {
    try {
      const resp = await api.get('/providers/my-requests');
      setMyRequests(resp.data.serviceRequests || []);
    } catch (err) {
      console.error('Error al cargar mis solicitudes:', err);
    }
  };

  const fetchAvailable = async () => {
    try {
      const params = {
        showAll: showAll ? 1 : 0,
        urgent: urgent ? 1 : 0,
      };
      if (province) params.province = province;

      // Si NO está "ver todas", permitimos filtrar por un subconjunto de mis rubros
      if (!showAll && selectedRubros.length > 0) {
        params.rubros = selectedRubros.join(',');
      }

      const resp = await api.get('/providers/available', { params });
      setAvailable(resp.data.available || []);
    } catch (err) {
      console.error('Error al filtrar disponibles:', err);
      alert(err.response?.data?.error || 'No se pudo obtener las solicitudes');
    }
  };

  const handleAccept = async (requestId) => {
    try {
      await api.post(`/providers/accept/${requestId}`);
      alert('¡Solicitud aceptada! Puedes contactar al cliente.');
      await Promise.all([fetchAvailable(), loadDashboard(), loadMyRequests()]);
    } catch (err) {
      console.error('Error al aceptar solicitud:', err);
      alert(err.response?.data?.error || 'Error al aceptar la solicitud');
    }
  };

  const openDetails = async (requestId) => {
    try {
      const resp = await api.get(`/providers/requests/${requestId}`);
      setSelected(resp.data.request);
      setShowModal(true);
    } catch (err) {
      console.error('Error al obtener detalle:', err);
      alert(err.response?.data?.error || 'No se pudo cargar el detalle');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <div className="text-xl text-gray-600">Cargando dashboard...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded">
        <h3 className="font-bold mb-2">Error al cargar el dashboard</h3>
        <p>{error}</p>
        <button onClick={loadDashboard} className="mt-4 btn-primary">
          Reintentar
        </button>
      </div>
    );
  }

  if (!dashboard) {
    return <div className="text-center text-gray-600">No se pudo cargar la información del dashboard.</div>;
  }

  const statusOf = (r) => r.status || r.estado;
  const allRubros = dashboard.user?.rubros || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Panel de Prestador</h2>
        <p className="text-gray-600">Bienvenido, {dashboard.user.nombre} {dashboard.user.apellido}</p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Servicios en Progreso</p>
            <p className="text-2xl font-bold text-blue-600">{dashboard.stats?.en_progreso || 0}</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Servicios Completados</p>
            <p className="text-2xl font-bold text-green-600">{dashboard.stats?.completados || 0}</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Tu Calificación</p>
            <p className="text-2xl font-bold text-yellow-600">⭐ {parseFloat(dashboard.user.rating || 0).toFixed(1)}</p>
          </div>
        </div>
      </div>

      {/* Rubros */}
      {allRubros.length > 0 && (
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-2">Tus Rubros:</h3>
          <div className="flex flex-wrap gap-2">
            {allRubros.map((r) => (
              <span key={r} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm">{r}</span>
            ))}
          </div>
        </div>
      )}

      {/* Filtros de Disponibles */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Filtrar Solicitudes</h3>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Provincia</label>
            <select value={province} onChange={e => setProvince(e.target.value)} className="input">
              <option value="">Todas</option>
              {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input id="urgent" type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} />
            <label htmlFor="urgent" className="text-sm">Sólo urgentes</label>
          </div>

          <div className="flex items-center gap-2">
            <input id="showall" type="checkbox" checked={showAll} onChange={e => setShowAll(e.target.checked)} />
            <label htmlFor="showall" className="text-sm">Ver todas (ignorar mis rubros)</label>
          </div>

          <div className="text-right">
            <button onClick={fetchAvailable} className="btn-primary">Aplicar filtros</button>
          </div>
        </div>

        {/* Subconjunto de mis rubros (sólo si NO está "ver todas") */}
        {!showAll && (
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-2">Servicios (mis rubros):</p>
            <div className="flex flex-wrap gap-2">
              {allRubros.map((r) => {
                const active = selectedRubros.includes(r);
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setSelectedRubros((prev) =>
                        active ? prev.filter(x => x !== r) : [...prev, r]
                      );
                    }}
                    className={`px-3 py-1 rounded-full text-sm border ${active ? 'bg-primary-600 text-white' : 'bg-white text-gray-700'}`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Solicitudes Disponibles (filtradas) */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Solicitudes Disponibles ({available?.length || 0})
        </h3>
        {!available || available.length === 0 ? (
          <div className="card text-center text-gray-600">
            <p className="text-lg mb-2">😴 No hay solicitudes bajo estos filtros.</p>
            <button onClick={fetchAvailable} className="mt-2 btn-secondary">🔄 Actualizar</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {available.map((request) => (
              <ServiceRequestCard
                key={request.id}
                request={request}
                onAccept={handleAccept}
              />
            ))}
          </div>
        )}
      </div>

      {/* Tus trabajos (en progreso) */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Tus Trabajos (En Progreso)</h3>
        {(!myRequests || myRequests.length === 0) ? (
          <div className="card text-gray-600">
            <p className="text-lg">No tenés trabajos en progreso.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myRequests
              .filter(r => (r.status || r.estado) === 'en_progreso')
              .map(r => (
                <div key={r.id} className="card">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {r.titulo || r.title || r.asunto || 'Trabajo'}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {(r.rubro || r.categoria || '—')} · {(r.ciudad || 'Sin ciudad')}
                      </p>
                    </div>
                    <span className="px-2 py-1 rounded text-sm bg-blue-100 text-blue-800">En progreso</span>
                  </div>
                  <p className="mt-2 text-gray-700 line-clamp-3">
                    {r.descripcion || r.description || r.detalle || 'Sin descripción'}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <button onClick={() => openDetails(r.id)} className="btn-secondary">Ver detalle</button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* Modal de detalle */}
      {showModal && selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">{selected.titulo || 'Detalle de la solicitud'}</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">✕</button>
            </div>
            <div className="space-y-2 text-gray-800">
              <p><span className="font-semibold">Rubro:</span> {selected.rubro || '—'}</p>
              <p><span className="font-semibold">Ciudad:</span> {selected.ciudad || '—'}</p>
              <p><span className="font-semibold">Provincia:</span> {selected.provincia || '—'}</p>
              <p><span className="font-semibold">Estado:</span> {selected.status || '—'}</p>
              <p><span className="font-semibold">Descripción:</span><br/>{selected.descripcion || '—'}</p>
              <hr className="my-2"/>
              <p><span className="font-semibold">Creada:</span> {selected.created_at ? new Date(selected.created_at).toLocaleString() : '—'}</p>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="btn-secondary">Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



