import { useState, useEffect } from "react";
import { Settings, Plus, Edit2, Trash2, ToggleLeft, ToggleRight } from "lucide-react";

export default function CriteriaSettings() {
  const [criteria, setCriteria] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/criteria', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => {
      setCriteria(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Parametrização de Critérios</h2>
          <p className="text-gray-500">Defina os pesos e pontuações para aprovações e avaliações.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100">
          <Plus size={20} /> Novo Critério
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-bold">
              <th className="px-6 py-4">Código</th>
              <th className="px-6 py-4">Nome do Critério</th>
              <th className="px-6 py-4">Tipo Processo</th>
              <th className="px-6 py-4 text-center">Peso</th>
              <th className="px-6 py-4 text-center">Obrigatório</th>
              <th className="px-6 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500 font-medium">Carregando...</td></tr>
            ) : criteria.map(c => (
              <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-bold text-blue-600">{c.code}</td>
                <td className="px-6 py-4">
                  <div className="text-sm font-bold text-gray-900">{c.name}</div>
                  <div className="text-xs text-gray-500 truncate max-w-xs">{c.description}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-[10px] font-bold uppercase tracking-widest">{c.process_type}</span>
                </td>
                <td className="px-6 py-4 text-center font-bold text-gray-700">{c.weight}x</td>
                <td className="px-6 py-4 text-center">
                  {c.is_required ? (
                    <span className="text-blue-600 text-xs font-bold px-2 py-1 bg-blue-50 rounded">Sim</span>
                  ) : (
                    <span className="text-gray-400 text-xs font-bold px-2 py-1 bg-gray-50 rounded">Não</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right flex justify-end gap-3">
                  <button className="text-gray-400 hover:text-blue-600 p-1"><Edit2 size={16} /></button>
                  <button className="text-gray-400 hover:text-red-600 p-1"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
