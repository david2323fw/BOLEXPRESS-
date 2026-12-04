/**
 * Datos simulados mientras no exista backend.
 * Cuando haya API, reemplazar por un hook (p. ej. useShipmentTracking).
 */

export type ProgressStatus = 'done' | 'current' | 'pending';

export type ProgressStep = {
  label: string;
  status: ProgressStatus;
  time: string;
};

export const MOCK_USER_CODE = '4827';

export const MOCK_SHIPMENT = {
  title: 'Mi paquete',
  code: 'BOL-0001',
  statusLabel: 'En tránsito',
  steps: [
    { label: 'Recogido', status: 'done', time: '08:15' },
    { label: 'En camino', status: 'current', time: '09:30' },
    { label: 'Entregado', status: 'pending', time: 'Estimado 11:45' },
  ] satisfies ProgressStep[],
};
