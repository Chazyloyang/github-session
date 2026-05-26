import { MQTT_CONFIG } from '../config/mqtt';
import { useDeviceStore } from '../store/deviceStore';

let client: any = null;
let simulationInterval: ReturnType<typeof setInterval> | null = null;

function generateSensorData() {
  const store = useDeviceStore.getState();
  const baseTemp = 22 + Math.random() * 8;
  const baseHumidity = 45 + Math.random() * 30;
  const motion = Math.random() > 0.85;

  const data = {
    temperature: Math.round(baseTemp * 10) / 10,
    humidity: Math.round(baseHumidity),
    motion,
    timestamp: Date.now(),
  };

  store.updateSensorData(data);
  store.addSensorHistory(data);

  if (motion && Math.random() > 0.7) {
    store.addAlert({
      id: Date.now().toString(),
      type: 'motion',
      message: 'Motion detected at Front Door',
      timestamp: Date.now(),
      read: false,
    });
  }
}

export function startDemoMode() {
  const store = useDeviceStore.getState();
  store.setConnected(true);

  for (let i = 0; i < 24; i++) {
    const data = {
      temperature: 20 + Math.random() * 10,
      humidity: 40 + Math.random() * 35,
      motion: Math.random() > 0.8,
      timestamp: Date.now() - (23 - i) * 3600000,
    };
    store.addSensorHistory(data);
  }

  simulationInterval = setInterval(generateSensorData, 5000);
}

export function stopDemoMode() {
  if (simulationInterval) {
    clearInterval(simulationInterval);
    simulationInterval = null;
  }
  useDeviceStore.getState().setConnected(false);
}

export async function connectMQTT() {
  try {
    const mqtt = require('mqtt');
    client = mqtt.connect(MQTT_CONFIG.brokerUrl, MQTT_CONFIG.options);

    client.on('connect', () => {
      useDeviceStore.getState().setConnected(true);
      Object.values(MQTT_CONFIG.topics).forEach((topic) => {
        client.subscribe(topic);
      });
    });

    client.on('message', (topic: string, message: any) => {
      try {
        const data = JSON.parse(message.toString());
        handleMQTTMessage(topic, data);
      } catch (e) {
        // ignore malformed messages
      }
    });

    client.on('error', () => {
      useDeviceStore.getState().setConnected(false);
    });

    client.on('close', () => {
      useDeviceStore.getState().setConnected(false);
    });
  } catch (error) {
    startDemoMode();
  }
}

function handleMQTTMessage(topic: string, data: any) {
  const store = useDeviceStore.getState();

  if (topic === MQTT_CONFIG.topics.sensors) {
    store.updateSensorData(data);
    store.addSensorHistory({ ...data, timestamp: Date.now() });
  }
}

export function publishCommand(topic: string, payload: object) {
  if (client && client.connected) {
    client.publish(topic, JSON.stringify(payload));
  }
}

export function disconnectMQTT() {
  if (client) {
    client.end();
    client = null;
  }
  stopDemoMode();
}
