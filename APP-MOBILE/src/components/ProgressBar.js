import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../theme/colors';

export default function ProgressBar({ label, current, target, unit, color, percentage }) {
  const pct = percentage ?? Math.round((current / target) * 100);
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.values}>
          {current}{unit} / {target}{unit}{' '}
          <Text style={styles.pct}>({pct}%)</Text>
        </Text>
      </View>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${Math.min(pct, 100)}%`, backgroundColor: color || COLORS.primary }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.slate500,
  },
  values: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.slate900,
  },
  pct: {
    fontSize: 10,
    color: COLORS.slate400,
  },
  barBg: {
    height: 6,
    backgroundColor: COLORS.slate100,
    borderRadius: 999,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 999,
  },
});
