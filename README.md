# Smart Home Automation Application

A comprehensive IoT-enabled smart home management application built with React Native (Expo) featuring remote device control, real-time sensor monitoring, security surveillance, and scheduling automation.

## Features

### 1. Remote Device Control (MQTT Protocol)
- Toggle lighting, HVAC, and security locks remotely
- Room-based device organization
- Real-time device status indicators (online/offline)
- MQTT publish/subscribe for instantaneous control

### 2. Real-Time Sensor Data Visualization
- Live temperature and humidity monitoring
- Interactive line charts with 24-hour history
- Motion detection alerts
- Auto-refreshing data every 5 seconds

### 3. Security & Camera Surveillance
- Unified dashboard for IP camera feeds
- Live/offline status for each camera
- Intruder/motion detection alerts with push notifications
- Alert history with read/unread status

### 4. Scheduling & Automation
- Create automation routines (e.g., "Turn off lights at 11 PM")
- Day-of-week repeat configuration
- Enable/disable schedules with toggle switches
- Energy optimization presets

### 5. User Authentication
- Firebase Authentication (Email/Password)
- User registration and login
- Demo mode for testing without Firebase credentials
- Persistent auth state via AsyncStorage

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React Native (Expo SDK 54) | Cross-platform mobile framework |
| TypeScript | Type-safe development |
| Firebase Auth | User authentication |
| Cloud Firestore | Device/room/schedule storage |
| Firebase Realtime DB | Live sensor data sync |
| MQTT (WebSocket) | IoT device communication |
| Zustand | State management |
| React Navigation v7 | Screen navigation |
| react-native-gifted-charts | Data visualization |
| Expo Notifications | Push alerts |

## Project Structure

```
smarthomeapp/
├── App.tsx                    # App entry point
├── index.ts                   # Expo entry
├── app.json                   # Expo configuration
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── assets/                    # Icons, splash screen
└── src/
    ├── config/
    │   ├── firebase.ts        # Firebase initialization
    │   └── mqtt.ts            # MQTT broker settings
    ├── theme/
    │   └── colors.ts          # Design system (colors, spacing, typography)
    ├── store/
    │   ├── authStore.ts       # Authentication state
    │   └── deviceStore.ts     # Devices, sensors, schedules, alerts state
    ├── services/
    │   └── mqttService.ts     # MQTT connection + demo simulation
    ├── components/
    │   ├── DeviceCard.tsx      # Device toggle card
    │   ├── SensorChart.tsx     # Line chart for sensor data
    │   ├── StatCard.tsx        # Dashboard stat card
    │   └── AlertItem.tsx       # Alert list item
    ├── screens/
    │   ├── LoginScreen.tsx     # Sign in screen
    │   ├── SignupScreen.tsx    # Registration screen
    │   ├── DashboardScreen.tsx # Main dashboard with charts
    │   ├── DevicesScreen.tsx   # Device control by room
    │   ├── CamerasScreen.tsx   # Camera feeds & security alerts
    │   ├── SchedulesScreen.tsx # Automation scheduling
    │   └── SettingsScreen.tsx  # App settings & profile
    └── navigation/
        └── AppNavigator.tsx    # Navigation structure
```

## Getting Started

### Prerequisites
- Node.js (v18+)
- Expo Go app on your mobile device (iOS/Android)
- Both devices on the same Wi-Fi network

### Installation

```bash
# Navigate to project directory
cd smarthomeapp

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running on Your Phone
1. Open **Expo Go** on your phone
2. Scan the QR code displayed in the terminal
3. The app loads on your device with hot-reload enabled

## Firebase Setup (Optional)

The app works in **Demo Mode** without Firebase configuration. To enable real authentication:

1. Create a project at [Firebase Console](https://console.firebase.google.com/)
2. Enable **Authentication** → Email/Password provider
3. Create **Cloud Firestore** database
4. Create **Realtime Database**
5. Go to Project Settings → Add Web App → Copy config
6. Replace placeholder values in `src/config/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id",
  databaseURL: "https://your-project.firebaseio.com",
};
```

## MQTT Configuration

The app uses a public MQTT broker (HiveMQ) by default for demonstration. To connect to your own broker, edit `src/config/mqtt.ts`:

```typescript
export const MQTT_CONFIG = {
  brokerUrl: 'wss://your-broker-url:port/mqtt',
  options: { ... },
  topics: { ... },
};
```

## IoT Device Integration

To connect real devices (ESP32, Raspberry Pi, etc.):
1. Configure your devices to connect to the same MQTT broker
2. Subscribe/publish to the topics defined in `src/config/mqtt.ts`
3. Message format: `{ "deviceId": "1", "action": "on", "timestamp": 1234567890 }`

## Design System

| Element | Value |
|---------|-------|
| Primary Color | #4A90D9 (Blue) |
| Secondary Color | #34C759 (Green) |
| Accent Color | #FF9500 (Orange) |
| Danger Color | #FF3B30 (Red) |
| Background | #FFFFFF (White) |
| Surface | #F5F7FA (Light Gray) |
| Border Radius | 12-16px |
| Theme | Light / Bright |

## License

This project is for educational and demonstration purposes.
