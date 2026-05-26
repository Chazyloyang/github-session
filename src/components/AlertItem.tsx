import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Spacing, FontSize } from '../theme/colors';
import { Alert } from '../store/deviceStore';

interface AlertItemProps {
  alert: Alert;
  onPress: () => void;
}

const getAlertIcon = (type: Alert['type']): keyof typeof Ionicons.glyphMap => {
  switch (type) {
    case 'motion': return 'walk';
    case 'intrusion': return 'warning';
    case 'temperature': return 'thermometer';
    case 'device': return 'hardware-chip';
    default: return 'notifications';
  }
};

const getAlertColor = (type: Alert['type']): string => {
  switch (type) {
    case 'motion': return Colors.accent;
    case 'intrusion': return Colors.danger;
    case 'temperature': return Colors.primary;
    case 'device': return Colors.textSecondary;
    default: return Colors.primary;
  }
};

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export const AlertItem: React.FC<AlertItemProps> = ({ alert, onPress }) => {
  const color = getAlertColor(alert.type);

  return (
    <TouchableOpacity
      style={[styles.container, !alert.read && styles.unread]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: `${color}15` }]}>
        <Ionicons name={getAlertIcon(alert.type)} size={20} color={color} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.message, !alert.read && styles.messageUnread]}>
          {alert.message}
        </Text>
        <Text style={styles.time}>{timeAgo(alert.timestamp)}</Text>
      </View>
      {!alert.read && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  unread: {
    backgroundColor: '#F8FBFF',
    borderColor: Colors.primaryLight,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  message: {
    fontSize: FontSize.sm,
    color: Colors.text,
    marginBottom: 2,
  },
  messageUnread: {
    fontWeight: '600',
  },
  time: {
    fontSize: FontSize.xs,
    color: Colors.textLight,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    marginLeft: Spacing.sm,
  },
});
