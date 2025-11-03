import React, { useState, useEffect, useCallback } from "react";
import NavAdmin from "./NavAdmin.jsx";
import defaultFoto from "../assets/img/EscudoEscuelaSinFondo.png";
import toast, { Toaster } from "react-hot-toast";
import PrivateRouteAdmin from "./PrivateRouteAdmin.jsx";
import axios from "axios";
const BACKENDURL = import.meta.env.VITE_BACKENDURL || "http://localhost:3000";

function ModalidadesAdmin() {
  const toastConfirm = (message) => {
    return new Promise((resolve) => {
      toast(
        (t) => (
          <div className="flex flex-col gap-4 items-center justify-center p-4">
            <span className="text-base sm:text-lg text-center">{message}</span>
            <div className="flex justify-center gap-4 mt-3">
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(true);
                }}
                className="px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition font-semibold"
              >
                Sí
              </button>
              <button
                onClick={() => {
                  toast.dismiss(t.id);
                  resolve(false);
                }}
                className="px-6 py-2 bg-gray-300 text-gray-800 rounded-full hover:bg-gray-400 transition font-semibold"
              >
                No
              </button>
            </div>
          </div>
        ),
        {
          duration: Infinity,
          style: {
            minWidth: "320px",
            maxWidth: "90vw",
            borderRadius: "14px",
            padding: "1rem",
            textAlign: "center",
          },
          position: "top-center",
        }
      );
    });
  };

  const token = localStorage.getItem("token");

  const [alumnos, setAlumnos] = useState([]);
  const [pildorasProg, setPildorasProg] = useState([]);
  const [pildorasElectro, setPildorasElectro] = useState([]);
  const [fotosProg, setFotosProg] = useState({ fotoPerfil: null, carruselDesktop: [], carruselCelular: [] });
  const [fotosElectro, setFotosElectro] = useState({ fotoPerfil: null, carruselDesktop: [], carruselCelular: [] });
  const [mostrarProgramacion, setMostrarProgramacion] = useState(false);
  const [mostrarElectro, setMostrarElectro] = useState(false);
  const [pendingChanges, setPendingChanges] = useState({ modalidad_1: {}, modalidad_2: {} });

  // ---------- Cargar alumnos ----------
  useEffect(() => {
    const fetchAlumnos = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/admin/modalidades/alumnos", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAlumnos(res.data);
      } catch (error) {
        console.error("Error cargando alumnos:", error);
        toast.error("No autorizado o error al cargar alumnos");
      }
    };
    fetchAlumnos();
  }, [token]);

  // ---------- Cargar modalidades.json ----------
  const fetchModalidadesJson = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/admin/modalidades/json", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = res.data;

      if (data.modalidad_1) {
        if (Array.isArray(data.modalidad_1)) setPildorasProg(data.modalidad_1);
        else if (data.modalidad_1.info) setPildorasProg(data.modalidad_1.info);

        if (data.modalidad_1?.fotos) {
          const fotosM1 = {
            fotoPerfil: data.modalidad_1.fotos.fotoPerfil || null,
            carruselDesktop: data.modalidad_1.fotos.carruselDesktop || Array(4).fill(null),
            carruselCelular: data.modalidad_1.fotos.carruselCelular || Array(4).fill(null)
          };
          setFotosProg(fotosM1);
          setTempFotos(prev => ({ ...prev, modalidad_1: fotosM1 }));
        }
      }

      if (data.modalidad_2) {
        if (Array.isArray(data.modalidad_2)) setPildorasElectro(data.modalidad_2);
        else if (data.modalidad_2.info) setPildorasElectro(data.modalidad_2.info);

        if (data.modalidad_2?.fotos) {
          const fotosM2 = {
            fotoPerfil: data.modalidad_2.fotos.fotoPerfil || null,
            carruselDesktop: data.modalidad_2.fotos.carruselDesktop || Array(4).fill(null),
            carruselCelular: data.modalidad_2.fotos.carruselCelular || Array(4).fill(null)
          };
          setFotosElectro(fotosM2);
          setTempFotos(prev => ({ ...prev, modalidad_2: fotosM2 }));
        }
      }
    } catch (err) {
      console.error("Error cargando modalidades.json:", err);
      toast.error("Error cargando datos de modalidades");
    }
  }, [token]);

  useEffect(() => {
    fetchModalidadesJson();
  }, [fetchModalidadesJson]);

  // ---------- Pildora component ----------
  const Pildora = React.memo(({ p, modalidadKey, persistLocalChange }) => {
    const hasContenido = Object.prototype.hasOwnProperty.call(p, "contenido");
    const [titulo, setTitulo] = useState(p.titulo ?? "");
    const [contenido, setContenido] = useState(p.contenido ?? "");

    useEffect(() => setTitulo(p.titulo ?? ""), [p.titulo]);
    useEffect(() => setContenido(p.contenido ?? ""), [p.contenido]);
    useEffect(() => setTitulo(p.titulo ?? ""), [p.titulo]);
    useEffect(() => setContenido(p.contenido ?? ""), [p.contenido]);

    const handleBlurTitulo = () => {
      if (titulo !== (p.titulo ?? "")) persistLocalChange(p.id, "titulo", titulo, modalidadKey);
    };
    const handleBlurContenido = () => {
      if (contenido !== (p.contenido ?? "")) persistLocalChange(p.id, "contenido", contenido, modalidadKey);
    };

    return (
      <div className="border border-gray-300 rounded-xl sm:rounded-full px-3 py-2 sm:px-5 sm:py-3">
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          onBlur={handleBlurTitulo}
          disabled={hasContenido}
          className={`w-full font-semibold text-sm sm:text-base bg-transparent border-none focus:outline-none text-left ${hasContenido ? "opacity-60" : ""}`}
        />
        {hasContenido && (
          <textarea
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
            onBlur={handleBlurContenido}
            rows={3}
            className="w-full text-xs sm:text-sm bg-transparent mt-1 border-none focus:outline-none resize-none text-left"
          />
        )}
      </div>
    );
  });

  // ---------- Persistir cambios locales ----------
  const persistLocalChange = (id, campo, valor, modalidadKey) => {
    setPendingChanges(prev => {
      const copy = { ...prev };
      if (!copy[modalidadKey]) copy[modalidadKey] = {};
      copy[modalidadKey][id] = { campo, valor };
      return copy;
    });

    if (modalidadKey === "modalidad_1") setPildorasProg(prev => prev.map(p => p.id === id ? { ...p, [campo]: valor } : p));
    else setPildorasElectro(prev => prev.map(p => p.id === id ? { ...p, [campo]: valor } : p));
  };

  // ---------- Guardar cambios ----------
  const handleGuardarModalidad = async (modalidadKey) => {
    const confirm = await toastConfirm(
      `¿Deseas guardar los cambios realizados en ${modalidadKey === "modalidad_1" ? "Programación" : "Electromecánica"}?`
    );
    if (!confirm) return toast("Acción cancelada", { icon: "❌" });

    const changesObj = { ...pendingChanges[modalidadKey] };
    const entries = Object.entries(changesObj);
    if (!entries.length)
      return toast("No hay cambios para guardar", { icon: "ℹ️" });

    toast.loading("Guardando cambios...", { id: "guardando" });

    try {
      const promises = entries.map(async ([idStr, { campo, valor }]) => {
        const res = await fetch(
          `http://localhost:3000/api/admin/modalidades/json/${modalidadKey}/item/${idStr}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ campo, valor }),
          }
        );
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err?.error || "Error actualizando ítem");
        }
        return res.json();
      });

      await Promise.all(promises);
      setPendingChanges((prev) => ({ ...prev, [modalidadKey]: {} }));

      toast.dismiss("guardando");
      toast.success("Cambios guardados correctamente", {
        duration: 3000,
        style: { minWidth: "250px" },
      });

      await fetchModalidadesJson();
    } catch (err) {
      console.error("Error guardando cambios:", err);
      toast.dismiss("guardando");
      toast.error(`Error al guardar cambios: ${err.message}`, {
        duration: 4000,
        style: { minWidth: "250px" },
      });
    }
  };

  const toggleProgramacion = () => {
    setMostrarProgramacion(prev => !prev);
    setMostrarElectro(false);
  };
  const toggleElectro = () => {
    setMostrarElectro(prev => !prev);
    setMostrarProgramacion(false);
  };

  // 👉 Función para guardar los cambios
  const handleGuardar = async (tipo) => {
    const dataToSend =
      tipo === "programacion" ? pildorasProg : pildorasElectro;

    try {
      const res = await fetch("http://localhost:3000/api/admin/modalidades/guardar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipo, data: dataToSend }),
      });

      if (!res.ok) throw new Error("Error en la respuesta del servidor");
      const result = await res.json();

      toast.success(`Cambios en ${tipo.toUpperCase()} guardados con éxito ✨`, {
        style: {
          borderRadius: "12px",
          background: "#333",
          color: "#fff",
          padding: "14px 20px",
          fontWeight: "600",
        },
        iconTheme: {
          primary: "#f97316",
          secondary: "#fff",
        },
      });
    } catch (error) {
      console.error("Error al guardar:", error);
      toast.error("Hubo un error al guardar los cambios 😢", {
        style: {
          borderRadius: "12px",
          background: "#fff",
          color: "#ff3333",
          padding: "14px 20px",
          fontWeight: "600",
          border: "2px solid #ff3333",
        },
      });
    }
  };

  // ---------- Manejo de imágenes ----------
  const [tempFotos, setTempFotos] = useState({
    modalidad_1: { fotoPerfil: null, carruselDesktop: [], carruselCelular: [] },
    modalidad_2: { fotoPerfil: null, carruselDesktop: [], carruselCelular: [] },
  });

  const handleFotoPerfilSelect = (modalidadKey, e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);

    setTempFotos(prev => ({
      ...prev,
      [modalidadKey]: { ...prev[modalidadKey], fotoPerfil: { file, url } }
    }));

    modalidadKey === "modalidad_1"
      ? setFotosProg(prev => ({ ...prev, fotoPerfil: url }))
      : setFotosElectro(prev => ({ ...prev, fotoPerfil: url }));
  };

  const handleCarruselSelect = (modalidadKey, tipo, index, e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);

    setTempFotos(prev => {
      const arrKey = tipo === "desktop" ? "carruselDesktop" : "carruselCelular";
      const arrPrev = [...(prev[modalidadKey][arrKey] || [])];
      arrPrev[index] = { file, url };
      return { ...prev, [modalidadKey]: { ...prev[modalidadKey], [arrKey]: arrPrev } };
    });

    const arrKey = tipo === "desktop" ? "carruselDesktop" : "carruselCelular";
    if (modalidadKey === "modalidad_1") {
      const arrUI = [...(fotosProg[arrKey] || Array(4).fill(defaultFoto))];
      arrUI[index] = url;
      setFotosProg(prev => ({ ...prev, [arrKey]: arrUI }));
    } else {
      const arrUI = [...(fotosElectro[arrKey] || Array(4).fill(defaultFoto))];
      arrUI[index] = url;
      setFotosElectro(prev => ({ ...prev, [arrKey]: arrUI }));
    }
  };

  const handleGuardarFotos = async (modalidadKey) => {
    const confirm = await toastConfirm(`¿Deseas guardar las imágenes de ${modalidadKey === "modalidad_1" ? "Programación" : "Electromecánica"}?`);
    if (!confirm) return toast("Acción cancelada", { icon: "❌" });

    const temp = tempFotos[modalidadKey];
    if (!temp.fotoPerfil && !temp.carruselDesktop.length && !temp.carruselCelular.length) {
      return toast("No hay cambios en imágenes para guardar", { icon: "ℹ️" });
    }

    const formData = new FormData();
    if (temp.fotoPerfil) formData.append("fotoPerfil", temp.fotoPerfil.file);
    temp.carruselDesktop.forEach(f => f?.file && formData.append("carruselDesktop", f.file));
    temp.carruselCelular.forEach(f => f?.file && formData.append("carruselCelular", f.file));

    toast.loading("Subiendo imágenes...", { id: "upload" });

    try {
      const res = await fetch(`http://localhost:3000/api/admin/modalidades/upload/${modalidadKey}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Error subiendo imágenes");

      const fotosPrev = modalidadKey === "modalidad_1" ? fotosProg : fotosElectro;
      const newFotos = {
        fotoPerfil: temp.fotoPerfil ? json.paths.fotoPerfil : fotosPrev.fotoPerfil,
        carruselDesktop: fotosPrev.carruselDesktop ? [...fotosPrev.carruselDesktop] : Array(4).fill(defaultFoto),
        carruselCelular: fotosPrev.carruselCelular ? [...fotosPrev.carruselCelular] : Array(4).fill(defaultFoto)
      };

      temp.carruselDesktop.forEach((f, idx) => {
        if (f) newFotos.carruselDesktop[idx] = json.paths.carruselDesktop?.shift() || newFotos.carruselDesktop[idx];
      });
      temp.carruselCelular.forEach((f, idx) => {
        if (f) newFotos.carruselCelular[idx] = json.paths.carruselCelular?.shift() || newFotos.carruselCelular[idx];
      });

      const resPut = await fetch(`http://localhost:3000/api/admin/modalidades/json/${modalidadKey}/fotos`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(newFotos),
      });
      if (!resPut.ok) {
        const err = await resPut.json();
        throw new Error(err?.error || "Error guardando rutas en JSON");
      }

      toast.dismiss("upload");
      toast.success("Imágenes guardadas correctamente ✅");

      modalidadKey === "modalidad_1" ? setFotosProg(newFotos) : setFotosElectro(newFotos);
      setTempFotos(prev => ({ ...prev, [modalidadKey]: { fotoPerfil: null, carruselDesktop: [], carruselCelular: [] } }));

    } catch (err) {
      console.error("[ERROR GUARDAR IMÁGENES]", err);
      toast.dismiss("upload");
      toast.error(`Error guardando imágenes: ${err.message}`);
    }
  };

  // ---------- BloqueModalidad ----------
  const BloqueModalidad = ({ modalidadKey, pildoras, fotos }) => (
    <div className="border-2 border-orange-400 rounded-xl shadow-md p-4 sm:p-6 bg-white space-y-4">
      <div className="flex justify-center mb-4 sm:mb-6">
        <button
          onClick={() => handleGuardarModalidad(modalidadKey)}
          className="px-5 py-2 bg-orange-400 hover:bg-orange-300 text-white font-bold rounded-full transition w-full sm:w-auto text-sm sm:text-base"
        >
          GUARDAR
        </button>
        <button
          onClick={() => handleGuardarFotos(modalidadKey)}
          className="px-5 py-2 bg-green-500 hover:bg-green-400 text-white font-bold rounded-full transition w-full sm:w-auto text-sm sm:text-base ml-2"
        >
          GUARDAR IMÁGENES
        </button>
      </div>

      <div className="flex flex-col items-center space-y-3 mb-6">
        <div className="relative">
          <img
            src={
              fotos?.fotoPerfil
                ? fotos.fotoPerfil.startsWith("http")
                  ? fotos.fotoPerfil
                  : BACKENDURL + fotos.fotoPerfil
                : defaultFoto
            }
            alt="Foto de modalidad"
            className="w-28 h-28 xs:w-32 xs:h-32 sm:w-36 sm:h-36 object-cover rounded-2xl border-4 border-gray-400 shadow-md"
          />

          <label
            htmlFor={`${modalidadKey}_fotoPerfil`}
            className="px-4 absolute bottom-0 right-0 bg-orange-400 text-white p-2 rounded-full cursor-pointer hover:bg-orange-300 transition text-sm sm:text-base"
            title="Cambiar foto"
          >
            +
          </label>
          <input
            type="file"
            id={`${modalidadKey}_fotoPerfil`}
            accept="image/*"
            onChange={(e) => handleFotoPerfilSelect(modalidadKey, e)}
            className="hidden"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 w-full">
        {pildoras.map((p) => (
          <Pildora key={p.id} p={p} modalidadKey={modalidadKey} persistLocalChange={persistLocalChange} />
        ))}
      </div>

      <h4 className="font-semibold mt-4 mb-2">Imágenes del carrusel (desktop)</h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 justify-items-center gap-3">
        {(fotos?.carruselDesktop || Array(4).fill(defaultFoto)).map((foto, index) => (
          <div key={index} className="relative">
            <img
              src={
                foto
                  ? foto.startsWith("http")
                    ? foto
                    : BACKENDURL + foto
                  : defaultFoto
              }
              alt={`Carrusel desktop ${index + 1}`}
              className="w-20 h-20 xs:w-24 xs:h-24 object-cover rounded-2xl border-4 border-gray-400 shadow-md"
            />

            <label
              htmlFor={`${modalidadKey}_carruselDesktop_${index}`}
              className="px-4 absolute bottom-0 right-0 bg-orange-400 text-white p-2 rounded-full cursor-pointer hover:bg-orange-300 transition text-sm sm:text-base"
              title="Cambiar imagen"
            >
              +
            </label>
            <input
              type="file"
              id={`${modalidadKey}_carruselDesktop_${index}`}
              accept="image/*"
              onChange={(e) => handleCarruselSelect(modalidadKey, "desktop", index, e)}
              className="hidden"
            />
          </div>
        ))}
      </div>

      <h4 className="font-semibold mt-4 mb-2">Imágenes del carrusel (celular)</h4>
      <div className="grid grid-cols-2 sm:grid-cols-4 justify-items-center gap-3">
        {(fotos?.carruselCelular || Array(4).fill(defaultFoto)).map((foto, index) => (
          <div key={index} className="relative">
            <img
              src={
                foto
                  ? foto.startsWith("http")
                    ? foto
                    : BACKENDURL + foto
                  : defaultFoto
              }
              alt={`Carrusel celular ${index + 1}`}
              className="w-20 h-20 xs:w-24 xs:h-24 object-cover rounded-2xl border-4 border-gray-400 shadow-md"
            />

            <label
              htmlFor={`${modalidadKey}_carruselCelular_${index}`}
              className="px-4 absolute bottom-0 right-0 bg-orange-400 text-white p-2 rounded-full cursor-pointer hover:bg-orange-300 transition text-sm sm:text-base"
              title="Cambiar imagen"
            >
              +
            </label>
            <input
              type="file"
              id={`${modalidadKey}_carruselCelular_${index}`}
              accept="image/*"
              onChange={(e) => handleCarruselSelect(modalidadKey, "celular", index, e)}
              className="hidden"
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <NavAdmin />
      <Toaster position="top-right" />
      <div className="pt-28 flex flex-col justify-center items-center min-h-screen bg-gray-100 px-3 sm:px-6 py-10 space-y-10">
        <div className="bg-white shadow-xl rounded-2xl p-4 sm:p-6 w-full max-w-5xl border-4 border-orange-400 space-y-6">
          <h2 className="text-xl sm:text-3xl font-bold text-center text-gray-800 mb-4 sm:mb-6"> MODALIDADES </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-6 mb-4 sm:mb-6">
            <button onClick={toggleProgramacion} className={`px-6 py-2 font-bold rounded-full transition w-full sm:w-auto border-2 text-center text-sm sm:text-base ${mostrarProgramacion ? "bg-orange-400 text-white border-orange-400" : "text-black border-orange-400 hover:bg-orange-400 hover:text-white"}`} > INFORMACIÓN DE PROGRAMACIÓN </button>
            <button onClick={toggleElectro} className={`px-6 py-2 font-bold rounded-full transition w-full sm:w-auto border-2 text-center text-sm sm:text-base ${mostrarElectro ? "bg-orange-400 text-white border-orange-400" : "text-black border-orange-400 hover:bg-orange-400 hover:text-white"}`} > INFORMACIÓN DE ELECTROMECÁNICA </button>
          </div>

          {mostrarProgramacion && (<BloqueModalidad modalidadKey="modalidad_1" pildoras={pildorasProg} fotos={fotosProg} />)}
          {mostrarElectro && (<BloqueModalidad modalidadKey="modalidad_2" pildoras={pildorasElectro} fotos={fotosElectro} />)}

          <div className="text-center text-md text-gray-500"> Recuerde que los datos cargados en esta sección representan a la institución. Verifique su exactitud antes de publicar. Todo lo que se publique será visible para la comunidad educativa. </div>

          <div className="bg-white shadow-xl rounded-2xl border-4 border-orange-300 p-6 w-full max-w-5xl">
            <h3 className="text-xl font-bold mb-4 text-gray-800 text-center">Registros de alumnos por modalidad</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-sm min-w-[600px]">
                <thead className="bg-orange-100">
                  <tr>
                    <th className="border border-gray-300 px-3 py-2 text-left">Nombre</th>
                    <th className="border border-gray-300 px-3 py-2 text-left">Apellido</th>
                    <th className="border border-gray-300 px-3 py-2 text-left">Mail</th>
                    <th className="border border-gray-300 px-3 py-2 text-left">Modalidad elegida</th>
                    <th className="border border-gray-300 px-3 py-2 text-left">Respuestas</th>
                  </tr>
                </thead>
                <tbody>
                  {alumnos.length > 0 ? (
                    alumnos.map((alumno) => (
                      <tr key={alumno.id} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-3 py-2">{alumno.nombre}</td>
                        <td className="border border-gray-300 px-3 py-2">{alumno.apellido}</td>
                        <td className="border border-gray-300 px-3 py-2 break-all">{alumno.mail}</td>
                        <td className="border border-gray-300 px-3 py-2">{alumno.modalidad_elegida}</td>
                        <td className="border border-gray-300 px-3 py-2 text-xs align-top">
                          {alumno.respuestas_formulario && Object.entries(alumno.respuestas_formulario).map(([key, value], i) => (
                            <div key={i} className="mb-1">
                              <span className="font-semibold text-gray-700">{key.replace(/_/g, " ")}:</span>{" "}
                              <span className="text-gray-800">{String(value)}</span>
                            </div>
                          ))}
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
      </div>
    </>
  );
}

export default function () {
  return (
    <PrivateRouteAdmin>
      <ModalidadesAdmin />
    </PrivateRouteAdmin>
  );
}
