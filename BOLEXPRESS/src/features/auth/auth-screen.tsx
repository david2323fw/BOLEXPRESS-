import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppData } from '@/features/app-data/app-data-provider';
import { showToast } from '@/components/feedback';

import { AppIcon } from '@/components/ui/app-icon';
import { Palette } from '@/constants/theme';
import { BoxLogo } from '@/features/home/components/box-logo';

import { styles } from './auth-screen.styles';

type AuthMode = 'login' | 'register';

/** Inicio de sesión o registro. `/acceso?modo=registro` abre directamente el registro. */
export default function AuthScreen() {
  const appData = useAppData();
  const params = useLocalSearchParams<{ modo?: string }>();
  const [mode, setMode] = useState<AuthMode>(params.modo === 'registro' ? 'register' : 'login');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const changeMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setPassword('');
    setConfirmPassword('');
  };

  const validate = () => {
    const normalizedEmail = email.trim();

    if (mode === 'register' && fullName.trim().length < 2) {
      showToast('Ingresa tu nombre completo.', { type: 'error' });
      return false;
    }

    if (mode === 'register' && !phone.trim()) {
      showToast('Completa el número de celular.', { type: 'error' });
      return false;
    }

    if (!normalizedEmail || !password) {
      showToast('Completa el correo y la contraseña.', { type: 'error' });
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      showToast('Ingresa un correo electrónico válido.', { type: 'error' });
      return false;
    }

    if (password.length < 6) {
      showToast('La contraseña debe tener al menos 6 caracteres.', { type: 'error' });
      return false;
    }

    if (mode === 'register' && password.length < 8) {
      showToast('Para crear la cuenta, usa una contraseña de al menos 8 caracteres.', { type: 'error' });
      return false;
    }

    if (mode === 'register' && password !== confirmPassword) {
      showToast('Las contraseñas no coinciden.', { type: 'error' });
      return false;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (
      mode === 'register' &&
      (!/^[+\d\s()-]{7,20}$/.test(phone.trim()) ||
        phoneDigits.length < 7 ||
        phoneDigits.length > 15)
    ) {
      showToast('Ingresa un número de celular válido.', { type: 'error' });
      return false;
    }

    return true;
  };

  const submit = () => {
    if (!validate()) return;

    try {
      if (mode === 'register') {
        // Al registrarse la sesión queda iniciada y la navegación lleva a la app.
        appData.registerAccount({ fullName, phone, email, password });
        showToast('Tu código de usuario está en tu perfil.', { type: 'success', title: '¡Cuenta creada!' });
      } else {
        appData.signIn(email, password);
        showToast('Sesión iniciada correctamente.', { type: 'success', title: '¡Bienvenido!' });
      }
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Inténtalo nuevamente.', {
        type: 'error',
        title: 'No se pudo completar',
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            style={styles.backButton}
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/bienvenida'))}
            accessibilityRole="button"
            accessibilityLabel="Volver"
          >
            <AppIcon name="arrowLeft" size={18} color={Palette.white} />
            <Text style={styles.backText}>Volver</Text>
          </Pressable>

          <View style={styles.logoSection}>
            <BoxLogo />
            <Text style={styles.brand}>BOLEXPRESS</Text>
            <Text style={styles.slogan}>Tus encomiendas seguras</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.modeTabs}>
              <Pressable
                style={[styles.modeTab, mode === 'login' && styles.modeTabActive]}
                onPress={() => changeMode('login')}
              >
                <Text style={[styles.modeText, mode === 'login' && styles.modeTextActive]}>
                  Iniciar sesión
                </Text>
              </Pressable>
              <Pressable
                style={[styles.modeTab, mode === 'register' && styles.modeTabActive]}
                onPress={() => changeMode('register')}
              >
                <Text style={[styles.modeText, mode === 'register' && styles.modeTextActive]}>
                  Crear cuenta
                </Text>
              </Pressable>
            </View>

            <Text style={styles.title}>
              {mode === 'login' ? 'Bienvenido de nuevo' : 'Registra tu cuenta'}
            </Text>
            <Text style={styles.subtitle}>
              {mode === 'login'
                ? 'Ingresa tus datos para continuar'
                : 'Completa los datos para usar BOLEXPRESS'}
            </Text>
            <Text style={styles.demoNotice}>
              Demo temporal: las cuentas y envíos se borran al cerrar la app. No uses una contraseña
              real.
            </Text>

            {mode === 'register' && (
              <>
                <Text style={styles.label}>Nombre completo</Text>
                <TextInput
                  style={styles.input}
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Tu nombre y apellido"
                  placeholderTextColor="#A0A0A0"
                  autoCapitalize="words"
                  textContentType="name"
                />
                <Text style={styles.label}>Número de celular</Text>
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Ej. 70000000"
                  placeholderTextColor="#A0A0A0"
                  keyboardType="phone-pad"
                  textContentType="telephoneNumber"
                />
              </>
            )}

            <Text style={styles.label}>Correo electrónico</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="correo@ejemplo.com"
              placeholderTextColor="#A0A0A0"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="emailAddress"
            />

            <Text style={styles.label}>Contraseña</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder={mode === 'register' ? 'Mínimo 8 caracteres' : 'Tu contraseña'}
              placeholderTextColor="#A0A0A0"
              secureTextEntry
              textContentType={mode === 'login' ? 'password' : 'newPassword'}
            />

            {mode === 'register' && (
              <>
                <Text style={styles.label}>Confirmar contraseña</Text>
                <TextInput
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Repite tu contraseña"
                  placeholderTextColor="#A0A0A0"
                  secureTextEntry
                  textContentType="newPassword"
                />
              </>
            )}

            <Pressable
              style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
              onPress={submit}
            >
              <Text style={styles.primaryButtonText}>
                {mode === 'login' ? 'INICIAR SESIÓN' : 'CREAR CUENTA'}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
