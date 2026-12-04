import { useState } from 'react';
import { router } from 'expo-router';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppData, type ShipmentRecord } from '@/features/app-data/app-data-provider';

import { HistoryCard } from './components/history-card';
import { ProfileCard } from './components/profile-card';
import { SendRequestCard } from './components/send-request-card';
import { TrackingCard } from './components/tracking-card';
import { UserCodeCard } from './components/user-code-card';
import { styles } from './tracking-screen.styles';

export default function TrackingScreen() {
  const { user, shipments, signOut } = useAppData();
  const [historyVisible, setHistoryVisible] = useState(false);
  const [profileVisible, setProfileVisible] = useState(false);
  const userShipments = shipments.filter(
    (shipment) =>
      shipment.userId === user?.id || (user !== null && shipment.recipientCode === user.senderCode),
  );
  const activeShipments = userShipments.filter((shipment) => shipment.status !== 'delivered');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <SendRequestCard onPress={() => router.navigate('/formulario')} />
        <UserCodeCard code={user?.senderCode ?? '----'} />
        <ProfileCard onPress={() => setProfileVisible(true)} />
        <HistoryCard onPress={() => setHistoryVisible(true)} />

        {activeShipments.length === 0 ? (
          <Text style={styles.emptyState}>
            {user ? 'Todavía no tienes envíos en camino.' : 'Inicia sesión para ver tus envíos.'}
          </Text>
        ) : (
          activeShipments.map((shipment) => (
            <TrackingCard key={shipment.id} shipment={toTrackingView(shipment)} />
          ))
        )}
      </ScrollView>

      <Modal
        visible={historyVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setHistoryVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Historial de envíos</Text>
              <Pressable onPress={() => setHistoryVisible(false)} accessibilityRole="button">
                <Text style={styles.closeButton}>Cerrar</Text>
              </Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              {userShipments.length === 0 ? (
                <Text style={styles.emptyState}>Aún no tienes envíos registrados.</Text>
              ) : (
                userShipments.map((shipment) => (
                  <TrackingCard key={shipment.id} shipment={toTrackingView(shipment)} />
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal
        visible={profileVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setProfileVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Mi perfil</Text>
              <Pressable onPress={() => setProfileVisible(false)} accessibilityRole="button">
                <Text style={styles.closeButton}>Cerrar</Text>
              </Pressable>
            </View>
            {user ? (
              <>
                <ProfileField label="Nombre completo" value={user.fullName} />
                <ProfileField label="Celular" value={user.phone} />
                <ProfileField label="Correo electrónico" value={user.email} />
                <ProfileField label="Código de usuario" value={user.senderCode} />
                <Pressable
                  style={styles.logoutButton}
                  onPress={() => {
                    signOut();
                    setProfileVisible(false);
                  }}
                  accessibilityRole="button"
                >
                  <Text style={styles.logoutButtonText}>CERRAR SESIÓN</Text>
                </Pressable>
              </>
            ) : (
              <Text style={styles.emptyState}>Inicia sesión para ver tu perfil.</Text>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.profileField}>
      <Text style={styles.profileLabel}>{label}</Text>
      <Text style={styles.profileValue}>{value}</Text>
    </View>
  );
}

function toTrackingView(shipment: ShipmentRecord) {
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
