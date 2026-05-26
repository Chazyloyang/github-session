import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Spacing, FontSize } from '../theme/colors';
import { useDeviceStore } from '../store/deviceStore';
import { StatCard } from '../components/StatCard';
import { SensorChart } from '../components/SensorChart';
import { startDemoMode, stopDemoMode } from '../services/mqttService';

export const DashboardScreen = () => {
  const { devices, sensorData, sensorHistory, alerts, isConnected } = useDeviceStore();
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    startDemoMode();
    return () => stopDemoMode();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const activeDevices = devices.filter((d) => d.isOn).length;
  const onlineDevices = devices.filter((d) => d.isOnline).length;
  const unreadAlerts = alerts.filter((a) => !a.read).length;

  const temperatureData = sensorHistory.map((s) => s.temperature);
  const humidityData = sensorHistory.map((s) => s.humidity);

  const quickDevices = devices.filter(
    (d) => d.type === 'light' || d.type === 'hvac' || d.type === 'lock'
  ).slice(0, 4);

  const toggleDevice = useDeviceStore((s) => s.toggleDevice);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome Home</Text>
          <Text style={styles.subtitle}>Everything is under control</Text>
        </View>
        <View style={styles.connectionBadge}>
          <View style={[styles.dot, { backgroundColor: isConnected ? Colors.online : Colors.offline }]} />
          <Text style={styles.connectionText}>{isConnected ? 'Connected' : 'Offline'}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <StatCard
          title="Active"
          value={`${activeDevices}`}
          icon="power"
          color={Colors.secondary}
        />
        <StatCard
          title="Online"
          value={`${onlineDevices}`}
          icon="wifi"
          color={Colors.primary}
        />
        <StatCard
          title="Alerts"
          value={`${unreadAlerts}`}
          icon="notifications"
          color={unreadAlerts > 0 ? Colors.danger : Colors.textSecondary}
        />
      </View>

      {temperatureData.length > 0 && (
        <SensorChart
          title="Temperature"
          data={temperatureData}
          color={Colors.danger}
          suffix="°C"
          currentValue={sensorData.temperature}
        />
      )}

      {humidityData.length > 0 && (
        <SensorChart
          title="Humidity"
          data={humidityData}
          color={Colors.primary}
          suffix="%"
          currentValue={sensorData.humidity}
        />
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Controls</Text>
        <View style={styles.quickGrid}>
          {quickDevices.map((device) => (
            <TouchableOpacity
              key={device.id}
              style={[styles.quickCard, device.isOn && styles.quickCardActive]}
              onPress={() => toggleDevice(device.id)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={
                  device.type === 'light'
                    ? device.isOn ? 'bulb' : 'bulb-outline'
                    : device.type === 'hvac'
                    ? 'snow'
                    : 'lock-closed'
                }
                size={28}
                color={device.isOn ? Colors.primary : Colors.textSecondary}
              />
              <Text style={styles.quickName} numberOfLines={1}>{device.name}</Text>
              <Text style={[styles.quickStatus, device.isOn ? styles.quickOn : styles.quickOff]}>
                {device.isOn ? 'ON' : 'OFF'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {sensorData.motion && (
        <View style={styles.motionBanner}>
          <Ionicons name="walk" size={24} color={Colors.danger} />
          <View style={styles.motionContent}>
            <Text style={styles.motionTitle}>Motion Detected</Text>
            <Text style={styles.motionSubtitle}>Activity at front entrance</Text>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    paddingTop: Spacing.sm,
  },
  greeting: {
    fontSize: FontSize.xxl,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  connectionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.sm,
  },
  connectionText: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  quickCard: {
    width: '47%',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  quickCardActive: {
    borderColor: Colors.primaryLight,
    backgroundColor: '#F0F7FF',
  },
  quickName: {
    fontSize: FontSize.sm,
    color: Colors.text,
    fontWeight: '500',
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  quickStatus: {
    fontSize: FontSize.xs,
    fontWeight: '700',
    marginTop: Spacing.xs,
  },
  quickOn: {
    color: Colors.secondary,
  },
  quickOff: {
    color: Colors.textLight,
  },
  motionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.dangerLight,
  },
  motionContent: {
    marginLeft: Spacing.md,
  },
  motionTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.danger,
  },
  motionSubtitle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
});
