import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, CheckCircle2, XCircle, AlertCircle, FileText, User, Shield } from "lucide-react";

export default function ProcessDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [process, setProcess] = useState<any>(null);
  const [scores, setScores] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/processes/${id}`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => {
      setProcess(data);
      setScores(data.criteria.map(c => ({
        criteria_id: c.criteria_id,
        score: c.score || 0,
        evidence: c.evidence || "",
        comments: c.comments || ""
      })));
      setLoading(false);
    });
  }, [id]);

  const handleScoreChange = (criteriaId, field, value) => {
    setScores(prev => prev.map(s => s.criteria_id === criteriaId ? { ...s, [field]: value } : s));
  };

  const handleSaveScores = async () => {
    const res = await fetch(`/api/processes/${id}/score`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ scores })
    });
    if (res.ok) {
       const updated = await res.json();
       setProcess({ ...process, result_percentage: updated.percentage, classification: updated.classification });
       alert("Pontuações salvas com sucesso!");
    }
  };

  const handleSubmit = async () => {
    await fetch(`/api/processes/${id}/submit`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
    navigate('/processes');
  };

  if (loading) return <div>Carregando processo...</div>;

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-500">
      <div className="flex justify-between items-center bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm">
        <div className="flex items-center gap-6">
          <button onClick={() => navigate(-1)} className="p-3 hover:bg-gray-50 rounded-2xl text-gray-400 border border-transparent hover:border-gray-100 transition-all">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">{process.entity_name}</h2>
            <div className="flex items-center gap-3 mt-1">
               <span className="text-xs font-black text-blue-600 bg-blue-50 px-2 py-1 rounded uppercase tracking-widest">{process.process_number}</span>
               <span className="text-gray-300">•</span>
               <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{process.type}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
           <button onClick={handleSaveScores} className="bg-white border border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-3 hover:bg-gray-50 transition-all shadow-sm">
             <Save size={20} /> Salvar Notas
           </button>
           <button onClick={handleSubmit} className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-sm flex items-center gap-3 hover:bg-blue-700 active:scale-95 transition-all shadow-xl shadow-blue-200">
             <CheckCircle2 size={20} /> Finalizar Análise
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
               <h3 className="text-xl font-black text-gray-900 mb-10 flex items-center gap-3">
                  <Shield size={24} className="text-blue-600" /> Critérios de Avaliação
               </h3>
               <div className="space-y-12">
                  {process.criteria.map((c) => (
                    <div key={c.id} className="space-y-6 group">
                       <div className="flex justify-between items-start">
                          <div className="flex-1">
                             <p className="text-sm font-black text-gray-900 group-hover:text-blue-600 transition-colors">{c.name}</p>
                             <p className="text-xs text-gray-400 mt-1 font-medium">{c.description}</p>
                          </div>
                          <div className="w-32">
                             <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Nota (0-10)</label>
                             <input
                               type="number"
                               min="0" max="10"
                               value={scores.find(s => s.criteria_id === c.criteria_id)?.score}
                               onChange={(e) => handleScoreChange(c.criteria_id, 'score', Number(e.target.value))}
                               className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-blue-600 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                             />
                          </div>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-1.5">
                             <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest ml-1">Evidências / Documentação</label>
                             <input
                               value={scores.find(s => s.criteria_id === c.criteria_id)?.evidence}
                               onChange={(e) => handleScoreChange(c.criteria_id, 'evidence', e.target.value)}
                               placeholder="Ex: Certidão validada no portal..."
                               className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-medium focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                             />
                          </div>
                          <div className="space-y-1.5">
                             <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest ml-1">Comentários do Analista</label>
                             <input
                               value={scores.find(s => s.criteria_id === c.criteria_id)?.comments}
                               onChange={(e) => handleScoreChange(c.criteria_id, 'comments', e.target.value)}
                               placeholder="Observações adicionais..."
                               className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-xs font-medium focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                             />
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         <div className="space-y-8">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
               <h4 className="text-lg font-black text-gray-900 mb-8">Resumo do Score</h4>
               <div className="flex flex-col items-center py-6 bg-gray-50 rounded-[32px] border border-gray-100">
                  <div className="text-5xl font-black text-blue-600">{Math.round(process.result_percentage || 0)}%</div>
                  <div className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-2">Conformidade Final</div>
               </div>
               <div className="mt-8 space-y-4">
                  <div className="flex justify-between items-center p-4 rounded-2xl bg-white border border-gray-50">
                     <span className="text-xs font-bold text-gray-500">Classificação</span>
                     <span className="text-xs font-black text-gray-900 uppercase tracking-widest">{process.classification || 'Pendente'}</span>
                  </div>
                  <div className="flex justify-between items-center p-4 rounded-2xl bg-white border border-gray-50">
                     <span className="text-xs font-bold text-gray-500">Estado Atual</span>
                     <span className="text-xs font-black text-blue-600 bg-blue-50 px-2 py-1 rounded uppercase tracking-widest">{process.status}</span>
                  </div>
               </div>
            </div>

            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
               <h4 className="text-lg font-black text-gray-900 mb-6">Informações Adicionais</h4>
               <div className="space-y-6">
                  <div>
                     <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Justificativa da Solicitação</label>
                     <p className="text-xs font-medium text-gray-600 leading-relaxed italic">"{process.justification}"</p>
                  </div>
                  <div>
                     <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1">Área Requisitante</label>
                     <p className="text-sm font-bold text-gray-900">{process.area || 'Não informada'}</p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                        <User size={16} />
                     </div>
                     <div>
                        <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Aberto por</p>
                        <p className="text-xs font-bold text-gray-900">{process.opener_name || 'Sistema'}</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
