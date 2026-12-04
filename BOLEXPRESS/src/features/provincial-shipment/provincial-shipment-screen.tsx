import { ScrollView, Text, TouchableOpacity } from 'react-native';

import { useAppData } from '@/features/app-data/app-data-provider';

import { DistanceStepper } from '../shipment-form/components/distance-stepper';
import { TextField } from '../shipment-form/components/form-field';
import { FormHeader } from '../shipment-form/components/form-header';
import { LocationPicker } from '../shipment-form/components/location-picker';
import { OrderSummary } from '../shipment-form/components/order-summary';
import { PhotoPicker } from '../shipment-form/components/photo-picker';
import { SenderCode } from '../shipment-form/components/sender-code';
import { VehicleSelector } from '../shipment-form/components/vehicle-selector';
import { RECIPIENT_CODE_LENGTH } from '../shipment-form/constants/vehicles';
import { useProvincialShipmentForm } from './hooks/use-provincial-shipment-form';
import { styles } from './provincial-shipment-screen.styles';

export default function ProvincialShipmentScreen() {
  const { user } = useAppData();
  const form = useProvincialShipmentForm();
  const { fields } = form;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <FormHeader />
      <Text
        style={styles.provinceBadge}
      >
        ENVÍOS PROVINCIALES DENTRO DE SANTA CRUZ
      </Text>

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
        label="Municipio o localidad"
        placeholder="Ej. Montero, Warnes, Cotoca..."
        value={fields.municipality}
        onChangeText={fields.setMunicipality}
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
        vehicleIds={['Grande']}
        label="Vehículo para el envío provincial"
      />
      <OrderSummary distanceKm={form.distanceKm} vehicle={form.vehicle} total={form.total} />

      <TouchableOpacity style={styles.submitButton} onPress={form.submit}>
        <Text style={styles.submitText}>REGISTRAR ENVÍO PROVINCIAL</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>BOLEXPRESS - Transporte seguro y confiable</Text>
    </ScrollView>
  );
}
