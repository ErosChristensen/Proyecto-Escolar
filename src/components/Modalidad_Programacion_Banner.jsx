// src/components/Modalidad_Programacion_Banner.jsx
import React from "react";
import Logo from "../assets/img/EscudoEscuelaSinFondo.png";
import { useModalidades } from "../hooks/useModalidad";

export default function Modalidad_Programacion_Banner() {
  const { data, loading, error } = useModalidades("modalidad_1");

  if (loading) return <p className="text-center py-6 text-gray-500">Cargando banner...</p>;
  if (error) return <p className="text-center py-6 text-red-500">Error: {error}</p>;
  if (!data) return <p className="text-center py-6 text-gray-500">No se encontró la modalidad.</p>;

  // Obtenemos el título principal y el subtítulo del info[2] del JSON
  const titulo = data?.info?.[2]?.titulo || "PROGRAMACIÓN: LÓGICA QUE TRANSFORMA";

  return (
    <div className="w-full bg-[#d28b4b] flex flex-col md:flex-row items-center justify-between gap-6 px-6 sm:px-10 md:px-20 py-8 md:py-12 mt-16 mb-20">
      {/* Logo a la izquierda */}
      <img
        src={Logo}
        alt="Logo Programación"
        className="w-24 sm:w-28 md:w-36 lg:w-40 h-auto object-contain"
      />

      {/* Texto a la derecha */}
      <h1 className="text-white text-center md:text-right text-2xl sm:text-3xl md:text-4xl font-extrabold leading-snug md:max-w-[60%]">
        {titulo}
      </h1>
    </div>
  );
}
  