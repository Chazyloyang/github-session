import { create } from 'zustand';

export interface Device {
  id: string;
  name: string;
  type: 'light' | 'hvac' | 'lock' | 'sensor' | 'camera';
  room: string;
  isOn: boolean;
  isOnline: boolean;
  value?: number;
  unit?: string;
}

export interface SensorData {
  temperature: number;
  humidity: number;
  motion: boolean;
  timestamp: number;
}

export interface Schedule {
  id: string;
  name: string;
  deviceId: string;
  action: 'on' | 'off';
  time: string;
  days: string[];
  enabled: boolean;
}

export interface Alert {
  id: string;
  type: 'motion' | 'intrusion' | 'temperature' | 'device';
  message: string;
  timestamp: number;
  read: boolean;
}

interface DeviceStore {
  devices: Device[];
  sensorData: SensorData;
  sensorHistory: SensorData[];
  schedules: Schedule[];
  alerts: Alert[];
  isConnected: boolean;

  toggleDevice: (id: string) => void;
  updateSensorData: (data: Partial<SensorData>) => void;
  addSensorHistory: (data: SensorData) => void;
  addSchedule: (schedule: Schedule) => void;
  removeSchedule: (id: string) => void;
  toggleSchedule: (id: string) => void;
  addAlert: (alert: Alert) => void;
  markAlertRead: (id: string) => void;
  setConnected: (status: boolean) => void;
  setDevices: (devices: Device[]) => void;
}

const initialDevices: Device[] = [
  { id: '1', name: 'Living Room Light', type: 'light', room: 'Living Room', isOn: true, isOnline: true },
  { id: '2', name: 'Bedroom Light', type: 'light', room: 'Bedroom', isOn: false, isOnline: true },
  { id: '3', name: 'Kitchen Light', type: 'light', room: 'Kitchen', isOn: true, isOnline: true },
  { id: '4', name: 'AC Unit', type: 'hvac', room: 'Living Room', isOn: true, isOnline: true, value: 24, unit: '°C' },
  { id: '5', name: 'Bedroom AC', type: 'hvac', room: 'Bedroom', isOn: false, isOnline: true, value: 22, unit: '°C' },
  { id: '6', name: 'Front Door Lock', type: 'lock', room: 'Entrance', isOn: true, isOnline: true },
  { id: '7', name: 'Back Door Lock', type: 'lock', room: 'Backyard', isOn: true, isOnline: true },
  { id: '8', name: 'Garage Door', type: 'lock', room: 'Garage', isOn: false, isOnline: false },
  { id: '9', name: 'Temperature Sensor', type: 'sensor', room: 'Living Room', isOn: true, isOnline: true, value: 24.5, unit: '°C' },
  { id: '10', name: 'Front Camera', type: 'camera', room: 'Entrance', isOn: true, isOnline: true },
  { id: '11', name: 'Backyard Camera', type: 'camera', room: 'Backyard', isOn: true, isOnline: true },
  { id: '12', name: 'Garage Camera', type: 'camera', room: 'Garage', isOn: true, isOnline: false },
];

const initialSensorData: SensorData = {
  temperature: 24.5,
  humidity: 62,
  motion: false,
  timestamp: Date.now(),
};

const initialAlerts: Alert[] = [
  { id: '1', type: 'motion', message: 'Motion detected at Front Door', timestamp: Date.now() - 300000, read: false },
  { id: '2', type: 'temperature', message: 'Temperature above 30°C in Living Room', timestamp: Date.now() - 600000, read: true },
  { id: '3', type: 'device', message: 'Garage Camera went offline', timestamp: Date.now() - 900000, read: true },
];

const initialSchedules: Schedule[] = [
  { id: '1', name: 'Night Mode', deviceId: '1', action: 'off', time: '23:00', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], enabled: true },
  { id: '2', name: 'Morning Lights', deviceId: '3', action: 'on', time: '06:30', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], enabled: true },
  { id: '3', name: 'AC Schedule', deviceId: '4', action: 'on', time: '17:00', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], enabled: false },
];

export const useDeviceStore = create<DeviceStore>((set) => ({
  devices: initialDevices,
  sensorData: initialSensorData,
  sensorHistory: [],
  schedules: initialSchedules,
  alerts: initialAlerts,
  isConnected: false,

  toggleDevice: (id) =>
    set((state) => ({
      devices: state.devices.map((d) =>
        d.id === id ? { ...d, isOn: !d.isOn } : d
      ),
    })),

  updateSensorData: (data) =>
    set((state) => ({
      sensorData: { ...state.sensorData, ...data, timestamp: Date.now() },
    })),

  addSensorHistory: (data) =>
    set((state) => ({
      sensorHistory: [...state.sensorHistory.slice(-23), data],
    })),

  addSchedule: (schedule) =>
    set((state) => ({ schedules: [...state.schedules, schedule] })),

  removeSchedule: (id) =>
    set((state) => ({
      schedules: state.schedules.filter((s) => s.id !== id),
    })),

  toggleSchedule: (id) =>
    set((state) => ({
      schedules: state.schedules.map((s) =>
        s.id === id ? { ...s, enabled: !s.enabled } : s
      ),
    })),

  addAlert: (alert) =>
    set((state) => ({ alerts: [alert, ...state.alerts].slice(0, 50) })),

  markAlertRead: (id) =>
    set((state) => ({
      alerts: state.alerts.map((a) =>
        a.id === id ? { ...a, read: true } : a
      ),
    })),

  setConnected: (status) => set({ isConnected: status }),

  setDevices: (devices) => set({ devices }),
}));
