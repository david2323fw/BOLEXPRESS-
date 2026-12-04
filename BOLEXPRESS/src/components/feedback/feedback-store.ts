import type { AppIconName } from '@/components/ui/app-icon';

/**
 * Avisos propios de la app (toasts y modales). Reemplazan a window.alert y
 * Alert.alert para que se vean igual en web, iOS y Android.
 * Se pueden llamar desde cualquier parte; <FeedbackHost /> los dibuja.
 */

export type ToastType = 'success' | 'error' | 'info';

export type Toast = {
  id: number;
  type: ToastType;
  title?: string;
  message: string;
};

export type DialogTone = 'primary' | 'danger' | 'success';

export type DialogAction = {
  label: string;
  /** `primary`: botón lleno. `cancel`: botón de texto. `destructive`: rojo. */
  style?: 'primary' | 'cancel' | 'destructive';
  onPress?: () => void;
};

export type Dialog = {
  id: number;
  title: string;
  message?: string;
  tone: DialogTone;
  icon: AppIconName;
  actions: DialogAction[];
};

type FeedbackState = {
  toasts: Toast[];
  dialog: Dialog | null;
};

const TOAST_DURATION_MS = 3200;
const MAX_TOASTS = 3;

let state: FeedbackState = { toasts: [], dialog: null };
let pendingDialogs: Dialog[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function setState(next: FeedbackState) {
  state = next;
  listeners.forEach((listener) => listener());
}

export function subscribeFeedback(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getFeedbackState(): FeedbackState {
  return state;
}

export function showToast(
  message: string,
  options: { type?: ToastType; title?: string } = {},
): void {
  const toast: Toast = { id: nextId++, type: options.type ?? 'info', title: options.title, message };
  setState({ ...state, toasts: [...state.toasts, toast].slice(-MAX_TOASTS) });
  setTimeout(() => dismissToast(toast.id), TOAST_DURATION_MS);
}

export function dismissToast(id: number): void {
  if (!state.toasts.some((toast) => toast.id === id)) return;
  setState({ ...state, toasts: state.toasts.filter((toast) => toast.id !== id) });
}

const DEFAULT_ICONS: Record<DialogTone, AppIconName> = {
  primary: 'info',
  danger: 'info',
  success: 'check',
};

export function showDialog(input: {
  title: string;
  message?: string;
  tone?: DialogTone;
  icon?: AppIconName;
  actions?: DialogAction[];
}): void {
  const tone = input.tone ?? 'primary';
  const dialog: Dialog = {
    id: nextId++,
    title: input.title,
    message: input.message,
    tone,
    icon: input.icon ?? DEFAULT_ICONS[tone],
    actions: input.actions?.length ? input.actions : [{ label: 'ENTENDIDO', style: 'primary' }],
  };

  if (state.dialog) {
    pendingDialogs = [...pendingDialogs, dialog];
    return;
  }
  setState({ ...state, dialog });
}

/** Cierra el modal actual y, si hay otro en espera, lo muestra. */
export function closeDialog(): void {
  const [next = null, ...rest] = pendingDialogs;
  pendingDialogs = rest;
  setState({ ...state, dialog: next });
}

/** Modal simple con un botón "Entendido" (sustituye a window.alert). */
export function showAlert(title: string, message?: string, tone: DialogTone = 'primary'): void {
  showDialog({ title, message, tone });
}
