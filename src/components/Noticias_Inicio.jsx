import React from "react";
import Nav from "../components/Nav.jsx";
import Noticias_Contenido from "./Noticias_Contenido.jsx";

function Noticias_Inicio() {
  return (
    <>
      <div className="w-full relative">
        {/* Nav arriba */}
        <div className="relative z-50">
          <Nav />
        </div>

        {/* HERO: comienza justo debajo del Nav -> ajusta mt-[64px] si tu Nav es otra altura */}
        <section className="relative bg-[#0a501a] text-white overflow-visible">
          {/* Contenido centrado dentro del bloque verde.
              Cambia h-[460px] para hacer el bloque más/menos alto. */}
          <div className="flex items-center justify-center h-[250px] mb-20 ">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              NOTICIAS
            </h1>
          </div>
        </section>
      </div>

      {/* separador: quité estilos inline. -mt-8 mantiene la superposición suave */}
      <div className="-mt-8">
        <Noticias_Contenido />
      </div>
    </>
  );
}

export default Noticias_Inicio;
