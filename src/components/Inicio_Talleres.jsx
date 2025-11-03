import React from "react";
import { useNavigate } from "react-router-dom";
import { useInicio } from "../hooks/useInicio";
import Carpinteria from "../assets/img/herramientas.png";
import Herreria from "../assets/img/herreria.png";
import Electricidad from "../assets/img/enchufe.png";
import Hojalateria from "../assets/img/tuerca.png";

function Inicio_Talleres() {
  const { inicioData, loading } = useInicio();
  const navigate = useNavigate();

  if (loading)
    return <p className="text-center py-20 text-gray-600">Cargando...</p>;
  if (!inicioData)
    return <p className="text-center py-20 text-red-600">Error cargando talleres.</p>;

  const talleres = [
    { nombre: inicioData.taller_1, img: Carpinteria },
    { nombre: inicioData.taller_2, img: Herreria },
    { nombre: inicioData.taller_3, img: Electricidad },
    { nombre: inicioData.taller_4, img: Hojalateria },
  ];

  const handleClick = (index) => {
    // Redirige a Institucion pasando el índice del taller
    navigate("/institucion", { state: { selectedTallerIndex: index } });
  };

  return (
    <section className="bg-white text-center py-20 sm:py-24 px-6">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-green-800 mb-3">
        TALLERES
      </h2>
      <p className="text-gray-700 text-sm sm:text-base md:text-lg font-medium mb-10 max-w-2xl mx-auto">
        Desde primer año hasta tercer año los alumnos desarrollarán habilidades prácticas en los siguientes talleres:
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 justify-items-center">
        {talleres.map((taller, index) => (
          <div
            key={index}
            onClick={() => handleClick(index)}
            className="cursor-pointer flex flex-col items-center bg-transparent rounded-xl p-4 transition-all duration-300 w-full max-w-[180px] hover:scale-105"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center rounded-full bg-green-700 mb-3">
              <img
                src={taller.img}
                alt={taller.nombre}
                className="w-10 h-10 sm:w-12 sm:h-12"
              />
            </div>
            <p className="text-gray-800 font-bold text-base sm:text-lg">
              {taller.nombre}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Inicio_Talleres;
