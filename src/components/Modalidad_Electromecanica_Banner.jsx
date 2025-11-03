import React from "react";
import Logo from "../assets/img/EscudoEscuelaSinFondo.png";
import { useModalidades } from "../hooks/useModalidad";

function Modalidades_Electromecanica_Banner() {
  const { data, loading, error } = useModalidades("modalidad_2");

  if (loading) return <p className="text-gray-200 text-center py-10">Cargando...</p>;
  if (error) return <p className="text-red-500 text-center py-10">Error al cargar datos: {error}</p>;
  if (!data) return null;

  const bannerItem = data?.info?.find((item) => item.id === 2);

  return (
    <div className="w-full bg-[#d28b4b] flex flex-col md:flex-row items-center justify-center md:justify-between mb-20 px-6 sm:px-10 md:px-20 py-6 md:py-8 rounded-lg shadow-md">
      <img
        src={Logo}
        alt="Logo Electromecánica"
        className="w-24 sm:w-32 md:w-40 h-auto object-contain mb-4 md:mb-0"
      />

      <h1 className="text-white text-center md:text-right text-2xl sm:text-3xl md:text-4xl font-bold leading-snug">
        {bannerItem ? bannerItem.titulo : "ELECTROMECÁNICA"}
      </h1>
    </div>
  );
}

export default Modalidades_Electromecanica_Banner;
