import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

import sampleImage from '../../assets/images/sample.png';
import inventoryImage from '../../assets/images/inventory.png';
import endBattleBossImage from '../../assets/images/end-battle-boss.png';
import battleBossImage from '../../assets/images/battle-boss.png';
import mapImage from '../../assets/images/world-map.png';

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  // Array con imágenes y videos
  const mediaItems = [
    { 
      type: 'image',
      src: sampleImage,
      alt: 'Sample Screenshot'
    },
    { 
      type: 'image',
      src: inventoryImage,
      alt: 'Inventario'
    },
    { 
      type: 'image',
      src: battleBossImage,
      alt: 'Batalla con Boss'
    },
    { 
      type: 'image',
      src: endBattleBossImage,
      alt: 'Fin de Batalla'
    },
    { 
      type: 'image',
      src: mapImage,
      alt: 'Mapa del Mundo'
    },
    { 
      type: 'video',
      src: 'https://drive.google.com/file/d/16BnTkiUzq8SUOJJr7BbfeRexoKoDpsPl/preview',
      alt: 'Mapa del Mundo'
    }
  ];

  const openModal = (index) => {
    setSelectedIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedIndex(null);
    document.body.style.overflow = 'unset';
  };

  const goToPrevious = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? mediaItems.length - 1 : prev - 1));
  };

  const goToNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === mediaItems.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e) => {
    if (selectedIndex === null) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') goToPrevious(e);
    if (e.key === 'ArrowRight') goToNext(e);
  };

  React.useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <section className="mb-32 px-4">
      <h3 className="text-3xl font-bold text-center mb-12 text-white">Galería</h3>
      
      {/* Grid de miniaturas */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
        {mediaItems.map((item, i) => (
          <div
            key={i}
            onClick={() => openModal(i)}
            className="group relative aspect-video rounded-xl bg-neutral-900 border border-neutral-800 overflow-hidden cursor-pointer hover:border-neutral-600 transition-all duration-300 hover:scale-105"
          >
              { item.type === 'image'?
                ( 
                  <Image
                    src={item.src}
                    alt={item.alt}
                    className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                    width={1920}
                    height={1080}
                  />
                ) : (
                  <iframe
                    src={item.src}
                    width="100%"
                    height="600"
                    allow="autoplay; encrypted-media"
                    class="max-w-full max-h-[80vh] rounded-lg shadow-2xl"
                  ></iframe>
                )
            }
            
            {/* Indicador de video */}
            {item.type === 'video' && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all">
                <div className="w-16 h-16 rounded-full bg-white bg-opacity-90 flex items-center justify-center">
                  <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-black border-b-8 border-b-transparent ml-1"></div>
                </div>
              </div>
            )}
            
            {/* Overlay con título */}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-white text-sm font-medium">{item.alt}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal de vista previa */}
      {selectedIndex !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-95 p-4 animate-fadeIn"
          onClick={closeModal}
        >
          {/* Botón cerrar */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white bg-opacity-10 hover:bg-opacity-20 transition-all"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Botón anterior */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 z-50 p-3 rounded-full bg-white bg-opacity-10 hover:bg-opacity-20 transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          {/* Botón siguiente */}
          <button
            onClick={goToNext}
            className="absolute right-4 z-50 p-3 rounded-full bg-white bg-opacity-10 hover:bg-opacity-20 transition-all"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Contenido del modal */}
          <div 
            className="max-w-6xl max-h-[90vh] w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
          { mediaItems[selectedIndex].type === 'image'?
                ( 
                  <Image
                    src={mediaItems[selectedIndex].src}
                    alt={mediaItems[selectedIndex].alt}
                    className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                    width={1920}
                    height={1080}
                  />
                ) : (
                  <iframe
                    src={mediaItems[selectedIndex].src}
                    width="100%"
                    height="600"
                    allow="autoplay; encrypted-media"
                    class="max-w-full max-h-[80vh] rounded-lg shadow-2xl"
                  ></iframe>
                )
            }
            {/* Título y contador */}
            <div className="mt-6 text-center">
              <p className="text-white text-xl font-semibold mb-2">
                {mediaItems[selectedIndex].alt}
              </p>
              <p className="text-neutral-400 text-sm">
                {selectedIndex + 1} / {mediaItems.length}
              </p>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </section>
  );
}