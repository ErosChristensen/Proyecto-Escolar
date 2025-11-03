import React, { useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

function ModalRecuperacion() {
  const [email, setEmail] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Por favor, ingresá un correo válido");
      return;
    }

    setEnviando(true);
    try {
      const res = await fetch("http://localhost:3000/formulario/recuperar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

if (res.ok) {
  toast.success("Correo de recuperación enviado correctamente. Revisa tu bandeja de entrada.", {
    duration: 5000, // dura 5 segundos
    position: "top-right",
  });
  setEmail("");
} else {
  toast.error(data.message || "Error al enviar el correo", {
    duration: 5000,
    position: "top-right",
  });
}

    } catch (err) {
      console.error(err);
toast.error("Hubo un error al intentar recuperar la contraseña", {
  duration: 5000,
  position: "top-right",
});
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="flex items-center justify-center py-8 px-4">
      <Toaster position="top-right" reverseOrder={false} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-2xl rounded-2xl p-10 w-[90%] sm:w-[450px] md:w-[600px] lg:w-[700px] border border-orange-200"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-orange-500 text-center mb-4">
          Recuperar contraseña
        </h2>
        <p className="text-gray-600 mb-8 text-sm md:text-base text-center">
          Ingresá tu correo electrónico y te enviaremos las instrucciones para
          restablecer tu contraseña.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-gray-700 mb-2 font-medium text-sm md:text-base"
            >
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@gmail.com"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 text-gray-700 text-base"
            />
          </div>

          <div className="flex justify-center">
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={enviando}
              className={`w-full sm:w-1/2 py-3 rounded-lg font-semibold text-white transition shadow-md ${
                enviando
                  ? "bg-orange-300 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600"
              }`}
            >
              {enviando ? "Enviando..." : "Enviar correo"}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default ModalRecuperacion;
