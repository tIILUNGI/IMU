import { useState, useEffect } from 'react';
import { Users, FileCheck, FileX, Clock, TrendingUp, Star, Filter, Calendar } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';

const KPICard = ({ title, value, icon: Icon, color, trend }) => (
  <div className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-100 flex flex-col gap-6 hover:shadow-xl hover:shadow-gray-100 transition-all group">
    <div className="flex justify-between items-start">
      <div className={`p-5 rounded-2xl ${color} text-white shadow-lg shadow-opacity-20 group-hover:scale-110 transition-all duration-500`}>
        <Icon size={28} />
      </div>
      {trend && (
        <div className={`flex items-center gap-1 text-xs font-black px-3 py-1.5 rounded-xl ${trend > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
          <TrendingUp size={14} className={trend < 0 ? 'rotate-180' : ''} />
          {trend > 0 ? '+' : ''}{trend}%
        </div>
      )}
    </div>
    <div>
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{title}</p>
      <h3 className="text-4xl font-black text-gray-900 mt-2 tracking-tight">{value}</h3>
    </div>
  </div>
);

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [filterPeriod, setFilterPeriod] = useState("all");

  useEffect(() => {
    fetch('/api/reports/dashboard', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="h-full flex items-center justify-center font-black text-blue-600 animate-pulse uppercase tracking-[0.3em]">Carregando Dashboard...</div>;

  const COLORS = ['#3b82f6', '#ef4444', '#f59e0b', '#10b981'];

  const pieData = [
    { name: 'Aprovados', value: stats.totals.approved.count },
    { name: 'Rejeitados', value: stats.totals.rejected.count },
    { name: 'Em Análise', value: stats.totals.processes_pending.count },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      <div className="flex flex-wrap justify-between items-center bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm gap-6">
        <div className="flex-1 min-w-[300px]">
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Painel de Gestão</h2>
          <p className="text-gray-500 font-medium mt-1">Dados consolidados de compliance e performance corporativa.</p>
        </div>
        <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-2xl border border-gray-100">
           <Calendar size={20} className="text-gray-400 ml-4" />
           <select
             value={filterPeriod}
             onChange={(e) => setFilterPeriod(e.target.value)}
             className="px-6 py-3 bg-transparent text-sm font-black text-gray-700 outline-none appearance-none border-none cursor-pointer"
           >
              <option value="all">Todo o Período</option>
              <option value="current_month">Mês Atual</option>
              <option value="last_quarter">Último Trimestre</option>
           </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <KPICard title="Fornecedores" value={stats.totals.suppliers.count} icon={Users} color="bg-blue-600" />
        <KPICard title="Clientes" value={stats.totals.clients.count} icon={Users} color="bg-indigo-600" />
        <KPICard title="Aprovações Pendentes" value={stats.totals.processes_pending.count} icon={Clock} color="bg-amber-600" />
        <KPICard title="Taxa de Aprovação" value={`${Math.round((stats.totals.approved.count / (stats.totals.approved.count + stats.totals.rejected.count || 1)) * 100)}%`} icon={FileCheck} color="bg-emerald-600" />

        <KPICard title="Avaliações Pendentes" value={stats.totals.eval_pending.count} icon={Star} color="bg-purple-600" />
        <KPICard title="Reavaliações" value={stats.totals.reeval_pending.count} icon={Clock} color="bg-orange-600" />
        <KPICard title="Fornecedores Críticos" value={stats.totals.critical_suppliers.count} icon={FileX} color="bg-red-600" />
        <KPICard title="Clientes Baixa Perf." value={stats.totals.low_perf_clients.count} icon={TrendingUp} color="bg-rose-600" />
      </div>

      {/* Satisfaction & Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 flex items-center gap-10 hover:shadow-xl hover:shadow-blue-50 transition-all border-l-[12px] border-l-blue-600">
          <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
            <svg className="w-full h-full -rotate-90">
               <circle cx="56" cy="56" r="50" fill="transparent" stroke="#eff6ff" strokeWidth="12" />
               <circle cx="56" cy="56" r="50" fill="transparent" stroke="#3b82f6" strokeWidth="12" strokeDasharray="314" strokeDashoffset={314 * (1 - (stats.indices.avg_client_satisfaction.avg || 0)/100)} strokeLinecap="round" />
            </svg>
            <span className="absolute text-2xl font-black text-blue-700">{Math.round(stats.indices.avg_client_satisfaction.avg || 0)}%</span>
          </div>
          <div>
            <h4 className="text-xl font-black text-gray-900 tracking-tight">Satisfação de Clientes</h4>
            <p className="text-sm font-medium text-gray-400 mt-2 leading-relaxed">Avaliação baseada no atendimento, qualidade e percepção de valor dos serviços.</p>
          </div>
        </div>
        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 flex items-center gap-10 hover:shadow-xl hover:shadow-emerald-50 transition-all border-l-[12px] border-l-emerald-600">
          <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
            <svg className="w-full h-full -rotate-90">
               <circle cx="56" cy="56" r="50" fill="transparent" stroke="#ecfdf5" strokeWidth="12" />
               <circle cx="56" cy="56" r="50" fill="transparent" stroke="#10b981" strokeWidth="12" strokeDasharray="314" strokeDashoffset={314 * (1 - (stats.indices.avg_supplier_performance.avg || 0)/100)} strokeLinecap="round" />
            </svg>
            <span className="absolute text-2xl font-black text-emerald-700">{Math.round(stats.indices.avg_supplier_performance.avg || 0)}%</span>
          </div>
          <div>
            <h4 className="text-xl font-black text-gray-900 tracking-tight">Performance de Fornecedores</h4>
            <p className="text-sm font-medium text-gray-400 mt-2 leading-relaxed">Métrica consolidada de prazos, conformidade e qualidade documental.</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-10">
             <h4 className="text-xl font-black text-gray-900 flex items-center gap-3">
                <TrendingUp size={24} className="text-blue-600" /> Evolução de Processos
             </h4>
             <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1 rounded-xl border border-gray-100">Últimos 12 meses</span>
          </div>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[...stats.monthly_evolution].reverse()}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 900}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 900}} />
                <Tooltip
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '16px' }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Aberturas" barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 flex flex-col items-center">
          <h4 className="text-xl font-black text-gray-900 mb-10 self-start">Distribuição de Status</h4>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-10 w-full space-y-4">
            {pieData.map((entry, index) => (
              <div key={entry.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-gray-100 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  <span className="text-xs font-black text-gray-600 uppercase tracking-widest">{entry.name}</span>
                </div>
                <span className="text-lg font-black text-gray-900">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
