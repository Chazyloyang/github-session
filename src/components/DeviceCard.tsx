import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Spacing, FontSize } from '../theme/colors';
import { Device } from '../store/deviceStore';

interface DeviceCardProps {
  device: Device;
  onToggle: () => void;
}

const getDeviceIcon = (type: Device['type'], isOn: boolean): keyof typeof Ionicons.glyphMap => {
  switch (type) {
    case 'light': return isOn ? 'bulb' : 'bulb-outline';
    case 'hvac': return isOn ? 'snow' : 'snow-outline';
    case 'lock': return isOn ? 'lock-closed' : 'lock-open';
    case 'sensor': return 'thermometer';
    case 'camera': return isOn ? 'videocam' : 'videocam-outline';
    default: return 'hardware-chip';
  }
};

export const DeviceCard: React.FC<DeviceCardProps> = ({ device, onToggle }) => {
  return (
    <TouchableOpacity
      style={[styles.card, device.isOn && styles.cardActive]}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={[styles.iconContainer, device.isOn && styles.iconActive]}>
          <Ionicons
            name={getDeviceIcon(device.type, device.isOn)}
            size={24}
            color={device.isOn ? Colors.primary : Colors.textSecondary}
          />
        </View>
        <View style={[styles.statusDot, { backgroundColor: device.isOnline ? Colors.online : Colors.offline }]} />
      </View>
      <Text style={styles.name} numberOfLines={1}>{device.name}</Text>
      <Text style={styles.room}>{device.room}</Text>
      {device.value !== undefined && (
        <Text style={styles.value}>{device.value}{device.unit}</Text>
      )}
      <Text style={[styles.status, device.isOn ? styles.statusOn : styles.statusOff]}>
        {device.isOn ? 'ON' : 'OFF'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    width: '47%',
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardActive: {
    borderColor: Colors.primaryLight,
    backgroundColor: '#F0F7FF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconActive: {
    backgroundColor: '#E3F0FF',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  name: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  room: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  value: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: Spacing.xs,
  },
  status: {
    fontSize: FontSize.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  statusOn: {
    color: Colors.secondary,
  },
  statusOff: {
    color: Colors.textLight,
  },
});
