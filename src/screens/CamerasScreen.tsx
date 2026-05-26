import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Spacing, FontSize } from '../theme/colors';
import { useDeviceStore } from '../store/deviceStore';
import { AlertItem } from '../components/AlertItem';

interface CameraFeed {
  id: string;
  name: string;
  location: string;
  isOnline: boolean;
  lastMotion: string;
}

const cameraFeeds: CameraFeed[] = [
  { id: '1', name: 'Front Door', location: 'Entrance', isOnline: true, lastMotion: '2 min ago' },
  { id: '2', name: 'Backyard', location: 'Garden', isOnline: true, lastMotion: '15 min ago' },
  { id: '3', name: 'Garage', location: 'Parking', isOnline: false, lastMotion: '2 hours ago' },
  { id: '4', name: 'Living Room', location: 'Indoor', isOnline: true, lastMotion: '5 min ago' },
];

export const CamerasScreen = () => {
  const { alerts, markAlertRead } = useDeviceStore();
  const [activeTab, setActiveTab] = useState<'cameras' | 'alerts'>('cameras');

  const securityAlerts = alerts.filter(
    (a) => a.type === 'motion' || a.type === 'intrusion'
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Security</Text>
      <Text style={styles.subtitle}>Cameras & Alerts</Text>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'cameras' && styles.tabActive]}
          onPress={() => setActiveTab('cameras')}
        >
          <Ionicons
            name="videocam"
            size={18}
            color={activeTab === 'cameras' ? Colors.primary : Colors.textSecondary}
          />
          <Text style={[styles.tabText, activeTab === 'cameras' && styles.tabTextActive]}>
            Cameras
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'alerts' && styles.tabActive]}
          onPress={() => setActiveTab('alerts')}
        >
          <Ionicons
            name="notifications"
            size={18}
            color={activeTab === 'alerts' ? Colors.primary : Colors.textSecondary}
          />
          <Text style={[styles.tabText, activeTab === 'alerts' && styles.tabTextActive]}>
            Alerts ({securityAlerts.filter((a) => !a.read).length})
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'cameras' ? (
        <View style={styles.cameraGrid}>
          {cameraFeeds.map((camera) => (
            <View key={camera.id} style={styles.cameraCard}>
              <View style={styles.cameraPreview}>
                <View style={styles.cameraPlaceholder}>
                  <Ionicons
                    name={camera.isOnline ? 'videocam' : 'videocam-off'}
                    size={32}
                    color={camera.isOnline ? Colors.primary : Colors.textLight}
                  />
                  {camera.isOnline ? (
                    <View style={styles.liveBadge}>
                      <View style={styles.liveIndicator} />
                      <Text style={styles.liveText}>LIVE</Text>
                    </View>
                  ) : (
                    <Text style={styles.offlineText}>OFFLINE</Text>
                  )}
                </View>
              </View>
              <View style={styles.cameraInfo}>
                <View style={styles.cameraHeader}>
                  <Text style={styles.cameraName}>{camera.name}</Text>
                  <View style={[styles.statusDot, { backgroundColor: camera.isOnline ? Colors.online : Colors.offline }]} />
                </View>
                <Text style={styles.cameraLocation}>{camera.location}</Text>
                <View style={styles.cameraFooter}>
                  <Ionicons name="walk" size={12} color={Colors.textSecondary} />
                  <Text style={styles.motionText}>Last motion: {camera.lastMotion}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <View style={styles.alertList}>
          {securityAlerts.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="shield-checkmark" size={48} color={Colors.secondary} />
              <Text style={styles.emptyTitle}>All Clear</Text>
              <Text style={styles.emptySubtitle}>No security alerts</Text>
            </View>
          ) : (
            securityAlerts.map((alert) => (
              <AlertItem
                key={alert.id}
                alert={alert}
                onPress={() => markAlertRead(alert.id)}
              />
            ))
          )}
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
  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.xs,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    gap: Spacing.sm,
  },
  tabActive: {
    backgroundColor: Colors.surface,
  },
  tabText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  cameraGrid: {
    gap: Spacing.lg,
  },
  cameraCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cameraPreview: {
    height: 160,
    backgroundColor: Colors.surfaceAlt,
  },
  cameraPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF3B3022',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
    marginTop: Spacing.sm,
    gap: 4,
  },
  liveIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.danger,
  },
  liveText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.danger,
  },
  offlineText: {
    fontSize: FontSize.xs,
    color: Colors.textLight,
    marginTop: Spacing.sm,
    fontWeight: '600',
  },
  cameraInfo: {
    padding: Spacing.lg,
  },
  cameraHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cameraName: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  cameraLocation: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  cameraFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    gap: 4,
  },
  motionText: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  alertList: {
    gap: Spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xxxl * 2,
  },
  emptyTitle: {
    fontSize: FontSize.lg,
    fontWeight: '600',
    color: Colors.text,
    marginTop: Spacing.lg,
  },
  emptySubtitle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
});
