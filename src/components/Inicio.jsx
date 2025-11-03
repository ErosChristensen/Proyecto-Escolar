// src/components/Inicio.jsx
import React from "react";
import Inicio_Principal from "./Inicio_Principal";
import Inicio_Novedades from "./Inicio_Novedades";
import Inicio_Talleres from "./Inicio_Talleres";
import Inicio_Modalidades from "./Inicio_Modalidades";
import Inicio_Banner from "./Inicio_Banner";
import Inicio_Preguntas from "./Inicio_Preguntas";
import Aviso from "./aviso";

function Inicio() {
  return (
    <>
      <Inicio_Principal />
      <Aviso />
      <Inicio_Novedades />
      <Inicio_Modalidades />
      <Inicio_Talleres />
      <Inicio_Banner />
      <Inicio_Preguntas />
    </>
  );
}

export default Inicio;
