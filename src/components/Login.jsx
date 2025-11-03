import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Nav from "./Nav";
import Modal from "../components/Modal";
import Modalrecuperacion from "./Recuperar_Contraseña_Admin";
import { toast, ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const toastCustom = (msg, type = "error") => {
    toast(msg, {
      type,
      position: "top-center",
      autoClose: 4000,
      transition: Slide,
      className:
        "bg-white text-gray-800 shadow-2xl border-l-8 p-5 rounded-2xl font-bold",
      bodyClassName: type === "success" ? "text-green-700" : "text-red-600",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const gmail = formData.get("gmail");
    const contraseña = formData.get("contraseña");

    if (contraseña.length < 8) {
      toastCustom("La contraseña debe tener al menos 8 caracteres");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario: gmail, contraseña }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("gmail", gmail);
        if (data.token) localStorage.setItem("token", data.token);

        toastCustom("Inicio de sesión exitoso", "success");

        setTimeout(() => navigate("/admin-inicio"), 1000);
      } else {
        toastCustom(data.error || "Credenciales incorrectas");
      }
    } catch (err) {
      console.error(err);
      toastCustom("Error conectando con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Nav />

      <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center px-6 sm:px-10 lg:px-20 py-20 sm:py-12 gap-12 bg-gray-50">
        {/* Columna izquierda */}
        <div className="lg:w-1/2 max-w-lg text-center lg:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-500 mb-4">
            ¡Bienvenido al perfil administrador!
          </h1>
          <h3 className="text-base sm:text-lg text-gray-700 mb-4">
            Desde acá podrás modificar la{" "}
            <strong>información de la web</strong>.
          </h3>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            Ingresá tu correo y tu contraseña para poder continuar.  
            Recordá que cada hora deberás iniciar sesión nuevamente  
            por cuestiones de seguridad.
          </p>
        </div>

        {/* Columna derecha: formulario */}
        <div className="lg:w-1/2 max-w-md w-full bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit}>
            <label
              htmlFor="gmail"
              className="block mb-2 font-bold text-gray-800"
            >
              Gmail:
            </label>
            <input
              type="email"
              id="gmail"
              name="gmail"
              required
              disabled={loading}
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
            />

            <label
              htmlFor="contraseña"
              className="block mb-2 font-bold text-gray-800"
            >
              Contraseña:
            </label>
            <input
              type="password"
              id="contraseña"
              name="contraseña"
              required
              minLength="8"
              maxLength="20"
              disabled={loading}
              className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400"
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-3 transition ${
                loading
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600 text-white"
              }`}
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
              {loading ? "Verificando..." : "Continuar"}
            </button>

            <p className="text-center text-gray-600 mt-4">
              ¿Olvidaste tu contraseña?{" "}
              <button
                type="button"
                onClick={() => setShowModal(true)}
                disabled={loading}
                className="text-orange-500 font-semibold hover:underline hover:text-orange-600 transition"
              >
                Recuperarla aquí
              </button>
            </p>
          </form>
        </div>
      </div>

      {/* Modal de recuperación */}
      {showModal && (
        <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
          <Modalrecuperacion />
        </Modal>
      )}

      <ToastContainer />
    </>
  );
}

export default Login;
