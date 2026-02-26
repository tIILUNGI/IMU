import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Plus, Trash2, LogOut, Image as ImageIcon, Video as VideoIcon, X } from "lucide-react";

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"gallery" | "videos">("gallery");
  const [items, setItems] = useState<any[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({ url: "", title: "", caption: "", description: "" });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (data.success) {
      setIsLoggedIn(true);
      localStorage.setItem("admin-token", data.token);
    } else {
      alert("Senha incorreta!");
    }
  };

  const fetchData = async () => {
    const res = await fetch(`/api/${activeTab}`);
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    if (isLoggedIn) fetchData();
  }, [isLoggedIn, activeTab]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`/api/${activeTab}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    setFormData({ url: "", title: "", caption: "", description: "" });
    setShowAddModal(false);
    fetchData();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja excluir?")) {
      await fetch(`/api/${activeTab}/${id}`, { method: "DELETE" });
      fetchData();
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 w-full max-w-md"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-red-50 text-red-600 rounded-2xl">
              <Lock size={32} strokeWidth={1.5} />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center mb-8">Acesso Administrativo</h2>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none transition-all"
                placeholder="Digite a senha"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
            >
              Entrar
            </button>
          </form>
          <div className="mt-8 text-center">
            <a
              href="/"
              className="text-sm text-gray-400 hover:text-gray-600 transition-colors font-medium"
            >
              ← Voltar ao Site
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Painel de Controle</h1>
            <p className="text-gray-500">Gerencie o conteúdo do site da igreja</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setIsLoggedIn(false)}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 font-medium"
            >
              <LogOut size={20} /> Sair
            </button>
          </div>
        </div>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab("gallery")}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === "gallery" ? "bg-red-600 text-white shadow-lg" : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            <ImageIcon size={20} /> Galeria
          </button>
          <button
            onClick={() => setActiveTab("videos")}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
              activeTab === "videos" ? "bg-red-600 text-white shadow-lg" : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            <VideoIcon size={20} /> Vídeos
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold capitalize">{activeTab}</h2>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-all"
            >
              <Plus size={20} /> Adicionar Novo
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item.id} className="relative group rounded-2xl overflow-hidden border border-gray-100">
                {activeTab === "gallery" ? (
                  <img src={item.url} className="w-full aspect-video object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-full aspect-video bg-gray-900 flex items-center justify-center text-white">
                    <VideoIcon size={48} className="opacity-20" />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-bold truncate">{item.title || item.caption || "Sem título"}</h3>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="mt-4 flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-bold"
                  >
                    <Trash2 size={16} /> Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg relative"
            >
              <button
                onClick={() => setShowAddModal(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
              <h2 className="text-2xl font-bold mb-8">Adicionar {activeTab === "gallery" ? "Foto" : "Vídeo"}</h2>
              <form onSubmit={handleAdd} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">URL {activeTab === "gallery" ? "da Imagem" : "do Vídeo (YouTube/Vimeo)"}</label>
                  <input
                    required
                    type="url"
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 outline-none"
                    placeholder="https://..."
                  />
                </div>
                {activeTab === "gallery" ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Legenda</label>
                    <input
                      type="text"
                      value={formData.caption}
                      onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 outline-none"
                      placeholder="Descrição curta"
                    />
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Título</label>
                      <input
                        required
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 outline-none"
                        placeholder="Título do vídeo"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Descrição</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 outline-none"
                        placeholder="Breve descrição"
                      />
                    </div>
                  </>
                )}
                <button
                  type="submit"
                  className="w-full py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all"
                >
                  Salvar
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
