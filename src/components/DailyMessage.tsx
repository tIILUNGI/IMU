import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

export default function DailyMessage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrGenerateMessage = async () => {
      try {
        // 1. Try to get today's message from the server
        const res = await fetch("/api/daily-message");
        const data = await res.json();

        if (data.message) {
          setMessage(data.message);
          setLoading(false);
          return;
        }

        // 2. If not found, generate it on the client
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          throw new Error("API Key not found in environment");
        }

        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Escreva uma mensagem curta e inspiradora de fé para o dia de hoje, baseada nos ensinamentos cristãos metodistas. A mensagem deve ser em português e ter no máximo 300 caracteres.",
        });

        const generatedText = response.text || "Deus te abençoe hoje!";
        setMessage(generatedText);

        // 3. Save it to the server for other users
        await fetch("/api/daily-message", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: generatedText }),
        });

        setLoading(false);
      } catch (err) {
        console.error("Error in DailyMessage:", err);
        setMessage("Que a paz do Senhor esteja com você hoje.");
        setLoading(false);
      }
    };

    fetchOrGenerateMessage();
  }, []);

  return (
    <section className="py-16 bg-red-600 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <Quote size={48} className="mx-auto mb-6 opacity-50" />
          <h2 className="text-2xl md:text-3xl font-serif italic mb-6">
            Mensagem do Dia
          </h2>
          {loading ? (
            <div className="h-24 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
            </div>
          ) : (
            <p className="text-xl md:text-2xl leading-relaxed font-light">
              "{message}"
            </p>
          )}
          <div className="mt-8 text-sm uppercase tracking-widest opacity-70">
            Gerado por IA para sua inspiração
          </div>
        </motion.div>
      </div>
    </section>
  );
}
