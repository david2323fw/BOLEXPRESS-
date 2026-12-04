import type { ShipmentRecord } from '@/features/app-data/app-data-provider';

/** Convierte un pedido guardado en los datos que muestra la hoja de ruta. */
export function toTrackingView(shipment: ShipmentRecord) {
  const time = new Date(shipment.createdAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  const delivered = shipment.status === 'delivered';

  return {
    title: shipment.packageName,
    code: shipment.id,
    destination: shipment.destination,
    statusLabel: delivered ? 'Entregado' : 'En camino',
    steps: [
      { label: 'Recogido', status: 'done' as const, time },
      { label: 'En camino', status: delivered ? ('done' as const) : ('current' as const), time },
      {
        label: 'Entregado',
        status: delivered ? ('done' as const) : ('pending' as const),
        time: delivered ? time : 'Pendiente',
      },
    ],
  };
}
