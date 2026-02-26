import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Image as ImageIcon, X } from "lucide-react";

interface GalleryItem {
  id: number;
  url: string;
  caption?: string;
}

export default function Gallery() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => res.json())
      .then(setImages)
      .catch(console.error);
  }, []);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Galeria de Fotos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Momentos especiais da nossa comunidade de fé.
            </p>
          </motion.div>
        </div>

        {images.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <ImageIcon size={48} className="mx-auto mb-4 opacity-20" />
            <p>Nenhuma foto na galeria ainda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img, index) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="relative aspect-square cursor-pointer overflow-hidden rounded-2xl group"
                onClick={() => setSelectedImage(img)}
              >
                <img
                  src={img.url}
                  alt={img.caption || "Gallery Image"}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-medium text-sm px-4 text-center">{img.caption}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white"
          >
            <X size={32} />
          </button>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-5xl w-full"
          >
            <img
              src={selectedImage.url}
              alt={selectedImage.caption}
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
              referrerPolicy="no-referrer"
            />
            {selectedImage.caption && (
              <p className="text-white text-center mt-4 text-lg font-light italic">
                {selectedImage.caption}
              </p>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
}
