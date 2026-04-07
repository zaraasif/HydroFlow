import { Tank, Pump, Alert, UsageData, WaterQuality } from './types';

export const INITIAL_TANKS: Tank[] = [
  { id: 't1', name: 'Main Reservoir', level: 78, capacity: 50000, status: 'High' },
  { id: 't2', name: 'Overhead Tank A', level: 42, capacity: 10000, status: 'Medium' },
  { id: 't3', name: 'Overhead Tank B', level: 15, capacity: 10000, status: 'Low' },
];

export const INITIAL_PUMPS: Pump[] = [
  { id: 'p1', name: 'Primary Intake Pump', status: 'ON', pressure: 45, flowRate: 120, runtime: 1240 },
  { id: 'p2', name: 'Booster Pump 01', status: 'OFF', pressure: 0, flowRate: 0, runtime: 850 },
  { id: 'p3', name: 'Treatment Pump', status: 'FAULT', pressure: 12, flowRate: 5, runtime: 2100, fault: 'Overheating Detected' },
];

export const INITIAL_ALERTS: Alert[] = [
  { id: 'a1', timestamp: new Date().toISOString(), message: 'Low water level in Overhead Tank B', severity: 'Warning', category: 'Tank' },
  { id: 'a2', timestamp: new Date(Date.now() - 3600000).toISOString(), message: 'Pump 3 Fault: Overheating', severity: 'Critical', category: 'Pump' },
  { id: 'a3', timestamp: new Date(Date.now() - 7200000).toISOString(), message: 'Unusual flow detected in Sector 4', severity: 'Warning', category: 'Leak' },
];

export const USAGE_HISTORY: UsageData[] = [
  { time: '00:00', usage: 450 },
  { time: '04:00', usage: 320 },
  { time: '08:00', usage: 890 },
  { time: '12:00', usage: 1200 },
  { time: '16:00', usage: 950 },
  { time: '20:00', usage: 1100 },
  { time: '23:59', usage: 600 },
];

export const QUALITY_DATA: WaterQuality = {
  ph: 7.2,
  turbidity: 0.8,
  temp: 22.5,
  tds: 150,
  status: 'Safe',
};
