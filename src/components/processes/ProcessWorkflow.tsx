import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Plus, Search, FileText, CheckCircle2, XCircle, Clock, AlertCircle } from "lucide-react";

export default function ProcessWorkflow() {
  const [processes, setProcesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/processes', {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => {
      setProcesses(data);
      setLoading(false);
    });
  }, []);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Approved': return <CheckCircle2 className="text-green-500" size={18} />;
      case 'Rejected': return <XCircle className="text-red-500" size={18} />;
      case 'Draft': return <Clock className="text-gray-400" size={18} />;
      default: return <AlertCircle className="text-blue-500" size={18} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Processos de Aprovação</h2>
          <p className="text-gray-500">Acompanhe o fluxo de aprovação e avaliação de parceiros.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <Plus size={20} /> Novo Processo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-12 text-gray-500">Carregando...</div>
        ) : processes.map(process => (
          <div key={process.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:border-blue-200 transition-all cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold text-blue-600 px-2 py-1 bg-blue-50 rounded-lg">{process.process_number}</span>
              <div className="flex items-center gap-1">
                {getStatusIcon(process.status)}
                <span className="text-xs font-bold text-gray-500">{process.status}</span>
              </div>
            </div>

            <h4 className="text-lg font-bold text-gray-900 mb-1">{process.entity_name}</h4>
            <p className="text-sm text-gray-500 mb-4">{process.type} • Prioridade {process.priority}</p>

            {process.result_percentage !== null && (
              <div className="mb-4">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span>Score Final</span>
                  <span>{Math.round(process.result_percentage)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${process.result_percentage >= 75 ? 'bg-green-500' : 'bg-amber-500'}`}
                    style={{ width: `${process.result_percentage}%` }}
                  ></div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center pt-4 border-t border-gray-50">
              <span className="text-xs text-gray-400">Aberto por {process.opener_name}</span>
              <Link to={`/processes/${process.id}`} className="text-sm font-bold text-blue-600 hover:underline">Ver Detalhes</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
