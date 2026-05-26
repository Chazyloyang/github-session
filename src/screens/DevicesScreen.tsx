import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Spacing, FontSize } from '../theme/colors';
import { useDeviceStore } from '../store/deviceStore';
import { DeviceCard } from '../components/DeviceCard';
import { publishCommand } from '../services/mqttService';
import { MQTT_CONFIG } from '../config/mqtt';

export const DevicesScreen = () => {
  const { devices, toggleDevice } = useDeviceStore();
  const [selectedRoom, setSelectedRoom] = useState<string>('All');

  const rooms = ['All', ...Array.from(new Set(devices.map((d) => d.room)))];

  const filteredDevices =
    selectedRoom === 'All'
      ? devices
      : devices.filter((d) => d.room === selectedRoom);

  const handleToggle = (deviceId: string) => {
    toggleDevice(deviceId);
    const device = devices.find((d) => d.id === deviceId);
    if (device) {
      const topic =
        device.type === 'light'
          ? MQTT_CONFIG.topics.lights
          : device.type === 'hvac'
          ? MQTT_CONFIG.topics.hvac
          : MQTT_CONFIG.topics.security;

      publishCommand(topic, {
        deviceId,
        action: device.isOn ? 'off' : 'on',
        timestamp: Date.now(),
      });
    }
  };

  const devicesByType = {
    lights: filteredDevices.filter((d) => d.type === 'light'),
    hvac: filteredDevices.filter((d) => d.type === 'hvac'),
    security: filteredDevices.filter((d) => d.type === 'lock'),
    sensors: filteredDevices.filter((d) => d.type === 'sensor'),
    cameras: filteredDevices.filter((d) => d.type === 'camera'),
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Devices</Text>
      <Text style={styles.subtitle}>
        {devices.filter((d) => d.isOnline).length} of {devices.length} devices online
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.roomFilter}
        contentContainerStyle={styles.roomFilterContent}
      >
        {rooms.map((room) => (
          <TouchableOpacity
            key={room}
            style={[styles.roomChip, selectedRoom === room && styles.roomChipActive]}
            onPress={() => setSelectedRoom(room)}
          >
            <Text
              style={[styles.roomChipText, selectedRoom === room && styles.roomChipTextActive]}
            >
              {room}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {devicesByType.lights.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="bulb-outline" size={20} color={Colors.accent} />
            <Text style={styles.sectionTitle}>Lighting</Text>
          </View>
          <View style={styles.grid}>
            {devicesByType.lights.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                onToggle={() => handleToggle(device.id)}
              />
            ))}
          </View>
        </View>
      )}

      {devicesByType.hvac.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="snow-outline" size={20} color={Colors.primary} />
            <Text style={styles.sectionTitle}>HVAC</Text>
          </View>
          <View style={styles.grid}>
            {devicesByType.hvac.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                onToggle={() => handleToggle(device.id)}
              />
            ))}
          </View>
        </View>
      )}

      {devicesByType.security.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="shield-outline" size={20} color={Colors.secondary} />
            <Text style={styles.sectionTitle}>Security</Text>
          </View>
          <View style={styles.grid}>
            {devicesByType.security.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                onToggle={() => handleToggle(device.id)}
              />
            ))}
          </View>
        </View>
      )}

      {devicesByType.sensors.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="thermometer-outline" size={20} color={Colors.danger} />
            <Text style={styles.sectionTitle}>Sensors</Text>
          </View>
          <View style={styles.grid}>
            {devicesByType.sensors.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                onToggle={() => handleToggle(device.id)}
              />
            ))}
          </View>
        </View>
      )}

      {devicesByType.cameras.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="videocam-outline" size={20} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Cameras</Text>
          </View>
          <View style={styles.grid}>
            {devicesByType.cameras.map((device) => (
              <DeviceCard
                key={device.id}
                device={device}
                onToggle={() => handleToggle(device.id)}
              />
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxxl,
  },
  title: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: Spacing.lg,
  },
  roomFilter: {
    marginBottom: Spacing.xl,
  },
  roomFilterContent: {
    gap: Spacing.sm,
  },
  roomChip: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  roomChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  roomChipText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  roomChipTextActive: {
    color: Colors.textInverse,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
