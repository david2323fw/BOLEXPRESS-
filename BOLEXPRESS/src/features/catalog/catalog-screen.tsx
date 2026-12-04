import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/ui/app-header';
import { showToast } from '@/components/feedback';
import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';
import { InvoiceSheet } from '@/features/checkout/components/invoice-sheet';
import { OrderConfirmedDialog } from '@/features/checkout/components/order-confirmed-dialog';
import { CityLocationPicker } from '@/features/shipment-form/components/city-location-picker';
import { TextField } from '@/features/shipment-form/components/form-field';
import { OrderSummary } from '@/features/shipment-form/components/order-summary';
import { VehicleSelector } from '@/features/shipment-form/components/vehicle-selector';
import { RECIPIENT_CODE_LENGTH } from '@/features/shipment-form/constants/vehicles';

import { styles } from './catalog-screen.styles';
import { BasketBar } from './components/basket-bar';
import { BasketList } from './components/basket-list';
import { DeliveryModeSelector } from './components/delivery-mode-selector';
import { ProductCard } from './components/product-card';
import { ReserveSheet } from './components/reserve-sheet';
import { PRODUCT_CATEGORIES, PRODUCTS, type Product, type ProductCategory } from './data/products';
import { useCatalogOrder } from './hooks/use-catalog-order';

export default function CatalogScreen() {
  const order = useCatalogOrder();
  const [category, setCategory] = useState<ProductCategory | null>(null);
  const [reserving, setReserving] = useState<Product | null>(null);
  const visibleProducts = category
    ? PRODUCTS.filter((product) => product.category === category)
    : PRODUCTS;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {order.step === 'catalog' ? (
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <AppHeader title="Catálogo" subtitle="Reserva lo que quieras y te lo llevamos" />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
          >
            <CategoryChip label="Todo" active={category === null} onPress={() => setCategory(null)} />
            {PRODUCT_CATEGORIES.map((item) => (
              <CategoryChip
                key={item}
                label={item}
                active={category === item}
                onPress={() => setCategory(item)}
              />
            ))}
          </ScrollView>

          <View style={styles.grid}>
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                reservedQuantity={order.quantities[product.id] ?? 0}
                onPress={() => setReserving(product)}
              />
            ))}
          </View>
          {order.itemCount > 0 && <View style={styles.basketSpace} />}
        </ScrollView>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <AppHeader title="Tu pedido" subtitle="Elige cómo y a dónde lo enviamos" />
          <Pressable
            style={styles.backLink}
            onPress={order.backToCatalog}
            accessibilityRole="button"
          >
            <AppIcon name="arrowLeft" size={16} color={Palette.primary} />
            <Text style={styles.backText}>Seguir eligiendo productos</Text>
          </Pressable>

          <Text style={styles.step}>1 · PRODUCTOS RESERVADOS</Text>
          <BasketList
            items={order.items}
            itemsTotal={order.itemsTotal}
            onRemove={order.removeItem}
          />

          <Text style={styles.step}>2 · ¿CÓMO LO QUIERES?</Text>
          <DeliveryModeSelector selected={order.mode} onSelect={order.setMode} />
          {order.mode === 'send' && (
            <>
              <TextField
                label="Código del destinatario"
                placeholder="Código de 4 dígitos"
                keyboardType="number-pad"
                maxLength={RECIPIENT_CODE_LENGTH}
                value={order.recipientCode}
                onChangeText={order.setRecipientCode}
              />
              <TextField
                label="Celular del destinatario"
                placeholder="Número de celular"
                keyboardType="phone-pad"
                value={order.recipientPhone}
                onChangeText={order.setRecipientPhone}
              />
            </>
          )}

          <Text style={styles.step}>3 · MARCA EL DESTINO EN EL MAPA</Text>
          <CityLocationPicker location={order.location} onPick={order.setLocation} />

          <Text style={styles.step}>4 · ELIGE EL MEDIO DE ENVÍO</Text>
          <VehicleSelector
            selected={order.vehicle}
            distanceKm={order.distanceKm}
            onSelect={order.setVehicle}
            label="Precio del envío según el medio"
          />

          <OrderSummary
            distanceKm={order.distanceKm}
            vehicle={order.vehicle}
            total={order.total}
            showRequestButton
            requestLabel="VER FACTURA"
            onRequest={order.requestQuote}
          />
        </ScrollView>
      )}

      {order.step === 'catalog' && order.itemCount > 0 && (
        <BasketBar
          itemCount={order.itemCount}
          itemsTotal={order.itemsTotal}
          onContinue={order.goToCheckout}
        />
      )}

      {reserving && (
        <ReserveSheet
          product={reserving}
          initialQuantity={order.quantities[reserving.id] ?? 0}
          onClose={() => setReserving(null)}
          onReserve={(quantity) => {
            order.reserve(reserving, quantity);
            setReserving(null);
            showToast(`${quantity} × ${reserving.name}`, {
              type: 'success',
              title: 'Agregado a tu pedido',
            });
          }}
          onRemove={() => {
            order.removeItem(reserving.id);
            setReserving(null);
            showToast(reserving.name, { type: 'info', title: 'Quitado de tu pedido' });
          }}
        />
      )}

      <InvoiceSheet quote={order.quote} onAccept={order.acceptQuote} onReject={order.rejectQuote} />
      <OrderConfirmedDialog
        order={order.confirmedOrder}
        onClose={() => {
          order.dismissConfirmation();
          router.navigate('/pedidos');
        }}
      />
    </SafeAreaView>
  );
}

function CategoryChip({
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
      style={[styles.chip, active && styles.chipActive]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}
