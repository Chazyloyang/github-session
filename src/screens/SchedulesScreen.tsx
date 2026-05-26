import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Spacing, FontSize } from '../theme/colors';
import { useDeviceStore, Schedule } from '../store/deviceStore';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const SchedulesScreen = () => {
  const { schedules, devices, toggleSchedule, addSchedule, removeSchedule } = useDeviceStore();
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newTime, setNewTime] = useState('08:00');
  const [newAction, setNewAction] = useState<'on' | 'off'>('on');
  const [selectedDays, setSelectedDays] = useState<string[]>(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  const [selectedDevice, setSelectedDevice] = useState(devices[0]?.id || '');

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleAddSchedule = () => {
    if (!newName.trim()) {
      Alert.alert('Error', 'Please enter a schedule name');
      return;
    }
    if (selectedDays.length === 0) {
      Alert.alert('Error', 'Please select at least one day');
      return;
    }

    const schedule: Schedule = {
      id: Date.now().toString(),
      name: newName,
      deviceId: selectedDevice,
      action: newAction,
      time: newTime,
      days: selectedDays,
      enabled: true,
    };

    addSchedule(schedule);
    setShowModal(false);
    setNewName('');
    setNewTime('08:00');
    setSelectedDays(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
  };

  const getDeviceName = (deviceId: string) => {
    return devices.find((d) => d.id === deviceId)?.name || 'Unknown';
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Schedules</Text>
            <Text style={styles.subtitle}>Automation & Energy Saving</Text>
          </View>
          <TouchableOpacity style={styles.addButton} onPress={() => setShowModal(true)}>
            <Ionicons name="add" size={24} color={Colors.textInverse} />
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Ionicons name="flash" size={24} color={Colors.accent} />
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Energy Optimization</Text>
            <Text style={styles.infoSubtitle}>
              Schedules help reduce energy usage by automatically controlling devices
            </Text>
          </View>
        </View>

        {schedules.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="time-outline" size={48} color={Colors.textLight} />
            <Text style={styles.emptyTitle}>No Schedules</Text>
            <Text style={styles.emptySubtitle}>
              Create a schedule to automate your devices
            </Text>
          </View>
        ) : (
          schedules.map((schedule) => (
            <View key={schedule.id} style={styles.scheduleCard}>
              <View style={styles.scheduleHeader}>
                <View style={styles.scheduleInfo}>
                  <Text style={styles.scheduleName}>{schedule.name}</Text>
                  <Text style={styles.scheduleDevice}>
                    {getDeviceName(schedule.deviceId)} • Turn {schedule.action}
                  </Text>
                </View>
                <Switch
                  value={schedule.enabled}
                  onValueChange={() => toggleSchedule(schedule.id)}
                  trackColor={{ false: Colors.border, true: Colors.primaryLight }}
                  thumbColor={schedule.enabled ? Colors.primary : Colors.textLight}
                />
              </View>
              <View style={styles.scheduleDetails}>
                <View style={styles.timeContainer}>
                  <Ionicons name="time-outline" size={16} color={Colors.primary} />
                  <Text style={styles.timeText}>{schedule.time}</Text>
                </View>
                <View style={styles.daysContainer}>
                  {DAYS.map((day) => (
                    <View
                      key={day}
                      style={[
                        styles.dayBadge,
                        schedule.days.includes(day) && styles.dayBadgeActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayText,
                          schedule.days.includes(day) && styles.dayTextActive,
                        ]}
                      >
                        {day[0]}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => removeSchedule(schedule.id)}
              >
                <Ionicons name="trash-outline" size={16} color={Colors.danger} />
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>

      <Modal visible={showModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>New Schedule</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Ionicons name="close" size={24} color={Colors.text} />
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Schedule Name</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="e.g., Morning Routine"
              placeholderTextColor={Colors.textLight}
              value={newName}
              onChangeText={setNewName}
            />

            <Text style={styles.label}>Time</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="HH:MM (e.g., 08:00)"
              placeholderTextColor={Colors.textLight}
              value={newTime}
              onChangeText={setNewTime}
            />

            <Text style={styles.label}>Action</Text>
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={[styles.actionBtn, newAction === 'on' && styles.actionBtnActive]}
                onPress={() => setNewAction('on')}
              >
                <Text style={[styles.actionText, newAction === 'on' && styles.actionTextActive]}>
                  Turn ON
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionBtn, newAction === 'off' && styles.actionBtnActive]}
                onPress={() => setNewAction('off')}
              >
                <Text style={[styles.actionText, newAction === 'off' && styles.actionTextActive]}>
                  Turn OFF
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Repeat Days</Text>
            <View style={styles.daysRow}>
              {DAYS.map((day) => (
                <TouchableOpacity
                  key={day}
                  style={[styles.daySelect, selectedDays.includes(day) && styles.daySelectActive]}
                  onPress={() => toggleDay(day)}
                >
                  <Text
                    style={[styles.daySelectText, selectedDays.includes(day) && styles.daySelectTextActive]}
                  >
                    {day}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.createButton} onPress={handleAddSchedule}>
              <Text style={styles.createButtonText}>Create Schedule</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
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
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8EE',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: '#FFE4B8',
    gap: Spacing.md,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  infoSubtitle: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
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
  scheduleCard: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  scheduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  scheduleInfo: {
    flex: 1,
  },
  scheduleName: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  scheduleDevice: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  scheduleDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  timeText: {
    fontSize: FontSize.lg,
    fontWeight: '700',
    color: Colors.primary,
  },
  daysContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  dayBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayBadgeActive: {
    backgroundColor: Colors.primary,
  },
  dayText: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.textLight,
  },
  dayTextActive: {
    color: Colors.textInverse,
  },
  deleteButton: {
    position: 'absolute',
    top: Spacing.lg,
    right: Spacing.lg,
    marginTop: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    padding: Spacing.xxl,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  modalTitle: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.text,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
  },
  modalInput: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    height: 48,
    fontSize: FontSize.md,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  actionBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  actionText: {
    fontSize: FontSize.md,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  actionTextActive: {
    color: Colors.textInverse,
  },
  daysRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  daySelect: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  daySelectActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  daySelectText: {
    fontSize: FontSize.xs,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  daySelectTextActive: {
    color: Colors.textInverse,
  },
  createButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xxl,
  },
  createButtonText: {
    color: Colors.textInverse,
    fontSize: FontSize.lg,
    fontWeight: '600',
  },
});
