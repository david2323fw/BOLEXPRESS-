import type { OrderItem } from '@/features/app-data/app-data-provider';
import { ORIGIN } from '@/features/shipment-form/constants/locations';
import { getVehicle, type VehicleId } from '@/features/shipment-form/constants/vehicles';
import { calculatePrice } from '@/features/shipment-form/utils/pricing';

/** Pausa entre cerrar la factura y abrir la confirmación. */
export const MODAL_SWAP_DELAY_MS = 350;

/** Todo lo que se muestra en la factura antes de aceptar un pedido. */
export type Quote = {
  items: OrderItem[];
  itemsTotal: number;
  origin: string;
  destination: string;
  distanceKm: number;
  vehicle: VehicleId;
  ratePerKm: number;
  shippingCost: number;
  total: number;
};

export function buildQuote(input: {
  items?: OrderItem[];
  destination: string;
  distanceKm: number;
  vehicle: VehicleId;
}): Quote {
  const items = input.items ?? [];
  const itemsTotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shippingCost = calculatePrice(input.vehicle, input.distanceKm);

  return {
    items,
    itemsTotal,
    origin: ORIGIN.name,
    destination: input.destination,
    distanceKm: input.distanceKm,
    vehicle: input.vehicle,
    ratePerKm: getVehicle(input.vehicle).ratePerKm,
    shippingCost,
    total: itemsTotal + shippingCost,
  };
}

export function formatBs(amount: number): string {
  return `Bs ${amount.toLocaleString('es-BO', { maximumFractionDigits: 2 })}`;
}
