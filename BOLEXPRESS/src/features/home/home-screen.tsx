import { router, type Href } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/ui/app-header';
import { AppIcon, type AppIconName } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';
import { useAppData } from '@/features/app-data/app-data-provider';
import { OrderCard } from '@/features/orders/components/order-card';
import { VEHICLES } from '@/features/shipment-form/constants/vehicles';

import { styles } from './home-screen.styles';

const ACTIONS: { icon: AppIconName; title: string; description: string; href: Href }[] = [
  { icon: 'store', title: 'Catálogo', description: 'Reserva productos', href: '/catalogo' },
  { icon: 'package', title: 'Enviar paquete', description: 'A otro usuario', href: '/enviar' },
  { icon: 'truck', title: 'Provincial', description: 'Fuera de la ciudad', href: '/provincial' },
  { icon: 'cart', title: 'Mis pedidos', description: 'Dónde están', href: '/pedidos' },
];

/** Inicio con sesión iniciada: accesos rápidos y el último pedido en curso. */
export default function HomeScreen() {
  const { user, shipments } = useAppData();
  const firstName = user?.fullName.split(' ')[0] ?? '';
  const latestOrder = shipments.find(
    (shipment) => shipment.userId === user?.id && shipment.status !== 'delivered',
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AppHeader title={`¡Hola, ${firstName}!`} subtitle="¿Qué enviamos hoy?" />

        <View style={styles.hero}>
          <View style={styles.heroBody}>
            <Text style={styles.heroTitle}>Tus encomiendas seguras en Santa Cruz</Text>
            <Text style={styles.heroText}>
              Salimos desde el Cristo Redentor (2do anillo) hasta donde marques.
            </Text>
          </View>
          <Text style={styles.heroEmoji}>📦</Text>
        </View>

        <View style={styles.actions}>
          {ACTIONS.map((action) => (
            <Pressable
              key={action.title}
              style={({ pressed }) => [styles.action, pressed && styles.pressed]}
              onPress={() =>
                action.href === '/provincial' ? router.push(action.href) : router.navigate(action.href)
              }
              accessibilityRole="button"
            >
              <View style={styles.actionIcon}>
                <AppIcon name={action.icon} size={24} color={Palette.primary} />
              </View>
              <Text style={styles.actionTitle}>{action.title}</Text>
              <Text style={styles.actionText}>{action.description}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.section}>TARIFAS POR KILÓMETRO</Text>
        <View style={styles.rates}>
          {VEHICLES.map((vehicle) => (
            <View key={vehicle.id} style={styles.rate}>
              <Text style={styles.rateEmoji}>{vehicle.emoji}</Text>
              <Text style={styles.rateName}>{vehicle.name}</Text>
              <Text style={styles.rateValue}>Bs {vehicle.ratePerKm}/km</Text>
            </View>
          ))}
        </View>

        <Text style={styles.section}>ÚLTIMO PEDIDO EN CURSO</Text>
        {latestOrder ? (
          <OrderCard order={latestOrder} />
        ) : (
          <Text style={styles.empty}>Todavía no tienes pedidos en curso.</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
