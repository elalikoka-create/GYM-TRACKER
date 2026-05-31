import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SHADOWS, RADIUS } from '../theme/colors';

export default function Header({ title, subtitle, rightLabel, rightValue, onRightPress }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      {rightLabel && (
        <TouchableOpacity onPress={onRightPress} style={styles.right} disabled={!onRightPress}>
          <Text style={styles.rightValue}>{rightValue}</Text>
          <Text style={styles.rightLabel}>{rightLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.slate100,
    paddingHorizontal: 20,
    paddingVertical: 14,
    ...SHADOWS.sm,
  },
  subtitle: {
    fontSize: 9,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: COLORS.slate400,
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.slate900,
    letterSpacing: -0.5,
  },
  right: {
    alignItems: 'flex-end',
  },
  rightValue: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  rightLabel: {
    fontSize: 10,
    color: COLORS.slate400,
    marginTop: 2,
  },
});
