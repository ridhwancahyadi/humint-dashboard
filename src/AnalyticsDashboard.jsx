import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, Cell,
  ScatterChart, Scatter, ZAxis
} from 'recharts';
import { ShieldAlert, TrendingUp, Users, Activity } from 'lucide-react';
import { MOCK_DEEP_DATA } from './data/mockDeepData';

export default function AnalyticsDashboard() {
  const { temporal, radar, composition, scatter, kpi } = MOCK_DEEP_DATA;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-xl">
          <p className="text-slate-200 font-bold mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <span className="text-slate-400">{entry.name}:</span>
              <span className="text-slate-200 font-mono">{entry.value}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981', '#a855f7', '#ec4899'];

  return (
    <div className="max-w-7xl mx-auto my-8 space-y-6">
      
      {/* HEADER KPI */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Laporan', value: kpi.totalReports, icon: <Activity className="text-cyan-400" />, color: 'border-cyan-500/30 bg-cyan-500/5' },
          { label: 'Ancaman Kritis', value: kpi.criticalThreats, icon: <ShieldAlert className="text-rose-400" />, color: 'border-rose-500/30 bg-rose-500/5' },
          { label: 'Akurasi Data (A1)', value: kpi.a1Reliability, icon: <TrendingUp className="text-emerald-400" />, color: 'border-emerald-500/30 bg-emerald-500/5' },
          { label: 'Hotspot Aktif', value: kpi.activeHotspots, icon: <Users className="text-amber-400" />, color: 'border-amber-500/30 bg-amber-500/5' }
        ].map((stat, i) => (
          <div key={i} className={`p-5 rounded-xl border ${stat.color} flex items-center justify-between`}>
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
              <h3 className="text-2xl font-black text-slate-100">{stat.value}</h3>
            </div>
            <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-700/50">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        
        {/* TEMPORAL CHART (Area) */}
        <div className="col-span-2 bg-slate-900 border border-slate-700/50 rounded-xl p-5 shadow-2xl">
          <h3 className="text-slate-200 font-bold mb-6 flex items-center gap-2">
            <TrendingUp size={18} className="text-cyan-400" /> Tren Eskalasi 6 Dimensi Utama
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={temporal} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHankam" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorIdeologi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="date" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="HANKAM" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorHankam)" />
                <Area type="monotone" dataKey="IDEOLOGI" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorIdeologi)" />
                <Area type="monotone" dataKey="POLITIK" stroke="#3b82f6" strokeWidth={2} fillOpacity={0} />
                <Area type="monotone" dataKey="EKONOMI" stroke="#10b981" strokeWidth={2} fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RADAR CHART (Correlation) */}
        <div className="col-span-1 bg-slate-900 border border-slate-700/50 rounded-xl p-5 shadow-2xl flex flex-col">
          <h3 className="text-slate-200 font-bold mb-2 flex items-center gap-2">
            <ShieldAlert size={18} className="text-cyan-400" /> Analisis Keandalan Dimensi
          </h3>
          <p className="text-xs text-slate-500 mb-4">Perbandingan laporan terverifikasi (A1) vs indikasi (B2)</p>
          <div className="flex-1 min-h-[250px] -mt-5">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radar}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="target" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Akurat (A1)" dataKey="A1" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.4} />
                <Radar name="Indikasi (B2)" dataKey="B2" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
                <RechartsTooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* COMPOSITION BAR CHART */}
        <div className="col-span-1 bg-slate-900 border border-slate-700/50 rounded-xl p-5 shadow-2xl">
          <h3 className="text-slate-200 font-bold mb-6 flex items-center gap-2">
            <Activity size={18} className="text-cyan-400" /> Top Ancaman Spesifik
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={composition} margin={{ top: 0, right: 20, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={10} fontWeight="bold" width={100} tickLine={false} axisLine={false} />
                <RechartsTooltip cursor={{fill: '#1e293b'}} content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {composition.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SCATTER CHART (Impact vs Trust) */}
        <div className="col-span-2 bg-slate-900 border border-slate-700/50 rounded-xl p-5 shadow-2xl flex flex-col">
          <h3 className="text-slate-200 font-bold mb-2 flex items-center gap-2">
            <Users size={18} className="text-cyan-400" /> Peta Risiko: Skala Dampak vs Keandalan
          </h3>
          <p className="text-xs text-slate-500 mb-4">Sebaran klaster laporan. Sumbu X = Tingkat Kepercayaan (1=Rendah, 3=Tinggi), Sumbu Y = Dampak (1=Lokal, 4=Internasional)</p>
          <div className="flex-1 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis type="number" dataKey="trust" name="Keandalan" stroke="#64748b" fontSize={12} tickCount={4} tickLine={false} axisLine={false} />
                <YAxis type="number" dataKey="impact" name="Dampak" stroke="#64748b" fontSize={12} tickCount={5} tickLine={false} axisLine={false} />
                <ZAxis type="number" dataKey="size" range={[60, 400]} />
                <RechartsTooltip cursor={{strokeDasharray: '3 3'}} content={<CustomTooltip />} />
                <Scatter name="Insiden" data={scatter} fill="#0ea5e9" opacity={0.6} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
