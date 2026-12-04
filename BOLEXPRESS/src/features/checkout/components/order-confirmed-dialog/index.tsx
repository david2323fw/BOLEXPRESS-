import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import type { ShipmentRecord } from '@/features/app-data/app-data-provider';

import { formatBs } from '../../quote';

type Props = {
  order: ShipmentRecord | null;
  onClose: () => void;
};

/** Se muestra después de aceptar la factura. */
export function OrderConfirmedDialog({ order, onClose }: Props) {
  return (
    <ConfirmDialog
      visible={order !== null}
      icon="check"
      tone="success"
      title="¡Pedido confirmado!"
      message={
        order
          ? `Tu código de seguimiento es ${order.id}.\nTotal a pagar: ${formatBs(order.total)}.\nPuedes verlo en el carrito, en "Mis pedidos".`
          : ''
      }
      confirmLabel="VER MIS PEDIDOS"
      onConfirm={onClose}
    />
  );
}
