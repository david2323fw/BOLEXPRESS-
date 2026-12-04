import { router } from 'expo-router';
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
import { showAlert } from '@/utils/show-alert';

import { BoxLogo } from './components/box-logo';
import { styles } from './home-screen.styles';

type AuthMode = 'login' | 'register';

export default function HomeScreen() {
  const appData = useAppData();
  const { user } = appData;
  const [mode, setMode] = useState<AuthMode>('login');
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
      showAlert('Atención', 'Ingresa tu nombre completo.');
      return false;
    }

    if (mode === 'register' && !phone.trim()) {
      showAlert('Atención', 'Completa el número de celular.');
      return false;
    }

    if (!normalizedEmail || !password) {
      showAlert('Atención', 'Completa el correo y la contraseña.');
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      showAlert('Atención', 'Ingresa un correo electrónico válido.');
      return false;
    }

    if (password.length < 6) {
      showAlert('Atención', 'La contraseña debe tener al menos 6 caracteres.');
      return false;
    }

    if (mode === 'register' && password.length < 8) {
      showAlert('Atención', 'Para crear la cuenta, usa una contraseña de al menos 8 caracteres.');
      return false;
    }

    if (mode === 'register' && password !== confirmPassword) {
      showAlert('Atención', 'Las contraseñas no coinciden.');
      return false;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (
      mode === 'register' &&
      (!/^[+\d\s()-]{7,20}$/.test(phone.trim()) ||
        phoneDigits.length < 7 ||
        phoneDigits.length > 15)
    ) {
      showAlert('Atención', 'Ingresa un número de celular válido.');
      return false;
    }

    return true;
  };

  const submit = () => {
    if (!validate()) return;

    try {
      if (mode === 'register') {
        appData.registerAccount({ fullName, phone, email, password });
        setMode('login');
        setPassword('');
        setConfirmPassword('');
        showAlert('Cuenta creada', 'Tu cuenta está lista. Tu código de usuario aparece en seguimiento.');
      } else {
        appData.signIn(email, password);
        setPassword('');
        showAlert('Bienvenido', 'Inicio de sesión realizado correctamente.');
      }
    } catch (error) {
      showAlert(
        'No se pudo completar',
        error instanceof Error ? error.message : 'Inténtalo nuevamente.',
      );
    }
  };

  if (user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.signedInContent}>
          <View style={styles.logoSection}>
            <BoxLogo />
            <Text style={styles.brand}>BOLEXPRESS</Text>
            <Text style={styles.slogan}>Tus encomiendas seguras</Text>
          </View>
          <View style={styles.signedInCard}>
            <Text style={styles.title}>¡Hola, {user.fullName}!</Text>
            <Text style={styles.subtitle}>Tu cuenta ya está lista para usar.</Text>
            <Pressable
              style={styles.primaryButton}
              onPress={() => router.navigate('/explore')}
            >
              <Text style={styles.primaryButtonText}>VER SEGUIMIENTO</Text>
            </Pressable>
            <Pressable
              style={styles.secondaryButton}
              onPress={() => router.navigate('/formulario')}
            >
              <Text style={styles.secondaryButtonText}>SOLICITAR ENVÍO</Text>
            </Pressable>
            <Pressable
              style={styles.logoutButton}
              onPress={() => {
                appData.signOut();
                setMode('login');
              }}
            >
              <Text style={styles.logoutText}>CERRAR SESIÓN</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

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
