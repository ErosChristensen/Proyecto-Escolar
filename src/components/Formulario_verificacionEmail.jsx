import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, Slide, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function VerificacionCodigoModal({ onClose }) {
  const navigate = useNavigate();
  const [codigo, setCodigo] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const inputsRef = useRef([]);

  useEffect(() => {
    inputsRef.current[0]?.focus();
  }, []);

  const toastCustom = (msg, type = "error") => {
    toast(msg, {
      type,
      position: "top-center",
      autoClose: 4000,
      transition: Slide,
      className:
        "bg-white text-gray-800 shadow-2xl border-l-8 p-5 rounded-2xl text-lg font-bold",
      bodyClassName: type === "success" ? "text-green-700" : "text-red-600",
    });
  };

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/, ""); // solo dígitos
    const newCodigo = [...codigo];
    newCodigo[index] = value;
    setCodigo(newCodigo);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const newCodigo = [...codigo];

      if (codigo[index]) {
        newCodigo[index] = "";
        setCodigo(newCodigo);
      } else if (index > 0) {
        newCodigo[index - 1] = "";
        setCodigo(newCodigo);
        inputsRef.current[index - 1]?.focus();
      }
    }
  };

  const handleVerificar = async () => {
    const codigoFinal = codigo.join("");
    const dni = localStorage.getItem("dni");

    if (!dni) {
      toastCustom("No se encontró el DNI. Volvé a iniciar el proceso.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/formulario/validar-codigo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dni, codigo: codigoFinal }),
      });

      const data = await res.json();

      if (res.ok && data.verified) {
        toastCustom("✅ Código verificado con éxito", "success");

        // Guardamos para que PrivateRouteAlumno lo lea
        localStorage.setItem("dni", dni);
        localStorage.setItem("mail", data.mail);

        setTimeout(() => navigate("/formulario-preg"), 1500);
      } else {
        toastCustom(data.error || "Código incorrecto o expirado");
      }
    } catch (err) {
      console.error(err);
      toastCustom("Error validando el código");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-brightness-75">
      <div className="relative bg-white w-11/12 max-w-md p-8 rounded-2xl shadow-2xl">
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-gray-800 font-bold text-xl"
          onClick={onClose}
          disabled={loading}
        >
          ×
        </button>

        <h2 className="text-3xl font-bold text-orange-500 mb-4 text-center">
          Verificación de correo
        </h2>
        <p className="text-gray-700 mb-6 text-center text-lg">
          Ingresá el código de 6 dígitos que te enviamos por correo.
        </p>

        {/* Inputs del código */}
        <div className="flex justify-center gap-2 sm:gap-4 mb-6">
          {codigo.map((num, i) => (
            <input
              key={i}
              ref={(el) => (inputsRef.current[i] = el)}
              type="text"
              value={num}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              maxLength={1}
              className="w-1/6 max-w-[3rem] sm:w-14 h-14 text-center text-xl font-bold border-2 border-gray-300 rounded-lg focus:ring-4 focus:ring-orange-400 transition"
              disabled={loading}
            />
          ))}
        </div>

        {/* Botón verificar */}
        <button
          onClick={handleVerificar}
          disabled={loading}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-2xl font-bold text-lg shadow-lg flex justify-center items-center gap-2 transition-all"
        >
          {loading && (
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
          )}
          {loading ? "Verificando..." : "Verificar"}
        </button>

        <ToastContainer />
      </div>
    </div>
  );
}

export default VerificacionCodigoModal;
