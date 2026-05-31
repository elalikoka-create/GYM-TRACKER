import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  ActivityIndicator, Dimensions,
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import api from '../api/axios';
import useAuthStore from '../store/authStore';
import StatCard from '../components/StatCard';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

const screenWidth = Dimensions.get('window').width;

const weeklyActivityData = [
  { name: 'Lun', minutes: 45, kcal: 380 },
  { name: 'Mar', minutes: 60, kcal: 510 },
  { name: 'Mer', minutes: 0, kcal: 0 },
  { name: 'Jeu', minutes: 75, kcal: 640 },
  { name: 'Ven', minutes: 50, kcal: 420 },
  { name: 'Sam', minutes: 90, kcal: 780 },
  { name: 'Dim', minutes: 30, kcal: 250 },
];

export default function DashboardScreen() {
  const { user, setUser } = useAuthStore();
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [meRes, memRes] = await Promise.all([
          api.get('/me'),
          api.get('/membership/status'),
        ]);
        setUser(meRes.data);
        setMembership(memRes.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const activeWorkoutsCount = weeklyActivityData.filter((d) => d.minutes > 0).length;
  const totalMinutes = weeklyActivityData.reduce((acc, d) => acc + d.minutes, 0);

  const chartData = {
    labels: weeklyActivityData.map((d) => d.name),
    datasets: [{ data: weeklyActivityData.map((d) => d.kcal), strokeWidth: 2.5 }],
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Welcome Header */}
      <View style={styles.welcomeCard}>
        <View>
          <Text style={styles.welcomeSubtitle}>DASHBOARD</Text>
          <Text style={styles.welcomeTitle}>Bonjour, {user?.name} 👋</Text>
        </View>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0).toUpperCase()}
            </Text>
          </View>
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statsRow}>
          <View style={styles.statHalf}>
            <StatCard
              icon="🔥"
              label="Calories"
              value="1,850 kcal"
              description="sur 2,400"
              progress={77}
              color={COLORS.orange500}
            />
          </View>
          <View style={styles.statHalf}>
            <StatCard
              icon="🥩"
              label="Protéines"
              value="120g"
              description="sur 165g"
              progress={72}
              color={COLORS.primary}
            />
          </View>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statHalf}>
            <StatCard
              icon="⚡"
              label="Entraînements"
              value={`${activeWorkoutsCount} / 7`}
              description="cette semaine"
              progress={Math.round((activeWorkoutsCount / 7) * 100)}
              color={COLORS.yellow500}
            />
          </View>
          <View style={styles.statHalf}>
            <StatCard
              icon="⚖️"
              label="Poids Actuel"
              value="75.2 kg"
              description="-1.8 kg ce mois"
              progress={90}
              color={COLORS.indigo500}
            />
          </View>
        </View>
      </View>

      {/* Weekly Chart */}
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <View>
            <Text style={styles.chartLabel}>ACTIVITÉ PHYSIQUE</Text>
            <Text style={styles.chartTitle}>Performances Hebdomadaires</Text>
          </View>
          <View style={styles.chartRight}>
            <Text style={styles.chartValue}>+{totalMinutes} mins</Text>
            <Text style={styles.chartDesc}>Total d'entraînement</Text>
          </View>
        </View>
        <LineChart
          data={chartData}
          width={screenWidth - 72}
          height={200}
          chartConfig={{
            backgroundColor: COLORS.white,
            backgroundGradientFrom: COLORS.white,
            backgroundGradientTo: COLORS.white,
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(16, 185, 129, ${opacity})`,
            labelColor: () => COLORS.slate400,
            style: { borderRadius: 16 },
            propsForDots: {
              r: '4',
              strokeWidth: '2',
              stroke: COLORS.primary,
            },
            propsForBackgroundLines: {
              stroke: COLORS.slate100,
              strokeDasharray: '3,3',
            },
          }}
          bezier
          style={styles.chart}
          withInnerLines={true}
          withOuterLines={false}
        />
      </View>

      {/* Membership Card */}
      <View style={styles.membershipCard}>
        <View style={styles.membershipGlow} />
        <View style={styles.membershipContent}>
          <View style={styles.membershipHeader}>
            <View>
              <Text style={styles.membershipLabel}>CARTE D'ADHÉSION</Text>
              <Text style={styles.membershipName}>{user?.name}</Text>
              <Text style={styles.membershipSince}>
                Membre depuis {new Date(user?.created_at).getFullYear()}
              </Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                membership?.has_membership ? styles.statusActive : styles.statusExpired,
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: membership?.has_membership ? '#34d399' : '#f87171' },
                ]}
              />
              <Text
                style={[
                  styles.statusText,
                  { color: membership?.has_membership ? '#34d399' : '#f87171' },
                ]}
              >
                {membership?.has_membership ? 'Actif' : 'Expiré'}
              </Text>
            </View>
          </View>

          {membership?.has_membership && (
            <View style={styles.membershipProgress}>
              <View style={styles.membershipProgressLabels}>
                <Text style={styles.membershipProgressText}>
                  {membership.days_left} jours restants
                </Text>
                <Text style={styles.membershipProgressText}>sur 29 jours</Text>
              </View>
              <View style={styles.membershipBar}>
                <View
                  style={[
                    styles.membershipBarFill,
                    { width: `${((29 - membership.days_left) / 29) * 100}%` },
                  ]}
                />
              </View>
            </View>
          )}

          <View style={styles.membershipDates}>
            <View>
              <Text style={styles.membershipDateLabel}>DATE DE DÉBUT</Text>
              <Text style={styles.membershipDateValue}>
                {membership?.start_date?.slice(0, 10) || '—'}
              </Text>
            </View>
            <View>
              <Text style={styles.membershipDateLabel}>DATE DE FIN</Text>
              <Text style={styles.membershipDateValue}>
                {membership?.end_date?.slice(0, 10) || '—'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Expiration Alert */}
      {membership?.days_left <= 5 && membership?.has_membership && (
        <View style={styles.alertCard}>
          <Text style={styles.alertIcon}>⚠️</Text>
          <View style={styles.alertContent}>
            <Text style={styles.alertTitle}>Abonnement expire bientôt!</Text>
            <Text style={styles.alertText}>
              Il vous reste {membership.days_left} jours. Contactez l'administration pour procéder au renouvellement.
            </Text>
          </View>
        </View>
      )}

      {/* Daily Goals */}
      <View style={styles.goalsCard}>
        <Text style={styles.goalsTitle}>Objectif Journalier</Text>
        {[
          { name: 'Lipides', value: '45g / 65g', pct: 69, color: COLORS.amber400 },
          { name: 'Glucides', value: '180g / 280g', pct: 64, color: COLORS.blue400 },
          { name: 'Fibres', value: '25g / 35g', pct: 71, color: COLORS.purple400 },
        ].map((item) => (
          <View key={item.name} style={styles.goalItem}>
            <View style={styles.goalHeader}>
              <Text style={styles.goalName}>{item.name}</Text>
              <Text style={styles.goalValue}>{item.value}</Text>
            </View>
            <View style={styles.goalBarBg}>
              <View
                style={[styles.goalBarFill, { width: `${item.pct}%`, backgroundColor: item.color }]}
              />
            </View>
          </View>
        ))}
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.slate50,
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.slate50,
  },
  welcomeCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.slate100,
    paddingHorizontal: 20,
    paddingVertical: 14,
    marginTop: 8,
    ...SHADOWS.sm,
  },
  welcomeSubtitle: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
    color: COLORS.slate400,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.slate900,
    letterSpacing: -0.5,
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 38,
    height: 38,
    backgroundColor: COLORS.emerald100,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: COLORS.emerald700,
    fontWeight: '900',
    fontSize: 14,
  },
  statsGrid: {
    marginTop: 16,
    gap: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statHalf: {
    flex: 1,
  },
  chartCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xxl,
    padding: 20,
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.slate100,
    ...SHADOWS.sm,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  chartLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.slate400,
    letterSpacing: 1.5,
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.slate900,
    letterSpacing: -0.3,
  },
  chartRight: {
    alignItems: 'flex-end',
  },
  chartValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  chartDesc: {
    fontSize: 10,
    color: COLORS.slate400,
  },
  chart: {
    borderRadius: 16,
    marginLeft: -16,
  },
  membershipCard: {
    backgroundColor: COLORS.slate900,
    borderRadius: RADIUS.xxl,
    marginTop: 16,
    overflow: 'hidden',
    ...SHADOWS.lg,
  },
  membershipGlow: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
  },
  membershipContent: {
    padding: 20,
  },
  membershipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  membershipLabel: {
    fontSize: 8,
    fontWeight: '800',
    color: COLORS.slate400,
    letterSpacing: 2,
  },
  membershipName: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.white,
    marginTop: 2,
  },
  membershipSince: {
    fontSize: 10,
    color: COLORS.slate400,
    marginTop: 2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusActive: {
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.3)',
  },
  statusExpired: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  membershipProgress: {
    marginTop: 20,
  },
  membershipProgressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  membershipProgressText: {
    fontSize: 11,
    fontWeight: '500',
    color: COLORS.slate400,
  },
  membershipBar: {
    height: 6,
    backgroundColor: COLORS.slate800,
    borderRadius: 999,
    overflow: 'hidden',
  },
  membershipBarFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 999,
  },
  membershipDates: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate800,
  },
  membershipDateLabel: {
    fontSize: 8,
    fontWeight: '800',
    color: COLORS.slate400,
    letterSpacing: 1.5,
  },
  membershipDateValue: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.slate200,
    marginTop: 2,
  },
  alertCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: COLORS.amber50,
    borderWidth: 1,
    borderColor: '#fde68a',
    borderRadius: RADIUS.xl,
    padding: 16,
    marginTop: 16,
  },
  alertIcon: {
    fontSize: 24,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#92400e',
  },
  alertText: {
    fontSize: 11,
    color: '#a16207',
    marginTop: 4,
    lineHeight: 16,
  },
  goalsCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xxl,
    padding: 20,
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.slate100,
    ...SHADOWS.sm,
  },
  goalsTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.slate900,
    marginBottom: 16,
  },
  goalItem: {
    marginBottom: 12,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  goalName: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.slate500,
  },
  goalValue: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.slate800,
  },
  goalBarBg: {
    height: 5,
    backgroundColor: COLORS.slate50,
    borderRadius: 999,
    overflow: 'hidden',
  },
  goalBarFill: {
    height: '100%',
    borderRadius: 999,
  },
});
