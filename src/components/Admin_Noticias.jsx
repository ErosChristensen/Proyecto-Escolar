import React, { useState, useEffect } from "react";
import NavAdmin from "./NavAdmin.jsx";
import toast, { Toaster } from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const toastConfirm = (message) => {
  return new Promise((resolve) => {
    const id = toast(
      (t) => (
        <div className="flex flex-col gap-4 items-center justify-center p-4">
          <span className="text-base sm:text-lg text-center">{message}</span>
          <div className="flex justify-center gap-4 mt-3">
            <button
              onClick={() => { toast.dismiss(t.id); resolve(true); }}
              className="px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition font-semibold"
            >
              Sí
            </button>
            <button
              onClick={() => { toast.dismiss(t.id); resolve(false); }}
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
          minWidth: "300px",
          maxWidth: "90vw",
          borderRadius: "12px",
          padding: "1rem",
          textAlign: "center",
        },
        position: "top-center",
      }
    );
  });
};

function AdminNoticias() {
  const [mostrarNoticias, setMostrarNoticias] = useState(false);
  const [mostrarFormAgregar, setMostrarFormAgregar] = useState(false);
  const [edicionTemp, setEdicionTemp] = useState({});

  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(false);

  const [nuevaNoticia, setNuevaNoticia] = useState({
    titulo: "",
    subtitulo: "",
    fecha: "",
    descripcion: "",
    imagenesPreview: [], // dataURLs
    imagenesFiles: [],   // File[]
  });

  const PUBLIC_GET = "http://localhost:3000/api/noticias"; // GET público
  const ADMIN_BASE = "http://localhost:3000/api/admin/noticias"; // admin (POST/PUT/DELETE)

  const token = localStorage.getItem("token");
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

  useEffect(() => {
    // no pre-cargamos automáticamente: se carga al pedir VER NOTICIAS
  }, []);

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return "";
    try {
      const d = new Date(dateStr);
      const day = String(d.getUTCDate()).padStart(2, "0");
      const month = String(d.getUTCMonth() + 1).padStart(2, "0");
      const year = d.getUTCFullYear();
      return `${day}/${month}/${year}`;
    } catch {
      return dateStr;
    }
  };

  const formatDateForInput = (dateStr) => {
    if (!dateStr) return "";
    try {
      const d = new Date(dateStr);
      const day = String(d.getUTCDate()).padStart(2, "0");
      const month = String(d.getUTCMonth() + 1).padStart(2, "0");
      const year = d.getUTCFullYear();
      return `${year}-${month}-${day}`;
    } catch {
      return dateStr;
    }
  };

  const fetchNoticias = async () => {
    setLoading(true);
    try {
      const res = await fetch(PUBLIC_GET);
      const data = await res.json();
      const items = Array.isArray(data) ? data : data.items || data.rows || data.data || [];
      const mapped = (items || []).map((it) => ({
        id_noticias: it.id_noticias ?? it.id,
        titulo: it.titulo ?? "",
        subtitulo: it.subtitulo ?? "",
        fecha: it.fecha ?? it.fecha,
        descripcion: it.descripcion ?? "",
        imagenesPreview: Array.isArray(it.imagenes)
          ? it.imagenes.map((url) =>
            url.startsWith("http")
              ? url
              : `http://localhost:3000${url}`
          )
          : [],
        imagenesFiles: [],
        editando: false,
      }));
      setNoticias(mapped);
    } catch (err) {
      console.error("Error cargando noticias:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleEditar = (id) => {
    const n = noticias.find(n => n.id_noticias === id);
    if (!n) return;

    if (!edicionTemp[id]) {
      // Copiamos los datos actuales a edición temporal
      setEdicionTemp(prev => ({
        ...prev,
        [id]: {
          titulo: n.titulo,
          subtitulo: n.subtitulo,
          fecha: n.fecha,
          descripcion: n.descripcion,
          imagenesPreview: [...n.imagenesPreview],
          imagenesFiles: [],
        }
      }));
    }

    setNoticias(prev => prev.map(n => n.id_noticias === id ? { ...n, editando: !n.editando } : n));
  };


  const handleChange = (id, field, value) => {
    setNoticias(noticias.map((n) => (n.id_noticias === id ? { ...n, [field]: value } : n)));
  };

  const MAX_IMAGENES = 20;

  const handleImageChange = (id, fileList) => {
    if (!fileList) return;
    const files = Array.from(fileList);
    if (files.length > MAX_IMAGENES) {
      toast.error(`Solo podés subir hasta ${MAX_IMAGENES} imágenes`);
      return;
    }

    const readers = files.map(file =>
      new Promise(resolve => {
        const r = new FileReader();
        r.onloadend = () => resolve(r.result);
        r.readAsDataURL(file);
      })
    );

    Promise.all(readers).then(dataUrls => {
      setEdicionTemp(prev => ({
        ...prev,
        [id]: {
          ...prev[id],
          imagenesPreview: dataUrls,
          imagenesFiles: files
        }
      }));
    });
  };

  const handleNuevaImages = (fileList) => {
    if (!fileList) return;

    const files = Array.from(fileList);
    if (files.length > MAX_IMAGENES) {
      toast.error(`Solo podés subir hasta ${MAX_IMAGENES} imágenes`);
      return;
    }

    const readers = files.map((file) =>
      new Promise((resolve) => {
        const r = new FileReader();
        r.onloadend = () => resolve(r.result);
        r.readAsDataURL(file);
      })
    );

    Promise.all(readers).then((dataUrls) => {
      setNuevaNoticia((prev) => ({
        ...prev,
        imagenesPreview: dataUrls,
        imagenesFiles: files,
      }));
    });
  };

  const guardarNoticia = async (id) => {
    const target = noticias.find((n) => n.id_noticias === id);
    if (!target) return;

    const fd = new FormData();
    if (target.titulo !== undefined) fd.append("titulo", target.titulo);
    if (target.subtitulo !== undefined) fd.append("subtitulo", target.subtitulo);
    if (target.descripcion !== undefined) fd.append("descripcion", target.descripcion);
    if (target.fecha !== undefined) fd.append("fecha", target.fecha);

    if (target.imagenesFiles && target.imagenesFiles.length > 0) {
      target.imagenesFiles.slice(0, 20).forEach((f) => fd.append("imagenes", f));
    }

    try {
      const toastId = toast.loading("Guardando noticia...");
      const res = await fetch(`${ADMIN_BASE}/${id}`, {
        method: "PUT",
        body: fd,
        headers: {
          ...authHeaders
        },
      });
      const json = await res.json();

      if (res.ok && json.ok) {
        toast.success("Noticia actualizada correctamente", { id: toastId });
        await fetchNoticias();
      } else {
        console.error("Error al actualizar noticia:", json);
        toast.error("Error al actualizar noticia: " + (json.error || JSON.stringify(json)), { id: toastId });
      }

    } catch (err) {
      console.error("Error al actualizar noticia:", err);
    }
  };

  const guardarNoticiaConfirm = async (id) => {
    const cambios = edicionTemp[id];
    if (!cambios) return;

    const confirm = await toastConfirm("¿Seguro que querés guardar los cambios de esta noticia?");
    if (!confirm) return;

    const fd = new FormData();
    fd.append("titulo", cambios.titulo);
    fd.append("subtitulo", cambios.subtitulo);
    fd.append("descripcion", cambios.descripcion);
    fd.append("fecha", cambios.fecha);

    if (cambios.imagenesFiles.length > 0) {
      cambios.imagenesFiles.slice(0, MAX_IMAGENES).forEach(f => fd.append("imagenes", f));
    }

    try {
      const toastId = toast.loading("Guardando noticia...");
      const res = await fetch(`${ADMIN_BASE}/${id}`, {
        method: "PUT",
        body: fd,
        headers: { ...authHeaders }
      });
      const json = await res.json();

      if (res.ok && json.ok) {
        toast.success("Noticia actualizada correctamente", { id: toastId });
        await fetchNoticias(); // recarga todo
        setEdicionTemp(prev => {
          const copy = { ...prev };
          delete copy[id];
          return copy;
        });
      } else {
        toast.error("Error al actualizar noticia: " + (json.error || JSON.stringify(json)), { id: toastId });
      }
    } catch (err) {
      console.error(err);
    }
  };


  const cancelarEdicion = (id) => {
    setEdicionTemp(prev => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
    setNoticias(prev => prev.map(n => n.id_noticias === id ? { ...n, editando: false } : n));
  };


  const eliminarNoticia = async (id) => {
    const confirm = await toastConfirm("¿Seguro que querés eliminar esta noticia?");
    if (!confirm) return;

    try {
      const toastId = toast.loading("Eliminando noticia...");
      const res = await fetch(`${ADMIN_BASE}/${id}`, {
        method: "DELETE",
        headers: {
          ...authHeaders
        },
      });
      const json = await res.json();

      if (res.ok && json.ok) {
        setNoticias(noticias.filter((n) => n.id_noticias !== id));
        toast.success("Noticia eliminada correctamente", { id: toastId });
      } else {
        console.error("Error al eliminar noticia:", json);
        toast.error("Error al eliminar noticia: " + (json.error || JSON.stringify(json)), { id: toastId });
      }

    } catch (err) {
      console.error("Error al eliminar noticia:", err);
    }
  };


  const agregarNoticia = async () => {
    if (!nuevaNoticia.titulo || !nuevaNoticia.subtitulo || !nuevaNoticia.fecha || !nuevaNoticia.descripcion) {
      toast.error("Todos los campos son obligatorios");
      return;
    }

    const fd = new FormData();
    fd.append("titulo", nuevaNoticia.titulo);
    fd.append("subtitulo", nuevaNoticia.subtitulo);
    fd.append("fecha", nuevaNoticia.fecha);
    fd.append("descripcion", nuevaNoticia.descripcion);
    if (nuevaNoticia.imagenesFiles && nuevaNoticia.imagenesFiles.length > 0) {
      nuevaNoticia.imagenesFiles.slice(0, 20).forEach((f) => fd.append("imagenes", f));
    }


    try {
      const toastId = toast.loading("Creando noticia...");
      const res = await fetch(ADMIN_BASE, {
        method: "POST",
        body: fd,
        headers: {
          ...authHeaders
        },
      });
      const json = await res.json();

      if (res.ok && json.ok) {
        const item = json.item;
        const newItem = {
          id_noticias: item.id_noticias,
          titulo: item.titulo,
          subtitulo: item.subtitulo,
          fecha: item.fecha,
          descripcion: item.descripcion,
          imagenesPreview: Array.isArray(item.imagenes)
            ? item.imagenes.map((url) =>
              url.startsWith("http")
                ? url
                : `http://localhost:3000${url}`
            )
            : [],

          imagenesFiles: [],
          editando: false,
        };
        setNoticias((prev) => [...prev, newItem]);
        setNuevaNoticia({ titulo: "", subtitulo: "", fecha: "", descripcion: "", imagenesPreview: [], imagenesFiles: [] });
        setMostrarFormAgregar(false);
        toast.success("Noticia creada correctamente", { id: toastId });
      } else {
        console.error("Error creando noticia:", json);
        toast.error("Error al crear noticia: " + (json.error || JSON.stringify(json)), { id: toastId });
      }

    } catch (err) {
      console.error("Error creando noticia:", err);
    }
  };

  const agregarNoticiaConfirm = async () => {
    if (!nuevaNoticia.titulo || !nuevaNoticia.subtitulo || !nuevaNoticia.fecha || !nuevaNoticia.descripcion) {
      toast.error("Todos los campos son obligatorios");
      return;
    }

    const confirm = await toastConfirm("¿Seguro que querés crear esta noticia?");
    if (!confirm) return;

    // Ejecutamos la creación real
    const fd = new FormData();
    fd.append("titulo", nuevaNoticia.titulo);
    fd.append("subtitulo", nuevaNoticia.subtitulo);
    fd.append("fecha", nuevaNoticia.fecha);
    fd.append("descripcion", nuevaNoticia.descripcion);
    if (nuevaNoticia.imagenesFiles && nuevaNoticia.imagenesFiles.length > 0) {
      nuevaNoticia.imagenesFiles.slice(0, 20).forEach((f) => fd.append("imagenes", f));
    }


    try {
      const toastId = toast.loading("Creando noticia...");
      const res = await fetch(ADMIN_BASE, {
        method: "POST",
        body: fd,
        headers: {
          ...authHeaders
        },
      });
      const json = await res.json();

      if (res.ok && json.ok) {
        const item = json.item;
        const newItem = {
          id_noticias: item.id_noticias,
          titulo: item.titulo,
          subtitulo: item.subtitulo,
          fecha: item.fecha,
          descripcion: item.descripcion,
          imagenesPreview: Array.isArray(item.imagenes)
            ? item.imagenes.map((url) =>
              url.startsWith("http") ? url : `http://localhost:3000${url}`
            )
            : [],
          imagenesFiles: [],
          editando: false,
        };
        setNoticias((prev) => [...prev, newItem]);
        setNuevaNoticia({ titulo: "", subtitulo: "", fecha: "", descripcion: "", imagenesPreview: [], imagenesFiles: [] });
        setMostrarFormAgregar(false);
        toast.success("Noticia creada correctamente", { id: toastId });
      } else {
        console.error("Error creando noticia:", json);
        toast.error("Error al crear noticia: " + (json.error || JSON.stringify(json)), { id: toastId });
      }

    } catch (err) {
      console.error("Error creando noticia:", err);
    }
  };

  const botonGuardar =
    "px-5 py-2 bg-orange-400 hover:bg-orange-300 text-white font-bold rounded-full transition w-full sm:w-auto";

  return (
    <>
      <NavAdmin />
      <Toaster position="top-right" />

      <div className="pt-28 flex justify-center items-start min-h-screen bg-gray-100 px-3 sm:px-6 py-10">
        <div className="bg-white shadow-xl rounded-2xl p-5 sm:p-8 w-full max-w-5xl border-4 border-orange-400 space-y-10">
          {/* ---------- NOTICIAS PUBLICADAS ---------- */}
          {/* ---------- NOTICIAS PUBLICADAS ---------- */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
              NOTICIAS PUBLICADAS
            </h2>

            <div className="flex justify-center mb-4">
              <button
                onClick={() => {
                  setMostrarNoticias((prev) => !prev);
                  if (!mostrarNoticias && noticias.length === 0) fetchNoticias();
                }}
                className="px-6 py-2 border-2 border-orange-400 rounded-full font-bold text-black hover:bg-orange-400 hover:text-white transition w-full sm:w-auto"
              >
                {mostrarNoticias ? "OCULTAR NOTICIAS" : "VER NOTICIAS"}
              </button>
            </div>

            {mostrarNoticias && (
              <div className="space-y-6">
                {loading && <p className="text-center py-4">Cargando noticias...</p>}
                {noticias.map((n) => (
                  <div key={n.id_noticias} className="border border-gray-300 rounded-xl shadow-md p-6 bg-white">
                    {!n.editando ? (
                      <div>
                        <h3 className="font-bold text-lg">{n.titulo}</h3>
                        {n.subtitulo && <p className="text-gray-600 text-sm italic">{n.subtitulo}</p>}
                        {n.imagenesPreview && n.imagenesPreview.length > 0 && (
                          <div className="mt-3 grid grid-cols-5 sm:grid-cols-10 gap-2">
                            {n.imagenesPreview?.map((src, i) => (
                              <div
                                key={i}
                                className="relative group border border-gray-200 rounded-md overflow-hidden"
                              >
                                <img
                                  src={src}
                                  alt={`Preview ${i}`}
                                  className="w-full aspect-square object-cover transition-transform duration-200 group-hover:scale-105"
                                />
                              </div>
                            ))}
                          </div>

                        )}
                        {n.fecha && <p className="text-gray-500 text-xs mt-2">Fecha: {formatDateDisplay(n.fecha)}</p>}
                        {n.descripcion && (
                          <p className="text-gray-700 mt-2 whitespace-pre-wrap break-words">{n.descripcion}</p>
                        )}

                        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4">
                          <button onClick={() => toggleEditar(n.id_noticias)} className={botonGuardar + " text-sm sm:text-base"}>
                            MODIFICAR INFO
                          </button>
                          <button
                            onClick={() => eliminarNoticia(n.id_noticias)}
                            className="px-4 py-2 border-2 border-red-500 text-red-500 rounded-full font-bold text-sm sm:text-base hover:bg-red-500 hover:text-white transition w-full sm:w-auto"
                          >
                            ELIMINAR
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <input
                          type="text"
                          placeholder="Título"
                          value={edicionTemp[n.id_noticias]?.titulo || ""}
                          onChange={(e) =>
                            setEdicionTemp((prev) => ({
                              ...prev,
                              [n.id_noticias]: {
                                ...prev[n.id_noticias],
                                titulo: e.target.value,
                              },
                            }))
                          }
                          className="w-full border border-gray-300 rounded-full px-4 py-2 font-semibold text-lg"
                        />

                        <input
                          type="text"
                          placeholder="Subtítulo"
                          value={edicionTemp[n.id_noticias]?.subtitulo || ""}
                          onChange={(e) =>
                            setEdicionTemp((prev) => ({
                              ...prev,
                              [n.id_noticias]: {
                                ...prev[n.id_noticias],
                                subtitulo: e.target.value,
                              },
                            }))
                          }
                          className="w-full border border-gray-300 rounded-full px-4 py-2 text-base text-gray-700"
                        />

                        <input
                          type="date"
                          value={
                            edicionTemp[n.id_noticias]?.fecha
                              ? formatDateForInput(edicionTemp[n.id_noticias].fecha)
                              : ""
                          }
                          max={new Date().toISOString().split("T")[0]}
                          onChange={(e) =>
                            setEdicionTemp((prev) => ({
                              ...prev,
                              [n.id_noticias]: {
                                ...prev[n.id_noticias],
                                fecha: e.target.value,
                              },
                            }))
                          }
                          className="w-full border border-gray-300 rounded-full px-4 py-2"
                        />

                        <textarea
                          placeholder="Descripción"
                          value={edicionTemp[n.id_noticias]?.descripcion || ""}
                          onChange={(e) =>
                            setEdicionTemp((prev) => ({
                              ...prev,
                              [n.id_noticias]: {
                                ...prev[n.id_noticias],
                                descripcion: e.target.value,
                              },
                            }))
                          }
                          className="w-full border border-gray-300 rounded-md p-3 whitespace-pre-wrap break-words"
                          rows={3}
                        />

                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-1">
                            Imágenes (máx {MAX_IMAGENES})
                          </label>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => handleImageChange(n.id_noticias, e.target.files)}
                            className="w-full border border-gray-300 rounded-md p-3"
                          />

                          {edicionTemp[n.id_noticias]?.imagenesPreview?.length > 0 && (
                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
                              {edicionTemp[n.id_noticias].imagenesPreview.map((src, i) => (
                                <img
                                  key={i}
                                  src={src}
                                  alt={`Preview ${i}`}
                                  className="w-full max-h-40 object-cover rounded-lg"
                                />
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                          <button
                            onClick={() => guardarNoticiaConfirm(n.id_noticias)}
                            className={botonGuardar}
                          >
                            GUARDAR NOTICIA
                          </button>
                          <button
                            onClick={() => cancelarEdicion(n.id_noticias)}
                            className="w-full sm:w-auto px-6 py-2 border-2 border-gray-400 hover:bg-gray-400 hover:text-white font-bold rounded-full transition"
                          >
                            CANCELAR
                          </button>
                        </div>
                      </div>

                    )}
                  </div>
                ))}
              </div>
            )}
          </div>


          {/* ---------- AGREGAR NUEVA NOTICIA ---------- */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
              AGREGAR NOTICIA NUEVA
            </h2>

            {!mostrarFormAgregar ? (
              <div className="flex justify-center">
                <button
                  onClick={() => setMostrarFormAgregar(true)}
                  className="px-6 py-2 border-2 border-orange-400 rounded-full font-bold text-black hover:bg-orange-400 hover:text-white transition w-full sm:w-auto"
                >
                  AGREGAR
                </button>
              </div>
            ) : (
              <div className="border border-gray-300 rounded-xl shadow-md p-6 bg-white space-y-4">
                <input type="text" placeholder="Título" value={nuevaNoticia.titulo} onChange={(e) => setNuevaNoticia({ ...nuevaNoticia, titulo: e.target.value })} className="w-full border border-gray-300 rounded-full px-4 py-2 font-semibold text-lg" />
                <input type="text" placeholder="Subtítulo" value={nuevaNoticia.subtitulo} onChange={(e) => setNuevaNoticia({ ...nuevaNoticia, subtitulo: e.target.value })} className="w-full border border-gray-300 rounded-full px-4 py-2 text-base text-gray-700" />
                <DatePicker
                  selected={nuevaNoticia.fecha ? new Date(nuevaNoticia.fecha) : null}
                  onChange={(date) =>
                    setNuevaNoticia({ ...nuevaNoticia, fecha: date ? date.toISOString().split("T")[0] : "" })
                  }
                  maxDate={new Date()} // limita hasta hoy
                  dateFormat="yyyy-MM-dd"
                  placeholderText="Selecciona la fecha"
                  className="w-full border border-gray-300 rounded-full px-4 py-2"
                />

                <textarea placeholder="Descripción" value={nuevaNoticia.descripcion} onChange={(e) => setNuevaNoticia({ ...nuevaNoticia, descripcion: e.target.value })} className="w-full border border-gray-300 rounded-md p-3 whitespace-pre-wrap break-words" rows={3} />
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Imagenes (max 20)</label>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleNuevaImages(e.target.files)}
                    className="w-full border border-gray-300 rounded-md p-3"
                  />
                  {(nuevaNoticia.imagenesPreview && nuevaNoticia.imagenesPreview.length > 0) && (
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
                      {nuevaNoticia.imagenesPreview.map((src, i) => (
                        <img key={i} src={src} alt={`Preview ${i}`} className="w-full max-h-40 object-cover rounded-lg" />
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button onClick={agregarNoticiaConfirm} className={botonGuardar}>GUARDAR NOTICIA</button>
                  <button onClick={() => {
                    setMostrarFormAgregar(false);
                    setNuevaNoticia({ titulo: "", subtitulo: "", fecha: "", descripcion: "", imagenesPreview: [], imagenesFiles: [] });
                  }}
                    className="w-full sm:w-auto px-6 py-2 border-2 border-gray-400 hover:bg-gray-400 hover:text-white font-bold rounded-full transition"
                  >
                    CANCELAR
                  </button>
                </div>

              </div>
            )}
          </div>

          <div className="text-center text-md text-gray-500">
            Recuerde que los datos cargados en esta sección representan a la institución. Verifique su exactitud antes de publicar. Todo lo que se publique será visible para la comunidad educativa.
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminNoticias;
