import { useMemo, useState } from 'react';

import {
  useAppData,
  type OrderItem,
  type ShipmentRecord,
} from '@/features/app-data/app-data-provider';
import { buildQuote, MODAL_SWAP_DELAY_MS, type Quote } from '@/features/checkout/quote';
import type { DeliveryLocation } from '@/features/shipment-form/constants/locations';
import {
  RECIPIENT_CODE_LENGTH,
  type VehicleId,
} from '@/features/shipment-form/constants/vehicles';
import { estimateDeliveryDistanceKm } from '@/features/shipment-form/utils/distance';
import { calculatePrice } from '@/features/shipment-form/utils/pricing';
import { showAlert, showToast } from '@/components/feedback';

import { PRODUCTS, type Product } from '../data/products';

/** `delivery`: que me lo traigan. `send`: enviarlo a otro usuario. */
export type DeliveryMode = 'delivery' | 'send';
export type CatalogStep = 'catalog' | 'checkout';

/** Estado del pedido del catálogo: canasta → entrega → factura → confirmación. */
export function useCatalogOrder() {
  const appData = useAppData();
  const [step, setStep] = useState<CatalogStep>('catalog');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [mode, setMode] = useState<DeliveryMode>('delivery');
  const [recipientCode, setRecipientCode] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [location, setLocation] = useState<DeliveryLocation | null>(null);
  const [vehicle, setVehicle] = useState<VehicleId | null>(null);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<ShipmentRecord | null>(null);

  const items = useMemo<OrderItem[]>(
    () =>
      PRODUCTS.filter((product) => (quantities[product.id] ?? 0) > 0).map((product) => ({
        productId: product.id,
        name: product.name,
        emoji: product.emoji,
        unitPrice: product.price,
        quantity: quantities[product.id],
      })),
    [quantities],
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const itemsTotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const distanceKm = location ? estimateDeliveryDistanceKm(location) : null;
  const shippingCost = vehicle && distanceKm !== null ? calculatePrice(vehicle, distanceKm) : null;

  const reserve = (product: Product, quantity: number) => {
    setQuantities((current) => ({ ...current, [product.id]: quantity }));
  };

  const removeItem = (productId: string) => {
    const next = { ...quantities };
    delete next[productId];
    setQuantities(next);
    if (Object.keys(next).length === 0) setStep('catalog');
  };

  const reset = () => {
    setQuantities({});
    setMode('delivery');
    setRecipientCode('');
    setRecipientPhone('');
    setLocation(null);
    setVehicle(null);
    setStep('catalog');
  };

  const requestQuote = () => {
    if (items.length === 0) {
      showToast('Reserva al menos un producto del catálogo.', { type: 'error', title: 'Tu pedido está vacío' });
      return;
    }

    if (mode === 'send') {
      if (!new RegExp(`^\\d{${RECIPIENT_CODE_LENGTH}}$`).test(recipientCode)) {
        showToast(`El código debe tener ${RECIPIENT_CODE_LENGTH} dígitos.`, { type: 'error', title: 'Revisa el pedido' });
        return;
      }
      if (!appData.recipientCodeExists(recipientCode)) {
        showToast('El código no pertenece a un usuario registrado.', { type: 'error', title: 'Revisa el pedido' });
        return;
      }
      const phoneDigits = recipientPhone.replace(/\D/g, '');
      if (phoneDigits.length < 7 || phoneDigits.length > 15) {
        showToast('Ingresa un celular válido para el destinatario.', { type: 'error', title: 'Revisa el pedido' });
        return;
      }
    }

    if (!location || distanceKm === null) {
      showToast('Elige en el mapa a dónde llevamos tu pedido.', { type: 'error', title: 'Marca el destino' });
      return;
    }

    if (!vehicle) {
      showToast('Selecciona moto, auto o camión para el envío.', { type: 'error', title: 'Elige el medio' });
      return;
    }

    setQuote(buildQuote({ items, destination: location.name, distanceKm, vehicle }));
  };

  const acceptQuote = () => {
    const user = appData.user;
    if (!quote || !location || !user) return;

    try {
      const order = appData.registerShipment({
        kind: 'catalog',
        packageName: `Pedido del catálogo (${itemCount} ${itemCount === 1 ? 'producto' : 'productos'})`,
        description: quote.items.map((item) => `${item.quantity} × ${item.name}`).join(', '),
        recipientCode: mode === 'send' ? recipientCode : user.senderCode,
        recipientPhone: mode === 'send' ? recipientPhone.trim() : user.phone,
        destination: location.name,
        latitude: location.latitude,
        longitude: location.longitude,
        distanceKm: quote.distanceKm,
        vehicle: quote.vehicle,
        items: quote.items,
        itemsTotal: quote.itemsTotal,
        shippingCost: quote.shippingCost,
        total: quote.total,
        photoUris: [],
      });
      setQuote(null);
      // iOS no muestra un modal mientras otro se está cerrando: esperamos a la factura.
      setTimeout(() => setConfirmedOrder(order), MODAL_SWAP_DELAY_MS);
      reset();
    } catch (error) {
      showAlert('No se pudo registrar', error instanceof Error ? error.message : undefined, 'danger');
    }
  };

  return {
    step,
    goToCheckout: () => setStep('checkout'),
    backToCatalog: () => setStep('catalog'),
    quantities,
    items,
    itemCount,
    itemsTotal,
    reserve,
    removeItem,
    mode,
    setMode,
    recipientCode,
    setRecipientCode,
    recipientPhone,
    setRecipientPhone,
    location,
    setLocation,
    vehicle,
    setVehicle,
    distanceKm,
    shippingCost,
    total: shippingCost === null ? null : itemsTotal + shippingCost,
    quote,
    requestQuote,
    acceptQuote,
    rejectQuote: () => setQuote(null),
    confirmedOrder,
    dismissConfirmation: () => setConfirmedOrder(null),
  };
}
