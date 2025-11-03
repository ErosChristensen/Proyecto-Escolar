// src/components/Modalidad_Electromecanica.jsx
import React, { useState } from "react";
import { useModalidades } from "../hooks/useModalidad";
import Modalidad_Electromecanica_Carrusel from "./Modalidad_Electromecanica_Carrusel.jsx";
import Modalidad_Info from "./Modalidad_Info.jsx";
import Modalidad_Electromecanica_Banner from "./Modalidad_Electromecanica_Banner.jsx";
export default function Modalidad_Electromecanica() {
  const { data, loading, error } = useModalidades(); // Trae todo el JSON
  const [selected, setSelected] = useState("introduccion");

  // Tomamos solo la modalidad_2
  const modalidadData = data?.modalidad_2;
  const info = modalidadData?.info || [];

  // Creamos un mapa dinámico para los botones y sus contenidos
  const textosMap = {
    introduccion: info?.find((item) => item.titulo.toUpperCase() === "INTRODUCCIÓN")?.contenido,
    alcance: info?.find((item) => item.titulo.toUpperCase() === "ALCANCE DEL TÍTULO")?.contenido,
    talleres: info?.find((item) => item.titulo.toUpperCase() === "TALLERES PRINCIPALES")?.contenido,
    porque: info?.find((item) => item.titulo.toUpperCase() === "¿POR QUÉ ELEGIRLA?")?.contenido,
  };

  if (loading) return <p className="text-gray-500 text-center py-6">Cargando modalidad...</p>;
  if (error) return <p className="text-red-500 text-center py-6">Error: {error}</p>;
  if (!modalidadData) return <p className="text-gray-500 text-center py-6">No se encontró la modalidad.</p>;

  return (
    <>
      <div className="flex flex-col items-center justify-center px-4 sm:px-8 md:px-10 py-16 sm:py-20 lg:py-24 bg-gray-50 text-gray-800">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-8 sm:mb-12 text-center text-green-700">
          {info?.[0]?.titulo || "ELECTROMECÁNICA"}
        </h1>

        {/* Contenedor principal */}
        <div className="flex flex-col md:flex-row w-full max-w-6xl gap-8 sm:gap-10 md:gap-12 lg:gap-16">
          {/* Botones laterales */}
          <div className="flex flex-col w-full md:w-1/3 space-y-3 sm:space-y-4">
            {Object.keys(textosMap).map((key) => (
              <button
                key={key}
                onClick={() => setSelected(key)}
                className={`py-3 sm:py-4 px-4 font-bold rounded-md border-2 transition text-sm sm:text-base md:text-lg ${
                  selected === key
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-gray-200 text-gray-600 border-green-600 hover:bg-gray-300"
                }`}
              >
                {key === "introduccion"
                  ? "INTRODUCCIÓN"
                  : key === "alcance"
                  ? "ALCANCE DEL TÍTULO"
                  : key === "talleres"
                  ? "TALLERES PRINCIPALES"
                  : "¿POR QUÉ ELEGIRLA?"}
              </button>
            ))}
          </div>

          {/* Texto descriptivo */}
          <div className="w-full md:w-2/3 text-gray-700 leading-relaxed text-justify text-sm sm:text-base md:text-lg bg-white p-4 sm:p-6 md:p-8 rounded-lg shadow-md">
            {textosMap[selected]}
          </div>
        </div>
      </div>

      {/* Secciones dinámicas */}
      <div className="w-full">
        <Modalidad_Info modalidad="modalidad_2" />
        <Modalidad_Electromecanica_Carrusel />
        <Modalidad_Electromecanica_Banner />

      </div>
    </>
  );
}
