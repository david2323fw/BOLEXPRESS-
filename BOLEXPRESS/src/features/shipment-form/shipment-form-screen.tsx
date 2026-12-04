import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/ui/app-header';
import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';
import { useAppData } from '@/features/app-data/app-data-provider';
import { InvoiceSheet } from '@/features/checkout/components/invoice-sheet';
import { OrderConfirmedDialog } from '@/features/checkout/components/order-confirmed-dialog';

import { CityLocationPicker } from './components/city-location-picker';
import { TextField } from './components/form-field';
import { OrderSummary } from './components/order-summary';
import { PhotoPicker } from './components/photo-picker';
import { SenderCode } from './components/sender-code';
import { VehicleSelector } from './components/vehicle-selector';
import { RECIPIENT_CODE_LENGTH } from './constants/vehicles';
import { useShipmentForm } from './hooks/use-shipment-form';
import { styles } from './shipment-form-screen.styles';

export default function ShipmentFormScreen() {
  const { user } = useAppData();
  const form = useShipmentForm();
  const { fields } = form;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <AppHeader title="Enviar paquete" subtitle="Manda una encomienda a otro usuario" />

        <Pressable
          style={({ pressed }) => [styles.provincialLink, pressed && styles.pressed]}
          onPress={() => router.push('/provincial')}
          accessibilityRole="button"
        >
          <AppIcon name="truck" size={20} color={Palette.primary} />
          <Text style={styles.provincialText}>¿Fuera de la ciudad? Envío provincial</Text>
          <AppIcon name="chevronRight" size={16} color={Palette.primary} />
        </Pressable>

        <SenderCode code={user?.senderCode ?? '----'} />

        <Text style={styles.step}>1 · DATOS DEL PAQUETE</Text>
        <TextField
          label="Nombre del paquete"
          placeholder="Ej. Caja de herramientas"
          value={fields.packageName}
          onChangeText={fields.setPackageName}
        />
        <TextField
          label="Breve descripción"
          placeholder="Describe qué contiene el paquete..."
          multiline
          value={fields.description}
          onChangeText={fields.setDescription}
        />
        <PhotoPicker
          photos={form.photoPicker.photos}
          canAddMore={form.photoPicker.canAddMore}
          onAdd={form.photoPicker.addPhoto}
          onRemove={form.photoPicker.removePhoto}
          galleryOnly
        />

        <Text style={styles.step}>2 · DESTINATARIO</Text>
        <TextField
          label="Código del destinatario"
          placeholder="Código de 4 dígitos"
          keyboardType="number-pad"
          maxLength={RECIPIENT_CODE_LENGTH}
          value={fields.recipientCode}
          onChangeText={fields.setRecipientCode}
        />
        <TextField
          label="Celular del destinatario"
          placeholder="Número de celular"
          keyboardType="phone-pad"
          value={fields.recipientPhone}
          onChangeText={fields.setRecipientPhone}
        />

        <Text style={styles.step}>3 · MARCA EL DESTINO</Text>
        <CityLocationPicker location={form.location} onPick={form.pickLocation} />

        <Text style={styles.step}>4 · ELIGE EL MEDIO DE ENVÍO</Text>
        <VehicleSelector
          selected={form.vehicle}
          distanceKm={form.distanceKm}
          onSelect={form.selectVehicle}
        />

        <OrderSummary
          distanceKm={form.distanceKm}
          vehicle={form.vehicle}
          total={form.total}
          showRequestButton
          requestLabel="VER FACTURA"
          onRequest={form.requestQuote}
        />

        <View style={styles.footerSpace} />
      </ScrollView>

      <InvoiceSheet quote={form.quote} onAccept={form.acceptQuote} onReject={form.rejectQuote} />
      <OrderConfirmedDialog
        order={form.confirmedOrder}
        onClose={() => {
          form.dismissConfirmation();
          router.navigate('/pedidos');
        }}
      />
    </SafeAreaView>
  );
}
