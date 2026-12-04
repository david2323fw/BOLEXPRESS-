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

import { showAlert } from '@/utils/show-alert';

import { BoxLogo } from './components/box-logo';
import { styles } from './home-screen.styles';

type AuthMode = 'login' | 'register';

export default function HomeScreen() {
  const [mode, setMode] = useState<AuthMode>('login');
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

    if (mode === 'register' && password !== confirmPassword) {
      showAlert('Atención', 'Las contraseñas no coinciden.');
      return false;
    }

    return true;
  };

  const submit = () => {
    if (!validate()) return;

    if (mode === 'register') {
      showAlert('Cuenta creada', 'Tu cuenta fue registrada correctamente.');
      changeMode('login');
      setPassword('');
      setConfirmPassword('');
      return;
    }

    showAlert('Bienvenido', 'Inicio de sesión realizado correctamente.');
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
              placeholder="Mínimo 6 caracteres"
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
