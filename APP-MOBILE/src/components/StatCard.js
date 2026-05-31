import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

export default function StatCard({ icon, label, value, description, progress, color }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={[styles.label, color ? { color } : null]}>{label}</Text>
      </View>
      <Text style={styles.value}>{value}</Text>
      {description && <Text style={styles.desc}>{description}</Text>}
      {progress !== undefined && (
        <View style={styles.progressBg}>
          <View style={[styles.progressFill, { width: `${Math.min(progress, 100)}%` }]} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.slate100,
    padding: 16,
    ...SHADOWS.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 18,
  },
  label: {
    fontSize: 9,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: COLORS.primary,
  },
  value: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.slate950,
  },
  desc: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.slate400,
    marginTop: 2,
  },
  progressBg: {
    height: 4,
    backgroundColor: COLORS.slate100,
    borderRadius: 999,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 999,
  },
});
