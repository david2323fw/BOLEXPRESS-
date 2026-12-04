import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { showToast } from '@/components/feedback';
import { AppHeader } from '@/components/ui/app-header';
import { AppIcon } from '@/components/ui/app-icon';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Palette } from '@/constants/theme';
import { useAppData } from '@/features/app-data/app-data-provider';
import { formatBs } from '@/features/checkout/quote';
import { HistoryCard } from '@/features/tracking/components/history-card';
import { UserCodeCard } from '@/features/tracking/components/user-code-card';

import { styles } from './profile-screen.styles';

export default function ProfileScreen() {
  const { user, shipments, activeOrderCount, signOut } = useAppData();
  const [confirmLogout, setConfirmLogout] = useState(false);
  if (!user) return null;

  const ownOrders = shipments.filter((shipment) => shipment.userId === user.id);
  const spent = ownOrders.reduce((sum, shipment) => sum + shipment.total, 0);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AppHeader title="Mi perfil" />

        <View style={styles.identity}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.fullName.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.identityBody}>
            <Text style={styles.name}>{user.fullName}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
        </View>

        <View style={styles.stats}>
          <Stat value={String(ownOrders.length)} label="Pedidos" />
          <Stat value={String(activeOrderCount)} label="En curso" />
          <Stat value={formatBs(spent)} label="Total gastado" />
        </View>

        <UserCodeCard code={user.senderCode} />

        <Text style={styles.section}>DATOS PERSONALES</Text>
        <View style={styles.fields}>
          <Field label="Nombre completo" value={user.fullName} />
          <Field label="Celular" value={user.phone} />
          <Field label="Correo electrónico" value={user.email} />
          <Field label="Código de usuario" value={user.senderCode} last />
        </View>

        <Text style={styles.section}>MIS PEDIDOS</Text>
        <HistoryCard onPress={() => router.navigate('/pedidos')} />

        <Pressable
          style={({ pressed }) => [styles.logoutButton, pressed && styles.pressed]}
          onPress={() => setConfirmLogout(true)}
          accessibilityRole="button"
        >
          <AppIcon name="logout" size={18} color={Palette.primary} />
          <Text style={styles.logoutText}>CERRAR SESIÓN</Text>
        </Pressable>
      </ScrollView>

      <ConfirmDialog
        visible={confirmLogout}
        icon="logout"
        title="¿Cerrar sesión?"
        message="Volverás a la página de inicio de BOLEXPRESS."
        confirmLabel="CERRAR SESIÓN"
        cancelLabel="Cancelar"
        onConfirm={() => {
          setConfirmLogout(false);
          signOut();
          showToast('Vuelve pronto.', { type: 'info', title: 'Sesión cerrada' });
        }}
        onCancel={() => setConfirmLogout(false)}
      />
    </SafeAreaView>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function Field({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View style={[styles.field, last && styles.fieldLast]}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <Text style={styles.fieldValue}>{value}</Text>
    </View>
  );
}
