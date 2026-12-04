import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

import type { VehicleId } from '../shipment-form/constants/vehicles';

export type UserProfile = {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  senderCode: string;
};

export type ShipmentStatus = 'in_transit' | 'delivered';

/** `package`: paquete enviado a otro usuario. `catalog`: productos del catálogo. */
export type ShipmentKind = 'package' | 'catalog';

export type OrderItem = {
  productId: string;
  name: string;
  emoji: string;
  unitPrice: number;
  quantity: number;
};

export type ShipmentRecord = {
  id: string;
  userId: string;
  kind: ShipmentKind;
  packageName: string;
  description: string;
  recipientCode: string;
  recipientPhone: string;
  destination: string;
  latitude: number;
  longitude: number;
  distanceKm: number;
  vehicle: VehicleId;
  /** Productos del catálogo (vacío en envíos de paquetes). */
  items: OrderItem[];
  itemsTotal: number;
  shippingCost: number;
  /** itemsTotal + shippingCost */
  total: number;
  photoUris: string[];
  createdAt: string;
  status: ShipmentStatus;
};

export type NewShipment = Omit<ShipmentRecord, 'id' | 'userId' | 'createdAt' | 'status'>;

/** Cuentas y credenciales viven solo en memoria; esta demo no persiste datos. */
type AccountRecord = UserProfile & {
  password: string;
};

type RegisterAccount = {
  fullName: string;
  phone: string;
  email: string;
  password: string;
};

type AppDataContextValue = {
  user: UserProfile | null;
  shipments: ShipmentRecord[];
  registerAccount: (input: RegisterAccount) => void;
  signIn: (email: string, password: string) => void;
  signOut: () => void;
  recipientCodeExists: (code: string) => boolean;
  registerShipment: (input: NewShipment) => ShipmentRecord;
  deleteShipment: (id: string) => void;
  /** Pedidos del usuario que todavía no se entregaron (contador del carrito). */
  activeOrderCount: number;
};

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: PropsWithChildren) {
  const [accounts, setAccounts] = useState<AccountRecord[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [shipments, setShipments] = useState<ShipmentRecord[]>([]);

  const activeOrderCount = shipments.filter(
    (shipment) => shipment.userId === user?.id && shipment.status !== 'delivered',
  ).length;

  const value = useMemo<AppDataContextValue>(
    () => ({
      user,
      shipments,
      activeOrderCount,
      registerAccount: ({ fullName, phone, email, password }) => {
        const normalizedEmail = normalizeEmail(email);
        if (accounts.some((account) => account.email === normalizedEmail)) {
          throw new Error('Ya existe una cuenta con ese correo.');
        }

        const profile: UserProfile = {
          id: createId('USR'),
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: normalizedEmail,
          senderCode: createSenderCode(accounts),
        };
        const account: AccountRecord = { ...profile, password };
        setAccounts((current) => [...current, account]);
        setUser(profile);
      },
      signIn: (email, password) => {
        const account = accounts.find((item) => item.email === normalizeEmail(email));
        if (!account || account.password !== password) {
          throw new Error('Correo o contraseña incorrectos.');
        }

        setUser(toProfile(account));
      },
      signOut: () => setUser(null),
      recipientCodeExists: (code) => accounts.some((account) => account.senderCode === code),
      registerShipment: (input) => {
        if (!user) {
          throw new Error('Inicia sesión antes de solicitar un envío.');
        }

        const shipment: ShipmentRecord = {
          ...input,
          id: createId('BOL'),
          userId: user.id,
          createdAt: new Date().toISOString(),
          status: 'in_transit',
        };
        setShipments((current) => [shipment, ...current]);
        return shipment;
      },
      deleteShipment: (id) => {
        setShipments((current) =>
          current.filter((shipment) => !(shipment.id === id && shipment.userId === user?.id)),
        );
      },
    }),
    [accounts, activeOrderCount, shipments, user],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppDataContextValue {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error('useAppData debe utilizarse dentro de AppDataProvider.');
  }
  return context;
}

function normalizeEmail(email: string): string {
  return email.trim().toLocaleLowerCase();
}

function toProfile(account: AccountRecord): UserProfile {
  return {
    id: account.id,
    fullName: account.fullName,
    phone: account.phone,
    email: account.email,
    senderCode: account.senderCode,
  };
}

function createSenderCode(accounts: AccountRecord[]): string {
  for (let attempt = 0; attempt < 100; attempt += 1) {
    const code = String(1000 + Math.floor(Math.random() * 9000));
    if (!accounts.some((account) => account.senderCode === code)) return code;
  }

  throw new Error('No se pudo asignar un código de usuario. Inténtalo nuevamente.');
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${Math.random()
    .toString(36)
    .slice(2, 8)
    .toUpperCase()}`;
}
