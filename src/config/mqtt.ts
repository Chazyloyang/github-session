export const MQTT_CONFIG = {
  brokerUrl: 'wss://broker.hivemq.com:8884/mqtt',
  options: {
    clientId: `smarthome_${Math.random().toString(16).substring(2, 8)}`,
    clean: true,
    connectTimeout: 4000,
    reconnectPeriod: 1000,
  },
  topics: {
    lights: 'smarthome/lights',
    hvac: 'smarthome/hvac',
    security: 'smarthome/security',
    sensors: 'smarthome/sensors',
    commands: 'smarthome/commands',
  },
};
