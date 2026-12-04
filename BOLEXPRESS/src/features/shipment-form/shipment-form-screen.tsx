import { router } from 'expo-router';
import { ScrollView, Text } from 'react-native';

import { useAppData } from '@/features/app-data/app-data-provider';
import { FormHeader } from './components/form-header';
import { TextField } from './components/form-field';
import { CityLocationPicker } from './components/city-location-picker';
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
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <FormHeader />

      <SenderCode code={user?.senderCode ?? '----'} />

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

      <CityLocationPicker location={form.location} onPick={form.pickLocation} />
      <PhotoPicker
        photos={form.photoPicker.photos}
        canAddMore={form.photoPicker.canAddMore}
        onAdd={form.photoPicker.addPhoto}
        onRemove={form.photoPicker.removePhoto}
        galleryOnly
      />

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
        onRequest={() => {
          if (form.submit()) router.navigate('/explore');
        }}
      />

      <Text style={styles.footer}>BOLEXPRESS - Transporte seguro y confiable</Text>
    </ScrollView>
  );
}
