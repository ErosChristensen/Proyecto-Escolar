import React from "react";
import { FaAndroid, FaApple } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function AccesoCampus({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        // Fondo oscurecido y difuminado
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4"
        >
          {/* Ventana emergente */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative bg-[#5b5b5b] text-white rounded-2xl shadow-2xl w-full max-w-3xl p-6 sm:p-10 flex flex-col items-center text-center"
          >
            {/* Botón de cierre */}
            <button
              onClick={onClose}
              className="absolute top-3 right-4 text-white text-2xl font-bold hover:text-gray-300 transition"
            >
              ×
            </button>

            {/* Título */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-4 sm:mb-6 leading-tight">
              ACCEDE A NUESTRO CAMPUS VIRTUAL
            </h2>

            {/* Texto descriptivo */}
            <div className="max-w-xl">
              <p className="text-sm sm:text-base md:text-lg leading-snug mb-2">
                Si sos alumno de nuestra institución, ingresá y descubrí todo lo que tenemos preparado para vos.
              </p>
              <p className="text-sm sm:text-base md:text-lg font-semibold mb-8 sm:mb-10">
                ¡Descargá la app desde App Store o Play Store!
              </p>
            </div>

            {/* Íconos con links */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16">
              {/* Android */}
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center group"
              >
                <div className="bg-white rounded-full p-6 sm:p-8 md:p-10 shadow-lg mb-3 transition-transform duration-200 group-hover:scale-105">
                  <FaAndroid className="text-[#78C257] text-5xl sm:text-6xl md:text-7xl" />
                </div>
                <span className="font-bold text-base sm:text-lg md:text-xl">ANDROID</span>
              </a>

              {/* Apple */}
              <a
                href="https://www.apple.com/app-store/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center group"
              >
                <div className="bg-white rounded-full p-6 sm:p-8 md:p-10 shadow-lg mb-3 transition-transform duration-200 group-hover:scale-105">
                  <FaApple className="text-black text-5xl sm:text-6xl md:text-7xl" />
                </div>
                <span className="font-bold text-base sm:text-lg md:text-xl">IOS</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
