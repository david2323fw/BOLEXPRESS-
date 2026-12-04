import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { showToast } from '@/components/feedback';
import { AppHeader } from '@/components/ui/app-header';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { useAppData, type ShipmentRecord } from '@/features/app-data/app-data-provider';

import { OrderCard } from './components/order-card';
import { styles } from './orders-screen.styles';

type OrdersView = 'active' | 'history';

export default function OrdersScreen() {
  const { user, shipments, deleteShipment } = useAppData();
  const [view, setView] = useState<OrdersView>('active');
  const [pendingDelete, setPendingDelete] = useState<ShipmentRecord | null>(null);

  const myOrders = shipments.filter(
    (shipment) =>
      shipment.userId === user?.id || (user !== null && shipment.recipientCode === user.senderCode),
  );
  const activeOrders = myOrders.filter((shipment) => shipment.status !== 'delivered');
  const list = view === 'active' ? activeOrders : myOrders;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AppHeader title="Mis pedidos" subtitle="Sigue en tiempo real dónde están tus envíos" />

        <View style={styles.segment}>
          <SegmentButton
            label={`En curso (${activeOrders.length})`}
            active={view === 'active'}
            onPress={() => setView('active')}
          />
          <SegmentButton
            label={`Historial (${myOrders.length})`}
            active={view === 'history'}
            onPress={() => setView('history')}
          />
        </View>

        {list.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🛒</Text>
            <Text style={styles.emptyTitle}>
              {view === 'active' ? 'No tienes pedidos en curso' : 'Aún no tienes pedidos'}
            </Text>
            <Text style={styles.emptyText}>Explora el catálogo o envía un paquete.</Text>
            <Pressable
              style={styles.emptyButton}
              onPress={() => router.navigate('/catalogo')}
              accessibilityRole="button"
            >
              <Text style={styles.emptyButtonText}>IR AL CATÁLOGO</Text>
            </Pressable>
          </View>
        ) : (
          list.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onDelete={order.userId === user?.id ? () => setPendingDelete(order) : undefined}
            />
          ))
        )}
      </ScrollView>

      <ConfirmDialog
        visible={pendingDelete !== null}
        icon="trash"
        tone="danger"
        title="¿Eliminar este pedido?"
        message={
          pendingDelete
            ? `"${pendingDelete.packageName}" se cancelará y se quitará de tu lista. Esta acción no se puede deshacer.`
            : ''
        }
        confirmLabel="SÍ, ELIMINAR"
        cancelLabel="No, conservarlo"
        onConfirm={() => {
          if (pendingDelete) {
            deleteShipment(pendingDelete.id);
            showToast(pendingDelete.packageName, { type: 'info', title: 'Pedido eliminado' });
          }
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </SafeAreaView>
  );
}

function SegmentButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.segmentButton, active && styles.segmentActive]}
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
    >
      <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{label}</Text>
    </Pressable>
  );
}
