// src/components/Modalidad_Electromecanica_Carrusel.jsx
import React, { useState, useEffect, useMemo } from "react";
import { useModalidades } from "../hooks/useModalidad";

const BACKEND_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function Modalidad_Electromecanica_Carrusel() {
  const { data, loading, error } = useModalidades();
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // ⚡️ Tomamos solo los datos de la modalidad 2
  const modalidadData = data?.modalidad_2;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const rawImages = isMobile
    ? modalidadData?.fotos?.carruselCelular || []
    : modalidadData?.fotos?.carruselDesktop || [];

  const images = useMemo(
    () =>
      rawImages
        .filter(Boolean)
        .map((p) => {
          if (p.startsWith("http")) return p;
          const base = BACKEND_BASE.replace(/\/$/, "");
          return p.startsWith("/") ? base + p : base + "/" + p;
        }),
    [rawImages]
  );

  useEffect(() => {
    if (!images.length) return;
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % images.length), 2500);
    return () => clearInterval(timer);
  }, [images.length]);

  if (loading)
    return <p className="text-gray-400 text-center py-6">Cargando imágenes...</p>;
  if (error)
    return <p className="text-red-500 text-center py-6">Error: {error}</p>;
  if (!images.length)
    return <p className="text-gray-400 text-center py-6">No hay imágenes disponibles.</p>;

  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  const handleNext = () =>
    setIndex((prev) => (prev + 1) % images.length);

  return (
    <div className="relative w-full p-6 max-w-6xl mx-auto mt-12 mb-12 overflow-hidden rounded-xl shadow-xl">
      <div className="relative w-full h-[40vh] sm:h-[50vh] md:h-[65vh] lg:h-[75vh] bg-gray-100">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`slide ${i + 1}`}
            onError={(e) =>
              (e.currentTarget.src = `${BACKEND_BASE}/uploads/placeholder.jpg`)
            }
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
              i === index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          />
        ))}

        {/* Botones */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-4 rounded-full shadow-2xl text-black text-2xl flex items-center justify-center transition-transform transform hover:scale-110"
        >
          ‹
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-4 rounded-full shadow-2xl text-black text-2xl flex items-center justify-center transition-transform transform hover:scale-110"
        >
          ›
        </button>
      </div>

      {/* Indicadores */}
      <div className="flex justify-center gap-3 mt-4">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-transform duration-200 ${
              i === index ? "bg-green-600 scale-125" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
