export type TankLevel = 'High' | 'Medium' | 'Low';
export type PumpStatus = 'ON' | 'OFF' | 'FAULT';
export type AlertSeverity = 'Critical' | 'Warning' | 'Info';

export interface Tank {
  id: string;
  name: string;
  level: number; // 0-100
  capacity: number; // Liters
  status: TankLevel;
}

export interface Pump {
  id: string;
  name: string;
  status: PumpStatus;
  pressure: number; // PSI
  flowRate: number; // LPM
  runtime: number; // Hours
  fault?: string;
}

export interface Alert {
  id: string;
  timestamp: string;
  message: string;
  severity: AlertSeverity;
  category: 'Leak' | 'Pump' | 'Tank' | 'Pressure';
}

export interface UsageData {
  time: string;
  usage: number;
}

export interface WaterQuality {
  ph: number;
  turbidity: number;
  temp: number;
  tds: number;
  status: 'Safe' | 'Unsafe';
}
