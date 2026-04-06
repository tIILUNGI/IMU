import { useState, useEffect } from "react";
import { BarChart3, TrendingUp, Users, Calendar, Download, Search, Filter } from "lucide-react";

export default function ReportsView() {
  const [evaluations, setEvaluations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState("");
  const [filterPeriod, setFilterPeriod] = useState("");

  useEffect(() => {
    fetch('/api/evaluations', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => {
      setEvaluations(data);
      setLoading(false);
    });
  }, []);

  const periods = [...new Set(evaluations.map(e => e.period).filter(Boolean))];

  const filteredEvaluations = evaluations.filter(e => {
    const matchesType = filterType === "" || e.type === filterType;
    const matchesPeriod = filterPeriod === "" || e.period === filterPeriod;
    return matchesType && matchesPeriod;
  });

  return (
    <div className="space-y-10 pb-20 animate-in fade-in duration-700">
      <div className="flex justify-between items-center bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Relatórios e Performance</h2>
          <p className="text-gray-500 font-medium mt-1">Ranking consolidado e detalhamento de avaliações por período.</p>
        </div>
        <button className="bg-white border border-gray-100 text-gray-700 px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-3 hover:bg-gray-50 active:scale-95 transition-all shadow-sm">
          <Download size={22} className="text-blue-600" /> Exportar Dados
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-blue-50 transition-all">
          <div className="flex justify-between items-center mb-10">
             <h4 className="text-xl font-black text-gray-900 flex items-center gap-3">
                <TrendingUp size={24} className="text-emerald-500" /> Top Fornecedores
             </h4>
             <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded uppercase tracking-widest">Performance</span>
          </div>
          <div className="space-y-8">
            {evaluations.filter(e => e.type === 'Performance').slice(0, 5).map((e, idx) => (
              <div key={e.id} className="flex items-center gap-6 group">
                <span className="w-10 h-10 rounded-2xl bg-gray-50 text-gray-400 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center font-black text-sm transition-all shadow-sm">#{idx+1}</span>
                <div className="flex-1">
                  <p className="text-sm font-black text-gray-900 group-hover:text-blue-600 transition-colors">{e.entity_name}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">{e.period}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-emerald-600">{Math.round(e.percentage)}%</p>
                  <p className="text-[8px] uppercase font-black text-emerald-400 tracking-widest">{e.classification}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-indigo-50 transition-all">
          <div className="flex justify-between items-center mb-10">
             <h4 className="text-xl font-black text-gray-900 flex items-center gap-3">
                <Users size={24} className="text-indigo-500" /> Satisfação de Clientes
             </h4>
             <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2 py-1 rounded uppercase tracking-widest">Feedback</span>
          </div>
          <div className="space-y-8">
            {evaluations.filter(e => e.type === 'Satisfaction').slice(0, 5).map((e, idx) => (
              <div key={e.id} className="flex items-center gap-6 group">
                <span className="w-10 h-10 rounded-2xl bg-gray-50 text-gray-400 group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center font-black text-sm transition-all shadow-sm">#{idx+1}</span>
                <div className="flex-1">
                  <p className="text-sm font-black text-gray-900 group-hover:text-indigo-600 transition-colors">{e.entity_name}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">{e.product_service || 'Geral'}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-indigo-600">{Math.round(e.percentage)}%</p>
                  <p className="text-[8px] uppercase font-black text-indigo-400 tracking-widest">{e.classification}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-10 border-b border-gray-50 flex flex-wrap justify-between items-center bg-gray-50/20 gap-8">
          <h4 className="text-xl font-black text-gray-900 tracking-tight">Histórico Consolidado</h4>

          <div className="flex flex-wrap gap-6 items-center">
             <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
                <Filter size={18} className="text-gray-400 ml-2" />
                <select
                   value={filterType}
                   onChange={(e) => setFilterType(e.target.value)}
                   className="px-4 py-2 bg-transparent text-sm font-black text-gray-700 outline-none appearance-none border-none"
                >
                   <option value="">Todos os Tipos</option>
                   <option value="Performance">Performance</option>
                   <option value="Satisfaction">Satisfação</option>
                </select>
             </div>

             <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm">
                <Calendar size={18} className="text-gray-400 ml-2" />
                <select
                   value={filterPeriod}
                   onChange={(e) => setFilterPeriod(e.target.value)}
                   className="px-4 py-2 bg-transparent text-sm font-black text-gray-700 outline-none appearance-none border-none"
                >
                   <option value="">Qualquer Período</option>
                   {periods.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
             </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black border-b border-gray-50">
                <th className="px-10 py-8">Data</th>
                <th className="px-10 py-8">Entidade Avaliada</th>
                <th className="px-10 py-8">Categoria</th>
                <th className="px-10 py-8">Responsável</th>
                <th className="px-10 py-8">Score Final</th>
                <th className="px-10 py-8 text-right">Decisão</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredEvaluations.length === 0 ? (
                 <tr><td colSpan={6} className="px-10 py-20 text-center font-black text-gray-300 text-lg uppercase tracking-widest">Sem resultados para os filtros selecionados.</td></tr>
              ) : filteredEvaluations.map(e => (
                <tr key={e.id} className="hover:bg-blue-50/20 transition-all group">
                  <td className="px-10 py-8 text-sm font-bold text-gray-400">{new Date(e.created_at).toLocaleDateString('pt-BR')}</td>
                  <td className="px-10 py-8 text-sm font-black text-gray-900 group-hover:text-blue-700 transition-colors">{e.entity_name}</td>
                  <td className="px-10 py-8">
                     <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                        e.type === 'Performance' ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'
                     }`}>{e.type}</span>
                  </td>
                  <td className="px-10 py-8 text-sm font-bold text-gray-500">{e.evaluator_name}</td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-3">
                       <span className={`text-sm font-black ${
                          e.percentage >= 90 ? "text-emerald-600" :
                          e.percentage >= 75 ? "text-blue-600" :
                          "text-amber-600"
                       }`}>{Math.round(e.percentage)}%</span>
                       <div className="flex-1 w-12 h-1 bg-gray-100 rounded-full hidden lg:block overflow-hidden">
                          <div
                             className={`h-full rounded-full ${
                                e.percentage >= 90 ? "bg-emerald-500" :
                                e.percentage >= 75 ? "bg-blue-500" :
                                "bg-amber-500"
                             }`}
                             style={{ width: `${e.percentage}%` }}
                          ></div>
                       </div>
                    </div>
                  </td>
                  <td className="px-10 py-8 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest">{e.recommended_action || "Manter"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
