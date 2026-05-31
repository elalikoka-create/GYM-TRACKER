import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ActivityIndicator, ScrollView,
} from 'react-native';
import Toast from 'react-native-toast-message';
import useAuthStore from '../store/authStore';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);

  async function handleSubmit() {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      Toast.show({ type: 'error', text1: 'Veuillez entrer un email et un mot de passe valides.' });
      return;
    }

    setLoading(true);
    try {
      const user = await login(trimmedEmail, password);
      Toast.show({ type: 'success', text1: `Welcome back, ${user.name}!` });
    } catch (error) {
      const serverMessage = error?.response?.data?.error;
      const message = serverMessage || 'Email ou mot de passe incorrect';
      Toast.show({ type: 'error', text1: message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <View style={styles.logoSection}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoEmoji}>🏋️</Text>
          </View>
          <Text style={styles.logoTitle}>IronHub</Text>
          <Text style={styles.logoSubtitle}>GYM MANAGEMENT PLATFORM</Text>
        </View>

        {/* Form Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Connexion</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>
            <TextInput
              style={styles.input}
              placeholder="admin@ironhub.ma"
              placeholderTextColor={COLORS.slate400}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>PASSWORD</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={COLORS.slate400}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.buttonText}>Se connecter</Text>
            )}
          </TouchableOpacity>

          {/* Test accounts */}
          <View style={styles.testBox}>
            <Text style={styles.testTitle}>COMPTES DE TEST</Text>
            <View style={styles.testRow}>
              <Text style={styles.testLabel}>Admin:</Text>
              <Text style={styles.testValue}>admin@ironhub.ma</Text>
            </View>
            <View style={styles.testRow}>
              <Text style={styles.testLabel}>Membre:</Text>
              <Text style={styles.testValue}>yassine@test.ma</Text>
            </View>
            <View style={[styles.testRow, styles.testBorder]}>
              <Text style={styles.testLabel}>Mot de passe:</Text>
              <Text style={[styles.testValue, { color: COLORS.primary }]}>password123</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.slate50,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoIcon: {
    width: 56,
    height: 56,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    ...SHADOWS.emerald,
  },
  logoEmoji: {
    fontSize: 24,
  },
  logoTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.slate900,
    letterSpacing: -0.5,
  },
  logoSubtitle: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.slate400,
    letterSpacing: 2,
    marginTop: 4,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xxl,
    padding: 28,
    borderWidth: 1,
    borderColor: COLORS.slate100,
    ...SHADOWS.lg,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.slate900,
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.slate500,
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  input: {
    backgroundColor: COLORS.slate50,
    borderWidth: 1,
    borderColor: COLORS.slate200,
    borderRadius: RADIUS.xl,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: COLORS.slate900,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xl,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
    ...SHADOWS.emerald,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
  },
  testBox: {
    marginTop: 28,
    padding: 16,
    backgroundColor: COLORS.slate50,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.slate100,
  },
  testTitle: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.slate400,
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  testRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  testBorder: {
    borderTopWidth: 1,
    borderTopColor: COLORS.slate100,
    paddingTop: 8,
    marginTop: 4,
  },
  testLabel: {
    fontSize: 12,
    color: COLORS.slate500,
  },
  testValue: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.slate800,
  },
});
