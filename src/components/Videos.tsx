import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Play, Video as VideoIcon } from "lucide-react";

interface VideoItem {
  id: number;
  url: string;
  title?: string;
  description?: string;
}

export default function Videos() {
  const [videos, setVideos] = useState<VideoItem[]>([]);

  useEffect(() => {
    fetch("/api/videos")
      .then((res) => res.json())
      .then(setVideos)
      .catch(console.error);
  }, []);

  return (
    <section id="videos" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Vídeos e Pregações
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Assista aos nossos cultos, pregações e momentos de louvor.
            </p>
          </motion.div>
        </div>

        {videos.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <VideoIcon size={48} className="mx-auto mb-4 opacity-20" />
            <p>Nenhum vídeo disponível ainda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group"
              >
                <div className="relative aspect-video bg-gray-900 flex items-center justify-center">
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute inset-0 flex items-center justify-center group-hover:bg-black/20 transition-all"
                  >
                    <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play size={32} fill="currentColor" />
                    </div>
                  </a>
                  {/* Placeholder for video thumbnail if we could extract it */}
                  <img
                    src={`https://picsum.photos/seed/video-${video.id}/640/360`}
                    alt={video.title}
                    className="w-full h-full object-cover opacity-60"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{video.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{video.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
