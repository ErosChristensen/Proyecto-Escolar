// src/components/Modalidad_Info.jsx
import React from "react";
import { useModalidades } from "../hooks/useModalidad";
import defaultFoto from "../assets/img/EscudoEscuelaSinFondo.png";

const BACKEND_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Recibe la modalidad exacta: "modalidad_1" o "modalidad_2"
export default function Modalidad_Info({ modalidad }) {
  const { data, loading, error } = useModalidades();

  // Obtenemos solo la modalidad que corresponde
  const modalidadData = data?.[modalidad];

  // Obtenemos el título principal (índice 1 según tu JSON)
  const titulo = modalidadData?.info?.[1]?.titulo || "";

  // Obtenemos la foto de fondo (fotoPerfil)
  const fotoPerfil = modalidadData?.fotos?.fotoPerfil;

  // Armamos la ruta completa del backend
  const backgroundImage =
    fotoPerfil && fotoPerfil !== ""
      ? fotoPerfil.startsWith("http")
        ? fotoPerfil
        : `${BACKEND_BASE}${fotoPerfil.startsWith("/") ? "" : "/"}${fotoPerfil}`
      : defaultFoto;

  if (loading)
    return <p className="text-white text-center py-6">Cargando información...</p>;
  if (error)
    return <p className="text-red-500 text-center py-6">Error: {error}</p>;

  return (
    <div
      className="relative w-full flex items-center justify-center md:justify-end text-white text-center md:text-right"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "70vh",
      }}
    >
      {/* Overlay oscuro para contraste */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Contenido del texto */}
      <div className="relative z-10 max-w-3xl px-6 sm:px-10 md:pr-24">
        <p className="text-base sm:text-lg md:text-xl mb-3">
          En el ciclo superior podés titularte como:
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold leading-snug drop-shadow-lg">
          {titulo}
        </h1>
      </div>
    </div>
  );
}
