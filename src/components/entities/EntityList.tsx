import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Plus, Search, Filter, MoreHorizontal, ExternalLink, ShieldCheck, User } from "lucide-react";

export default function EntityList({ type }: { type: 'Supplier' | 'Client' }) {
  const [entities, setEntities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSector, setFilterSector] = useState("");
  const [filterRisk, setFilterRisk] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch(`/api/entities?type=${type}`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => {
      setEntities(data);
      setLoading(false);
    });
  }, [type]);

  const sectors = [...new Set(entities.map(e => e.sector).filter(Boolean))];
  const risks = ['Low', 'Medium', 'High'];

  const filteredEntities = entities.filter(e => {
    const matchesSearch = e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (e.code && e.code.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSector = filterSector === "" || e.sector === filterSector;
    const matchesRisk = filterRisk === "" || e.final_risk_rating === filterRisk;
    return matchesSearch && matchesSector && matchesRisk;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">{type === 'Supplier' ? 'Fornecedores' : 'Clientes'}</h2>
          <p className="text-gray-500 font-medium mt-1">Gerencie sua base de {type === 'Supplier' ? 'parceiros de suprimentos' : 'clientes comerciais'}.</p>
        </div>
        <Link
          to="/entities/new"
          state={{ type }}
          className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-black flex items-center gap-2 hover:bg-blue-700 active:scale-95 transition-all shadow-xl shadow-blue-100"
        >
          <Plus size={22} /> Novo Registro
        </Link>
      </div>

      <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex flex-wrap gap-6 items-end bg-gray-50/30">
          <div className="flex-1 min-w-[300px] space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Pesquisa rápida</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Nome, razão social ou código..."
                className="w-full pl-12 pr-6 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="w-48 space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Sector</label>
            <select
              value={filterSector}
              onChange={(e) => setFilterSector(e.target.value)}
              className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-100 outline-none transition-all appearance-none"
            >
              <option value="">Todos</option>
              {sectors.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="w-48 space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Risco Final</label>
            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-blue-100 outline-none transition-all appearance-none"
            >
              <option value="">Qualquer</option>
              {risks.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black border-b border-gray-50">
                <th className="px-8 py-6">Entidade</th>
                <th className="px-8 py-6">Sector / Atividade</th>
                <th className="px-8 py-6">Identificação (NIF)</th>
                <th className="px-8 py-6">Estado</th>
                <th className="px-8 py-6">Risco Final</th>
                <th className="px-8 py-6 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={6} className="px-8 py-20 text-center font-black text-gray-300 text-lg uppercase tracking-widest">Carregando dados...</td></tr>
              ) : filteredEntities.length === 0 ? (
                <tr><td colSpan={6} className="px-8 py-20 text-center font-black text-gray-300 text-lg uppercase tracking-widest">Nenhum registro encontrado.</td></tr>
              ) : filteredEntities.map((entity) => (
                <tr key={entity.id} className="hover:bg-blue-50/30 transition-all group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                       <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-sm ${type === 'Supplier' ? 'bg-blue-500' : 'bg-indigo-500'}`}>
                          {entity.name.charAt(0)}
                       </div>
                       <div>
                          <div className="text-sm font-black text-gray-900 leading-tight group-hover:text-blue-700 transition-colors">{entity.name}</div>
                          <div className="text-xs font-bold text-gray-400 mt-0.5">{entity.code || `ID-${entity.id}`}</div>
                       </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-black text-gray-600 uppercase tracking-wider">{entity.sector || 'N/A'}</span>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-gray-500">{entity.tax_id || '-'}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                      entity.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                      entity.status === 'In Analysis' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {entity.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                       <div className={`w-2 h-2 rounded-full ${
                          entity.final_risk_rating === 'High' ? 'bg-red-500 animate-pulse' :
                          entity.final_risk_rating === 'Medium' ? 'bg-amber-500' :
                          entity.final_risk_rating === 'Low' ? 'bg-emerald-500' : 'bg-gray-200'
                       }`}></div>
                       <span className={`text-xs font-black uppercase tracking-widest ${
                          entity.final_risk_rating === 'High' ? 'text-red-600' :
                          entity.final_risk_rating === 'Medium' ? 'text-amber-600' :
                          entity.final_risk_rating === 'Low' ? 'text-emerald-600' : 'text-gray-400'
                       }`}>
                          {entity.final_risk_rating || 'Pendente'}
                       </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <Link to={`/entities/${entity.id}`} className="inline-flex items-center justify-center w-10 h-10 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-blue-600 hover:border-blue-200 hover:shadow-sm transition-all">
                      <ExternalLink size={18} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
