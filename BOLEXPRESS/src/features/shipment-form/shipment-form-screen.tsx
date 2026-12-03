import { ScrollView, Text, TouchableOpacity } from 'react-native';

import { DistanceStepper } from './components/distance-stepper';
import { FormHeader } from './components/form-header';
import { TextField } from './components/form-field';
import { LocationPicker } from './components/location-picker';
import { OrderSummary } from './components/order-summary';
import { PhotoPicker } from './components/photo-picker';
import { SenderCode } from './components/sender-code';
import { VehicleSelector } from './components/vehicle-selector';
import { MOCK_SENDER_CODE, RECIPIENT_CODE_LENGTH } from './constants/vehicles';
import { useShipmentForm } from './hooks/use-shipment-form';
import { styles } from './shipment-form-screen.styles';

export default function ShipmentFormScreen() {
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

      <SenderCode code={MOCK_SENDER_CODE} />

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

      <LocationPicker location={form.location} onPick={form.pickLocation} />
      <PhotoPicker
        photos={form.photoPicker.photos}
        canAddMore={form.photoPicker.canAddMore}
        onAdd={form.photoPicker.addPhoto}
        onRemove={form.photoPicker.removePhoto}
      />

      <DistanceStepper
        distanceKm={form.distanceKm}
        onIncrease={form.increaseDistance}
        onDecrease={form.decreaseDistance}
      />

      <VehicleSelector
        selected={form.vehicle}
        distanceKm={form.distanceKm}
        onSelect={form.selectVehicle}
      />

      <OrderSummary distanceKm={form.distanceKm} vehicle={form.vehicle} total={form.total} />

      <TouchableOpacity style={styles.submitButton} onPress={form.submit}>
        <Text style={styles.submitText}>CALCULAR TOTAL</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>BOLEXPRESS - Transporte seguro y confiable</Text>
    </ScrollView>
  );
}
