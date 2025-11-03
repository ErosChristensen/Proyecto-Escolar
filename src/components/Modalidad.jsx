import React, { useState } from "react";
import Fondo from "../assets/img/InicioModalidades.png";
import Nav from "./Nav.jsx";
import Modalidad_Programacion from "./Modalidad_Programacion.jsx";
import Modalidad_Electromecanica from "./Modalidad_Electromecanica.jsx";
import AvisoModalidad from "./avisoModalidad";
import { useLocation } from "react-router-dom";

function Modalidad() {
  const location = useLocation();
  const [selected, setSelected] = useState(location.state?.selected || "");

  return (
    <>
      <Nav />

      <div
        className="relative w-full min-h-[72vh] md:min-h-[82vh] flex flex-col justify-center items-center text-white overflow-hidden"
        style={{
          backgroundImage: `url(${Fondo})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Capa oscura */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Contenido */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-8 py-16 sm:py-20 md:py-24 max-w-5xl transform -translate-y-4 sm:-translate-y-6 md:-translate-y-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 sm:mb-10 md:mb-14 leading-tight">
            MODALIDADES
          </h1>

          {/* Botones */}
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 w-full sm:w-auto justify-center">
            <button
              className={`w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 rounded-md text-base sm:text-lg md:text-xl font-bold shadow-md transition-all duration-300 ${
                selected === "electromecanica"
                  ? "bg-green-800 scale-105"
                  : "bg-green-600 hover:bg-green-700 hover:scale-105"
              }`}
              onClick={() => setSelected("electromecanica")}
            >
              ELECTROMECÁNICA
            </button>

            <button
              className={`w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 rounded-md text-base sm:text-lg md:text-xl font-bold shadow-md transition-all duration-300 ${
                selected === "programacion"
                  ? "bg-green-800 scale-105"
                  : "bg-green-600 hover:bg-green-700 hover:scale-105"
              }`}
              onClick={() => setSelected("programacion")}
            >
              PROGRAMACIÓN
            </button>
          </div>
        </div>
      </div>

      {/* Secciones dinámicas */}
      <div className="w-full">
        {selected === "programacion" && <Modalidad_Programacion />}
        {selected === "electromecanica" && <Modalidad_Electromecanica />}
      </div>
      <AvisoModalidad />
    </>
  );
}

export default Modalidad;
