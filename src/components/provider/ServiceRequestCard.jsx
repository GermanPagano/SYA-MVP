export default function ServiceRequestCard({ request, onAccept }) {
  const whatsappLink = `https://wa.me/54${request.telefono}?text=Hola%20${request.nombre},%20vi%20tu%20solicitud%20de%20${request.rubro}`;

  return (
    <div className={`card ${request.urgente ? 'border-2 border-red-500' : ''}`}>
      {request.urgente && (
        <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold inline-block mb-3">
          🚨 URGENTE
        </div>
      )}

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{request.rubro}</h3>
          <p className="text-sm text-gray-600">
            📍 {request.ciudad}{request.zona ? `, ${request.zona}` : ''}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          request.status === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
          request.status === 'en_progreso' ? 'bg-blue-100 text-blue-800' :
          request.status === 'completado' ? 'bg-green-100 text-green-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {request.status === 'pendiente' ? 'Pendiente' :
           request.status === 'en_progreso' ? 'En Progreso' :
           request.status === 'completado' ? 'Completado' :
           'Cancelado'}
        </span>
      </div>

      <p className="text-gray-700 mb-4">{request.descripcion}</p>

      <div className="border-t pt-4 space-y-2">
        <p className="text-sm text-gray-600">
          <strong>Cliente:</strong> {request.nombre} {request.apellido}
        </p>
        <p className="text-sm text-gray-600">
          <strong>Teléfono:</strong> {request.telefono}
        </p>
        <p className="text-sm text-gray-600">
          <strong>Fecha:</strong> {new Date(request.created_at).toLocaleDateString('es-AR')}
        </p>
      </div>

      {request.status === 'pendiente' && (
        <div className="mt-4 flex space-x-2">
          <button
            onClick={() => onAccept(request.id)}
            className="flex-1 btn-primary"
          >
            Aceptar Solicitud
          </button>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium text-center transition-colors"
          >
            💬 WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}