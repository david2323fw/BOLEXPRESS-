import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View, type ScrollViewInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon, type AppIconName } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';
import { LocationMap } from '@/features/shipment-form/components/location-map';
import { ORIGIN } from '@/features/shipment-form/constants/locations';
import { VEHICLES } from '@/features/shipment-form/constants/vehicles';

import { AnimatedHero } from './components/animated-hero';
import { LoginChoiceSheet } from './components/login-choice-sheet';
import { styles } from './landing-screen.styles';

type SectionId = 'nosotros' | 'servicios' | 'tarifas' | 'ubicacion';

const NAV: { id: SectionId; label: string }[] = [
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'servicios', label: 'Qué hacemos' },
  { id: 'tarifas', label: 'Tarifas' },
  { id: 'ubicacion', label: 'Ubicación' },
];

const SERVICES: { icon: AppIconName; title: string; text: string }[] = [
  {
    icon: 'store',
    title: 'Pedidos del catálogo',
    text: 'Elige comida, farmacia o regalos y te lo llevamos a la puerta.',
  },
  {
    icon: 'package',
    title: 'Envío de paquetes',
    text: 'Manda encomiendas a otros usuarios con su código BOLEXPRESS.',
  },
  {
    icon: 'truck',
    title: 'Envíos provinciales',
    text: 'Llegamos a Montero, Warnes, Cotoca y más municipios.',
  },
  {
    icon: 'location',
    title: 'Seguimiento en vivo',
    text: 'Mira en qué etapa está tu pedido desde la app.',
  },
];

/** Página pública: se ve antes de iniciar sesión. */
export default function LandingScreen() {
  const scrollRef = useRef<ScrollViewInstance>(null);
  const sectionOffsets = useRef<Partial<Record<SectionId, number>>>({});
  const [choiceVisible, setChoiceVisible] = useState(false);

  const scrollTo = (id: SectionId) => {
    const y = sectionOffsets.current[id];
    if (y !== undefined) scrollRef.current?.scrollTo({ y: Math.max(0, y - 8), animated: true });
  };

  const openAuth = (modo: 'login' | 'registro') => {
    setChoiceVisible(false);
    router.push({ pathname: '/acceso', params: { modo } });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.brandRow}>
            <Text style={styles.brandIcon}>📦</Text>
            <Text style={styles.brand}>BOLEXPRESS</Text>
          </View>
          <Pressable
            style={({ pressed }) => [styles.loginButton, pressed && styles.pressed]}
            onPress={() => setChoiceVisible(true)}
            accessibilityRole="button"
          >
            <Text style={styles.loginText}>Iniciar sesión</Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.nav}
        >
          {NAV.map((item) => (
            <Pressable
              key={item.id}
              style={styles.navItem}
              onPress={() => scrollTo(item.id)}
              accessibilityRole="link"
            >
              <Text style={styles.navText}>{item.label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.inner}>
            <AnimatedHero />
            <Text style={styles.heroTitle}>Tus encomiendas, seguras y a tiempo</Text>
            <Text style={styles.heroText}>
              Envíos y pedidos a domicilio en Santa Cruz de la Sierra. Marca el destino en el
              mapa, elige moto, auto o camión y conoce el precio al instante.
            </Text>
            <Pressable
              style={({ pressed }) => [styles.heroButton, pressed && styles.pressed]}
              onPress={() => setChoiceVisible(true)}
              accessibilityRole="button"
            >
              <Text style={styles.heroButtonText}>EMPEZAR AHORA</Text>
              <AppIcon name="arrowRight" size={18} color={Palette.primary} />
            </Pressable>
          </View>
        </View>

        <View style={styles.inner}>
          <View style={styles.section} onLayout={(event) => {
              sectionOffsets.current.nosotros = event.nativeEvent.layout.y;
            }}>
            <Text style={styles.kicker}>ACERCA DE LA EMPRESA</Text>
            <Text style={styles.sectionTitle}>Somos BOLEXPRESS</Text>
            <Text style={styles.paragraph}>
              Somos una empresa cruceña de mensajería y delivery. Conectamos a personas y negocios
              de Santa Cruz con envíos rápidos, precios claros y seguimiento de cada pedido desde
              el momento en que sale hasta que llega a su destino.
            </Text>
            <View style={styles.highlights}>
              <Highlight value="3" label="medios de envío" />
              <Highlight value="Bs 10" label="por km en moto" />
              <Highlight value="100%" label="seguimiento" />
            </View>
          </View>

          <View style={styles.section} onLayout={(event) => {
              sectionOffsets.current.servicios = event.nativeEvent.layout.y;
            }}>
            <Text style={styles.kicker}>QUÉ HACEMOS</Text>
            <Text style={styles.sectionTitle}>Nuestros servicios</Text>
            {SERVICES.map((service) => (
              <View key={service.title} style={styles.service}>
                <View style={styles.serviceIcon}>
                  <AppIcon name={service.icon} size={24} color={Palette.primary} />
                </View>
                <View style={styles.serviceBody}>
                  <Text style={styles.serviceTitle}>{service.title}</Text>
                  <Text style={styles.serviceText}>{service.text}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.section} onLayout={(event) => {
              sectionOffsets.current.tarifas = event.nativeEvent.layout.y;
            }}>
            <Text style={styles.kicker}>TARIFAS</Text>
            <Text style={styles.sectionTitle}>Pagas solo por la distancia</Text>
            <Text style={styles.paragraph}>
              Calculamos los kilómetros desde nuestro punto de partida hasta el lugar que marques.
            </Text>
            <View style={styles.rates}>
              {VEHICLES.map((vehicle) => (
                <View key={vehicle.id} style={styles.rate}>
                  <Text style={styles.rateEmoji}>{vehicle.emoji}</Text>
                  <Text style={styles.rateName}>{vehicle.name}</Text>
                  <Text style={styles.rateValue}>Bs {vehicle.ratePerKm}</Text>
                  <Text style={styles.rateUnit}>por km</Text>
                </View>
              ))}
            </View>
            <Text style={styles.example}>
              Ejemplo: 5 km en moto = 5 × Bs 10 = Bs 50 · en auto = Bs 100 · en camión = Bs 150
            </Text>
          </View>

          <View style={styles.section} onLayout={(event) => {
              sectionOffsets.current.ubicacion = event.nativeEvent.layout.y;
            }}>
            <Text style={styles.kicker}>UBICACIÓN</Text>
            <Text style={styles.sectionTitle}>Dónde estamos</Text>
            <View style={styles.address}>
              <AppIcon name="destination" size={22} color={Palette.primary} />
              <View style={styles.serviceBody}>
                <Text style={styles.serviceTitle}>{ORIGIN.name}</Text>
                <Text style={styles.serviceText}>
                  Santa Cruz de la Sierra, Bolivia. Desde aquí salen todos los pedidos.
                </Text>
              </View>
            </View>
            <View style={styles.mapBox}>
              <LocationMap center={ORIGIN} selected={ORIGIN} onSelect={() => {}} />
            </View>
          </View>

          <View style={styles.cta}>
            <Text style={styles.ctaTitle}>¿Listo para tu primer envío?</Text>
            <Pressable
              style={({ pressed }) => [styles.ctaButton, pressed && styles.pressed]}
              onPress={() => setChoiceVisible(true)}
              accessibilityRole="button"
            >
              <Text style={styles.ctaButtonText}>INICIAR SESIÓN O REGISTRARME</Text>
            </Pressable>
          </View>

          <Text style={styles.footer}>© BOLEXPRESS · Transporte seguro y confiable</Text>
        </View>
      </ScrollView>

      <LoginChoiceSheet
        visible={choiceVisible}
        onClose={() => setChoiceVisible(false)}
        onLogin={() => openAuth('login')}
        onRegister={() => openAuth('registro')}
      />
    </SafeAreaView>
  );
}

function Highlight({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.highlight}>
      <Text style={styles.highlightValue}>{value}</Text>
      <Text style={styles.highlightLabel}>{label}</Text>
    </View>
  );
}
