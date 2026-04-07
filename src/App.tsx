import React from 'react';
import DashboardLayout from './components/DashboardLayout';
import Overview from './components/Overview';
import { 
  INITIAL_TANKS, 
  INITIAL_PUMPS, 
  INITIAL_ALERTS, 
  USAGE_HISTORY, 
  QUALITY_DATA 
} from './constants';
import { Tank, Pump, Alert } from './types';
import { 
  Activity, 
  Droplets, 
  Settings as SettingsIcon, 
  AlertTriangle,
  Power,
  RefreshCw,
  Clock,
  Thermometer,
  Gauge as GaugeIcon
} from 'lucide-react';
import { cn } from './lib/utils';
import { motion } from 'motion/react';

import { 
  BarChart, 
  Bar, 
  Cell, 
  PieChart, 
  Pie, 
  Legend,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area
} from 'recharts';

const SECTOR_DATA = [
  { name: 'Residential A', value: 400, color: '#0ea5e9' },
  { name: 'Residential B', value: 300, color: '#38bdf8' },
  { name: 'Commercial', value: 300, color: '#7dd3fc' },
  { name: 'Industrial', value: 200, color: '#bae6fd' },
];

const WEEKLY_DATA = [
  { day: 'Mon', usage: 2400 },
  { day: 'Tue', usage: 1398 },
  { day: 'Wed', usage: 9800 },
  { day: 'Thu', usage: 3908 },
  { day: 'Fri', usage: 4800 },
  { day: 'Sat', usage: 3800 },
  { day: 'Sun', usage: 4300 },
];

export default function App() {
  const [activeView, setActiveView] = React.useState('overview');
  const [tanks, setTanks] = React.useState<Tank[]>(INITIAL_TANKS);
  const [pumps, setPumps] = React.useState<Pump[]>(INITIAL_PUMPS);
  const [alerts, setAlerts] = React.useState<Alert[]>(INITIAL_ALERTS);

  // ... (keep existing useEffect and togglePump)

  // Simulate real-time updates
  React.useEffect(() => {
    const interval = setInterval(() => {
      setTanks(prev => prev.map(tank => {
        const change = (Math.random() - 0.5) * 2;
        const newLevel = Math.max(0, Math.min(100, tank.level + change));
        let status: Tank['status'] = 'Medium';
        if (newLevel > 70) status = 'High';
        if (newLevel < 25) status = 'Low';
        return { ...tank, level: Math.round(newLevel), status };
      }));

      setPumps(prev => prev.map(pump => {
        if (pump.status === 'ON') {
          const flowChange = (Math.random() - 0.5) * 5;
          const pressureChange = (Math.random() - 0.5) * 2;
          return {
            ...pump,
            flowRate: Math.max(0, Math.round(pump.flowRate + flowChange)),
            pressure: Math.max(0, Math.round(pump.pressure + pressureChange))
          };
        }
        return pump;
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const togglePump = (id: string) => {
    setPumps(prev => prev.map(p => {
      if (p.id === id) {
        const newStatus = p.status === 'ON' ? 'OFF' : 'ON';
        return {
          ...p,
          status: newStatus,
          flowRate: newStatus === 'ON' ? 100 : 0,
          pressure: newStatus === 'ON' ? 40 : 0
        };
      }
      return p;
    }));
  };

  const renderView = () => {
    switch (activeView) {
      case 'overview':
        return (
          <Overview 
            tanks={tanks} 
            pumps={pumps} 
            alerts={alerts} 
            usageHistory={USAGE_HISTORY} 
            quality={QUALITY_DATA} 
          />
        );
      case 'pumps':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Pump Control Center</h2>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">
                  <RefreshCw className="w-4 h-4" /> Reset All
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-brand-500 text-white rounded-xl text-sm font-semibold hover:bg-brand-600 shadow-lg shadow-brand-100">
                  <SettingsIcon className="w-4 h-4" /> Auto-Schedule
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pumps.map(pump => (
                <motion.div 
                  layout
                  key={pump.id} 
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "p-3 rounded-xl",
                        pump.status === 'ON' ? "bg-emerald-100 text-emerald-600" :
                        pump.status === 'FAULT' ? "bg-red-100 text-red-600" :
                        "bg-slate-100 text-slate-600"
                      )}>
                        <Activity className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-slate-900">{pump.name}</h3>
                        <p className="text-sm text-slate-500">System ID: {pump.id.toUpperCase()}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => togglePump(pump.id)}
                      disabled={pump.status === 'FAULT'}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all",
                        pump.status === 'ON' 
                          ? "bg-red-50 text-red-600 hover:bg-red-100" 
                          : pump.status === 'FAULT'
                          ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                          : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                      )}
                    >
                      <Power className="w-4 h-4" />
                      {pump.status === 'ON' ? 'STOP PUMP' : 'START PUMP'}
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <PumpMetric icon={GaugeIcon} label="Pressure" value={`${pump.pressure} PSI`} />
                    <PumpMetric icon={Droplets} label="Flow Rate" value={`${pump.flowRate} LPM`} />
                    <PumpMetric icon={Clock} label="Runtime" value={`${pump.runtime}h`} />
                  </div>

                  {pump.fault && (
                    <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-700 mb-6">
                      <AlertTriangle className="w-5 h-5 shrink-0" />
                      <p className="text-sm font-medium">{pump.fault}</p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button className="flex-1 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl text-sm font-bold transition-colors">
                      Diagnostics
                    </button>
                    <button className="flex-1 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl text-sm font-bold transition-colors">
                      History
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );
      case 'tanks':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Tank Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tanks.map(tank => (
                <div key={tank.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="font-bold text-lg text-slate-900">{tank.name}</h3>
                      <p className="text-sm text-slate-500">Capacity: {tank.capacity.toLocaleString()} L</p>
                    </div>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold uppercase",
                      tank.status === 'High' ? "bg-emerald-100 text-emerald-700" :
                      tank.status === 'Medium' ? "bg-amber-100 text-amber-700" :
                      "bg-red-100 text-red-700"
                    )}>
                      {tank.status}
                    </span>
                  </div>
                  
                  <div className="relative h-48 w-full bg-slate-100 rounded-2xl overflow-hidden mb-6 border-4 border-slate-50">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: `${tank.level}%` }}
                      className={cn(
                        "absolute bottom-0 left-0 right-0 transition-colors duration-500",
                        tank.level > 70 ? "bg-brand-500" : tank.level > 30 ? "bg-brand-400" : "bg-red-400"
                      )}
                    >
                      <div className="absolute top-0 left-0 right-0 h-4 bg-white/20 animate-pulse" />
                      <div className="flex items-center justify-center h-full">
                        <span className="text-white font-bold text-2xl drop-shadow-md">{tank.level}%</span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Current Volume</span>
                      <span className="font-bold text-slate-900">{Math.round((tank.level / 100) * tank.capacity).toLocaleString()} L</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Refill Threshold</span>
                      <span className="font-bold text-slate-900">20%</span>
                    </div>
                  </div>

                  <button className="w-full mt-6 py-3 bg-brand-50 text-brand-600 hover:bg-brand-100 rounded-xl text-sm font-bold transition-colors">
                    Refill Schedule
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">Consumption Analytics</h2>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600">Export PDF</button>
                <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600">Export CSV</button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Weekly Consumption Trend</h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={WEEKLY_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                      <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                      <Bar dataKey="usage" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6">Distribution by Sector</h3>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={SECTOR_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {SECTOR_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36}/>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Peak Usage Hours</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={USAGE_HISTORY}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Area type="monotone" dataKey="usage" stroke="#0ea5e9" fill="#e0f2fe" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      case 'alerts':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">System Alerts Log</h2>
              <button className="text-sm font-semibold text-brand-600">Clear All</button>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Timestamp</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Severity</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Message</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {alerts.map(alert => (
                    <tr key={alert.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-slate-600">{new Date(alert.timestamp).toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">{alert.category}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2 py-1 rounded-lg text-xs font-bold",
                          alert.severity === 'Critical' ? "bg-red-100 text-red-600" :
                          alert.severity === 'Warning' ? "bg-amber-100 text-amber-600" :
                          "bg-blue-100 text-blue-600"
                        )}>
                          {alert.severity}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-900 font-medium">{alert.message}</td>
                      <td className="px-6 py-4">
                        <button className="text-brand-600 hover:text-brand-700 text-sm font-bold">Acknowledge</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
    }
  };

  return (
    <DashboardLayout 
      activeView={activeView} 
      onViewChange={setActiveView}
      alertCount={alerts.length}
    >
      {renderView()}
    </DashboardLayout>
  );
}

function PumpMetric({ icon: Icon, label, value }: any) {
  return (
    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
      <div className="flex items-center gap-2 text-slate-500 mb-1">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-sm font-bold text-slate-900">{value}</p>
    </div>
  );
}
