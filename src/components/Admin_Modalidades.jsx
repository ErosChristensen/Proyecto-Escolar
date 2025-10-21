import React, { useState, useEffect } from "react";
import NavAdmin from "./NavAdmin.jsx";
import defaultFoto from "../assets/img/EscudoEscuelaSinFondo.png";

function ModalidadesAdmin() {
  const [alumnos, setAlumnos] = useState([]);

  // ------------------- Fetch alumnos -------------------
  const fetchAlumnos = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/admin/modalidades/alumnos");
      const data = await res.json();
      setAlumnos(data);
    } catch (error) {
      console.error("Error cargando alumnos:", error);
    }
  };

  useEffect(() => {
    fetchAlumnos();
  }, []);

  // ------------------- Pildora editable -------------------
  const Pildora = React.memo(({ p, persistChange }) => {
    const [titulo, setTitulo] = useState(p.titulo ?? "");
    const [contenido, setContenido] = useState(p.contenido ?? "");

    useEffect(() => setTitulo(p.titulo ?? ""), [p.titulo]);
    useEffect(() => setContenido(p.contenido ?? ""), [p.contenido]);

    const handleBlurTitulo = () => {
      if (titulo !== (p.titulo ?? "")) persistChange(p.id, "titulo", titulo);
    };
    const handleBlurContenido = () => {
      if (contenido !== (p.contenido ?? "")) persistChange(p.id, "contenido", contenido);
    };

    return (
      <div className="border border-gray-300 rounded-xl sm:rounded-full px-3 py-2 sm:px-5 sm:py-3">
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          onBlur={handleBlurTitulo}
          className="w-full font-semibold text-sm sm:text-base bg-transparent border-none focus:outline-none text-left"
        />
        <textarea
          value={contenido}
          onChange={(e) => setContenido(e.target.value)}
          onBlur={handleBlurContenido}
          rows={2}
          className="w-full text-xs sm:text-sm bg-transparent mt-1 border-none focus:outline-none resize-none text-left"
        />
      </div>
    );
  });

  // ------------------- Estados y fotos -------------------
  const [mostrarProgramacion, setMostrarProgramacion] = useState(false);
  const [mostrarElectro, setMostrarElectro] = useState(false);

  const [fotoPerfil, setFotoPerfil] = useState(defaultFoto);
  const [fotosExtras, setFotosExtras] = useState([defaultFoto, defaultFoto, defaultFoto, defaultFoto]);

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) setFotoPerfil(URL.createObjectURL(file));
  };
  const handleFotoExtraChange = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFotosExtras((prev) => prev.map((f, i) => (i === index ? url : f)));
    }
  };

  // ------------------- Datos base -------------------
  const basePildorasProg = [
    { id: 0, titulo: "PROGRAMACIÓN", contenido: "" },
    { id: 1, titulo: "TÉCNICO/A EN PROGRAMACIÓN E INFORMÁTICA", contenido: "" },
    { id: 2, titulo: "PROGRAMACIÓN: LÓGICA QUE TRANSFORMA", contenido: "" },
    { id: 3, titulo: "INTRODUCCIÓN", contenido: "Aquí va la descripción de la modalidad de Programación. Este texto es editable." },
    { id: 4, titulo: "ALCANCE DEL TÍTULO", contenido: "Descripción del alcance del título en Programación, editable por el administrador." },
    { id: 5, titulo: "TALLERES PRINCIPALES", contenido: "Listado de talleres principales de la modalidad Programación." },
    { id: 6, titulo: "¿POR QUÉ ELEGIRLA?", contenido: "Motivos para elegir la modalidad de Programación." },
    { id: 7, titulo: "ELECCIÓN DE MODALIDAD", contenido: "Información sobre cómo elegir la modalidad de Programación." },
  ];

  const basePildorasElectro = [
    { id: 0, titulo: "ELECTROMECÁNICA", contenido: "" },
    { id: 1, titulo: "TÉCNICO/A ELECTROMECÁNICO", contenido: "" },
    { id: 2, titulo: "ELECTROMECÁNICA: FUERZA E INNOVACIÓN", contenido: "" },
    { id: 3, titulo: "INTRODUCCIÓN", contenido: "Aquí va la descripción de la modalidad de Electromecánica. Este texto es editable." },
    { id: 4, titulo: "ALCANCE DEL TÍTULO", contenido: "Descripción del alcance del título en Electromecánica, editable por el administrador." },
    { id: 5, titulo: "TALLERES PRINCIPALES", contenido: "Listado de talleres principales de la modalidad Electromecánica." },
    { id: 6, titulo: "¿POR QUÉ ELEGIRLA?", contenido: "Motivos para elegir la modalidad de Electromecánica." },
    { id: 7, titulo: "ELECCIÓN DE MODALIDAD", contenido: "Información sobre cómo elegir la modalidad de Electromecánica." },
  ];

  const [pildorasProg, setPildorasProg] = useState(basePildorasProg);
  const [pildorasElectro, setPildorasElectro] = useState(basePildorasElectro);

  // ------------------- Persistencia -------------------
  const persistChangeProg = (id, field, value) => {
    setPildorasProg((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };
  const persistChangeElectro = (id, field, value) => {
    setPildorasElectro((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  // ------------------- Guardar cambios al backend -------------------
// Guardar Programación
const guardarProgramacion = async () => {
  try {
    await fetch("http://localhost:3000/api/admin/modalidades/json/modalidad_1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pildorasProg),
    });
    alert("Modalidad Programación guardada ✅");
  } catch (error) {
    console.error("Error guardando Programación:", error);
    alert("Error guardando modalidad Programación ❌");
  }
};

// Guardar Electromecánica
const guardarElectromecanica = async () => {
  try {
    await fetch("http://localhost:3000/api/admin/modalidades/json/modalidad_2", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pildorasElectro),
    });
    alert("Modalidad Electromecánica guardada ✅");
  } catch (error) {
    console.error("Error guardando Electromecánica:", error);
    alert("Error guardando modalidad Electromecánica ❌");
  }
};


  // ------------------- UI helpers -------------------
  const toggleProgramacion = () => {
    setMostrarProgramacion(true);
    setMostrarElectro(false);
  };
  const toggleElectro = () => {
    setMostrarElectro(true);
    setMostrarProgramacion(false);
  };

  const botonPrincipalBase = "px-6 py-2 font-bold rounded-full transition w-full sm:w-auto border-2 text-center text-sm sm:text-base";
  const botonGuardar = "px-5 py-2 bg-orange-400 hover:bg-orange-300 text-white font-bold rounded-full transition w-full sm:w-auto text-sm sm:text-base";

  // ------------------- Bloque de modalidad -------------------
  const BloqueModalidad = ({ pildoras, persistChange, guardar }) => (
    <div className="border-2 border-orange-400 rounded-xl shadow-md p-4 sm:p-6 bg-white space-y-4">
      <div className="flex justify-center mb-4 sm:mb-6">
        <button className={botonGuardar} onClick={guardar}>GUARDAR</button>
      </div>

      <div className="flex flex-col items-center space-y-3 mb-6">
        <div className="relative">
          <img
            src={fotoPerfil}
            alt="Foto del administrador"
            className="w-28 h-28 xs:w-32 xs:h-32 sm:w-36 sm:h-36 object-cover rounded-2xl border-4 border-gray-400 shadow-md"
          />
          <label
            htmlFor="fotoPerfil"
            className="absolute bottom-0 right-0 bg-orange-400 text-white p-2 rounded-full cursor-pointer hover:bg-orange-300 transition text-sm sm:text-base"
            title="Cambiar foto"
          >
            📷
          </label>
          <input type="file" id="fotoPerfil" accept="image/*" onChange={handleFotoChange} className="hidden" />
        </div>
      </div>

      <div className="flex flex-col gap-3 w-full">
        {pildoras.map((p) => (
          <Pildora key={p.id} p={p} persistChange={persistChange} />
        ))}
      </div>
    </div>
  );

  // ------------------- ResponsesDisplay -------------------
  const ResponsesDisplay = ({ data }) => {
    const renderValue = (val) => {
      if (val === null || val === undefined)
        return <span className="text-gray-400 italic">— vacío —</span>;

      if (typeof val === "string" && val.length > 180) {
        return (
          <details className="bg-gray-50 p-3 rounded-md border border-gray-100">
            <summary className="cursor-pointer font-medium text-sm text-gray-800">
              {val.slice(0, 80)}...{" "}
              <span className="text-xs text-gray-500 ml-2">ver más</span>
            </summary>
            <div className="mt-2 text-sm text-gray-700 whitespace-pre-wrap">{val}</div>
          </details>
        );
      }

      if (Array.isArray(val)) {
        return (
          <div className="flex flex-wrap gap-2">
            {val.length === 0 ? (
              <span className="text-gray-400 italic">— vacío —</span>
            ) : (
              val.map((item, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 bg-orange-50 border border-orange-200 text-orange-800 rounded-full text-xs"
                >
                  {typeof item === "object" ? JSON.stringify(item) : String(item)}
                </span>
              ))
            )}
          </div>
        );
      }

      if (typeof val === "object") {
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {Object.entries(val).map(([k, v]) => (
              <div key={k} className="p-2 bg-white border border-gray-100 rounded-md shadow-sm">
                <div className="text-xs text-gray-500">{k}</div>
                <div className="mt-1 text-sm text-gray-800">{renderValue(v)}</div>
              </div>
            ))}
          </div>
        );
      }

      return <span className="text-sm text-gray-800">{String(val)}</span>;
    };

    let parsed = data;
    if (typeof data === "string") {
      try {
        parsed = JSON.parse(data);
      } catch (e) {}
    }

    if (!parsed || (typeof parsed === "object" && Object.keys(parsed).length === 0 && !Array.isArray(parsed))) {
      return <div className="text-gray-400 italic">Sin respuestas</div>;
    }

    if (Array.isArray(parsed) && parsed.every((it) => typeof it === "object")) {
      return (
        <div className="space-y-2">
          {parsed.map((item, i) => (
            <div key={i} className="p-3 bg-white border border-gray-100 rounded-lg shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {Object.entries(item).map(([k, v]) => (
                  <div key={k} className="flex flex-col">
                    <span className="text-xs text-gray-500">{k}</span>
                    <span className="text-sm text-gray-800">{renderValue(v)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (typeof parsed === "object") {
      return (
        <div className="space-y-2">
          {Object.entries(parsed).map(([k, v]) => (
            <div key={k} className="flex items-start gap-2 bg-white border border-gray-100 rounded-lg p-2 shadow-sm">
              <div className="flex-shrink-0">
                <div className="px-2 py-1 min-w-[60px] text-center rounded-md bg-orange-50 border border-orange-100 text-orange-600 text-[10px] font-semibold uppercase truncate">
                  {k}
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="mt-1 text-sm text-gray-800">{renderValue(v)}</div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    return <div className="text-sm text-gray-800">{String(parsed)}</div>;
  };

  return (
    <>
      <NavAdmin />
      <div className="pt-28 flex flex-col justify-center items-center min-h-screen bg-gray-100 px-3 sm:px-6 py-10 space-y-10">
        <div className="bg-white shadow-xl rounded-2xl p-4 sm:p-6 w-full max-w-5xl border-4 border-orange-400 space-y-6">
          <h2 className="text-xl sm:text-3xl font-bold text-center text-gray-800 mb-4 sm:mb-6">
            MODALIDADES
          </h2>

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-6 mb-4 sm:mb-6">
            <button
              onClick={toggleProgramacion}
              className={`${botonPrincipalBase} ${mostrarProgramacion
                ? "bg-orange-400 text-white border-orange-400"
                : "text-black border-orange-400 hover:bg-orange-400 hover:text-white"
                }`}
            >
              INFORMACIÓN DE PROGRAMACIÓN
            </button>
            <button
              onClick={toggleElectro}
              className={`${botonPrincipalBase} ${mostrarElectro
                ? "bg-orange-400 text-white border-orange-400"
                : "text-black border-orange-400 hover:bg-orange-400 hover:text-white"
                }`}
            >
              INFORMACIÓN DE ELECTROMECÁNICA
            </button>
          </div>

          {mostrarProgramacion && (
            <BloqueModalidad pildoras={pildorasProg} persistChange={persistChangeProg} guardar={guardarProgramacion} />
          )}
          {mostrarElectro && (
            <BloqueModalidad pildoras={pildorasElectro} persistChange={persistChangeElectro} guardar={guardarElectromecanica} />
          )}

          <div className="text-center text-md text-gray-500">
            Recuerde que los datos cargados en esta sección representan a la institución.
            Verifique su exactitud antes de publicar. Todo lo que se publique será visible para la comunidad educativa.
          </div>

          {/* ------------------- Tabla de registros ------------------- */}
          <div className="bg-white shadow-xl rounded-2xl border-4 border-orange-300 p-6 w-full max-w-5xl">
            <h3 className="text-xl font-bold mb-4 text-gray-800 text-center">
              Registros de alumnos por modalidad
            </h3>

            <table className="w-full border-collapse border border-gray-300 text-sm">
              <thead className="bg-orange-100">
                <tr>
                  <th className="border border-gray-300 px-3 py-2">Nombre</th>
                  <th className="border border-gray-300 px-3 py-2">Apellido</th>
                  <th className="border border-gray-300 px-3 py-2">Mail</th>
                  <th className="border border-gray-300 px-3 py-2">Modalidad elegida</th>
                  <th className="border border-gray-300 px-3 py-2">Respuestas</th>
                </tr>
              </thead>
              <tbody>
                {alumnos.length > 0 ? (
                  alumnos.map((alumno) => (
                    <tr key={alumno.id}>
                      <td className="border border-gray-300 px-3 py-2">{alumno.nombre}</td>
                      <td className="border border-gray-300 px-3 py-2">{alumno.apellido}</td>
                      <td className="border border-gray-300 px-3 py-2">{alumno.mail}</td>
                      <td className="border border-gray-300 px-3 py-2">{alumno.modalidad_elegida}</td>
                      <td className="border border-gray-300 px-3 py-2 align-top text-xs">
                        <div className="max-w-xs sm:max-w-md">
                          <ResponsesDisplay data={alumno.respuestas_formulario} />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-gray-500">
                      No hay registros disponibles.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </>
  );
}

export default ModalidadesAdmin;
