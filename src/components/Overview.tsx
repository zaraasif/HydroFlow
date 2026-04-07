import React from 'react';
import { 
  Droplets, 
  Activity, 
  Wind, 
  Waves, 
  ArrowUpRight, 
  ArrowDownRight,
  Zap,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { Tank, Pump, Alert, UsageData, WaterQuality } from '../types';
import Gauge from './Gauge';
import { cn } from '../lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface OverviewProps {
  tanks: Tank[];
  pumps: Pump[];
  alerts: Alert[];
  usageHistory: UsageData[];
  quality: WaterQuality;
}

export default function Overview({ tanks, pumps, alerts, usageHistory, quality }: OverviewProps) {
  const totalCapacity = tanks.reduce((acc, t) => acc + t.capacity, 0);
  const currentWater = tanks.reduce((acc, t) => acc + (t.level / 100) * t.capacity, 0);
  const overallLevel = Math.round((currentWater / totalCapacity) * 100);

  const activePumps = pumps.filter(p => p.status === 'ON').length;
  const totalFlow = pumps.reduce((acc, p) => acc + p.flowRate, 0);

  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total System Level" 
          value={`${overallLevel}%`} 
          subValue={`${Math.round(currentWater).toLocaleString()} / ${totalCapacity.toLocaleString()} L`}
          icon={Waves}
          trend="+2.4%"
          trendUp={true}
          color="blue"
        />
        <StatCard 
          title="Active Pumps" 
          value={`${activePumps}/${pumps.length}`} 
          subValue={`${totalFlow} Liters/min total flow`}
          icon={Activity}
          color="emerald"
        />
        <StatCard 
          title="System Pressure" 
          value="42.5 PSI" 
          subValue="Optimal operating range"
          icon={Wind}
          trend="-0.5%"
          trendUp={false}
          color="indigo"
        />
        <StatCard 
          title="Energy Usage" 
          value="12.4 kWh" 
          subValue="Current consumption"
          icon={Zap}
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Consumption Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Water Consumption</h3>
              <p className="text-sm text-slate-500">Real-time usage patterns across the network</p>
            </div>
            <select className="text-sm border-slate-200 rounded-lg focus:ring-brand-500">
              <option>Last 24 Hours</option>
              <option>Last 7 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageHistory}>
                <defs>
                  <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#64748b' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' 
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="usage" 
                  stroke="#0ea5e9" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorUsage)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tank Status List */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Tank Status</h3>
          <div className="space-y-6">
            {tanks.map(tank => (
              <div key={tank.id} className="flex items-center gap-4">
                <div className="shrink-0">
                  <Gauge value={tank.level} label="" className="w-16 h-16" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 truncate">{tank.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                      tank.status === 'High' ? "bg-emerald-100 text-emerald-700" :
                      tank.status === 'Medium' ? "bg-amber-100 text-amber-700" :
                      "bg-red-100 text-red-700"
                    )}>
                      {tank.status}
                    </span>
                    <span className="text-xs text-slate-500">{(tank.capacity / 1000).toFixed(1)}k Liters</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 border-2 border-slate-100 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            View All Tanks
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Water Quality */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">Water Quality</h3>
            <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              {quality.status}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <QualityMetric label="pH Level" value={quality.ph} unit="pH" />
            <QualityMetric label="Turbidity" value={quality.turbidity} unit="NTU" />
            <QualityMetric label="Temperature" value={quality.temp} unit="°C" />
            <QualityMetric label="TDS" value={quality.tds} unit="ppm" />
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">Critical Alerts</h3>
            <button className="text-sm font-semibold text-brand-600 hover:text-brand-700">View History</button>
          </div>
          <div className="space-y-4">
            {alerts.slice(0, 3).map(alert => (
              <div key={alert.id} className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className={cn(
                  "p-2 rounded-lg shrink-0",
                  alert.severity === 'Critical' ? "bg-red-100 text-red-600" :
                  alert.severity === 'Warning' ? "bg-amber-100 text-amber-600" :
                  "bg-blue-100 text-blue-600"
                )}>
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-slate-900">{alert.category} Alert</p>
                    <span className="text-xs text-slate-500">{new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, subValue, icon: Icon, trend, trendUp, color }: any) {
  const colors: any = {
    blue: "bg-blue-500 shadow-blue-100 text-blue-500",
    emerald: "bg-emerald-500 shadow-emerald-100 text-emerald-500",
    indigo: "bg-indigo-500 shadow-indigo-100 text-indigo-500",
    amber: "bg-amber-500 shadow-amber-100 text-amber-500",
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className={cn("p-3 rounded-xl bg-opacity-10", colors[color])}>
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg",
            trendUp ? "text-emerald-600 bg-emerald-50" : "text-red-600 bg-red-50"
          )}>
            {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {trend}
          </div>
        )}
      </div>
      <div className="mt-4">
        <h4 className="text-sm font-medium text-slate-500">{title}</h4>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        <p className="text-xs text-slate-400 mt-1">{subValue}</p>
      </div>
    </div>
  );
}

function QualityMetric({ label, value, unit }: any) {
  return (
    <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
      <div className="flex items-baseline gap-1 mt-1">
        <span className="text-xl font-bold text-slate-900">{value}</span>
        <span className="text-xs text-slate-500 font-medium">{unit}</span>
      </div>
    </div>
  );
}
