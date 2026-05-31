import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  TextInput, FlatList, Dimensions, Alert,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import Header from '../components/Header';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

const screenWidth = Dimensions.get('window').width;

const DEFAULT_WORKOUTS = [
  { id: 1, date: '2026-05-20', name: 'Pecs & Triceps Force', duration: 60, kcal: 520, intensity: 'high' },
  { id: 2, date: '2026-05-21', name: 'Lendemain Leg Day', duration: 75, kcal: 640, intensity: 'high' },
  { id: 3, date: '2026-05-23', name: 'Course Extérieure Cardio', duration: 45, kcal: 380, intensity: 'moderate' },
  { id: 4, date: '2026-05-24', name: 'Abdos & Core Yoga', duration: 30, kcal: 180, intensity: 'low' },
];

export default function WorkoutsScreen() {
  const [workouts, setWorkouts] = useState(DEFAULT_WORKOUTS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', duration: '', kcal: '', intensity: 'moderate' });

  useEffect(() => {
    AsyncStorage.getItem('ironhub_workouts_mobile').then((saved) => {
      if (saved) setWorkouts(JSON.parse(saved));
    });
  }, []);

  useEffect(() => {
    AsyncStorage.setItem('ironhub_workouts_mobile', JSON.stringify(workouts));
  }, [workouts]);

  function handleAdd() {
    if (!form.name || !form.duration || !form.kcal) {
      return Toast.show({ type: 'error', text1: 'Veuillez remplir tous les champs' });
    }
    const session = {
      id: Date.now(),
      date: new Date().toISOString().slice(0, 10),
      name: form.name,
      duration: Number(form.duration),
      kcal: Number(form.kcal),
      intensity: form.intensity,
    };
    setWorkouts((p) => [session, ...p]);
    Toast.show({ type: 'success', text1: "Séance d'entraînement enregistrée!" });
    setForm({ name: '', duration: '', kcal: '', intensity: 'moderate' });
    setShowForm(false);
  }

  function handleDelete(id) {
    Alert.alert('Supprimer', 'Supprimer cette séance ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          setWorkouts((p) => p.filter((w) => w.id !== id));
          Toast.show({ type: 'success', text1: 'Séance supprimée!' });
        },
      },
    ]);
  }

  const totalSessions = workouts.length;
  const totalMinutes = workouts.reduce((acc, w) => acc + w.duration, 0);
  const totalCalories = workouts.reduce((acc, w) => acc + w.kcal, 0);
  const thisWeek = workouts.filter(
    (w) => new Date(w.date) > new Date(Date.now() - 7 * 24 * 3600 * 1000)
  ).length;

  const chartData = {
    labels: [...workouts].reverse().slice(-7).map((w) => w.date.slice(5)),
    datasets: [{ data: [...workouts].reverse().slice(-7).map((w) => w.kcal), strokeWidth: 3 }],
  };

  const intensityStyle = (i) => {
    if (i === 'high') return { bg: COLORS.rose50, text: COLORS.rose700, label: 'Intense' };
    if (i === 'moderate') return { bg: COLORS.amber50, text: COLORS.amber700, label: 'Moyen' };
    return { bg: COLORS.emerald50, text: COLORS.emerald700, label: 'Léger' };
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Header
        title="Mes Entraînements"
        subtitle="Entraînements"
        rightValue={String(totalSessions)}
        rightLabel="Séances complétées"
      />

      {/* Stats */}
      <View style={styles.statsRow}>
        {[
          { icon: '⏱️', label: 'Durée totale', value: `${totalMinutes} mins`, desc: 'Temps passé sous tension' },
          { icon: '🔥', label: 'Calories brûlées', value: `${totalCalories} kcal`, desc: 'Estimation énergétique' },
          { icon: '📅', label: 'Fréquence', value: `${thisWeek} / sem`, desc: 'Séances cette semaine' },
        ].map((s, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={styles.statIcon}>{s.icon}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statDesc}>{s.desc}</Text>
          </View>
        ))}
      </View>

      {/* Chart */}
      {workouts.length > 0 && (
        <View style={styles.chartCard}>
          <Text style={styles.sectionTitle}>Évolution Calories Brûlées</Text>
          <LineChart
            data={chartData}
            width={screenWidth - 72}
            height={180}
            chartConfig={{
              backgroundColor: COLORS.white,
              backgroundGradientFrom: COLORS.white,
              backgroundGradientTo: COLORS.white,
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
              labelColor: () => COLORS.slate400,
              propsForDots: { r: '4', strokeWidth: '2', stroke: COLORS.primary },
              propsForBackgroundLines: { stroke: COLORS.slate100, strokeDasharray: '3,3' },
            }}
            bezier
            style={{ borderRadius: 16, marginLeft: -16 }}
            withInnerLines={true}
            withOuterLines={false}
          />
        </View>
      )}

      {/* Add Button */}
      <TouchableOpacity style={styles.addButton} onPress={() => setShowForm(!showForm)} activeOpacity={0.8}>
        <Text style={styles.addButtonText}>
          {showForm ? '✕ Fermer' : '➕ Enregistrer une séance'}
        </Text>
      </TouchableOpacity>

      {/* Form */}
      {showForm && (
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Enregistrer une séance</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>NOM DE LA SÉANCE</Text>
            <TextInput
              style={styles.input}
              placeholder="ex: Push Day / Course tapis"
              placeholderTextColor={COLORS.slate400}
              value={form.name}
              onChangeText={(t) => setForm((p) => ({ ...p, name: t }))}
            />
          </View>
          <View style={styles.formRow}>
            <View style={styles.formHalf}>
              <Text style={styles.inputLabel}>DURÉE (MINS)</Text>
              <TextInput
                style={styles.input}
                placeholder="60"
                placeholderTextColor={COLORS.slate400}
                keyboardType="numeric"
                value={form.duration}
                onChangeText={(t) => setForm((p) => ({ ...p, duration: t }))}
              />
            </View>
            <View style={styles.formHalf}>
              <Text style={styles.inputLabel}>CALORIES (KCAL)</Text>
              <TextInput
                style={styles.input}
                placeholder="450"
                placeholderTextColor={COLORS.slate400}
                keyboardType="numeric"
                value={form.kcal}
                onChangeText={(t) => setForm((p) => ({ ...p, kcal: t }))}
              />
            </View>
          </View>
          <Text style={styles.inputLabel}>INTENSITÉ</Text>
          <View style={styles.intensityRow}>
            {[
              { value: 'low', label: '🟢 Léger' },
              { value: 'moderate', label: '🟡 Moyen' },
              { value: 'high', label: '🔴 Intense' },
            ].map((item) => (
              <TouchableOpacity
                key={item.value}
                style={[
                  styles.intensityBtn,
                  form.intensity === item.value && styles.intensityBtnActive,
                ]}
                onPress={() => setForm((p) => ({ ...p, intensity: item.value }))}
              >
                <Text
                  style={[
                    styles.intensityBtnText,
                    form.intensity === item.value && styles.intensityBtnTextActive,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.submitButton} onPress={handleAdd} activeOpacity={0.8}>
            <Text style={styles.submitButtonText}>Enregistrer l'entraînement</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* History */}
      <View style={styles.historyCard}>
        <Text style={styles.sectionTitle}>Historique des séances</Text>
        {workouts.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🏋️</Text>
            <Text style={styles.emptyText}>Aucun entraînement enregistré.</Text>
          </View>
        ) : (
          workouts.map((w) => {
            const is = intensityStyle(w.intensity);
            return (
              <TouchableOpacity key={w.id} style={styles.workoutItem} onLongPress={() => handleDelete(w.id)}>
                <View style={styles.workoutLeft}>
                  <View style={styles.workoutIcon}>
                    <Text style={{ fontSize: 18 }}>🏋️</Text>
                  </View>
                  <View>
                    <Text style={styles.workoutName}>{w.name}</Text>
                    <Text style={styles.workoutMeta}>{w.date} · {w.duration} mins</Text>
                  </View>
                </View>
                <View style={styles.workoutRight}>
                  <Text style={styles.workoutKcal}>🔥 {w.kcal} kcal</Text>
                  <View style={[styles.intensityBadge, { backgroundColor: is.bg }]}>
                    <Text style={[styles.intensityText, { color: is.text }]}>{is.label}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })
        )}
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.slate50, paddingHorizontal: 16 },
  statsRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  statCard: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.xl,
    borderWidth: 1, borderColor: COLORS.slate100, padding: 12, ...SHADOWS.sm,
  },
  statIcon: { fontSize: 20, marginBottom: 4 },
  statLabel: { fontSize: 8, fontWeight: '900', color: COLORS.slate400, letterSpacing: 1, textTransform: 'uppercase' },
  statValue: { fontSize: 16, fontWeight: '900', color: COLORS.slate950, marginTop: 2 },
  statDesc: { fontSize: 9, fontWeight: '500', color: COLORS.slate400, marginTop: 2 },
  chartCard: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.xxl, padding: 20,
    marginTop: 12, borderWidth: 1, borderColor: COLORS.slate100, ...SHADOWS.sm,
  },
  sectionTitle: { fontSize: 14, fontWeight: '900', color: COLORS.slate900, marginBottom: 12, letterSpacing: -0.3 },
  addButton: {
    backgroundColor: COLORS.primary, borderRadius: RADIUS.lg, paddingVertical: 14,
    alignItems: 'center', marginTop: 12, ...SHADOWS.emerald,
  },
  addButtonText: { color: COLORS.white, fontWeight: '700', fontSize: 13 },
  formCard: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.xxl, padding: 20,
    marginTop: 12, borderWidth: 1, borderColor: COLORS.slate100, ...SHADOWS.sm,
  },
  inputGroup: { marginBottom: 12 },
  inputLabel: { fontSize: 9, fontWeight: '800', color: COLORS.slate400, letterSpacing: 1, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.slate50, borderWidth: 1, borderColor: COLORS.slate200,
    borderRadius: RADIUS.lg, paddingHorizontal: 12, paddingVertical: 10,
    fontSize: 13, fontWeight: '600', color: COLORS.slate900,
  },
  formRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  formHalf: { flex: 1 },
  intensityRow: { flexDirection: 'row', gap: 8, marginBottom: 12, marginTop: 4 },
  intensityBtn: {
    flex: 1, paddingVertical: 10, borderRadius: RADIUS.lg, borderWidth: 1,
    borderColor: COLORS.slate200, backgroundColor: COLORS.white, alignItems: 'center',
  },
  intensityBtnActive: { backgroundColor: COLORS.emerald50, borderColor: COLORS.emerald200 },
  intensityBtnText: { fontSize: 10, fontWeight: '700', color: COLORS.slate500 },
  intensityBtnTextActive: { color: COLORS.emerald700 },
  submitButton: {
    backgroundColor: COLORS.primary, borderRadius: RADIUS.lg, paddingVertical: 14,
    alignItems: 'center', ...SHADOWS.emerald,
  },
  submitButtonText: { color: COLORS.white, fontWeight: '700', fontSize: 12 },
  historyCard: {
    backgroundColor: COLORS.white, borderRadius: RADIUS.xxl, padding: 20,
    marginTop: 12, borderWidth: 1, borderColor: COLORS.slate100, ...SHADOWS.sm,
  },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  emptyIcon: { fontSize: 32 },
  emptyText: { fontSize: 12, fontWeight: '700', color: COLORS.slate400, marginTop: 8 },
  workoutItem: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: COLORS.slate50, borderRadius: RADIUS.xl, padding: 14,
    borderWidth: 1, borderColor: COLORS.slate100, marginBottom: 8,
  },
  workoutLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  workoutIcon: {
    width: 40, height: 40, backgroundColor: COLORS.emerald50,
    borderRadius: RADIUS.lg, alignItems: 'center', justifyContent: 'center',
  },
  workoutName: { fontSize: 12, fontWeight: '700', color: COLORS.slate900 },
  workoutMeta: { fontSize: 10, fontWeight: '600', color: COLORS.slate400, marginTop: 2 },
  workoutRight: { alignItems: 'flex-end', gap: 4 },
  workoutKcal: { fontSize: 11, fontWeight: '700', color: COLORS.slate800, backgroundColor: COLORS.slate100, paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADIUS.sm },
  intensityBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  intensityText: { fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.5 },
});
